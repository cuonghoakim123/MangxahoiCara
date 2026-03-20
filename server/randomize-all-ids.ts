import 'dotenv/config';
import { db } from './db';
import { artworks } from '../shared/schema';
import { sql } from 'drizzle-orm';

function isTenDigitId(id: string): boolean {
  return /^\d{10}$/.test(id);
}

function generateRandomArtworkId(): string {
  return Math.floor(1000000000 + Math.random() * 9000000000).toString();
}

function generateUniqueArtworkId(usedIds: Set<string>): string {
  let nextId = generateRandomArtworkId();
  while (usedIds.has(nextId)) {
    nextId = generateRandomArtworkId();
  }
  usedIds.add(nextId);
  return nextId;
}

async function randomizeAllIds() {
  console.log('Migrating old artwork IDs to random 10-digit IDs...\n');

  const allArtworks = await db.select({ id: artworks.id, title: artworks.title }).from(artworks);
  const usedIds = new Set<string>(allArtworks.map((item) => item.id));
  const targets = allArtworks.filter((item) => !isTenDigitId(item.id));

  if (targets.length === 0) {
    console.log('No old IDs found. All artworks are already 10-digit IDs.');
    return;
  }

  console.log(`Found ${targets.length} old IDs to migrate out of ${allArtworks.length} artworks.`);

  const idMapping = targets.map((item) => ({
    oldId: item.id,
    newId: generateUniqueArtworkId(usedIds),
    title: item.title,
  }));

  for (const mapItem of idMapping) {
    await db.update(artworks).set({ id: mapItem.newId }).where(sql`${artworks.id} = ${mapItem.oldId}`);
    await db.execute(sql`UPDATE comments SET artwork_id = ${mapItem.newId} WHERE artwork_id = ${mapItem.oldId}`);
    await db.execute(sql`UPDATE reposts SET artwork_id = ${mapItem.newId} WHERE artwork_id = ${mapItem.oldId}`);
    await db.execute(sql`UPDATE saved_posts SET artwork_id = ${mapItem.newId} WHERE artwork_id = ${mapItem.oldId}`);
    await db.execute(sql`UPDATE likes SET artwork_id = ${mapItem.newId} WHERE artwork_id = ${mapItem.oldId}`);
    console.log(`✓ ${mapItem.oldId} -> ${mapItem.newId} (${mapItem.title})`);
  }

  const refreshed = await db.select({ id: artworks.id }).from(artworks);
  const total = refreshed.length;
  const tenDigit = refreshed.filter((item) => isTenDigitId(item.id)).length;
  console.log('\nMigration completed.');
  console.log(`Artworks total: ${total}`);
  console.log(`10-digit IDs: ${tenDigit}`);
}

randomizeAllIds()
  .then(() => {
    console.log('\nDone!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Error:', error);
    process.exit(1);
  });

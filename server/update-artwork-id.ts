import 'dotenv/config';
import { db } from './db';
import { artworks } from '../shared/schema';
import { eq, sql } from 'drizzle-orm';

function generateRandomArtworkId(): string {
  return Math.floor(1000000000 + Math.random() * 9000000000).toString();
}

async function generateUniqueArtworkId(): Promise<string> {
  let artworkId = generateRandomArtworkId();

  while (true) {
    const [existingArtwork] = await db
      .select({ id: artworks.id })
      .from(artworks)
      .where(eq(artworks.id, artworkId))
      .limit(1);

    if (!existingArtwork) {
      return artworkId;
    }

    artworkId = generateRandomArtworkId();
  }
}

async function updateArtworkId(oldId: string) {
  const [targetArtwork] = await db
    .select({ id: artworks.id, title: artworks.title })
    .from(artworks)
    .where(eq(artworks.id, oldId))
    .limit(1);

  if (!targetArtwork) {
    throw new Error(`Artwork ID not found: ${oldId}`);
  }

  const newId = await generateUniqueArtworkId();

  await db.update(artworks).set({ id: newId }).where(eq(artworks.id, oldId));

  await db.execute(sql`UPDATE comments SET artwork_id = ${newId} WHERE artwork_id = ${oldId}`);
  await db.execute(sql`UPDATE reposts SET artwork_id = ${newId} WHERE artwork_id = ${oldId}`);
  await db.execute(sql`UPDATE saved_posts SET artwork_id = ${newId} WHERE artwork_id = ${oldId}`);
  await db.execute(sql`UPDATE likes SET artwork_id = ${newId} WHERE artwork_id = ${oldId}`);

  return {
    title: targetArtwork.title,
    oldId,
    newId,
  };
}

const oldId = process.argv[2];

if (!oldId) {
  console.error('Usage: tsx server/update-artwork-id.ts <old-id>');
  process.exit(1);
}

updateArtworkId(oldId)
  .then((result) => {
    console.log('Artwork ID updated successfully');
    console.log(`Title: ${result.title}`);
    console.log(`Old ID: ${result.oldId}`);
    console.log(`New ID: ${result.newId}`);
    process.exit(0);
  })
  .catch((error) => {
    console.error('Failed to update artwork ID:', error instanceof Error ? error.message : error);
    process.exit(1);
  });

import 'dotenv/config';
import { db } from './db';
import { artworks } from '../shared/schema';

async function checkIds() {
  const allArtworks = await db.select().from(artworks);
  const tenDigitCount = allArtworks.filter((item) => /^\d{10}$/.test(item.id)).length;
  const invalidIds = allArtworks.filter((item) => !/^\d{10}$/.test(item.id));

  console.log(`Total artworks: ${allArtworks.length}`);
  console.log(`10-digit IDs: ${tenDigitCount}`);
  console.log(`Invalid IDs: ${invalidIds.length}`);

  const result = allArtworks.slice(0, 10);
  console.log('\nSample artworks IDs:');
  result.forEach(a => {
    console.log(`  ID: ${a.id} - ${a.title} (${a.mediaType})`);
  });

  if (invalidIds.length > 0) {
    console.log('\nInvalid ID list:');
    invalidIds.forEach((item) => {
      console.log(`  ID: ${item.id} - ${item.title}`);
    });
  }

  process.exit(0);
}

checkIds();

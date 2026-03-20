import 'dotenv/config';
import { db } from './db';
import { artworks } from '../shared/schema';
import { sql } from 'drizzle-orm';

/**
 * Script to update artist names in artworks table
 * Run this after changing a username to update all related artworks
 * 
 * Usage: npx tsx server/update-username-in-artworks.ts <old-username> <new-username>
 */

async function updateArtistName(oldUsername: string, newUsername: string) {
  try {
    console.log(`Updating artist name from "${oldUsername}" to "${newUsername}"...`);

    // Update artworks table
    const result = await db.execute(sql`
      UPDATE artworks 
      SET artist = ${newUsername}
      WHERE LOWER(artist) = LOWER(${oldUsername})
    `);

    console.log('✓ Artworks updated successfully');
    console.log(`Updated ${result.rowCount || 0} artworks`);

    // Verify the update
    const updatedArtworks = await db.execute(sql`
      SELECT id, title, artist 
      FROM artworks 
      WHERE LOWER(artist) = LOWER(${newUsername})
      LIMIT 5
    `);

    console.log('\nSample of updated artworks:');
    console.log(updatedArtworks.rows);

    process.exit(0);
  } catch (error) {
    console.error('Error updating artist name:', error);
    process.exit(1);
  }
}

// Get command line arguments
const oldUsername = process.argv[2];
const newUsername = process.argv[3];

if (!oldUsername || !newUsername) {
  console.error('Usage: npx tsx server/update-username-in-artworks.ts <old-username> <new-username>');
  console.error('Example: npx tsx server/update-username-in-artworks.ts admin vietvuive');
  process.exit(1);
}

updateArtistName(oldUsername, newUsername);

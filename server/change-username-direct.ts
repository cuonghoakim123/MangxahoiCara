import 'dotenv/config';
import { db } from './db';
import { sql } from 'drizzle-orm';

/**
 * Script to directly change a username in the database
 * Usage: npx tsx server/change-username-direct.ts <old-username> <new-username>
 */

async function changeUsername(oldUsername: string, newUsername: string) {
  try {
    console.log(`Changing username from "${oldUsername}" to "${newUsername}"...`);

    // Check if new username already exists
    const existingUser = await db.execute(sql`
      SELECT * FROM users WHERE username = ${newUsername}
    `);

    if (existingUser.rows && existingUser.rows.length > 0) {
      console.error(`❌ Error: Username "${newUsername}" is already taken`);
      process.exit(1);
    }

    // Update users table
    await db.execute(sql`
      UPDATE users 
      SET username = ${newUsername}
      WHERE username = ${oldUsername}
    `);
    console.log('✓ Updated users table');

    // Update follows table (follower)
    await db.execute(sql`
      UPDATE follows 
      SET follower_username = ${newUsername}
      WHERE follower_username = ${oldUsername}
    `);
    console.log('✓ Updated follows table (follower)');

    // Update follows table (following)
    await db.execute(sql`
      UPDATE follows 
      SET following_username = ${newUsername}
      WHERE following_username = ${oldUsername}
    `);
    console.log('✓ Updated follows table (following)');

    // Update artworks table
    await db.execute(sql`
      UPDATE artworks 
      SET artist = ${newUsername}
      WHERE LOWER(artist) = LOWER(${oldUsername})
    `);
    console.log('✓ Updated artworks table');

    // Update comments table if exists
    try {
      await db.execute(sql`
        UPDATE comments 
        SET username = ${newUsername}
        WHERE username = ${oldUsername}
      `);
      console.log('✓ Updated comments table');
    } catch (e) {
      console.log('⚠ Comments table might not exist or no comments to update');
    }

    // Update saved_posts table if exists
    try {
      await db.execute(sql`
        UPDATE saved_posts 
        SET username = ${newUsername}
        WHERE username = ${oldUsername}
      `);
      console.log('✓ Updated saved_posts table');
    } catch (e) {
      console.log('⚠ Saved_posts table might not exist or no saved posts to update');
    }

    console.log(`\n✅ Successfully changed username from "${oldUsername}" to "${newUsername}"`);
    console.log(`\n⚠️  IMPORTANT: You need to log out and log in again with the new username!`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error changing username:', error);
    process.exit(1);
  }
}

// Get command line arguments
const oldUsername = process.argv[2];
const newUsername = process.argv[3];

if (!oldUsername || !newUsername) {
  console.error('Usage: npx tsx server/change-username-direct.ts <old-username> <new-username>');
  console.error('Example: npx tsx server/change-username-direct.ts admin vietvuive');
  process.exit(1);
}

changeUsername(oldUsername, newUsername);

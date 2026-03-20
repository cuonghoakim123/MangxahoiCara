import 'dotenv/config';
import { db } from './db';
import { sql } from 'drizzle-orm';

async function updateArtworksTable() {
  try {
    console.log('Adding media_type column...');
    await db.execute(sql`
      ALTER TABLE artworks 
      ADD COLUMN IF NOT EXISTS media_type VARCHAR(50) NOT NULL DEFAULT 'image' AFTER image_url
    `);
    console.log('✓ media_type column added');

    console.log('Adding scheduled_at column...');
    await db.execute(sql`
      ALTER TABLE artworks 
      ADD COLUMN IF NOT EXISTS scheduled_at TIMESTAMP NULL AFTER status
    `);
    console.log('✓ scheduled_at column added');

    console.log('\n✅ Artworks table updated successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error updating table:', error);
    process.exit(1);
  }
}

updateArtworksTable();

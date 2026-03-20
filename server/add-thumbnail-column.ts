import { db } from './db';
import { sql } from 'drizzle-orm';

async function addThumbnailColumn() {
  try {
    console.log('Adding thumbnail_url column to artworks table...');
    
    await db.execute(sql`
      ALTER TABLE artworks 
      ADD COLUMN IF NOT EXISTS thumbnail_url TEXT AFTER image_url
    `);

    console.log('✓ Thumbnail column added successfully!');
  } catch (error) {
    console.error('Error adding thumbnail column:', error);
  } finally {
    process.exit(0);
  }
}

addThumbnailColumn();

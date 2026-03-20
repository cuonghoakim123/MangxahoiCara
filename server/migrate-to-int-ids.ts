import 'dotenv/config';
import { db } from './db';
import { sql } from 'drizzle-orm';

async function migrateToIntIds() {
  console.log('Starting migration to integer IDs...');

  try {
    // Step 1: Create new tables with integer IDs
    console.log('Creating new tables...');
    
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS artworks_new (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        artist VARCHAR(255) NOT NULL,
        description TEXT,
        image_url TEXT NOT NULL,
        thumbnail_url TEXT,
        media_type VARCHAR(50) NOT NULL DEFAULT 'image',
        likes INT NOT NULL DEFAULT 0,
        views INT NOT NULL DEFAULT 0,
        status VARCHAR(50) NOT NULL DEFAULT 'published',
        scheduled_at TIMESTAMP NULL,
        user_id VARCHAR(36),
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS comments_new (
        id INT AUTO_INCREMENT PRIMARY KEY,
        artwork_id INT NOT NULL,
        user_id VARCHAR(36) NOT NULL,
        username VARCHAR(255) NOT NULL,
        content TEXT NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS reposts_new (
        id INT AUTO_INCREMENT PRIMARY KEY,
        artwork_id INT NOT NULL,
        user_id VARCHAR(36) NOT NULL,
        username VARCHAR(255) NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS saved_posts_new (
        id INT AUTO_INCREMENT PRIMARY KEY,
        artwork_id INT NOT NULL,
        user_id VARCHAR(36) NOT NULL,
        username VARCHAR(255) NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Step 2: Copy data from old tables to new tables
    console.log('Copying artworks data...');
    await db.execute(sql`
      INSERT INTO artworks_new (title, artist, description, image_url, thumbnail_url, media_type, likes, views, status, scheduled_at, user_id, created_at, updated_at)
      SELECT title, artist, description, image_url, thumbnail_url, media_type, likes, views, status, scheduled_at, user_id, created_at, updated_at
      FROM artworks
      ORDER BY created_at ASC
    `);

    // Step 3: Drop old tables
    console.log('Dropping old tables...');
    await db.execute(sql`DROP TABLE IF EXISTS comments`);
    await db.execute(sql`DROP TABLE IF EXISTS reposts`);
    await db.execute(sql`DROP TABLE IF EXISTS saved_posts`);
    await db.execute(sql`DROP TABLE IF EXISTS artworks`);

    // Step 4: Rename new tables
    console.log('Renaming new tables...');
    await db.execute(sql`ALTER TABLE artworks_new RENAME TO artworks`);
    await db.execute(sql`ALTER TABLE comments_new RENAME TO comments`);
    await db.execute(sql`ALTER TABLE reposts_new RENAME TO reposts`);
    await db.execute(sql`ALTER TABLE saved_posts_new RENAME TO saved_posts`);

    console.log('Migration completed successfully!');
    console.log('Note: Comments, reposts, and saved posts have been reset.');
  } catch (error) {
    console.error('Migration failed:', error);
    throw error;
  }
}

// Run migration
migrateToIntIds()
  .then(() => {
    console.log('Done!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Error:', error);
    process.exit(1);
  });

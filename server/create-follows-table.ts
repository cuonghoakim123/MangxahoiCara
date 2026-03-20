import { db } from './db';
import { sql } from 'drizzle-orm';

async function createFollowsTable() {
  try {
    console.log('Creating follows table...');
    
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS follows (
        id VARCHAR(36) PRIMARY KEY,
        follower_username VARCHAR(255) NOT NULL,
        following_username VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY unique_follow (follower_username, following_username),
        INDEX idx_follower (follower_username),
        INDEX idx_following (following_username)
      )
    `);

    console.log('Follows table created successfully!');
  } catch (error) {
    console.error('Error creating follows table:', error);
  } finally {
    process.exit(0);
  }
}

createFollowsTable();

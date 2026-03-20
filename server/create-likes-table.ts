import { db } from './db';
import { sql } from 'drizzle-orm';

async function createLikesTable() {
  try {
    console.log('Creating likes table...');
    
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS likes (
        id VARCHAR(36) PRIMARY KEY,
        artwork_id VARCHAR(36) NOT NULL,
        user_id VARCHAR(36) NOT NULL,
        username VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
        UNIQUE KEY unique_user_artwork (user_id, artwork_id),
        INDEX idx_artwork_id (artwork_id),
        INDEX idx_user_id (user_id)
      )
    `);
    
    console.log('✓ Likes table created successfully');
  } catch (error) {
    console.error('Error creating likes table:', error);
    throw error;
  }
}

createLikesTable()
  .then(() => {
    console.log('Migration completed');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Migration failed:', error);
    process.exit(1);
  });

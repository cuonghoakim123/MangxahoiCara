import { db } from './db';
import { sql } from 'drizzle-orm';

async function fixLikesTable() {
  try {
    console.log('Fixing likes table...');
    
    // Drop the existing likes table
    await db.execute(sql`DROP TABLE IF EXISTS likes`);
    console.log('Dropped old likes table');
    
    // Create new likes table with correct schema
    await db.execute(sql`
      CREATE TABLE likes (
        id VARCHAR(36) PRIMARY KEY,
        artwork_id VARCHAR(36) NOT NULL,
        user_id VARCHAR(36) NOT NULL,
        username VARCHAR(255) NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_artwork_id (artwork_id),
        INDEX idx_user_id (user_id)
      )
    `);
    console.log('Created new likes table with INT artwork_id');
    
    console.log('✅ Likes table fixed successfully!');
  } catch (error) {
    console.error('Error fixing likes table:', error);
    throw error;
  }
}

fixLikesTable()
  .then(() => {
    console.log('Done!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Failed:', error);
    process.exit(1);
  });

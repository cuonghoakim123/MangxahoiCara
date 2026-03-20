import 'dotenv/config';
import { db } from './db';
import { sql } from 'drizzle-orm';

async function createCommentsTables() {
  try {
    console.log('Creating comments table...');
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS comments (
        id VARCHAR(36) PRIMARY KEY,
        artwork_id VARCHAR(36) NOT NULL,
        user_id VARCHAR(36) NOT NULL,
        username VARCHAR(255) NOT NULL,
        content TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP NOT NULL,
        INDEX idx_artwork_id (artwork_id),
        INDEX idx_user_id (user_id)
      )
    `);
    console.log('✓ Comments table created');

    console.log('Creating reposts table...');
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS reposts (
        id VARCHAR(36) PRIMARY KEY,
        artwork_id VARCHAR(36) NOT NULL,
        user_id VARCHAR(36) NOT NULL,
        username VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
        INDEX idx_artwork_id (artwork_id),
        INDEX idx_user_id (user_id),
        UNIQUE KEY unique_repost (artwork_id, user_id)
      )
    `);
    console.log('✓ Reposts table created');

    console.log('\n✅ All tables created successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error creating tables:', error);
    process.exit(1);
  }
}

createCommentsTables();

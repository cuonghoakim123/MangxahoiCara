import "dotenv/config";
import { db } from "./db";
import { sql } from "drizzle-orm";

async function createSavedPostsTable() {
  try {
    console.log("Creating saved_posts table...");
    
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS saved_posts (
        id VARCHAR(36) PRIMARY KEY,
        artwork_id VARCHAR(36) NOT NULL,
        user_id VARCHAR(36) NOT NULL,
        username VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
        UNIQUE KEY unique_user_artwork (user_id, artwork_id)
      )
    `);
    
    console.log("✓ saved_posts table created successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error creating saved_posts table:", error);
    process.exit(1);
  }
}

createSavedPostsTable();

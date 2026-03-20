import 'dotenv/config';
import { db } from './db';
import { sql } from 'drizzle-orm';

async function addProfileFields() {
  try {
    console.log('Adding profile fields to admin_users table...');

    // Add bio column
    await db.execute(sql`
      ALTER TABLE admin_users 
      ADD COLUMN IF NOT EXISTS bio TEXT
    `);
    console.log('✓ Added bio column');

    // Add location column
    await db.execute(sql`
      ALTER TABLE admin_users 
      ADD COLUMN IF NOT EXISTS location VARCHAR(255)
    `);
    console.log('✓ Added location column');

    // Add avatar_url column
    await db.execute(sql`
      ALTER TABLE admin_users 
      ADD COLUMN IF NOT EXISTS avatar_url TEXT
    `);
    console.log('✓ Added avatar_url column');

    console.log('✅ Profile fields added successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error adding profile fields:', error);
    process.exit(1);
  }
}

addProfileFields();

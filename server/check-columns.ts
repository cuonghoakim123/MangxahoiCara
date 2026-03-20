import 'dotenv/config';
import { db } from './db';
import { sql } from 'drizzle-orm';

async function checkColumns() {
  try {
    console.log('Checking admin_users table columns...');

    const result = await db.execute(sql`DESCRIBE admin_users`);
    
    console.log('\nColumns in admin_users table:');
    console.log(result);

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkColumns();

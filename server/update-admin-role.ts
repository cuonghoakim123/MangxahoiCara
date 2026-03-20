import 'dotenv/config';
import { db } from './db';
import { sql } from 'drizzle-orm';

async function updateAdminRole() {
  try {
    console.log('Updating admin role for admin@example.com...');

    // Update role to admin for the user with email admin@example.com
    await db.execute(sql`
      UPDATE admin_users 
      SET role = 'admin'
      WHERE email = 'admin@example.com'
    `);

    console.log('✅ Admin role updated successfully!');
    
    // Verify the update
    const result = await db.execute(sql`
      SELECT id, email, display_name, role 
      FROM admin_users 
      WHERE email = 'admin@example.com'
    `);
    
    console.log('Updated user:', result);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error updating admin role:', error);
    process.exit(1);
  }
}

updateAdminRole();

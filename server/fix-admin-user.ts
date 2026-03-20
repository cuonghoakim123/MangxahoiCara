import 'dotenv/config';
import { db } from './db';
import { users, adminUsers } from '../shared/schema';
import { eq, sql } from 'drizzle-orm';

async function fixAdminUser() {
  try {
    console.log('🔧 Fixing admin user UUID mismatch...');

    // Find admin user in users table
    const [user] = await db.select().from(users).where(eq(users.username, 'admin')).limit(1);
    
    if (!user) {
      console.log('❌ Admin user not found in users table');
      process.exit(1);
    }

    console.log('✅ Found admin user with ID:', user.id);

    // Check if admin_users entry exists with this firebaseUid
    const [adminUser] = await db.select().from(adminUsers).where(eq(adminUsers.firebaseUid, user.id)).limit(1);
    
    if (adminUser) {
      console.log('✅ Admin user already has correct firebaseUid:', adminUser.firebaseUid);
      console.log('✅ Admin role:', adminUser.role);
      
      if (adminUser.role !== 'admin') {
        console.log('⚠️  Updating role to admin...');
        await db.update(adminUsers)
          .set({ role: 'admin' })
          .where(eq(adminUsers.firebaseUid, user.id));
        console.log('✅ Role updated to admin');
      }
    } else {
      console.log('⚠️  Admin user entry not found in admin_users table');
      console.log('🔧 Creating admin_users entry...');
      
      // Create admin_users entry with correct firebaseUid
      await db.insert(adminUsers).values({
        firebaseUid: user.id,
        email: 'admin@cara.com',
        displayName: 'Administrator',
        role: 'admin',
        status: 'active',
      });
      
      console.log('✅ Admin user entry created');
    }

    console.log('');
    console.log('=================================');
    console.log('✅ Admin user fixed successfully!');
    console.log('=================================');
    console.log('Username: admin');
    console.log('Password: admin123');
    console.log('Role: admin');
    console.log('=================================');
    console.log('');
    console.log('You can now login at: http://localhost:5000/login');

  } catch (error) {
    console.error('❌ Error fixing admin user:', error);
    process.exit(1);
  } finally {
    process.exit(0);
  }
}

fixAdminUser();

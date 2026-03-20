import 'dotenv/config';
import { db } from './db';
import { users, adminUsers } from '../shared/schema';

async function checkUsers() {
  try {
    console.log('Checking users in database...\n');

    // Get all users
    const allUsers = await db.select().from(users).limit(10);

    console.log('Users table:');
    allUsers.forEach(user => {
      console.log(`- ID: ${user.id}, Username: ${user.username}`);
    });

    // Get all admin users
    const allAdminUsers = await db.select().from(adminUsers).limit(10);

    console.log('\nAdmin Users table:');
    allAdminUsers.forEach(user => {
      console.log(`- ID: ${user.id}, Firebase UID: ${user.firebaseUid}, Display Name: ${user.displayName}, Email: ${user.email}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkUsers();
  
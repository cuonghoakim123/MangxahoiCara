import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { db } from './db';
import { users, adminUsers } from '../shared/schema';
import { eq } from 'drizzle-orm';

async function resetAdmin() {
  try {
    console.log('Resetting admin account...');

    const username = 'admin';
    const password = 'admin123';
    const email = 'admin@cara.com';
    const displayName = 'Administrator';

    // Xóa admin cũ nếu có
    const existingUser = await db.select().from(users).where(eq(users.username, username)).limit(1);
    
    if (existingUser.length > 0) {
      console.log('Deleting old admin...');
      await db.delete(adminUsers).where(eq(adminUsers.firebaseUid, existingUser[0].id));
      await db.delete(users).where(eq(users.id, existingUser[0].id));
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Tạo user mới
    const result = await db.insert(users).values({
      username,
      password: hashedPassword,
    });

    const userId = result[0].insertId.toString();

    console.log('✅ User created with ID:', userId);

    // Tạo admin profile
    await db.insert(adminUsers).values({
      firebaseUid: userId,
      email,
      displayName,
      role: 'admin',
      status: 'active',
    });

    console.log('✅ Admin account reset successfully!');
    console.log('');
    console.log('=================================');
    console.log('Admin Login Credentials:');
    console.log('=================================');
    console.log('Username:', username);
    console.log('Password:', password);
    console.log('Email:', email);
    console.log('=================================');
    console.log('');
    console.log('You can now login at: http://localhost:5000/login');

  } catch (error) {
    console.error('❌ Error resetting admin:', error);
    process.exit(1);
  } finally {
    process.exit(0);
  }
}

resetAdmin();

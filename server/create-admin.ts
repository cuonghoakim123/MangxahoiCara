import 'dotenv/config';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { db } from './db';
import { users, adminUsers } from '../shared/schema';
import { eq } from 'drizzle-orm';

async function createAdmin() {
  try {
    console.log('Creating admin account...');

    const username = 'admin';
    const password = 'admin123'; // Đổi password này sau khi đăng nhập lần đầu
    const email = 'admin@cara.com';
    const displayName = 'Administrator';

    // Kiểm tra xem admin đã tồn tại chưa
    const existingUser = await db.select().from(users).where(eq(users.username, username)).limit(1);
    
    if (existingUser.length > 0) {
      console.log('❌ Admin account already exists!');
      console.log('Username:', username);
      console.log('Use this account to login.');
      process.exit(0);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Tạo user với UUID
    const userId = crypto.randomUUID();
    await db.insert(users).values({
      id: userId,
      username,
      password: hashedPassword,
    });

    console.log('✅ User created with ID:', userId);

    // Tạo admin profile với cùng firebaseUid
    await db.insert(adminUsers).values({
      firebaseUid: userId,
      email,
      displayName,
      role: 'admin',
      status: 'active',
    });

    console.log('✅ Admin account created successfully!');
    console.log('');
    console.log('=================================');
    console.log('Admin Login Credentials:');
    console.log('=================================');
    console.log('Username:', username);
    console.log('Password:', password);
    console.log('Email:', email);
    console.log('=================================');
    console.log('');
    console.log('⚠️  IMPORTANT: Change the password after first login!');
    console.log('');
    console.log('You can now login at: http://localhost:5000/login');

  } catch (error) {
    console.error('❌ Error creating admin:', error);
    process.exit(1);
  } finally {
    process.exit(0);
  }
}

createAdmin();

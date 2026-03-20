import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from './db';
import { users, adminUsers } from '../shared/schema';
import { eq } from 'drizzle-orm';
import crypto from 'crypto';

// Extend session type
declare module 'express-session' {
  interface SessionData {
    userId: string;
    username: string;
  }
}

const JWT_SECRET = process.env.JWT_SECRET || 'cara-clone-jwt-secret-change-in-production';

// Generate unique ID
function generateUniqueId(): string {
  return crypto.randomUUID();
}

// Register new user
export async function register(req: Request, res: Response) {
  try {
    const { username, password, email, displayName, role, status } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    // Check if user exists
    const existingUser = await db.select().from(users).where(eq(users.username, username)).limit(1);
    if (existingUser.length > 0) {
      return res.status(400).json({ error: 'Username already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user with UUID
    const userId = generateUniqueId();
    await db.insert(users).values({
      id: userId,
      username,
      password: hashedPassword,
    });

    // Determine role and status - normalize to lowercase and set defaults
    const userRole = role ? role.toLowerCase() : 'user';
    const userStatus = status ? status.toLowerCase() : 'active';

    // Create admin user profile - always create it to store role and status
    const userEmail = email || `${username}@local.com`;
    await db.insert(adminUsers).values({
      firebaseUid: userId,
      email: userEmail,
      displayName: displayName || username,
      role: userRole,
      status: userStatus,
    });

    console.log('✅ User registered:', {
      username,
      email: userEmail,
      role: userRole,
      status: userStatus,
      displayName: displayName || username
    });

    // Generate JWT token
    const token = jwt.sign(
      { userId, username },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      token,
      user: {
        id: userId,
        username,
        email: userEmail,
        displayName: displayName || username,
        role: userRole,
        status: userStatus,
      },
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Registration failed' });
  }
}

// Login user
export async function login(req: Request, res: Response) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    // Find user
    const userResult = await db.select().from(users).where(eq(users.username, username)).limit(1);
    
    if (userResult.length === 0) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const user = userResult[0];

    // Verify password
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    // Get admin user profile to get role and status
    const adminUserResult = await db.select().from(adminUsers)
      .where(eq(adminUsers.firebaseUid, user.id))
      .limit(1);

    const adminUser = adminUserResult.length > 0 ? adminUserResult[0] : null;
    const userRole = adminUser?.role || 'user';
    const userStatus = adminUser?.status || 'active';

    // Check if user is inactive
    if (userStatus === 'inactive') {
      console.log('❌ Login blocked - User is inactive:', username);
      return res.status(403).json({ error: 'Your account has been deactivated. Please contact administrator.' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, username: user.username },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    console.log('✅ Login successful:', {
      username: user.username,
      role: userRole,
      status: userStatus,
      hasAdminProfile: !!adminUser
    });

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        username: user.username,
        email: adminUser?.email,
        displayName: adminUser?.displayName,
        role: userRole,
        status: userStatus,
        avatarUrl: adminUser?.avatarUrl || null,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
}

// Logout user
export async function logout(req: Request, res: Response) {
  // With JWT, logout is handled client-side by removing the token
  res.json({ success: true });
}

// Get current user from JWT token
export async function getCurrentUser(req: Request, res: Response) {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string; username: string };

    const [user] = await db.select().from(users)
      .where(eq(users.id, decoded.userId))
      .limit(1);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const [adminUser] = await db.select().from(adminUsers)
      .where(eq(adminUsers.firebaseUid, user.id))
      .limit(1);

    // Check if user is inactive
    if (adminUser?.status === 'inactive') {
      return res.status(403).json({ error: 'Your account has been deactivated' });
    }

    res.json({
      id: user.id,
      username: user.username,
      email: adminUser?.email,
      displayName: adminUser?.displayName,
      role: adminUser?.role || 'user',
      status: adminUser?.status || 'active',
      avatarUrl: adminUser?.avatarUrl || null,
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}

// Middleware to check authentication
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  
  console.log('requireAuth - Headers:', req.headers.authorization ? 'Present' : 'Missing');
  console.log('requireAuth - Token:', token ? 'Present' : 'Missing');
  
  if (!token) {
    console.log('requireAuth - No token, returning 401');
    return res.status(401).json({ error: 'Authentication required' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string; username: string };
    console.log('requireAuth - Token valid for user:', decoded.username);
    
    // Store in both req.user and req.session for compatibility
    (req as any).user = decoded;
    req.session.userId = decoded.userId;
    req.session.username = decoded.username;
    
    next();
  } catch (error) {
    console.log('requireAuth - Token invalid:', error);
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

// Middleware to check admin role
export async function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string; username: string };
    
    // Get user's role from adminUsers table
    const [adminUser] = await db.select().from(adminUsers)
      .where(eq(adminUsers.firebaseUid, decoded.userId))
      .limit(1);

    if (!adminUser || adminUser.role !== 'admin') {
      console.log('requireAdmin - Access denied for user:', decoded.username, 'role:', adminUser?.role);
      return res.status(403).json({ error: 'Admin access required' });
    }

    console.log('requireAdmin - Access granted for admin:', decoded.username);
    
    // Store in both req.user and req.session for compatibility
    (req as any).user = decoded;
    req.session.userId = decoded.userId;
    req.session.username = decoded.username;
    
    next();
  } catch (error) {
    console.log('requireAdmin - Token invalid:', error);
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

// Middleware to optionally parse token but don't require it
export function optionalAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  
  if (!token) {
    // No token, continue without user info
    next();
    return;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string; username: string };
    
    // Store in both req.user and req.session for compatibility
    (req as any).user = decoded;
    req.session.userId = decoded.userId;
    req.session.username = decoded.username;
    
    console.log('optionalAuth - User authenticated:', decoded.username);
    next();
  } catch (error) {
    // Invalid token, continue without user info
    console.log('optionalAuth - Invalid token, continuing without auth');
    next();
  }
}

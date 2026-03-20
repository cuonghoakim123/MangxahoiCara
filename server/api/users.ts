import { Request, Response } from 'express';
import { db } from '../db';
import { users, artworks, follows, adminUsers } from '../../shared/schema';
import { eq, desc, sql, and } from 'drizzle-orm';

// Get user profile by username
export async function getUserProfile(req: Request, res: Response) {
  try {
    const username = req.params.username as string;
    const currentUser = req.session.username;

    // Try to get user data from users table
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.username, username))
      .limit(1);

    // Get user's artworks (match by artist name, case-insensitive)
    const userArtworks = await db
      .select()
      .from(artworks)
      .where(sql`LOWER(${artworks.artist}) = LOWER(${username})`)
      .orderBy(desc(artworks.createdAt));

    // If no user found in users table but artworks exist, create a profile from artworks
    if (!user && userArtworks.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Get followers count
    const followersResult = await db
      .select({ count: sql<number>`COUNT(*)` })
      .from(follows)
      .where(eq(follows.followingUsername, username));
    const followersCount = Number(followersResult[0]?.count || 0);

    // Get following count
    const followingResult = await db
      .select({ count: sql<number>`COUNT(*)` })
      .from(follows)
      .where(eq(follows.followerUsername, username));
    const followingCount = Number(followingResult[0]?.count || 0);

    // Check if current user is following this profile
    let isFollowing = false;
    if (currentUser) {
      const followCheck = await db
        .select()
        .from(follows)
        .where(
          and(
            eq(follows.followerUsername, currentUser),
            eq(follows.followingUsername, username)
          )
        )
        .limit(1);
      isFollowing = followCheck.length > 0;
    }

    // Get admin user profile for additional info
    let adminUser = null;
    if (user) {
      const [adminUserData] = await db
        .select()
        .from(adminUsers)
        .where(eq(adminUsers.firebaseUid, user.id))
        .limit(1);
      adminUser = adminUserData;
    }

    // Return profile data
    const profile = {
      username: user?.username || username,
      displayName: adminUser?.displayName || user?.username || username,
      bio: adminUser?.bio || null,
      location: adminUser?.location || null,
      avatarUrl: adminUser?.avatarUrl || null,
      followingCount,
      followersCount,
      isFollowing,
      artworks: userArtworks,
    };

    res.json(profile);
  } catch (error) {
    console.error('Error getting user profile:', error);
    res.status(500).json({ error: 'Failed to get user profile' });
  }
}

// Follow a user
export async function followUser(req: Request, res: Response) {
  try {
    const username = req.params.username as string;
    const currentUser = req.session.username;

    if (!currentUser) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    if (currentUser === username) {
      return res.status(400).json({ error: 'Cannot follow yourself' });
    }

    // Check if already following
    const existing = await db
      .select()
      .from(follows)
      .where(
        and(
          eq(follows.followerUsername, currentUser),
          eq(follows.followingUsername, username)
        )
      )
      .limit(1);

    if (existing.length > 0) {
      return res.status(400).json({ error: 'Already following' });
    }

    // Create follow relationship
    await db.insert(follows).values({
      followerUsername: currentUser,
      followingUsername: username,
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Error following user:', error);
    res.status(500).json({ error: 'Failed to follow user' });
  }
}

// Unfollow a user
export async function unfollowUser(req: Request, res: Response) {
  try {
    const username = req.params.username as string;
    const currentUser = req.session.username;

    if (!currentUser) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    // Delete follow relationship
    await db
      .delete(follows)
      .where(
        and(
          eq(follows.followerUsername, currentUser),
          eq(follows.followingUsername, username)
        )
      );

    res.json({ success: true });
  } catch (error) {
    console.error('Error unfollowing user:', error);
    res.status(500).json({ error: 'Failed to unfollow user' });
  }
}

// Update user profile
export async function updateUserProfile(req: Request, res: Response) {
  try {
    const username = req.params.username as string;
    const currentUser = (req as any).user?.username; // Get from JWT token

    console.log('=== UPDATE PROFILE DEBUG ===');
    console.log('Username:', username);
    console.log('Current user:', currentUser);
    console.log('Request body:', req.body);

    if (!currentUser) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    if (currentUser !== username) {
      return res.status(403).json({ error: 'Not authorized to update this profile' });
    }

    const { displayName, username: newUsername, bio, location, avatarUrl } = req.body;

    // Validate new username if it's being changed
    if (newUsername && newUsername !== username) {
      // Check username format
      const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
      if (!usernameRegex.test(newUsername)) {
        return res.status(400).json({ 
          error: 'Username must be 3-20 characters and contain only letters, numbers, and underscores' 
        });
      }

      // Check if username is already taken
      const [existingUser] = await db
        .select()
        .from(users)
        .where(eq(users.username, newUsername))
        .limit(1);

      if (existingUser) {
        return res.status(400).json({ error: 'Username is already taken' });
      }
    }

    // Get user from users table
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.username, username))
      .limit(1);

    console.log('User found:', user);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Update username in users table if changed
    if (newUsername && newUsername !== username) {
      await db.execute(sql`
        UPDATE users 
        SET username = ${newUsername}
        WHERE username = ${username}
      `);

      // Note: JWT token will need to be refreshed client-side for new username
      // No session to update since we're using JWT

      // Update follows table
      await db.execute(sql`
        UPDATE follows 
        SET follower_username = ${newUsername}
        WHERE follower_username = ${username}
      `);

      await db.execute(sql`
        UPDATE follows 
        SET following_username = ${newUsername}
        WHERE following_username = ${username}
      `);

      // Update artworks artist field
      await db.execute(sql`
        UPDATE artworks 
        SET artist = ${newUsername}
        WHERE LOWER(artist) = LOWER(${username})
      `);

      console.log('Username updated from', username, 'to', newUsername);
    }

    // Update adminUsers table with profile info
    const [adminUser] = await db
      .select()
      .from(adminUsers)
      .where(eq(adminUsers.firebaseUid, user.id))
      .limit(1);

    console.log('Admin user found:', adminUser);

    const finalUsername = newUsername || username;

    if (adminUser) {
      // Update existing admin user using raw SQL to ensure column names are correct
      const result = await db.execute(sql`
        UPDATE admin_users 
        SET 
          display_name = ${displayName || adminUser.displayName},
          bio = ${bio || null},
          location = ${location || null},
          avatar_url = ${avatarUrl || null},
          updated_at = NOW()
        WHERE firebase_uid = ${user.id}
      `);
      
      console.log('Update result:', result);
      console.log('Updated with values:', {
        displayName: displayName || adminUser.displayName,
        bio: bio || null,
        location: location || null,
        avatarUrl: avatarUrl || null,
        firebaseUid: user.id
      });

      // Verify the update by fetching again
      const [updatedUser] = await db
        .select()
        .from(adminUsers)
        .where(eq(adminUsers.firebaseUid, user.id))
        .limit(1);
      
      console.log('User after update:', updatedUser);
    } else {
      // Create admin user if doesn't exist
      console.log('Creating new admin user for firebase_uid:', user.id);
      
      await db.execute(sql`
        INSERT INTO admin_users (id, firebase_uid, email, display_name, bio, location, avatar_url, role, status)
        VALUES (
          ${crypto.randomUUID()},
          ${user.id},
          ${finalUsername + '@local.com'},
          ${displayName || finalUsername},
          ${bio || null},
          ${location || null},
          ${avatarUrl || null},
          'user',
          'active'
        )
      `);
      
      console.log('Admin user created successfully');
    }

    res.json({ 
      success: true,
      message: 'Profile updated successfully',
      profile: {
        username: finalUsername,
        displayName: displayName || finalUsername,
        bio,
        location,
        avatarUrl
      }
    });
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
}

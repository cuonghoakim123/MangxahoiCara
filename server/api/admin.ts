import { Request, Response } from 'express';
import { db } from '../db';
import { users, adminUsers, artworks, blogPosts, jobListings } from '../../shared/schema';
import { eq, desc, count } from 'drizzle-orm';

function generateRandomArtworkId(): string {
  return Math.floor(1000000000 + Math.random() * 9000000000).toString();
}

async function generateUniqueArtworkId(): Promise<string> {
  let artworkId = generateRandomArtworkId();

  while (true) {
    const [existingArtwork] = await db
      .select({ id: artworks.id })
      .from(artworks)
      .where(eq(artworks.id, artworkId))
      .limit(1);

    if (!existingArtwork) {
      return artworkId;
    }

    artworkId = generateRandomArtworkId();
  }
}

// Extend session type
declare module 'express-session' {
  interface SessionData {
    userId: string;
    username: string;
  }
}

// Get dashboard stats
export async function getDashboardStats(req: Request, res: Response) {
  try {
    // Get counts by selecting all and counting in JS (more reliable)
    const allUsers = await db.select().from(adminUsers);
    const allArtworks = await db.select().from(artworks);
    const allBlogPosts = await db.select().from(blogPosts);
    const allJobs = await db.select().from(jobListings);

    const stats = {
      users: allUsers.length,
      artworks: allArtworks.length,
      blogPosts: allBlogPosts.length,
      jobs: allJobs.length,
    };

    console.log('Stats response:', stats);

    res.json(stats);
  } catch (error) {
    console.error('Error getting stats:', error);
    res.status(500).json({ error: 'Failed to get stats' });
  }
}

// Get all users
export async function getAllUsers(req: Request, res: Response) {
  try {
    const allUsers = await db.select().from(adminUsers).orderBy(desc(adminUsers.createdAt));
    res.json(allUsers);
  } catch (error) {
    console.error('Error getting users:', error);
    res.status(500).json({ error: 'Failed to get users' });
  }
}

// Get all artworks
export async function getAllArtworks(req: Request, res: Response) {
  try {
    // Disable caching
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    
    const allArtworks = await db.select().from(artworks).orderBy(desc(artworks.createdAt));
    console.log('Fetched artworks from DB:', allArtworks.length);
    console.log('Video artworks:', allArtworks.filter(a => a.mediaType === 'video').length);
    res.json(allArtworks);
  } catch (error) {
    console.error('Error getting artworks:', error);
    res.status(500).json({ error: 'Failed to get artworks' });
  }
}

// Create artwork
export async function createArtwork(req: Request, res: Response) {
  try {
    const { title, artist, description, imageUrl, thumbnailUrl, mediaType, status, scheduledAt, customCreatedAt } = req.body;
    
    // Validation
    if (!title || !imageUrl) {
      console.error('Missing required fields:', { title, imageUrl });
      return res.status(400).json({ error: 'Title and image URL are required' });
    }
    
    // Get current UTC time
    const now = new Date();
    const utcNow = new Date(now.getTime() - (now.getTimezoneOffset() * 60000));
    
    // Use artist from request body (sent from frontend with logged in user's username)
    const artworkArtist = artist || req.session.username || 'Anonymous';
    
    console.log('=== Creating Artwork ===');
    console.log('Title:', title);
    console.log('Artist from body:', artist);
    console.log('Username from session:', req.session.username);
    console.log('Final artist:', artworkArtist);
    console.log('Media Type:', mediaType);
    console.log('Image URL:', imageUrl);
    console.log('Thumbnail URL:', thumbnailUrl);
    console.log('Status:', status);
    console.log('Description:', description);
    console.log('=======================');
    
    const artworkData: any = {
      id: await generateUniqueArtworkId(),
      title,
      artist: artworkArtist,
      description: description || null,
      imageUrl,
      thumbnailUrl: thumbnailUrl || null,
      mediaType: mediaType || 'image',
      status: status || 'published',
      scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
      userId: req.session.userId,
      // Use UTC time or custom time
      createdAt: customCreatedAt ? new Date(customCreatedAt) : utcNow,
    };
    
    console.log('Inserting artwork data:', artworkData);
    
    const result = await db.insert(artworks).values(artworkData);
    
    console.log('Artwork created successfully with ID:', artworkData.id);

    res.json({ success: true, id: artworkData.id });
  } catch (error) {
    console.error('Error creating artwork:', error);
    console.error('Error details:', error instanceof Error ? error.message : 'Unknown error');
    res.status(500).json({ 
      error: 'Failed to create artwork',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}

// Update artwork
export async function updateArtwork(req: Request, res: Response) {
  try {
    const id = req.params.id as string;
    const { title, artist, description, imageUrl, thumbnailUrl, mediaType, status, scheduledAt, customCreatedAt } = req.body;

    const updateData: any = { 
      title, 
      artist, 
      description, 
      imageUrl,
      thumbnailUrl: thumbnailUrl || null,
      mediaType: mediaType || 'image',
      status: status || 'published',
      scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
    };

    // If customCreatedAt is provided, update createdAt
    if (customCreatedAt) {
      updateData.createdAt = new Date(customCreatedAt);
    }

    await db.update(artworks)
      .set(updateData)
      .where(eq(artworks.id, id));

    res.json({ success: true });
  } catch (error) {
    console.error('Error updating artwork:', error);
    res.status(500).json({ error: 'Failed to update artwork' });
  }
}

// Delete artwork
export async function deleteArtwork(req: Request, res: Response) {
  try {
    const id = req.params.id as string;
    await db.delete(artworks).where(eq(artworks.id, id));
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting artwork:', error);
    res.status(500).json({ error: 'Failed to delete artwork' });
  }
}

// Update user
export async function updateUser(req: Request, res: Response) {
  try {
    const id = req.params.id as string;
    const { displayName, email, role, status } = req.body;

    await db.update(adminUsers)
      .set({ displayName, email, role, status })
      .where(eq(adminUsers.id, id));

    res.json({ success: true });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ error: 'Failed to update user' });
  }
}

// Delete user
export async function deleteUser(req: Request, res: Response) {
  try {
    const id = req.params.id as string;
    
    // Get firebase_uid to delete from users table
    const [adminUser] = await db.select().from(adminUsers).where(eq(adminUsers.id, id)).limit(1);
    
    if (adminUser) {
      await db.delete(users).where(eq(users.id, adminUser.firebaseUid));
      await db.delete(adminUsers).where(eq(adminUsers.id, id));
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
}

// Get all blog posts
export async function getAllBlogPosts(req: Request, res: Response) {
  try {
    const posts = await db.select().from(blogPosts).orderBy(desc(blogPosts.createdAt));
    res.json(posts);
  } catch (error) {
    console.error('Error getting blog posts:', error);
    res.status(500).json({ error: 'Failed to get blog posts' });
  }
}

// Get all jobs
export async function getAllJobs(req: Request, res: Response) {
  try {
    const jobs = await db.select().from(jobListings).orderBy(desc(jobListings.createdAt));
    res.json(jobs);
  } catch (error) {
    console.error('Error getting jobs:', error);
    res.status(500).json({ error: 'Failed to get jobs' });
  }
}

// Get recent activity
export async function getRecentActivity(req: Request, res: Response) {
  try {
    // Get recent users
    const recentUsers = await db.select().from(adminUsers).orderBy(desc(adminUsers.createdAt)).limit(5);
    const userActivity = recentUsers.map(u => ({
      type: 'user',
      action: 'New user registered',
      user: u.email,
      time: u.createdAt,
    }));

    // Get recent artworks
    const recentArtworks = await db.select().from(artworks).orderBy(desc(artworks.createdAt)).limit(5);
    const artworkActivity = recentArtworks.map(a => ({
      type: 'artwork',
      action: 'Artwork uploaded',
      user: a.artist,
      time: a.createdAt,
    }));

    // Combine and sort
    const activity = [...userActivity, ...artworkActivity]
      .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())
      .slice(0, 10);

    res.json(activity);
  } catch (error) {
    console.error('Error getting activity:', error);
    res.status(500).json({ error: 'Failed to get activity' });
  }
}

// Create blog post
export async function createBlogPost(req: Request, res: Response) {
  try {
    const { title, slug, content, excerpt, coverImage, status, customCreatedAt } = req.body;
    
    const now = new Date();
    const createdAt = customCreatedAt ? new Date(customCreatedAt) : now;
    
    const result = await db.insert(blogPosts).values({
      title,
      slug,
      content,
      excerpt,
      coverImage,
      status,
      authorId: req.session.userId,
      publishedAt: status === 'published' ? createdAt : null,
      createdAt,
    });

    res.json({ success: true, id: result[0].insertId });
  } catch (error) {
    console.error('Error creating blog post:', error);
    res.status(500).json({ error: 'Failed to create blog post' });
  }
}

// Update blog post
export async function updateBlogPost(req: Request, res: Response) {
  try {
    const id = req.params.id as string;
    const { title, content, excerpt, coverImage, status, customCreatedAt } = req.body;

    const updateData: any = { 
      title, 
      content, 
      excerpt, 
      coverImage, 
      status,
      publishedAt: status === 'published' ? new Date() : null,
    };

    // If customCreatedAt is provided, update createdAt
    if (customCreatedAt) {
      updateData.createdAt = new Date(customCreatedAt);
      if (status === 'published') {
        updateData.publishedAt = new Date(customCreatedAt);
      }
    }

    await db.update(blogPosts)
      .set(updateData)
      .where(eq(blogPosts.id, id));

    res.json({ success: true });
  } catch (error) {
    console.error('Error updating blog post:', error);
    res.status(500).json({ error: 'Failed to update blog post' });
  }
}

// Delete blog post
export async function deleteBlogPost(req: Request, res: Response) {
  try {
    const id = req.params.id as string;
    await db.delete(blogPosts).where(eq(blogPosts.id, id));
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting blog post:', error);
    res.status(500).json({ error: 'Failed to delete blog post' });
  }
}

// Create job listing
export async function createJobListing(req: Request, res: Response) {
  try {
    const { title, company, location, type, description, requirements, salary, applyUrl, status } = req.body;
    
    const result = await db.insert(jobListings).values({
      title,
      company,
      location,
      type,
      description,
      requirements,
      salary,
      applyUrl,
      status,
      postedBy: req.session.userId,
    });

    res.json({ success: true, id: result[0].insertId });
  } catch (error) {
    console.error('Error creating job listing:', error);
    res.status(500).json({ error: 'Failed to create job listing' });
  }
}

// Update job listing
export async function updateJobListing(req: Request, res: Response) {
  try {
    const id = req.params.id as string;
    const { title, company, location, type, description, requirements, salary, applyUrl, status } = req.body;

    await db.update(jobListings)
      .set({ title, company, location, type, description, requirements, salary, applyUrl, status })
      .where(eq(jobListings.id, id));

    res.json({ success: true });
  } catch (error) {
    console.error('Error updating job listing:', error);
    res.status(500).json({ error: 'Failed to update job listing' });
  }
}

// Delete job listing
export async function deleteJobListing(req: Request, res: Response) {
  try {
    const id = req.params.id as string;
    await db.delete(jobListings).where(eq(jobListings.id, id));
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting job listing:', error);
    res.status(500).json({ error: 'Failed to delete job listing' });
  }
}

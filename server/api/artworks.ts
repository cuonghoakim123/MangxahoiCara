import { Request, Response } from 'express';
import { db } from '../db';
import { artworks, comments, reposts, savedPosts, users, adminUsers, likes } from '../../shared/schema';
import { eq, desc, and, sql } from 'drizzle-orm';

function generateRandomId(): string {
  return crypto.randomUUID();
}

// Helper function to parse artwork ID
function parseArtworkId(id: string | string[]): string {
  const idStr = Array.isArray(id) ? id[0] : id;
  if (!idStr || typeof idStr !== 'string') {
    throw new Error('Invalid artwork ID');
  }
  return idStr;
}

// Get all artworks for explore page
export async function getArtworks(req: Request, res: Response) {
  try {
    const allArtworks = await db.select().from(artworks).orderBy(desc(artworks.createdAt));
    const currentUserId = req.session.userId;
    
    console.log('[getArtworks] Current userId from session:', currentUserId);
    console.log('[getArtworks] Session ID:', req.sessionID);
    
    // Get comment counts, repost counts, and artist display names for each artwork
    const artworksWithCounts = await Promise.all(
      allArtworks.map(async (artwork) => {
        const artworkComments = await db.select().from(comments).where(eq(comments.artworkId, artwork.id));
        const artworkReposts = await db.select().from(reposts).where(eq(reposts.artworkId, artwork.id));
        
        // Get artist display name from admin_users table
        let artistDisplayName = artwork.artist;
        let artistAvatarUrl = null;
        
        // Find user by username (case-insensitive)
        const [user] = await db
          .select()
          .from(users)
          .where(sql`LOWER(${users.username}) = LOWER(${artwork.artist})`)
          .limit(1);
        
        if (user) {
          // Get admin user profile
          const [adminUser] = await db
            .select()
            .from(adminUsers)
            .where(eq(adminUsers.firebaseUid, user.id))
            .limit(1);
          
          if (adminUser) {
            artistDisplayName = adminUser.displayName || artwork.artist;
            artistAvatarUrl = adminUser.avatarUrl;
          }
        }
        
        // Check if current user liked this artwork
        let isLiked = false;
        let isSaved = false;
        if (currentUserId) {
          const [existingLike] = await db
            .select()
            .from(likes)
            .where(and(
              eq(likes.artworkId, artwork.id),
              eq(likes.userId, currentUserId)
            ))
            .limit(1);
          isLiked = !!existingLike;

          // Check if saved
          const [existingSave] = await db
            .select()
            .from(savedPosts)
            .where(and(
              eq(savedPosts.artworkId, artwork.id),
              eq(savedPosts.userId, currentUserId)
            ))
            .limit(1);
          isSaved = !!existingSave;
        }
        
        return {
          ...artwork,
          artistDisplayName,
          artistAvatarUrl,
          commentsCount: artworkComments.length,
          repostsCount: artworkReposts.length,
          isLiked,
          isSaved,
        };
      })
    );
    
    res.json(artworksWithCounts);
  } catch (error) {
    console.error('Error getting artworks:', error);
    res.status(500).json({ error: 'Failed to get artworks' });
  }
}

// Like artwork
export async function likeArtwork(req: Request, res: Response) {
  try {
    const id = parseArtworkId(req.params.id);
    
    // Check if user is logged in
    if (!req.session.userId) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    
    // Check if already liked
    const [existingLike] = await db
      .select()
      .from(likes)
      .where(and(
        eq(likes.artworkId, id),
        eq(likes.userId, req.session.userId)
      ))
      .limit(1);
    
    if (existingLike) {
      return res.json({ success: true, message: 'Already liked' });
    }
    
    // Get current artwork
    const [artwork] = await db.select().from(artworks).where(eq(artworks.id, id)).limit(1);
    
    if (!artwork) {
      return res.status(404).json({ error: 'Artwork not found' });
    }

    // Add to likes table
    await db.insert(likes).values({
      id: generateRandomId(),
      artworkId: id,
      userId: req.session.userId,
      username: req.session.username || 'Anonymous',
    });

    // Increment likes count
    await db.update(artworks)
      .set({ likes: artwork.likes + 1 })
      .where(eq(artworks.id, id));

    res.json({ success: true, likes: artwork.likes + 1, isLiked: true });
  } catch (error) {
    console.error('Error liking artwork:', error);
    res.status(500).json({ error: 'Failed to like artwork' });
  }
}

// Unlike artwork
export async function unlikeArtwork(req: Request, res: Response) {
  try {
    const id = parseArtworkId(req.params.id);
    
    // Check if user is logged in
    if (!req.session.userId) {
      return res.status(401).json({ error: 'Not authenticated' });
    }
    
    // Check if liked
    const [existingLike] = await db
      .select()
      .from(likes)
      .where(and(
        eq(likes.artworkId, id),
        eq(likes.userId, req.session.userId)
      ))
      .limit(1);
    
    if (!existingLike) {
      return res.json({ success: true, message: 'Not liked yet' });
    }
    
    // Get current artwork
    const [artwork] = await db.select().from(artworks).where(eq(artworks.id, id)).limit(1);
    
    if (!artwork) {
      return res.status(404).json({ error: 'Artwork not found' });
    }

    // Remove from likes table
    await db.delete(likes)
      .where(and(
        eq(likes.artworkId, id),
        eq(likes.userId, req.session.userId)
      ));

    // Decrement likes (don't go below 0)
    const newLikes = Math.max(0, artwork.likes - 1);
    await db.update(artworks)
      .set({ likes: newLikes })
      .where(eq(artworks.id, id));

    res.json({ success: true, likes: newLikes, isLiked: false });
  } catch (error) {
    console.error('Error unliking artwork:', error);
    res.status(500).json({ error: 'Failed to unlike artwork' });
  }
}

// Increment views
export async function incrementViews(req: Request, res: Response) {
  try {
    const id = parseArtworkId(req.params.id);
    
    // Get current artwork
    const [artwork] = await db.select().from(artworks).where(eq(artworks.id, id)).limit(1);
    
    if (!artwork) {
      return res.status(404).json({ error: 'Artwork not found' });
    }

    // Increment views
    await db.update(artworks)
      .set({ views: artwork.views + 1 })
      .where(eq(artworks.id, id));

    res.json({ success: true, views: artwork.views + 1 });
  } catch (error) {
    console.error('Error incrementing views:', error);
    res.status(500).json({ error: 'Failed to increment views' });
  }
}

// Get comments for artwork
export async function getComments(req: Request, res: Response) {
  try {
    const id = parseArtworkId(req.params.id);
    const artworkComments = await db.select().from(comments)
      .where(eq(comments.artworkId, id))
      .orderBy(desc(comments.createdAt));
    
    // Get user avatars for each comment
    const commentsWithAvatars = await Promise.all(
      artworkComments.map(async (comment) => {
        let avatarUrl = null;
        
        // Find user by username
        const [user] = await db
          .select()
          .from(users)
          .where(sql`LOWER(${users.username}) = LOWER(${comment.username})`)
          .limit(1);
        
        if (user) {
          // Get admin user profile for avatar
          const [adminUser] = await db
            .select()
            .from(adminUsers)
            .where(eq(adminUsers.firebaseUid, user.id))
            .limit(1);
          
          if (adminUser?.avatarUrl) {
            avatarUrl = adminUser.avatarUrl;
          }
        }
        
        return {
          ...comment,
          avatarUrl,
        };
      })
    );
    
    res.json(commentsWithAvatars);
  } catch (error) {
    console.error('Error getting comments:', error);
    res.status(500).json({ error: 'Failed to get comments' });
  }
}

// Add comment to artwork
export async function addComment(req: Request, res: Response) {
  try {
    const id = parseArtworkId(req.params.id);
    const { content } = req.body;
    
    // Check if user is logged in
    if (!req.session.userId) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    if (!content || content.trim() === '') {
      return res.status(400).json({ error: 'Comment content is required' });
    }

    // Create comment
    const newComment = {
      id: generateRandomId(),
      artworkId: id,
      userId: req.session.userId,
      username: req.session.username || 'Anonymous',
      content: content.trim(),
    };

    await db.insert(comments).values(newComment);

    // Get updated comment count
    const artworkComments = await db.select().from(comments).where(eq(comments.artworkId, id));
    
    // Get user avatar
    let avatarUrl = null;
    const [user] = await db
      .select()
      .from(users)
      .where(sql`LOWER(${users.username}) = LOWER(${req.session.username})`)
      .limit(1);
    
    if (user) {
      const [adminUser] = await db
        .select()
        .from(adminUsers)
        .where(eq(adminUsers.firebaseUid, user.id))
        .limit(1);
      
      if (adminUser?.avatarUrl) {
        avatarUrl = adminUser.avatarUrl;
      }
    }
    
    res.json({ 
      success: true, 
      comment: { ...newComment, avatarUrl },
      commentsCount: artworkComments.length 
    });
  } catch (error) {
    console.error('Error adding comment:', error);
    res.status(500).json({ error: 'Failed to add comment' });
  }
}

// Repost artwork
export async function repostArtwork(req: Request, res: Response) {
  try {
    const id = parseArtworkId(req.params.id);
    
    // Check if user is logged in
    if (!req.session.userId) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    // Check if already reposted
    const existingRepost = await db.select().from(reposts)
      .where(and(
        eq(reposts.artworkId, id),
        eq(reposts.userId, req.session.userId)
      ))
      .limit(1);

    if (existingRepost.length > 0) {
      return res.status(400).json({ error: 'Already reposted' });
    }

    // Create repost
    const newRepost = {
      id: generateRandomId(),
      artworkId: id,
      userId: req.session.userId,
      username: req.session.username || 'Anonymous',
    };

    await db.insert(reposts).values(newRepost);

    // Get updated repost count
    const artworkReposts = await db.select().from(reposts).where(eq(reposts.artworkId, id));
    
    res.json({ 
      success: true, 
      repostsCount: artworkReposts.length 
    });
  } catch (error) {
    console.error('Error reposting artwork:', error);
    res.status(500).json({ error: 'Failed to repost artwork' });
  }
}

// Unrepost artwork
export async function unrepostArtwork(req: Request, res: Response) {
  try {
    const id = parseArtworkId(req.params.id);
    
    // Check if user is logged in
    if (!req.session.userId) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    // Delete repost
    await db.delete(reposts)
      .where(and(
        eq(reposts.artworkId, id),
        eq(reposts.userId, req.session.userId)
      ));

    // Get updated repost count
    const artworkReposts = await db.select().from(reposts).where(eq(reposts.artworkId, id));
    
    res.json({ 
      success: true, 
      repostsCount: artworkReposts.length 
    });
  } catch (error) {
    console.error('Error unreposting artwork:', error);
    res.status(500).json({ error: 'Failed to unrepost artwork' });
  }
}

// Save artwork
export async function saveArtwork(req: Request, res: Response) {
  try {
    const id = parseArtworkId(req.params.id);
    
    console.log('Save artwork request:', { id, userId: req.session.userId, username: req.session.username });
    
    // Check if user is logged in
    if (!req.session.userId) {
      console.log('User not authenticated');
      return res.status(401).json({ error: 'Not authenticated' });
    }

    // Check if already saved
    const existingSave = await db.select().from(savedPosts)
      .where(and(
        eq(savedPosts.artworkId, id),
        eq(savedPosts.userId, req.session.userId)
      ))
      .limit(1);

    if (existingSave.length > 0) {
      console.log('Already saved');
      return res.status(400).json({ error: 'Already saved' });
    }

    // Create saved post
    const newSave = {
      id: generateRandomId(),
      artworkId: id,
      userId: req.session.userId,
      username: req.session.username || 'Anonymous',
    };

    console.log('Creating saved post:', newSave);
    await db.insert(savedPosts).values(newSave);
    
    console.log('Saved successfully');
    res.json({ 
      success: true,
      message: 'Artwork saved successfully'
    });
  } catch (error) {
    console.error('Error saving artwork:', error);
    res.status(500).json({ error: 'Failed to save artwork' });
  }
}

// Unsave artwork
export async function unsaveArtwork(req: Request, res: Response) {
  try {
    const id = parseArtworkId(req.params.id);
    
    // Check if user is logged in
    if (!req.session.userId) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    // Delete saved post
    await db.delete(savedPosts)
      .where(and(
        eq(savedPosts.artworkId, id),
        eq(savedPosts.userId, req.session.userId)
      ));
    
    res.json({ 
      success: true,
      message: 'Artwork unsaved successfully'
    });
  } catch (error) {
    console.error('Error unsaving artwork:', error);
    res.status(500).json({ error: 'Failed to unsave artwork' });
  }
}

// Get saved artworks for user
export async function getSavedArtworks(req: Request, res: Response) {
  try {
    console.log('Getting saved artworks for user:', req.session.userId);
    
    // Check if user is logged in
    if (!req.session.userId) {
      console.log('User not authenticated');
      return res.status(401).json({ error: 'Not authenticated' });
    }

    // Get all saved posts for user
    const userSavedPosts = await db.select().from(savedPosts)
      .where(eq(savedPosts.userId, req.session.userId))
      .orderBy(desc(savedPosts.createdAt));

    console.log('Found saved posts:', userSavedPosts.length);

    // Get artwork details for each saved post
    const savedArtworks = await Promise.all(
      userSavedPosts.map(async (save) => {
        const [artwork] = await db.select().from(artworks)
          .where(eq(artworks.id, save.artworkId))
          .limit(1);
        
        if (!artwork) return null;

        // Get comment counts and repost counts
        const artworkComments = await db.select().from(comments).where(eq(comments.artworkId, artwork.id));
        const artworkReposts = await db.select().from(reposts).where(eq(reposts.artworkId, artwork.id));
        
        // Get artist display name from admin_users table
        let artistDisplayName = artwork.artist;
        let artistAvatarUrl = null;
        
        // Find user by username (case-insensitive)
        const [user] = await db
          .select()
          .from(users)
          .where(sql`LOWER(${users.username}) = LOWER(${artwork.artist})`)
          .limit(1);
        
        if (user) {
          // Get admin user profile
          const [adminUser] = await db
            .select()
            .from(adminUsers)
            .where(eq(adminUsers.firebaseUid, user.id))
            .limit(1);
          
          if (adminUser) {
            artistDisplayName = adminUser.displayName || artwork.artist;
            artistAvatarUrl = adminUser.avatarUrl;
          }
        }
        
        return {
          ...artwork,
          artistDisplayName,
          artistAvatarUrl,
          commentsCount: artworkComments.length,
          repostsCount: artworkReposts.length,
          savedAt: save.createdAt,
        };
      })
    );

    // Filter out null values (deleted artworks)
    const validSavedArtworks = savedArtworks.filter(artwork => artwork !== null);
    
    console.log('Returning saved artworks:', validSavedArtworks.length);
    res.json(validSavedArtworks);
  } catch (error) {
    console.error('Error getting saved artworks:', error);
    res.status(500).json({ error: 'Failed to get saved artworks' });
  }
}

// Check if artwork is saved by user
export async function checkSaved(req: Request, res: Response) {
  try {
    const id = parseArtworkId(req.params.id);
    
    // Check if user is logged in
    if (!req.session.userId) {
      return res.json({ isSaved: false });
    }

    // Check if saved
    const existingSave = await db.select().from(savedPosts)
      .where(and(
        eq(savedPosts.artworkId, id),
        eq(savedPosts.userId, req.session.userId)
      ))
      .limit(1);

    res.json({ isSaved: existingSave.length > 0 });
  } catch (error) {
    console.error('Error checking saved status:', error);
    res.status(500).json({ error: 'Failed to check saved status' });
  }
}

// Update artwork
export async function updateArtwork(req: Request, res: Response) {
  try {
    const id = parseArtworkId(req.params.id);
    
    // Check if user is logged in
    if (!req.session.userId) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    // Get current artwork
    const [artwork] = await db.select().from(artworks).where(eq(artworks.id, id)).limit(1);
    
    if (!artwork) {
      return res.status(404).json({ error: 'Artwork not found' });
    }

    const normalizedSessionUsername = req.session.username?.toLowerCase();
    const isOwnerByArtist = artwork.artist.toLowerCase() === normalizedSessionUsername;
    const isOwnerByUserId = !!artwork.userId && artwork.userId === req.session.userId;

    const [adminUser] = await db
      .select({ role: adminUsers.role })
      .from(adminUsers)
      .where(eq(adminUsers.firebaseUid, req.session.userId))
      .limit(1);

    const isAdmin = adminUser?.role === 'admin';
    const isOwner = isOwnerByArtist || isOwnerByUserId;
    
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ error: 'Not authorized to edit this artwork' });
    }

    const { title, description, imageUrl, thumbnailUrl, mediaType } = req.body;

    // Update artwork
    const updateData: any = {
      title: title || artwork.title,
      description: description !== undefined ? description : artwork.description,
      imageUrl: imageUrl || artwork.imageUrl,
      thumbnailUrl: thumbnailUrl !== undefined ? thumbnailUrl : artwork.thumbnailUrl,
      mediaType: mediaType || artwork.mediaType,
    };

    await db.update(artworks)
      .set(updateData)
      .where(eq(artworks.id, id));

    res.json({ success: true, message: 'Artwork updated successfully' });
  } catch (error) {
    console.error('Error updating artwork:', error);
    res.status(500).json({ error: 'Failed to update artwork' });
  }
}

// Delete artwork (owner or admin)
export async function deleteArtwork(req: Request, res: Response) {
  try {
    const id = parseArtworkId(req.params.id);

    if (!req.session.userId) {
      return res.status(401).json({ error: 'Not authenticated' });
    }

    const [artwork] = await db.select().from(artworks).where(eq(artworks.id, id)).limit(1);

    if (!artwork) {
      return res.status(404).json({ error: 'Artwork not found' });
    }

    const normalizedSessionUsername = req.session.username?.toLowerCase();
    const isOwnerByArtist = artwork.artist.toLowerCase() === normalizedSessionUsername;
    const isOwnerByUserId = !!artwork.userId && artwork.userId === req.session.userId;

    const [adminUser] = await db
      .select({ role: adminUsers.role })
      .from(adminUsers)
      .where(eq(adminUsers.firebaseUid, req.session.userId))
      .limit(1);

    const isAdmin = adminUser?.role === 'admin';
    const isOwner = isOwnerByArtist || isOwnerByUserId;

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ error: 'Not authorized to delete this artwork' });
    }

    await db.delete(comments).where(eq(comments.artworkId, id));
    await db.delete(reposts).where(eq(reposts.artworkId, id));
    await db.delete(savedPosts).where(eq(savedPosts.artworkId, id));
    await db.delete(likes).where(eq(likes.artworkId, id));
    await db.delete(artworks).where(eq(artworks.id, id));

    res.json({ success: true, message: 'Artwork deleted successfully' });
  } catch (error) {
    console.error('Error deleting artwork:', error);
    res.status(500).json({ error: 'Failed to delete artwork' });
  }
}

import 'dotenv/config';
import { db } from './db';
import { artworks } from '../shared/schema';
import { eq } from 'drizzle-orm';

async function checkVideos() {
  try {
    console.log('Checking videos in database...');
    
    // Get all artworks
    const allArtworks = await db.select().from(artworks);
    console.log(`Total artworks: ${allArtworks.length}`);
    
    // Filter videos
    const videos = allArtworks.filter(a => a.mediaType === 'video');
    console.log(`Total videos: ${videos.length}`);
    
    // Show video details
    videos.forEach((video, index) => {
      console.log(`\n--- Video ${index + 1} ---`);
      console.log('ID:', video.id);
      console.log('Title:', video.title);
      console.log('Artist:', video.artist);
      console.log('Media Type:', video.mediaType);
      console.log('Image URL:', video.imageUrl);
      console.log('Thumbnail URL:', video.thumbnailUrl);
      console.log('Status:', video.status);
      console.log('Created At:', video.createdAt);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('Error checking videos:', error);
    process.exit(1);
  }
}

checkVideos();

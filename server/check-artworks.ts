import 'dotenv/config';
import { db } from './db';
import { artworks } from '../shared/schema';
import { sql, desc } from 'drizzle-orm';

async function checkArtworks() {
  try {
    console.log('Checking artworks in database...\n');

    // Get all artworks
    const allArtworks = await db.select().from(artworks).orderBy(desc(artworks.createdAt)).limit(10);

    console.log('Recent artworks:');
    allArtworks.forEach(artwork => {
      console.log(`- ID: ${artwork.id}, Title: ${artwork.title}, Artist: ${artwork.artist}`);
    });

    // Get unique artists
    const uniqueArtists = await db.execute(sql`
      SELECT artist, COUNT(*) as count
      FROM artworks 
      GROUP BY artist
      ORDER BY count DESC
    `);

    console.log('\nArtists in database:');
    if (uniqueArtists.rows && uniqueArtists.rows.length > 0) {
      uniqueArtists.rows.forEach((row: any) => {
        console.log(`- ${row.artist}: ${row.count} artworks`);
      });
    } else {
      console.log('No artists found');
    }

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkArtworks();

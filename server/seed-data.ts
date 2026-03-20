import 'dotenv/config';
import { db } from './db';
import { users, adminUsers, artworks, blogPosts, jobListings } from '../shared/schema';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';

async function seedData() {
  try {
    console.log('Starting database seeding...');

    // Check if we have enough sample data
    const existingAdminUsers = await db.select().from(adminUsers);
    if (existingAdminUsers.length >= 5) {
      console.log('✅ Database already has enough sample data.');
      process.exit(0);
    }

    console.log(`Found ${existingAdminUsers.length} admin users, adding more...`);

    // Create sample users
    const sampleUsers = [
      { username: 'jane_smith', email: 'jane@example.com', displayName: 'Jane Smith', role: 'artist' },
      { username: 'bob_wilson', email: 'bob@example.com', displayName: 'Bob Wilson', role: 'artist' },
      { username: 'alice_brown', email: 'alice@example.com', displayName: 'Alice Brown', role: 'user' },
      { username: 'mike_johnson', email: 'mike@example.com', displayName: 'Mike Johnson', role: 'user' },
    ];

    for (const user of sampleUsers) {
      const hashedPassword = await bcrypt.hash('password123', 10);
      
      // Insert into users table
      await db.insert(users).values({
        username: user.username,
        password: hashedPassword,
      });

      // Get the inserted user
      const [insertedUser] = await db.select().from(users).where(eq(users.username, user.username)).limit(1);

      // Insert into admin_users table
      await db.insert(adminUsers).values({
        firebaseUid: insertedUser.id,
        email: user.email,
        displayName: user.displayName,
        role: user.role,
        status: 'active',
      });

      console.log(`Created user: ${user.username}`);
    }

    // Add sample artworks
    const sampleArtworks = [
      {
        title: 'Digital Landscape',
        artist: 'John Doe',
        description: 'A beautiful digital landscape painting',
        imageUrl: 'https://picsum.photos/800/600?random=1',
        likes: 245,
        views: 1203,
      },
      {
        title: 'Abstract Portrait',
        artist: 'Jane Smith',
        description: 'Modern abstract portrait',
        imageUrl: 'https://picsum.photos/800/600?random=2',
        likes: 189,
        views: 892,
      },
      {
        title: 'Cyberpunk City',
        artist: 'Alex Chen',
        description: 'Futuristic cyberpunk cityscape',
        imageUrl: 'https://picsum.photos/800/600?random=3',
        likes: 567,
        views: 2341,
      },
      {
        title: 'Nature Study',
        artist: 'Maria Garcia',
        description: 'Detailed nature illustration',
        imageUrl: 'https://picsum.photos/800/600?random=4',
        likes: 423,
        views: 1567,
      },
      {
        title: 'Character Design',
        artist: 'Tom Wilson',
        description: 'Fantasy character concept art',
        imageUrl: 'https://picsum.photos/800/600?random=5',
        likes: 891,
        views: 3245,
      },
    ];

    for (const artwork of sampleArtworks) {
      await db.insert(artworks).values({
        ...artwork,
        status: 'published',
      });
      console.log(`Created artwork: ${artwork.title}`);
    }

    // Add sample blog posts (skip if exists)
    const existingPosts = await db.select().from(blogPosts);
    if (existingPosts.length === 0) {
      const samplePosts = [
        {
          title: 'Welcome to Cara',
          slug: 'welcome-to-cara',
          content: 'Welcome to Cara, the platform for artists to showcase their work and connect with others.',
          excerpt: 'Introduction to Cara platform',
          status: 'published',
        },
        {
          title: 'Digital Art Tips',
          slug: 'digital-art-tips',
          content: 'Here are some essential tips for digital artists to improve their workflow and creativity.',
          excerpt: 'Tips and tricks for digital art',
          status: 'published',
        },
        {
          title: 'Community Guidelines',
          slug: 'community-guidelines',
          content: 'Our community guidelines help maintain a positive and creative environment for all artists.',
          excerpt: 'How to be a good community member',
          status: 'published',
        },
      ];

      for (const post of samplePosts) {
        await db.insert(blogPosts).values({
          ...post,
          publishedAt: new Date(),
        });
        console.log(`Created blog post: ${post.title}`);
      }
    } else {
      console.log(`Skipped blog posts (${existingPosts.length} already exist)`);
    }

    // Add sample job listings (skip if exists)
    const existingJobs = await db.select().from(jobListings);
    if (existingJobs.length === 0) {
      const sampleJobs = [
        {
          title: 'Senior Concept Artist',
          company: 'Game Studio Inc',
          location: 'Remote',
          type: 'full-time',
          description: 'Looking for experienced concept artist to join our team and create amazing game worlds.',
          requirements: '5+ years experience, strong portfolio, proficiency in Photoshop',
          salary: '$80,000 - $120,000',
          status: 'active',
        },
        {
          title: '3D Character Artist',
          company: 'Animation Co',
          location: 'Los Angeles, CA',
          type: 'full-time',
          description: 'Join our animation team to create memorable characters for our upcoming projects.',
          requirements: '3+ years experience, Maya/Blender expertise',
          salary: '$70,000 - $100,000',
          status: 'active',
        },
        {
          title: 'Freelance Illustrator',
          company: 'Publishing House',
          location: 'Remote',
          type: 'freelance',
          description: 'Book illustration project for children\'s book series.',
          requirements: 'Portfolio of children\'s illustrations',
          salary: '$50/hour',
          status: 'active',
        },
      ];

      for (const job of sampleJobs) {
        await db.insert(jobListings).values(job);
        console.log(`Created job listing: ${job.title}`);
      }
    } else {
      console.log(`Skipped job listings (${existingJobs.length} already exist)`);
    }

    console.log('\n✅ Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedData();

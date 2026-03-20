import 'dotenv/config';
import { db } from './db';
import { sql } from 'drizzle-orm';

async function setAutoIncrement() {
  console.log('Setting auto increment to start from 1000000000...');

  try {
    // Set auto increment for artworks to start from 1 billion
    await db.execute(sql`ALTER TABLE artworks AUTO_INCREMENT = 1000000000`);
    console.log('✓ Artworks auto increment set to 1000000000');

    // Set auto increment for comments
    await db.execute(sql`ALTER TABLE comments AUTO_INCREMENT = 1000000000`);
    console.log('✓ Comments auto increment set to 1000000000');

    // Set auto increment for reposts
    await db.execute(sql`ALTER TABLE reposts AUTO_INCREMENT = 1000000000`);
    console.log('✓ Reposts auto increment set to 1000000000');

    // Set auto increment for saved_posts
    await db.execute(sql`ALTER TABLE saved_posts AUTO_INCREMENT = 1000000000`);
    console.log('✓ Saved posts auto increment set to 1000000000');

    console.log('\nAll tables updated successfully!');
    console.log('Next artwork ID will be: 1000000000');
  } catch (error) {
    console.error('Error setting auto increment:', error);
    throw error;
  }
}

// Run
setAutoIncrement()
  .then(() => {
    console.log('Done!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Error:', error);
    process.exit(1);
  });

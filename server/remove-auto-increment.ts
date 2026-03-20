import 'dotenv/config';
import { db } from './db';
import { sql } from 'drizzle-orm';

async function removeAutoIncrement() {
  console.log('Removing AUTO_INCREMENT from tables...');

  try {
    // Modify artworks table to remove AUTO_INCREMENT
    await db.execute(sql`
      ALTER TABLE artworks 
      MODIFY COLUMN id INT NOT NULL
    `);
    console.log('✓ Removed AUTO_INCREMENT from artworks');

    // Modify comments table
    await db.execute(sql`
      ALTER TABLE comments 
      MODIFY COLUMN id INT NOT NULL
    `);
    console.log('✓ Removed AUTO_INCREMENT from comments');

    // Modify reposts table
    await db.execute(sql`
      ALTER TABLE reposts 
      MODIFY COLUMN id INT NOT NULL
    `);
    console.log('✓ Removed AUTO_INCREMENT from reposts');

    // Modify saved_posts table
    await db.execute(sql`
      ALTER TABLE saved_posts 
      MODIFY COLUMN id INT NOT NULL
    `);
    console.log('✓ Removed AUTO_INCREMENT from saved_posts');

    console.log('\nAll tables updated successfully!');
    console.log('IDs will now be generated randomly in application code.');
  } catch (error) {
    console.error('Error removing auto increment:', error);
    throw error;
  }
}

// Run
removeAutoIncrement()
  .then(() => {
    console.log('Done!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Error:', error);
    process.exit(1);
  });

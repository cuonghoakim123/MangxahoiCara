import 'dotenv/config';
import { db } from './db';
import { sql } from 'drizzle-orm';

async function fixArtworkIdColumns() {
  try {
    console.log('Fixing artwork_id column types to VARCHAR(36)...');

    const tables = ['comments', 'reposts', 'saved_posts', 'likes'];

    for (const table of tables) {
      await db.execute(sql.raw(`ALTER TABLE ${table} MODIFY COLUMN artwork_id VARCHAR(36) NOT NULL`));
      console.log(`✓ ${table}.artwork_id -> VARCHAR(36)`);
    }

    console.log('\nVerifying column types...');
    const result = await db.execute(sql`
      SELECT table_name, column_name, data_type, character_maximum_length
      FROM information_schema.columns
      WHERE table_schema = DATABASE()
        AND column_name = 'artwork_id'
        AND table_name IN ('comments', 'reposts', 'saved_posts', 'likes')
      ORDER BY table_name
    `);

    console.log(result);
    console.log('\n✅ artwork_id columns fixed successfully.');
  } catch (error) {
    console.error('Error fixing artwork_id columns:', error);
    throw error;
  }
}

fixArtworkIdColumns()
  .then(() => {
    console.log('Done!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Failed:', error);
    process.exit(1);
  });

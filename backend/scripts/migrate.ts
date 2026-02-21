import pool from '../src/utils/database';
import logger from '../src/utils/logger';

const initializeDatabase = async (): Promise<void> => {
  const client = await pool.connect();
  try {
    logger.info('Initializing database schema...');

    // Create users table
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        uri_netid VARCHAR(50) UNIQUE,
        username VARCHAR(100) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        profile_bio TEXT,
        avatar_url VARCHAR(500),
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW(),
        deleted_at TIMESTAMP
      );
    `);

    // Create relationships table (follow)
    await client.query(`
      CREATE TABLE IF NOT EXISTS relationships (
        id UUID PRIMARY KEY,
        follower_id UUID REFERENCES users(id) ON DELETE CASCADE,
        following_id UUID REFERENCES users(id) ON DELETE CASCADE,
        created_at TIMESTAMP DEFAULT NOW(),
        deleted_at TIMESTAMP,
        UNIQUE(follower_id, following_id)
      );
    `);

    // Create bleats table
    await client.query(`
      CREATE TABLE IF NOT EXISTS bleats (
        id UUID PRIMARY KEY,
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        content TEXT NOT NULL,
        media_urls TEXT[],
        horn_tags TEXT[],
        huff_count INT DEFAULT 0,
        ramblast_count INT DEFAULT 0,
        reply_count INT DEFAULT 0,
        reply_to_id UUID,
        created_at TIMESTAMP DEFAULT NOW(),
        edited_at TIMESTAMP,
        deleted_at TIMESTAMP
      );
    `);

    // Create bleat huffs table (likes)
    await client.query(`
      CREATE TABLE IF NOT EXISTS bleat_huffs (
        id UUID PRIMARY KEY,
        bleat_id UUID REFERENCES bleats(id) ON DELETE CASCADE,
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        created_at TIMESTAMP DEFAULT NOW(),
        UNIQUE(bleat_id, user_id)
      );
    `);

    // Create ramblasts table (retweets)
    await client.query(`
      CREATE TABLE IF NOT EXISTS ramblasts (
        id UUID PRIMARY KEY,
        bleat_id UUID REFERENCES bleats(id) ON DELETE CASCADE,
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        original_author_id UUID REFERENCES users(id),
        created_at TIMESTAMP DEFAULT NOW(),
        UNIQUE(bleat_id, user_id)
      );
    `);

    // Create whispers table (DMs)
    await client.query(`
      CREATE TABLE IF NOT EXISTS whispers (
        id UUID PRIMARY KEY,
        sender_id UUID REFERENCES users(id) ON DELETE CASCADE,
        recipient_id UUID REFERENCES users(id) ON DELETE CASCADE,
        content TEXT NOT NULL,
        read_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT NOW(),
        deleted_at TIMESTAMP
      );
    `);

    // Create horns table (hashtags)
    await client.query(`
      CREATE TABLE IF NOT EXISTS horns (
        id UUID PRIMARY KEY,
        tag VARCHAR(100) UNIQUE NOT NULL,
        count INT DEFAULT 0,
        trend_score FLOAT DEFAULT 0,
        search_rank INT,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `);

    // Create bell_rings table (notifications)
    await client.query(`
      CREATE TABLE IF NOT EXISTS bell_rings (
        id UUID PRIMARY KEY,
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        type VARCHAR(50) NOT NULL,
        actor_id UUID REFERENCES users(id),
        bleat_id UUID REFERENCES bleats(id) ON DELETE SET NULL,
        message TEXT,
        read_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);

    // Create indexes for performance
    await client.query('CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);');
    await client.query('CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);');
    await client.query('CREATE INDEX IF NOT EXISTS idx_bleats_user_id ON bleats(user_id);');
    await client.query('CREATE INDEX IF NOT EXISTS idx_bleats_created_at ON bleats(created_at DESC);');
    await client.query('CREATE INDEX IF NOT EXISTS idx_relationships_follower_id ON relationships(follower_id);');
    await client.query('CREATE INDEX IF NOT EXISTS idx_relationships_following_id ON relationships(following_id);');
    await client.query('CREATE INDEX IF NOT EXISTS idx_bleat_huffs_bleat_id ON bleat_huffs(bleat_id);');
    await client.query('CREATE INDEX IF NOT EXISTS idx_bleat_huffs_user_id ON bleat_huffs(user_id);');
    await client.query('CREATE INDEX IF NOT EXISTS idx_whispers_sender_id ON whispers(sender_id);');
    await client.query('CREATE INDEX IF NOT EXISTS idx_whispers_recipient_id ON whispers(recipient_id);');
    await client.query('CREATE INDEX IF NOT EXISTS idx_bell_rings_user_id ON bell_rings(user_id);');

    logger.info('✓ Database schema initialized successfully');
  } catch (error) {
    logger.error(`✗ Database initialization failed: ${error}`);
    throw error;
  } finally {
    client.release();
  }
};

// Run migrations
initializeDatabase()
  .then(() => {
    logger.info('Database ready!');
    process.exit(0);
  })
  .catch((error) => {
    logger.error(`Migration failed: ${error}`);
    process.exit(1);
  });

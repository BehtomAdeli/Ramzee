import pg from 'pg';
import config from '../config';
import logger from './logger';

const { Pool } = pg;

export const pool = new Pool({
  host: config.DB.host,
  port: config.DB.port,
  database: config.DB.database,
  user: config.DB.user,
  password: config.DB.password,
  max: config.DB.max,
});

pool.on('error', (err: Error) => {
  logger.error(`Unexpected error on idle client: ${err.message}`);
  process.exitCode = 1;
});

export const connectDatabase = async (): Promise<void> => {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT NOW()');
    logger.info(`✓ Database connected: ${result.rows[0].now}`);
    client.release();
  } catch (error) {
    logger.error(`✗ Database connection failed: ${error}`);
    process.exit(1);
  }
};

export default pool;

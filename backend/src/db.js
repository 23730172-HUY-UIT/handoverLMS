import { Pool } from 'pg';
import dotenv from 'dotenv';
dotenv.config();

export const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
  user: process.env.DB_USER || 'lmsuser',
  password: process.env.DB_PASSWORD || 'lmspassword',
  database: process.env.DB_NAME || 'lmsdb',
});

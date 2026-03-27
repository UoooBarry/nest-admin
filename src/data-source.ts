import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
import { existsSync } from 'fs';

const NODE_ENV = process.env.NODE_ENV || 'development';
const envPath = `.env.${NODE_ENV}`;

if (existsSync(envPath)) {
  dotenv.config({ path: envPath });
}

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,

  synchronize: false,
  logging: NODE_ENV === 'development',

  entities: [
    NODE_ENV === 'development' ? 'src/**/*.entity.ts' : 'dist/**/*.entity.js'
  ],
  migrations: [
    NODE_ENV === 'development' ? 'src/migrations/*.ts' : 'dist/migrations/*.js'
  ],
});

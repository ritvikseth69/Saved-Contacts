import 'dotenv/config';
import { Client } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import { pgTable, serial, varchar, timestamp } from 'drizzle-orm/pg-core';

export const savedContacts = pgTable('saved_contacts', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }),
  phone: varchar('phone', { length: 50 }),
  company: varchar('company', { length: 255 }),
  createdAt: timestamp('created_at', { withTimezone: false }).defaultNow().notNull(),
});

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL environment variable is required');
}

const client = new Client({ connectionString });

export const db = drizzle(client);

export async function initDb() {
  await client.connect();

  // Ensure table exists (simple bootstrap, not a full migration system)
  await client.query(`
    CREATE TABLE IF NOT EXISTS saved_contacts (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255),
      phone VARCHAR(50),
      company VARCHAR(255),
      created_at TIMESTAMP DEFAULT NOW() NOT NULL
    )
  `);
}


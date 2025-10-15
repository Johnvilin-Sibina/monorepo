import 'dotenv/config';
import * as schema from './schema';
import postgres from 'postgres';
import { drizzle } from 'drizzle-orm/postgres-js';

// Create the connection
const client = postgres(process.env.DATABASE_URL!);

// Create the Drizzle instance
export const db = drizzle(client, { schema });

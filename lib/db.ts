import {Pool} from '@neondatabase/serverless';
import {drizzle} from 'drizzle-orm/neon-serverless';
import * as schema from '@/db/schema';
const globalDb=globalThis as unknown as {pool?:Pool};
export const pool=globalDb.pool??new Pool({connectionString:process.env.DATABASE_URL});
if(process.env.NODE_ENV!=='production')globalDb.pool=pool;
export const db=drizzle(pool,{schema});

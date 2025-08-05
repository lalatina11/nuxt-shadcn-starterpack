import {Pool} from "pg";
import {drizzle} from 'drizzle-orm/node-postgres';


const pool = new Pool({connectionString: process.env.DATABASE_URL || "your database connection"});

export const db = drizzle(pool);
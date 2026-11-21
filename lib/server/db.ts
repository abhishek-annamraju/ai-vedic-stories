import "server-only";
import { Pool } from "pg";

let pool: Pool | null = null;
let ready: Promise<void> | null = null;

export const hasDatabase = () => Boolean(process.env.DATABASE_URL);

export function getPool(): Pool {
  if (!pool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) throw new Error("DATABASE_URL is not configured on the server.");
    // Hosted Postgres (Neon, Supabase, Vercel Postgres) needs TLS; local Postgres usually doesn't.
    const local = /localhost|127\.0\.0\.1/.test(connectionString);
    pool = new Pool({ connectionString, max: 3, ssl: local ? undefined : { rejectUnauthorized: false } });
  }
  return pool;
}

/** Tables are created automatically on first use. */
export async function ensureTables() {
  ready ??= getPool()
    .query(
      `create table if not exists story_bag_users (
         name_key text primary key,
         display_name text not null,
         code_hash text not null,
         failed_attempts int not null default 0,
         locked_until timestamptz,
         created_at timestamptz not null default now()
       );
       create table if not exists story_bag_sessions (
         token_hash text primary key,
         name_key text not null references story_bag_users(name_key) on delete cascade,
         created_at timestamptz not null default now()
       );
       create table if not exists story_bag_progress (
         name_key text primary key references story_bag_users(name_key) on delete cascade,
         stories_done text[] not null default '{}',
         chapters_done int[] not null default '{}',
         updated_at timestamptz not null default now()
       );
       alter table story_bag_users add column if not exists last_seen_at timestamptz;
       alter table story_bag_users add column if not exists visits int not null default 0;`
    )
    .then(() => undefined)
    .catch((e) => {
      ready = null;
      throw e;
    });
  return ready;
}

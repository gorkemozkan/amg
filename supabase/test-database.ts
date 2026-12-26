import { readdir, readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";

export const ALICE = "00000000-0000-0000-0000-00000000000a";
export const BOB = "00000000-0000-0000-0000-00000000000b";

/** The parts of a Supabase database that the migrations build on. */
const SUPABASE = `
  create role anon;
  create role authenticated;
  create role service_role bypassrls;
  create schema auth;
  create table auth.users (id uuid primary key);
  create function auth.uid() returns uuid language sql stable as
    $$ select nullif(current_setting('request.uid', true), '')::uuid $$;
  grant usage on schema auth, public to anon, authenticated, service_role;
  create schema storage;
  create table storage.buckets (
    id text primary key, name text, public boolean,
    file_size_limit bigint, allowed_mime_types text[]
  );
  create table storage.objects (
    bucket_id text references storage.buckets, name text,
    primary key (bucket_id, name)
  );
  alter table storage.objects enable row level security;
  create function storage.foldername(name text) returns text[]
    language sql immutable as
    $$ select (string_to_array(name, '/'))[:cardinality(string_to_array(name, '/')) - 1] $$;
  grant usage on schema storage to anon, authenticated, service_role;
  grant all on storage.objects, storage.buckets to anon, authenticated, service_role;
  insert into auth.users values ('${ALICE}'), ('${BOB}');
`;

const migrations = new URL("./migrations/", import.meta.url);

/** An in-memory database with every migration applied. */
export async function createTestDatabase() {
  const db = new PGlite();
  await db.exec(SUPABASE);
  for (const file of (await readdir(migrations)).sort()) {
    await db.exec(await readFile(new URL(file, migrations), "utf8"));
  }

  /** Runs a statement the way the app would for this user, or signed out. */
  const runAs = async (user: string | null, sql: string) => {
    await db.exec(`
      set role ${user ? "authenticated" : "anon"};
      set request.uid = '${user ?? ""}';
    `);
    try {
      return (await db.query(sql)).rows;
    } finally {
      await db.exec("reset role; reset request.uid;");
    }
  };

  return { db, runAs };
}

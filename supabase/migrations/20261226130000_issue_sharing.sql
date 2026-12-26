-- A link that shows one issue to anyone who has it. Deleting the row turns the
-- link off. The share page reads it on the server; visitors never query it.
create table public.issue_shares (
  token text primary key check (length(token) >= 32),
  owner uuid not null references auth.users (id) on delete cascade,
  issue_id text not null,
  created_at timestamptz not null default now(),
  unique (owner, issue_id)
);

alter table public.issue_shares enable row level security;

create policy "Owners manage their links" on public.issue_shares
  for all to authenticated
  using (owner = (select auth.uid()))
  with check (owner = (select auth.uid()));

revoke all on public.issue_shares from anon, authenticated;
grant select, insert, delete on public.issue_shares to authenticated;
grant all on public.issue_shares to service_role;

-- Photos and videos of issues, stored as <owner>/<issue id>/<file>.
insert into storage.buckets
  (id, name, public, file_size_limit, allowed_mime_types)
values (
  'issue-media',
  'issue-media',
  false,
  50 * 1024 * 1024,
  array[
    'image/jpeg', 'image/png', 'image/webp',
    'video/mp4', 'video/quicktime', 'video/webm'
  ]
);

create policy "Owners see their issue media" on storage.objects
  for select to authenticated using (
    bucket_id = 'issue-media'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "Owners add their issue media" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'issue-media'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "Owners delete their issue media" on storage.objects
  for delete to authenticated using (
    bucket_id = 'issue-media'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

-- Access for AI agents through the MCP server. Only a hash is stored, so a
-- token can be read once, when it is made. Deleting the row ends its access.
create table public.agent_tokens (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references auth.users (id) on delete cascade,
  name text not null check (length(name) between 1 and 60),
  token_hash text not null unique check (length(token_hash) = 64),
  created_at timestamptz not null default now(),
  last_used_at timestamptz
);

alter table public.agent_tokens enable row level security;

create policy "Owners manage their agents" on public.agent_tokens
  for all to authenticated
  using (owner = (select auth.uid()))
  with check (owner = (select auth.uid()));

revoke all on public.agent_tokens from anon, authenticated;
grant select (id, owner, name, created_at, last_used_at), delete
  on public.agent_tokens to authenticated;
grant insert (owner, name, token_hash) on public.agent_tokens to authenticated;
grant all on public.agent_tokens to service_role;

-- One document per owner: the same data a backup file holds. The app checks the
-- revision when saving, so two devices never overwrite each other unnoticed.
create table public.vehicles (
  owner uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null,
  revision integer not null default 1,
  updated_at timestamptz not null default now()
);

alter table public.vehicles enable row level security;

create policy "Owners manage their vehicle" on public.vehicles
  for all to authenticated
  using (owner = (select auth.uid()))
  with check (owner = (select auth.uid()));

revoke all on public.vehicles from anon, authenticated;
grant select, insert, update on public.vehicles to authenticated;
grant all on public.vehicles to service_role;

create table if not exists public.getkey_cwd_records (
  id uuid primary key default gen_random_uuid(),
  cwd text not null unique,
  first_seen timestamptz not null default now(),
  last_seen timestamptz not null default now(),
  request_count integer not null default 1
);

create index if not exists getkey_cwd_records_last_seen_idx
  on public.getkey_cwd_records (last_seen desc);

alter table public.getkey_cwd_records enable row level security;
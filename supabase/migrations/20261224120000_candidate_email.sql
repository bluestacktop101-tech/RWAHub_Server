create table if not exists public.candidate_email_messages (
 id uuid primary key default gen_random_uuid(),
 application_id uuid not null references public.job_applications(id) on delete cascade,
 direction text not null check(direction in ('inbound','outbound')),
 provider_id text unique,
 subject text not null,
 body text not null,
 created_at timestamptz not null default now(),
 read_at timestamptz
);
create index if not exists candidate_email_messages_application_id_created_at_idx on public.candidate_email_messages(application_id,created_at);
alter table public.candidate_email_messages enable row level security;
revoke all on public.candidate_email_messages from anon, authenticated;
grant all on public.candidate_email_messages to service_role;

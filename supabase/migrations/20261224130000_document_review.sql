alter table public.job_applications
  add column if not exists document_reviewed boolean,
  add column if not exists document_feedback text;

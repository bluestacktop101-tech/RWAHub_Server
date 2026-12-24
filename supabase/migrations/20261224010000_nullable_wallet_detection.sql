ALTER TABLE public.job_applications
  ALTER COLUMN wallet_installed DROP NOT NULL,
  ALTER COLUMN wallet_installed DROP DEFAULT;

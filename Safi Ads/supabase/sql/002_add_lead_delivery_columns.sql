alter table if exists public.leads
  add column if not exists enquiry_type text,
  add column if not exists email_sent boolean not null default false;

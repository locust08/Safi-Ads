create extension if not exists pgcrypto;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text,
  phone text,
  email text,
  enquiry_type text,
  message text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  click_id text,
  landing_page_url text,
  referrer text,
  user_agent text,
  sheet_synced boolean not null default false,
  email_sent boolean not null default false,
  whatsapp_redirected boolean not null default false
);

create index if not exists leads_created_at_idx
  on public.leads (created_at desc);

create index if not exists leads_email_idx
  on public.leads (email);

create index if not exists leads_click_id_idx
  on public.leads (click_id);

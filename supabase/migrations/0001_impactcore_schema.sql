-- ImpactCore Reusable Nonprofit Database Schema (Supabase / PostgreSQL)
-- Developed by Olivier De Pro Digital Marketing Agency
-- Run this migration once per independent client Supabase project.

create extension if not exists "pgcrypto";

-- 1. Role-Based Access Control (RBAC)
create table if not exists public.user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  display_name text default '',
  role text not null check (role in ('admin', 'editor', 'viewer')),
  active boolean not null default true,
  updated_at timestamptz not null default now()
);

create or replace function public.has_role(allowed_roles text[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid()
      and active = true
      and role = any(allowed_roles)
  );
$$;

-- 2. Central Organisation Settings
create table if not exists public.site_settings (
  id text primary key default 'site' check (id = 'site'),
  org_name text not null,
  org_abbreviation text not null,
  tagline text default '',
  demo_notice text default '',
  logo_url text default '',
  favicon_url text default '',
  primary_color text not null default '#102B46',
  secondary_color text not null default '#16856B',
  accent_color text not null default '#F4B942',
  typography_preset text not null default 'editorial' check (typography_preset in ('editorial', 'modern', 'classic')),
  contact_email text default '',
  contact_phone text default '',
  physical_address text default '',
  office_hours text default '',
  registration_label text default '',
  calendly_url text default '',
  social_links jsonb not null default '{}'::jsonb,
  footer_summary text default '',
  seo_title text default '',
  seo_description text default '',
  donation_config jsonb not null default '{"paymentsEnabled": false}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 3. Public Content Tables
create table if not exists public.programmes (
  id text primary key default encode(gen_random_bytes(8), 'hex'),
  slug text not null unique,
  title text not null,
  category text not null,
  summary text not null,
  description text not null,
  objectives text default '',
  location text default '',
  beneficiaries_label text default '',
  image_url text default '',
  status text not null default 'draft' check (status in ('published', 'draft')),
  featured boolean not null default false,
  sort_order int not null default 10,
  is_demo boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.posts (
  id text primary key default encode(gen_random_bytes(8), 'hex'),
  slug text not null unique,
  title text not null,
  category text not null,
  excerpt text not null,
  body text not null,
  author text not null,
  image_url text default '',
  published_date date not null default current_date,
  status text not null default 'draft' check (status in ('published', 'draft')),
  is_demo boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.events (
  id text primary key default encode(gen_random_bytes(8), 'hex'),
  title text not null,
  category text not null,
  date_label text not null,
  location text not null,
  description text not null,
  registration_url text default '',
  status text not null default 'draft' check (status in ('published', 'draft')),
  is_demo boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.team_members (
  id text primary key default encode(gen_random_bytes(8), 'hex'),
  name text not null,
  role_title text not null,
  member_group text not null check (member_group in ('leadership', 'board', 'operations')),
  bio text not null,
  sort_order int not null default 10,
  active boolean not null default true,
  is_demo boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.partners (
  id text primary key default encode(gen_random_bytes(8), 'hex'),
  name text not null,
  sector text not null,
  description text not null,
  website_url text default '',
  sort_order int not null default 10,
  is_demo boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.indicators (
  id text primary key default encode(gen_random_bytes(8), 'hex'),
  label text not null,
  value text not null,
  timeframe text not null,
  context text not null,
  category text not null,
  sort_order int not null default 10,
  is_demo boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.documents (
  id text primary key default encode(gen_random_bytes(8), 'hex'),
  title text not null,
  category text not null,
  year text not null,
  file_format text not null default 'PDF',
  summary text not null,
  download_url text default '',
  visibility text not null default 'public' check (visibility in ('public', 'internal')),
  is_demo boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id text primary key default encode(gen_random_bytes(8), 'hex'),
  quote text not null,
  author_name text not null,
  role_label text not null,
  organisation text not null,
  approved boolean not null default false,
  is_demo boolean not null default false,
  updated_at timestamptz not null default now()
);

-- 4. Private PII & Workflow Submission Tables
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  subject text not null,
  message text not null,
  status text not null default 'new' check (status in ('new', 'reviewed', 'archived')),
  created_at timestamptz not null default now()
);

create table if not exists public.volunteer_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text default '',
  programme_area text not null,
  availability text not null,
  experience text not null,
  status text not null default 'new' check (status in ('new', 'reviewed', 'shortlisted', 'archived')),
  created_at timestamptz not null default now()
);

create table if not exists public.sponsorship_enquiries (
  id uuid primary key default gen_random_uuid(),
  organisation_name text not null,
  contact_name text not null,
  email text not null,
  enquiry_type text not null check (enquiry_type in ('sponsorship', 'partnership', 'in_kind')),
  programme_interest text default '',
  details text not null,
  status text not null default 'new' check (status in ('new', 'in_discussion', 'closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.donation_pledges (
  id uuid primary key default gen_random_uuid(),
  donor_name text not null,
  email text not null,
  method text not null check (method in ('mpesa', 'bank_transfer', 'paypal', 'sponsorship', 'in_kind')),
  currency text not null default 'KES',
  amount numeric(14, 2) not null default 0 check (amount >= 0),
  programme_designation text default 'General Community Fund',
  notes text default '',
  status text not null default 'awaiting_integration' check (status in ('awaiting_integration', 'pledged_unverified', 'verified_manual', 'archived')),
  created_at timestamptz not null default now()
);

create table if not exists public.complaints_feedback (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('feedback', 'complaint', 'safeguarding', 'whistleblowing')),
  anonymous boolean not null default true,
  reporter_name text default '',
  reporter_contact text default '',
  description text not null,
  status text not null default 'new' check (status in ('new', 'under_review', 'resolved')),
  created_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_uid uuid not null references auth.users(id),
  actor_email text not null,
  action text not null,
  resource_type text not null,
  resource_id text not null,
  summary text not null,
  created_at timestamptz not null default now()
);

-- 5. Enable Row Level Security (RLS) on Every Table
alter table public.user_roles enable row level security;
alter table public.site_settings enable row level security;
alter table public.programmes enable row level security;
alter table public.posts enable row level security;
alter table public.events enable row level security;
alter table public.team_members enable row level security;
alter table public.partners enable row level security;
alter table public.indicators enable row level security;
alter table public.documents enable row level security;
alter table public.testimonials enable row level security;
alter table public.contact_messages enable row level security;
alter table public.volunteer_applications enable row level security;
alter table public.sponsorship_enquiries enable row level security;
alter table public.donation_pledges enable row level security;
alter table public.complaints_feedback enable row level security;
alter table public.audit_logs enable row level security;

-- Public Read Policies (Published / Public Only)
create policy "Public read settings" on public.site_settings for select using (true);
create policy "Admin update settings" on public.site_settings for all using (public.has_role(array['admin']));

create policy "Public read published programmes" on public.programmes for select using (status = 'published' or public.has_role(array['admin','editor','viewer']));
create policy "Editors manage programmes" on public.programmes for insert with check (public.has_role(array['admin','editor']));
create policy "Editors update programmes" on public.programmes for update using (public.has_role(array['admin','editor']));
create policy "Admins delete programmes" on public.programmes for delete using (public.has_role(array['admin']));

create policy "Public read published posts" on public.posts for select using (status = 'published' or public.has_role(array['admin','editor','viewer']));
create policy "Editors manage posts" on public.posts for all using (public.has_role(array['admin','editor']));

create policy "Public read published events" on public.events for select using (status = 'published' or public.has_role(array['admin','editor','viewer']));
create policy "Editors manage events" on public.events for all using (public.has_role(array['admin','editor']));

create policy "Public read active team" on public.team_members for select using (active = true or public.has_role(array['admin','editor','viewer']));
create policy "Editors manage team" on public.team_members for all using (public.has_role(array['admin','editor']));

create policy "Public read partners" on public.partners for select using (true);
create policy "Editors manage partners" on public.partners for all using (public.has_role(array['admin','editor']));

create policy "Public read indicators" on public.indicators for select using (true);
create policy "Editors manage indicators" on public.indicators for all using (public.has_role(array['admin','editor']));

create policy "Public read public docs" on public.documents for select using (visibility = 'public' or public.has_role(array['admin','editor','viewer']));
create policy "Editors manage docs" on public.documents for all using (public.has_role(array['admin','editor']));

create policy "Public read approved testimonials" on public.testimonials for select using (approved = true or public.has_role(array['admin','editor','viewer']));
create policy "Editors manage testimonials" on public.testimonials for all using (public.has_role(array['admin','editor']));

-- Private Submissions (Public Insert, Staff/Admin Read)
create policy "Anyone submit contact" on public.contact_messages for insert with check (status = 'new');
create policy "Staff read contact" on public.contact_messages for select using (public.has_role(array['admin','editor','viewer']));
create policy "Editors update contact" on public.contact_messages for update using (public.has_role(array['admin','editor']));

create policy "Anyone submit volunteer" on public.volunteer_applications for insert with check (status = 'new');
create policy "Staff read volunteer" on public.volunteer_applications for select using (public.has_role(array['admin','editor','viewer']));
create policy "Editors update volunteer" on public.volunteer_applications for update using (public.has_role(array['admin','editor']));

create policy "Anyone submit sponsorship" on public.sponsorship_enquiries for insert with check (status = 'new');
create policy "Staff read sponsorship" on public.sponsorship_enquiries for select using (public.has_role(array['admin','editor','viewer']));
create policy "Editors update sponsorship" on public.sponsorship_enquiries for update using (public.has_role(array['admin','editor']));

create policy "Anyone submit donation pledge" on public.donation_pledges for insert with check (status in ('awaiting_integration', 'pledged_unverified'));
create policy "Staff read donation pledges" on public.donation_pledges for select using (public.has_role(array['admin','editor','viewer']));
create policy "Admins update donation pledges" on public.donation_pledges for update using (public.has_role(array['admin']));

-- Confidential Safeguarding & Complaints (Admin-only read)
create policy "Anyone submit feedback" on public.complaints_feedback for insert with check (status = 'new');
create policy "Admins read feedback" on public.complaints_feedback for select using (public.has_role(array['admin']));
create policy "Admins update feedback" on public.complaints_feedback for update using (public.has_role(array['admin']));

-- Roles & Immutable Audit Logs
create policy "Users read own role" on public.user_roles for select using (auth.uid() = user_id or public.has_role(array['admin']));
create policy "Admins manage roles" on public.user_roles for all using (public.has_role(array['admin']));

create policy "Staff insert audit logs" on public.audit_logs for insert with check (auth.uid() = actor_uid and public.has_role(array['admin','editor','viewer']));
create policy "Admins read audit logs" on public.audit_logs for select using (public.has_role(array['admin']));

-- =====================================================================
-- Supabase Setup SQL for MD. Nayeem Shikder Portfolio Admin Dashboard
-- =====================================================================
-- How to use:
-- 1. Create a free project at https://supabase.com
-- 2. Go to SQL Editor -> New query -> Paste this entire file -> Run
-- 3. Go to Authentication -> Users -> Add user (Create your Admin email/password)
-- 4. Copy Project URL & anon public key from Project Settings -> API
-- 5. Add them to Vercel (Settings -> Environment Variables) and local .env:
--      VITE_SUPABASE_URL=https://your-project-id.supabase.co
--      VITE_SUPABASE_ANON_KEY=your-anon-public-key
-- =====================================================================

-- 1. Projects table
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null check (
    category in (
      'Business Website',
      'Corporate Website',
      'Landing Page',
      'Portfolio Website',
      'Blog & News',
      'Education & LMS',
      'Real Estate',
      'Booking Website',
      'Service-Based',
      'Online Store',
      'WordPress',
      'Shopify',
      'Webflow',
      'Wix',
      'Squarespace',
      'Framer',
      'Custom Development'
    )
  ),
  badge_label text not null default '',
  is_placeholder boolean not null default false,
  short_description text not null default '',
  cover_image text not null default '',
  cover_alt text not null default '',
  gallery_images jsonb not null default '[]'::jsonb,
  metadata jsonb not null default '{}'::jsonb,
  overview text not null default '',
  goals jsonb not null default '[]'::jsonb,
  challenges jsonb not null default '[]'::jsonb,
  contributions jsonb not null default '[]'::jsonb,
  approach text not null default '',
  approach_quote text not null default '',
  key_features jsonb not null default '[]'::jsonb,
  outcome text not null default '',
  live_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Index for fast ordering on Home & Projects pages
create index if not exists projects_sort_order_idx
  on public.projects (sort_order asc, created_at desc);

-- Auto-update updated_at timestamp
create or replace function public.handle_projects_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_projects_updated_at on public.projects;
create trigger set_projects_updated_at
  before update on public.projects
  for each row
  execute function public.handle_projects_updated_at();

-- 2. Row Level Security (RLS)
alter table public.projects enable row level security;

-- Everyone can view published projects on the portfolio website
drop policy if exists "Public read projects" on public.projects;
create policy "Public read projects"
  on public.projects
  for select
  using (true);

-- Only authenticated admin users can insert/update/delete projects
-- Tip: Disable public signups in Authentication -> Providers -> Email
drop policy if exists "Authenticated insert projects" on public.projects;
create policy "Authenticated insert projects"
  on public.projects
  for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated update projects" on public.projects;
create policy "Authenticated update projects"
  on public.projects
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated delete projects" on public.projects;
create policy "Authenticated delete projects"
  on public.projects
  for delete
  to authenticated
  using (true);

-- 3. Public Storage bucket for project cover images & screenshots
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

-- Anyone can view uploaded project images
drop policy if exists "Public read project images" on storage.objects;
create policy "Public read project images"
  on storage.objects
  for select
  using (bucket_id = 'project-images');

-- Only authenticated admin can upload/update/delete project images
drop policy if exists "Authenticated upload project images" on storage.objects;
create policy "Authenticated upload project images"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'project-images');

drop policy if exists "Authenticated update project images" on storage.objects;
create policy "Authenticated update project images"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'project-images')
  with check (bucket_id = 'project-images');

drop policy if exists "Authenticated delete project images" on storage.objects;
create policy "Authenticated delete project images"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'project-images');

-- =====================================================================
-- 4. Contact Inquiries Inbox + Admin Auto-Reply & Contact Settings
-- =====================================================================

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  subject text not null,
  project_type text not null default '',
  details text not null,
  status text not null default 'new' check (status in ('new', 'read', 'replied')),
  created_at timestamptz not null default now()
);

create index if not exists inquiries_created_at_idx
  on public.inquiries (created_at desc);

grant insert on table public.inquiries to anon, authenticated;
grant select, update, delete on table public.inquiries to authenticated;

alter table public.inquiries enable row level security;

-- Anyone visiting the portfolio can submit an inquiry
drop policy if exists "Public submit inquiry" on public.inquiries;
create policy "Public submit inquiry"
  on public.inquiries
  for insert
  to anon, authenticated
  with check (
    length(trim(full_name)) > 0
    and length(trim(email)) > 3
    and length(trim(details)) >= 10
  );

-- Only authenticated admin can read, update status, or delete inquiries
drop policy if exists "Authenticated read inquiries" on public.inquiries;
create policy "Authenticated read inquiries"
  on public.inquiries
  for select
  to authenticated
  using (true);

drop policy if exists "Authenticated update inquiries" on public.inquiries;
create policy "Authenticated update inquiries"
  on public.inquiries
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated delete inquiries" on public.inquiries;
create policy "Authenticated delete inquiries"
  on public.inquiries
  for delete
  to authenticated
  using (true);

-- Single-row site settings for contact Email, WhatsApp, and Auto-Reply message
create table if not exists public.site_settings (
  id integer primary key check (id = 1),
  contact_email text not null default 'mdnayeemshikder1419@gmail.com',
  contact_whatsapp text not null default '8801630380805',
  auto_reply_message text not null default 'Thank you for reaching out! I have received your project inquiry and will review it shortly. I typically reply via Email or WhatsApp within 24 hours.',
  updated_at timestamptz not null default now()
);

grant select on table public.site_settings to anon, authenticated;
grant insert, update on table public.site_settings to authenticated;

alter table public.site_settings enable row level security;

drop policy if exists "Public read site settings" on public.site_settings;
create policy "Public read site settings"
  on public.site_settings
  for select
  using (true);

drop policy if exists "Authenticated upsert site settings" on public.site_settings;
create policy "Authenticated upsert site settings"
  on public.site_settings
  for insert
  to authenticated
  with check (id = 1);

drop policy if exists "Authenticated update site settings" on public.site_settings;
create policy "Authenticated update site settings"
  on public.site_settings
  for update
  to authenticated
  using (id = 1)
  with check (id = 1);

insert into public.site_settings (id)
values (1)
on conflict (id) do nothing;

-- =====================================================================
-- 5. Client Testimonials / Reviews
-- =====================================================================

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  business_name text not null default '',
  rating numeric(2,1) not null default 5.0 check (rating >= 0.5 and rating <= 5.0),
  avatar_url text not null default '',
  review_text text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists testimonials_sort_order_idx
  on public.testimonials (sort_order asc, created_at desc);

grant select on table public.testimonials to anon, authenticated;
grant insert, update, delete on table public.testimonials to authenticated;

alter table public.testimonials enable row level security;

drop policy if exists "Public read testimonials" on public.testimonials;
create policy "Public read testimonials"
  on public.testimonials
  for select
  using (true);

drop policy if exists "Authenticated insert testimonials" on public.testimonials;
create policy "Authenticated insert testimonials"
  on public.testimonials
  for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated update testimonials" on public.testimonials;
create policy "Authenticated update testimonials"
  on public.testimonials
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated delete testimonials" on public.testimonials;
create policy "Authenticated delete testimonials"
  on public.testimonials
  for delete
  to authenticated
  using (true);

notify pgrst, 'reload schema';

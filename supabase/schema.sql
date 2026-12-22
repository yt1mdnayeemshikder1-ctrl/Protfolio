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

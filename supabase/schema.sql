-- Portfolio CMS schema for Supabase (Postgres + Storage + Auth)
--
-- HOW TO USE:
--   1. Create a free project at https://supabase.com (Claude cannot create accounts
--      on your behalf, so this step is yours).
--   2. In Supabase Dashboard -> Authentication -> Users -> Add user, create the ONE
--      owner account (email + password) that will be allowed to edit content.
--   3. Copy that user's UUID (Authentication -> Users -> click the user -> User UID)
--      and replace every `'REPLACE_WITH_OWNER_UUID'` below with it.
--   4. Open the SQL Editor in the Supabase dashboard, paste this whole file, run it.
--   5. In Project Settings -> API, copy the "Project URL" and the "anon public" key
--      (NOT the service_role key) into this app's .env.local — see .env.example.

-- ============================================================================
-- Tables
-- ============================================================================

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  slug text not null unique,
  title text not null,
  short_description text,
  detailed_description text,
  technologies text,
  contribution text,
  challenges text,
  impact text,
  link text,
  cover_image_path text,
  image_paths text[] not null default '{}',
  display_order int not null default 0,
  is_published boolean not null default true
);

create table if not exists public.blogs (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  slug text not null unique,
  title text not null,
  summary text,
  category text,
  published_date date,
  cover_image_path text,
  external_link text,
  display_order int not null default 0,
  is_published boolean not null default true
);

create table if not exists public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  image_path text not null,
  description text,
  alt_text text,
  display_order int not null default 0,
  is_published boolean not null default true
);

create table if not exists public.timeline_events (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  year text not null,
  sort_key int not null default 0,
  title text not null,
  description text,
  image_path text,
  is_published boolean not null default true
);

-- Key/value settings: about_bio (jsonb array of paragraph strings), hero_tagline,
-- resume_file_path, contact_email, social_links (jsonb object)
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- ============================================================================
-- Row Level Security
-- ============================================================================

alter table public.projects enable row level security;
alter table public.blogs enable row level security;
alter table public.gallery_images enable row level security;
alter table public.timeline_events enable row level security;
alter table public.site_settings enable row level security;

-- Public read: only published rows. The owner (matched by hardcoded UID) can also
-- read unpublished/draft rows so the admin panel can show drafts.
create policy "projects_select_published_or_owner" on public.projects
  for select using (is_published = true or auth.uid() = 'REPLACE_WITH_OWNER_UUID');
create policy "blogs_select_published_or_owner" on public.blogs
  for select using (is_published = true or auth.uid() = 'REPLACE_WITH_OWNER_UUID');
create policy "gallery_images_select_published_or_owner" on public.gallery_images
  for select using (is_published = true or auth.uid() = 'REPLACE_WITH_OWNER_UUID');
create policy "timeline_events_select_published_or_owner" on public.timeline_events
  for select using (is_published = true or auth.uid() = 'REPLACE_WITH_OWNER_UUID');
create policy "site_settings_select_all" on public.site_settings
  for select using (true);

-- Writes: owner only (hardcoded UID, not just "any authenticated user" — defense in
-- depth even though no public signup exists in this app).
create policy "projects_write_owner" on public.projects
  for all using (auth.uid() = 'REPLACE_WITH_OWNER_UUID')
  with check (auth.uid() = 'REPLACE_WITH_OWNER_UUID');
create policy "blogs_write_owner" on public.blogs
  for all using (auth.uid() = 'REPLACE_WITH_OWNER_UUID')
  with check (auth.uid() = 'REPLACE_WITH_OWNER_UUID');
create policy "gallery_images_write_owner" on public.gallery_images
  for all using (auth.uid() = 'REPLACE_WITH_OWNER_UUID')
  with check (auth.uid() = 'REPLACE_WITH_OWNER_UUID');
create policy "timeline_events_write_owner" on public.timeline_events
  for all using (auth.uid() = 'REPLACE_WITH_OWNER_UUID')
  with check (auth.uid() = 'REPLACE_WITH_OWNER_UUID');
create policy "site_settings_write_owner" on public.site_settings
  for all using (auth.uid() = 'REPLACE_WITH_OWNER_UUID')
  with check (auth.uid() = 'REPLACE_WITH_OWNER_UUID');

-- ============================================================================
-- Storage buckets (public read, owner-only write)
-- ============================================================================

insert into storage.buckets (id, name, public)
values
  ('project-images', 'project-images', true),
  ('blog-images', 'blog-images', true),
  ('gallery-images', 'gallery-images', true),
  ('resume', 'resume', true)
on conflict (id) do nothing;

create policy "public_read_project_images" on storage.objects
  for select using (bucket_id = 'project-images');
create policy "owner_write_project_images" on storage.objects
  for all using (bucket_id = 'project-images' and auth.uid() = 'REPLACE_WITH_OWNER_UUID')
  with check (bucket_id = 'project-images' and auth.uid() = 'REPLACE_WITH_OWNER_UUID');

create policy "public_read_blog_images" on storage.objects
  for select using (bucket_id = 'blog-images');
create policy "owner_write_blog_images" on storage.objects
  for all using (bucket_id = 'blog-images' and auth.uid() = 'REPLACE_WITH_OWNER_UUID')
  with check (bucket_id = 'blog-images' and auth.uid() = 'REPLACE_WITH_OWNER_UUID');

create policy "public_read_gallery_images" on storage.objects
  for select using (bucket_id = 'gallery-images');
create policy "owner_write_gallery_images" on storage.objects
  for all using (bucket_id = 'gallery-images' and auth.uid() = 'REPLACE_WITH_OWNER_UUID')
  with check (bucket_id = 'gallery-images' and auth.uid() = 'REPLACE_WITH_OWNER_UUID');

create policy "public_read_resume" on storage.objects
  for select using (bucket_id = 'resume');
create policy "owner_write_resume" on storage.objects
  for all using (bucket_id = 'resume' and auth.uid() = 'REPLACE_WITH_OWNER_UUID')
  with check (bucket_id = 'resume' and auth.uid() = 'REPLACE_WITH_OWNER_UUID');

-- ============================================================================
-- Seed data (realistic placeholders — replace via the admin panel once it exists)
-- ============================================================================

insert into public.site_settings (key, value) values
  ('hero_tagline', '"Hi, I''m Atul Deep Yadav, a passionate product-focused engineer. Explore my work, resume, and blogs below!"'),
  ('about_bio', '["Hi, I''m Atul Deep Yadav, an engineer-turned-MBA candidate at IIM Lucknow with 3+ years of experience at L&T, where I drove digital transformation in water infrastructure projects.", "I am passionate about solving real-world problems through a blend of technology, product thinking, and user empathy.", "I enjoy exploring robotics, AI, and building human-like bots as side projects."]'),
  ('resume_file_path', 'null'),
  ('contact_email', '"atuldeepyadav@gmail.com"'),
  ('social_links', '{"github":"https://github.com/AtulDeepYadav","linkedin":"https://www.linkedin.com/in/atuldeepyadav/","twitter":"https://twitter.com/atuldeepyadav","facebook":"https://facebook.com/atuldeepyadav","instagram":"https://instagram.com/atuldeepyadav","youtube":"https://www.youtube.com/@atuldeepyadav"}')
on conflict (key) do nothing;

insert into public.blogs (slug, title, summary, category, published_date, cover_image_path, external_link, display_order) values
  ('why-every-pm-should-understand-engineering', 'Why Every Product Manager Should Understand Engineering', 'A deep dive into why technical literacy is crucial for product managers.', 'Product Management', '2024-05-10', null, 'https://medium.com/@atuldeepyadav/why-every-product-manager-should-understand-engineering-df1a617c6d09', 1),
  ('lessons-from-leading-digital-transformation', 'Lessons from Leading Digital Transformation in Infra Projects', 'Key takeaways from implementing digital solutions in large infrastructure projects.', 'Digital Transformation', '2023-11-22', null, 'https://medium.com/@atuldeepyadav/lessons-from-leading-digital-implementation-in-infra-56ff3ab44bc6', 2)
on conflict (slug) do nothing;

insert into public.timeline_events (year, sort_key, title, description, is_published) values
  ('2021', 1, 'B.Tech, Mechanical Engineering', 'Graduated in Mechanical Engineering — placeholder, edit via the admin panel.', true),
  ('2021-2024', 2, 'Engineer, L&T', '3+ years driving digital transformation in water infrastructure projects — placeholder, edit via the admin panel.', true),
  ('2024', 3, 'Joined MBA, IIM Lucknow', 'Started the MBA program at IIM Lucknow — placeholder, edit via the admin panel.', true)
on conflict do nothing;

-- No seed rows for `projects` or `gallery_images`: the old JSON content was either
-- placeholder (via.placeholder.com images, fake GitHub links) or generic stock
-- photos, not real content, so it is intentionally NOT migrated. Add real ones
-- through the admin panel once it exists.

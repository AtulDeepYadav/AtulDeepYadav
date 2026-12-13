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
  -- Full post in Markdown. When set, the post is read on this site; otherwise
  -- the post links out to external_link (e.g. Medium).
  body text,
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
  taken_on date,
  location text,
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

-- Short dated life/career updates (the /updates feed).
create table if not exists public.updates (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  posted_on date not null default current_date,
  body text not null,
  link text,
  image_path text,
  display_order int not null default 0,
  is_published boolean not null default true
);

-- Newsletter sign-ups. Visitors can only add an address; only the owner can read
-- or delete the list.
create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null,
  constraint subscribers_email_format check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and length(email) <= 254)
);
create unique index if not exists subscribers_email_unique on public.subscribers (lower(email));

-- Key/value settings: about_bio (jsonb array of paragraph strings), hero_tagline,
-- resume_file_path, contact_email, social_links (jsonb object),
-- now_page (jsonb { body: markdown, updated: 'YYYY-MM-DD' })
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
alter table public.updates enable row level security;
alter table public.subscribers enable row level security;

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
create policy "updates_select_published_or_owner" on public.updates
  for select using (is_published = true or auth.uid() = 'REPLACE_WITH_OWNER_UUID');
create policy "subscribers_insert_anyone" on public.subscribers
  for insert with check (true);
create policy "subscribers_select_owner" on public.subscribers
  for select using (auth.uid() = 'REPLACE_WITH_OWNER_UUID');
create policy "subscribers_delete_owner" on public.subscribers
  for delete using (auth.uid() = 'REPLACE_WITH_OWNER_UUID');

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
create policy "updates_write_owner" on public.updates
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
-- Seed data: the same content the site shows before Supabase is configured
-- (src/data/*.json and src/lib/content.js). Edit it via the admin panel later.
-- ============================================================================

insert into public.site_settings (key, value) values
  ('hero_tagline', '"I''m Atul Deep Yadav, an engineer turned MBA candidate at IIM Lucknow. I run complex operations, fix them with technology, and build products along the way."'),
  ('about_bio', '["I''m an MBA candidate at IIM Lucknow (Class of 2027) and a mechanical engineer from Aligarh Muslim University. Before the MBA I spent almost four years at Larsen & Toubro, executing ₹3,000 Cr of rural water-supply projects under the Jal Jeevan Mission that now bring tap water to more than 8 lakh people in Rajasthan.","At L&T I learned that operations problems are usually information problems. Site progress reached managers a day late, approvals waited on paper, and cash got stuck between teams. So I built the tools to fix it: a real-time progress tracker, an e-Sign workflow and a review rhythm that accelerated ₹73 Cr of collections. That work earned me a fast-track promotion, two Top Performer ratings and the role of L&T Digital Ambassador.","I''ve always built things on the side: robots that won national contests at AMU, an ed-tech platform that reached 17K+ users, and EnnJoy, a micro-events start-up that won Pitch Fest 2026 at IIM Lucknow. Most recently I interned at Miebach Consulting, using AI agents to speed up supply-chain diagnostics.","This site is where I keep it all together: the work so far, what I write, and short updates as life moves. Off the clock you''ll find me in goal on a football pitch, at a chess board, or on a squash court."]'),
  ('resume_file_path', 'null'),
  ('contact_email', '"atuldeepyadav.ady@gmail.com"'),
  ('social_links', '{"linkedin":"https://www.linkedin.com/in/atuldeepyadav/","github":"https://github.com/AtulDeepYadav","medium":"https://medium.com/@atuldeepyadav","twitter":"https://twitter.com/atuldeepyadav","instagram":"https://instagram.com/atuldeepyadav","facebook":"https://facebook.com/atuldeepyadav","youtube":"https://www.youtube.com/@atuldeepyadav"}'),
  ('now_page', '{"updated":"2026-12-14","body":"## Studying\n\nI''m in the final year of my MBA at **IIM Lucknow**, spending most of my time on strategy, operations and the ever-growing reading list that comes with them.\n\n## Writing\n\nI''m moving my writing to this site: notes on operations, supply chains, building products, and what I''m learning along the way. [Subscribe](/blogs) if you''d like new posts by email.\n\n## Playing\n\nFootball (usually in goal), chess, and squash or badminton whenever a court is free.\n\n---\n\n*This is a [now page](https://nownownow.com/about): what I''m focused on at this point in my life.*"}')
on conflict (key) do nothing;

insert into public.updates (posted_on, body, link, display_order) values
  ('2026-06-30', 'Wrapped up my summer internship at **Miebach Consulting** in Gurugram. I built AI agents that turn raw ERP extracts into KPI-mapped supply-chain diagnostics, which cut diagnostic time by 20%.', null, 1),
  ('2025-04-30', 'Signed off from **Larsen & Toubro** after almost four years on the Jal Jeevan Mission in Rajasthan, and headed to IIM Lucknow for my MBA.', null, 2),
  ('2024-12-01', 'Started **EnnJoy**, a platform for community micro-events and sports, to make it easier to find people to play and do things with.', null, 3);

insert into public.projects (slug, title, short_description, detailed_description, technologies, contribution, challenges, impact, link, display_order) values
  ('rapid-supply-chain-diagnostic-tool', 'Rapid Supply Chain Diagnostic Tool', 'AI agents that turn raw ERP extracts into KPI-mapped supply-chain diagnostics in a fraction of the usual time.', 'Every supply-chain diagnostic starts the same way: weeks spent cleaning and reconciling a client''s ERP exports before any analysis can begin. At Miebach Consulting I built a tool that uses AI agents to standardise those extracts, map fields to a common data model and compute a KPI baseline automatically.

The output feeds reusable Power BI templates covering inventory, OTIF and transportation, so consultants start an engagement with a working dashboard instead of a blank workbook.', 'AI agents, Power BI, ERP data, KPI frameworks', 'Designed the data-standardisation flow and agent prompts, built the KPI mapping layer and the Power BI templates (80+ KPIs).', 'Every client''s ERP names and structures the same data differently; the agents had to be robust to that variety while staying auditable.', 'Cut diagnostic time by 20% and delivered KPI-mapped dashboards for 7 major clients.', null, 1),
  ('progress-tracker-webapp', 'Progress Tracker Web App · L&T', 'Real-time site progress tracking that replaced 24-hour-delayed manual reports across Jal Jeevan Mission projects.', 'Site progress on L&T''s rural water-supply projects was reported through manual daily progress reports (DPRs) that reached managers a day late, so decisions were always made on stale data.

I built an end-to-end web app where site engineers log progress and material movement as it happens. Managers, planning and stores get automatic updates, and the data feeds weekly and monthly reviews. Alongside it I launched an e-Sign workflow so approvals no longer waited for paper to travel between sites.', 'Web app, automated e-mail alerts, Excel analytics, e-Sign workflow', 'Identified the problem, built the tool end to end, and trained 40 colleagues across 10 projects to adopt it (50+ hours of sessions).', 'Adoption on remote sites with patchy connectivity and teams used to paper; the tool had to be simpler than the process it replaced.', '+40% operations efficiency and +20% site progress; e-Sign cut approval time by 50% and paper use by 60%. Recognised by the EVP & Head, WET IC.', null, 2),
  ('ai-case-prep-platform', 'AI Case-Prep Platform', 'A peer-matching and practice platform for consulting case interviews, built for 500+ MBA students.', 'Finding a good case partner at the right time is one of the biggest frictions in placement prep. I built a platform that matches peers by level and availability, books sessions in real time and supports AI-assisted practice.

The backend is a 22-table PostgreSQL schema protected by 45+ row-level security policies, with real-time booking over WebSockets.', 'React, PostgreSQL, WebSockets, AI', 'Product design, the peer-match algorithm, data model and security policies, and the React frontend.', 'Fair matching across uneven skill levels, and keeping peer data private with fine-grained access rules.', 'Built for 500+ users; cut booking friction by 60%.', null, 3),
  ('hul-gsk-deal-analysis', 'HUL–GSK Consumer Healthcare Deal Analysis', 'M&A analysis of the ₹31.7K Cr merger: value creation, EPS impact and market reaction against 20 comparable deals.', 'An academic deep-dive into Hindustan Unilever''s ₹31.7K Cr acquisition of GSK Consumer Healthcare''s India business. We modelled synergies and the share-swap structure, estimated EPS accretion, and ran an event study of cumulative abnormal returns benchmarked against 20 comparable deals.', 'Financial modelling, event study (CAR), Excel', 'Deal structuring analysis, EPS model and the CAR benchmark.', 'Separating deal-specific market reaction from broader market movement in the event window.', 'Estimated 9% EPS accretion and placed the market response against 20 peer transactions.', null, 4),
  ('ennjoy', 'EnnJoy — Micro-Events Platform', 'My start-up: an aggregator that helps people find and host small events, matched by psychographic profile.', 'Micro-events, from a Sunday cricket match to a rooftop chess night, are organised over scattered WhatsApp groups and spreadsheets. EnnJoy gives hosts simple tools to run them and uses psychographic mapping to connect people with experiences they''ll enjoy.

We tested demand offline first, running a cricket tournament for 150+ players funded by sponsors.', 'React, Bootstrap, community-led growth', 'Founder: product, technology, partnerships and the pitch.', 'Building liquidity on both sides of a marketplace with almost no budget.', 'Won Pitch Fest 2026 at IIML EIC × Moonpreneur; ₹50K raised for the first tournament; 30K+ views on launch reels.', 'https://ennjoy.in', 5),
  ('college-canteen', 'College Canteen — Ed-Tech Platform', 'A student–alumni platform for Q&A, opportunities, notes and success stories that grew to 17K+ users.', 'Started during the 2020 lockdown, College Canteen helps students learn from alumni: a Q&A forum, an opportunities corner, semester and competitive-exam notes, and blogs in which alumni explain how they landed their roles.', 'Web platform, Google Analytics, community management', 'Co-founder (''Initiator''): led a team of 13 across frontend, social media and alumni relations.', 'Keeping a volunteer team motivated and the content fresh after the founding batch graduated.', '17K+ users, 333K+ events and 155K page views across 20+ countries; 100+ students helped into jobs and internships.', 'https://collegecanteen.in', 6),
  ('oxygen-concentrator', 'Portable Oxygen Concentrator', 'Controller design and lean assembly for an ISO 13485-certified oxygen concentrator during COVID-19.', 'During the second COVID-19 wave, Precision Advanced Systems designed and manufactured an indigenous 6 LPM oxygen concentrator. I modelled and programmed its Arduino-based controller and helped speed up assembly with Just-in-Time methods.', 'Arduino, embedded C, JIT, Kaizen, TQM', 'Controller modelling and programming; shop-floor Kaizen and TQM.', 'Shipping a certified medical device fast, with components in short supply.', 'Served 150+ COVID-19 patients; ISO 13485:2016 certified; machine breakdowns down 60%, product variation down 30%.', null, 7),
  ('all-terrain-solar-robot', 'All-Terrain Robot with Origami Solar Panels', 'Best final-year project in the department: a rover whose solar array folds like origami.', 'A B.Tech capstone at AMU: an all-terrain robot carrying a solar array that folds origami-style to stow compactly and deploys for charging in the field.', 'SolidWorks, mechanism design, stepper control, Arduino', 'Built in a team of 3 under the Machine Design section.', 'Packing a large panel area into a small, robust folding mechanism.', 'Best Final Year Project among 45 in the department; ₹1 lakh funding; A+ grade.', null, 8),
  ('affordable-dishwasher', '₹4,500 Mini Dishwasher', 'Design lead for a compact hot-water dishwasher, 88% cheaper than standard models.', 'At Innovate Solutions Enterprises I led the design of Uten-Matic, a compact dishwasher for metro-city households that cleans with water at up to 70°C.', 'CAD (200+ parts), CFD, prototyping and testing', 'Design lead: concept, CAD, CFD and 100+ hours of testing.', 'Hitting a ₹4,500 price point without compromising hot-water safety.', 'A ₹4,500 product, 88% cheaper than standard dishwashers.', 'https://innovates.co.in', 9)
on conflict (slug) do nothing;

insert into public.blogs (slug, title, summary, category, published_date, cover_image_path, external_link, display_order) values
  ('why-every-pm-should-understand-engineering', 'Why Every Product Manager Should Understand Engineering', 'Why technical literacy makes product managers better partners, better prioritisers and better at saying no.', 'Product Management', '2024-05-10', null, 'https://medium.com/@atuldeepyadav/why-every-product-manager-should-understand-engineering-df1a617c6d09', 1),
  ('lessons-from-leading-digital-transformation', 'Lessons from Leading Digital Transformation in Infra Projects', 'What I learned rolling out digital tools on remote water-infrastructure sites: adoption beats features.', 'Digital Transformation', '2023-11-22', null, 'https://medium.com/@atuldeepyadav/lessons-from-leading-digital-implementation-in-infra-56ff3ab44bc6', 2)
on conflict (slug) do nothing;

insert into public.timeline_events (year, sort_key, title, description, is_published) values
  ('2017', 1, 'B.Tech, Aligarh Muslim University', 'Joined Mechanical Engineering and the AMU Roboclub.', true),
  ('2018', 2, 'Top 25 at IIT Guwahati', 'A smart street-light idea praised by NASA and ISRO scientists and featured in Dainik Jagran.', true),
  ('2019', 3, 'AIR 3, IIT Bombay Ideathon', 'Also became a Certified SolidWorks Professional and a research intern at IIT Indore.', true),
  ('2020', 4, 'Co-founded College Canteen', 'Started an ed-tech platform during the lockdown; captained AMU at ABU Robocon (AIR 22).', true),
  ('2021', 5, 'Graduated, joined L&T', 'Best final-year project in the department, oxygen concentrators for COVID-19 patients, then Graduate Engineer Trainee at L&T.', true),
  ('2023', 6, 'Digital Ambassador of L&T', 'Rolled out the Progress Tracker and e-Sign; rated Top Performer two years running.', true),
  ('2024', 7, 'Founded EnnJoy', 'A platform for community micro-events and sports.', true),
  ('2025', 8, 'IIM Lucknow', 'Started the MBA after almost four years at L&T, with admits from 9 IIMs, 4 IITs and MDI.', true),
  ('2026', 9, 'Miebach Consulting', 'Consulting internship in supply chain; EnnJoy won Pitch Fest 2026; football gold at Sangharsh ''26.', true)
on conflict do nothing;

-- No seed rows for `gallery_images`: there are no real photos yet. Add them
-- through the admin panel.

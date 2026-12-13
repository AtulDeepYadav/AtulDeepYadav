# Hi, I'm Atul Deep Yadav 👋

Engineer-turned-MBA candidate at **IIM Lucknow**, with 3+ years at **L&T** driving digital transformation in water infrastructure projects. I like solving real-world problems with a mix of technology, product thinking and user empathy, and on the side I tinker with robotics, AI and human-like bots.

- ✍️ Writing at [atuldeepyadav.vercel.app/blogs](https://atuldeepyadav.vercel.app/blogs)
- 💼 [LinkedIn](https://www.linkedin.com/in/atuldeepyadav/) · 🐦 [Twitter](https://twitter.com/atuldeepyadav) · ▶️ [YouTube](https://www.youtube.com/@atuldeepyadav)
- 📫 atuldeepyadav@gmail.com

---

## About this repo: my portfolio site

This repository also holds the source for my personal portfolio: projects, blogs, gallery, a career timeline, and a contact form.

**Stack:** React 19 (Create React App), React Router, Bootstrap / React-Bootstrap, EmailJS for the contact form, and [Supabase](https://supabase.com) (Postgres, Auth, Storage) as a lightweight CMS.

**Admin panel:** `/admin` is an owner-only editor for projects, blogs, gallery images, timeline events and site settings (bio, social links, resume). Sign-in uses Supabase Auth; database row-level security lets only the owner account write.

### Running locally

```bash
npm install
cp .env.example .env.local   # then fill in your Supabase URL and anon key
npm start                    # http://localhost:3000
```

To set up the database, follow the steps at the top of [`supabase/schema.sql`](supabase/schema.sql).

| Command | What it does |
| --- | --- |
| `npm start` | Dev server with hot reload |
| `npm run build` | Production build into `build/` |
| `npm test` | Test runner |

### Project layout

```
src/
  pages/        Public pages (Home, About, Projects, Blogs, Gallery, Contact)
  components/   Shared layout: header, footer, project slider
  admin/        Admin panel (/admin)
  hooks/        Supabase data hooks
  lib/          Supabase client and Storage helpers
supabase/
  schema.sql    Tables, row-level security, storage buckets, seed data
```

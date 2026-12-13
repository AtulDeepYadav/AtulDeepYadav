// Turns Supabase rows into the shapes the public pages render, and holds the
// built-in content shown when Supabase isn't configured (no .env.local), so the
// site still works before the CMS is set up.
import { getPublicUrl } from "./storage";
import projectsJson from "../data/Projects.json";
import blogsJson from "../data/Blogs.json";
import galleryJson from "../data/Gallery.json";

export const PLACEHOLDER_IMAGE = "/placeholder.svg";

// ---------------------------------------------------------------------------
// Normalizers: Supabase row -> page shape
// ---------------------------------------------------------------------------

export function normalizeProject(row) {
  const images = (row.image_paths || []).map((p) => getPublicUrl("project-images", p)).filter(Boolean);
  const cover = getPublicUrl("project-images", row.cover_image_path) || images[0] || PLACEHOLDER_IMAGE;
  return {
    slug: row.slug,
    title: row.title,
    shortDescription: row.short_description,
    detailedDescription: row.detailed_description,
    technologies: row.technologies,
    contribution: row.contribution,
    challenges: row.challenges,
    impact: row.impact,
    link: row.link,
    cover,
    images: images.length ? images : [cover],
  };
}

export function normalizeBlog(row) {
  return {
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    category: row.category,
    date: row.published_date,
    image: getPublicUrl("blog-images", row.cover_image_path) || PLACEHOLDER_IMAGE,
    link: row.external_link,
    body: row.body || "",
  };
}

export function normalizeUpdate(row) {
  return {
    id: row.id,
    date: row.posted_on,
    body: row.body,
    link: row.link,
    // Update images share the gallery bucket (see src/admin/resources.js).
    image: getPublicUrl("gallery-images", row.image_path),
  };
}

export function normalizeGalleryImage(row) {
  return {
    src: getPublicUrl("gallery-images", row.image_path) || PLACEHOLDER_IMAGE,
    desc: row.description,
    alt: row.alt_text || row.description || "",
    date: row.taken_on,
    location: row.location,
  };
}

export function normalizeTimelineEvent(row) {
  return {
    year: row.year,
    title: row.title,
    description: row.description,
    // Timeline images share the gallery bucket (see src/admin/resources.js).
    image: getPublicUrl("gallery-images", row.image_path),
  };
}

// site_settings rows ({ key, value }) -> one settings object. Keys missing from
// the table fall back to the built-in defaults below.
export function normalizeSettings(rows) {
  const raw = Object.fromEntries((rows || []).map((r) => [r.key, r.value]));
  return {
    heroTagline: raw.hero_tagline ?? fallbackSettings.heroTagline,
    aboutBio: Array.isArray(raw.about_bio) ? raw.about_bio : fallbackSettings.aboutBio,
    contactEmail: raw.contact_email ?? fallbackSettings.contactEmail,
    resumeUrl: raw.resume_file_path ? getPublicUrl("resume", raw.resume_file_path) : null,
    socialLinks: raw.social_links ?? fallbackSettings.socialLinks,
    nowPage: raw.now_page?.body ? raw.now_page : fallbackSettings.nowPage,
  };
}

// ---------------------------------------------------------------------------
// Built-in content (used only when Supabase isn't configured)
// ---------------------------------------------------------------------------

export const fallbackProjects = projectsJson.map((p) => ({
  ...p,
  cover: p.image || PLACEHOLDER_IMAGE,
  images: p.images && p.images.length ? p.images : [p.image || PLACEHOLDER_IMAGE],
}));

export const fallbackBlogs = blogsJson;

export const fallbackGallery = galleryJson.map((g) => ({ ...g, alt: g.desc || "" }));

// Newest first. Only milestones with a known month.
export const fallbackUpdates = [
  {
    id: "miebach-2026",
    date: "2026-06-30",
    body: "Wrapped up my summer internship at **Miebach Consulting** in Gurugram. I built AI agents that turn raw ERP extracts into KPI-mapped supply-chain diagnostics, which cut diagnostic time by 20%.",
    link: null,
    image: null,
  },
  {
    id: "lt-2025",
    date: "2025-04-30",
    body: "Signed off from **Larsen & Toubro** after almost four years on the Jal Jeevan Mission in Rajasthan, and headed to IIM Lucknow for my MBA.",
    link: null,
    image: null,
  },
  {
    id: "ennjoy-2024",
    date: "2024-12-01",
    body: "Started **EnnJoy**, a platform for community micro-events and sports, to make it easier to find people to play and do things with.",
    link: null,
    image: null,
  },
];

// Milestones, oldest first (the About page shows newest first).
export const fallbackTimeline = [
  { year: "2017", title: "B.Tech, Aligarh Muslim University", description: "Joined Mechanical Engineering and the AMU Roboclub.", image: null },
  { year: "2018", title: "Top 25 at IIT Guwahati", description: "A smart street-light idea praised by NASA and ISRO scientists and featured in Dainik Jagran.", image: null },
  { year: "2019", title: "AIR 3, IIT Bombay Ideathon", description: "Also became a Certified SolidWorks Professional and a research intern at IIT Indore.", image: null },
  { year: "2020", title: "Co-founded College Canteen", description: "Started an ed-tech platform during the lockdown; captained AMU at ABU Robocon (AIR 22).", image: null },
  { year: "2021", title: "Graduated, joined L&T", description: "Best final-year project in the department, oxygen concentrators for COVID-19 patients, then Graduate Engineer Trainee at L&T.", image: null },
  { year: "2023", title: "Digital Ambassador of L&T", description: "Rolled out the Progress Tracker and e-Sign; rated Top Performer two years running.", image: null },
  { year: "2024", title: "Founded EnnJoy", description: "A platform for community micro-events and sports.", image: null },
  { year: "2025", title: "IIM Lucknow", description: "Started the MBA after almost four years at L&T, with admits from 9 IIMs, 4 IITs and MDI.", image: null },
  { year: "2026", title: "Miebach Consulting", description: "Consulting internship in supply chain; EnnJoy won Pitch Fest 2026; football gold at Sangharsh '26.", image: null },
];

export const fallbackSettings = {
  heroTagline:
    "I'm Atul Deep Yadav, an engineer turned MBA candidate at IIM Lucknow. I run complex operations, fix them with technology, and build products along the way.",
  aboutBio: [
    "I'm an MBA candidate at IIM Lucknow (Class of 2027) and a mechanical engineer from Aligarh Muslim University. Before the MBA I spent almost four years at Larsen & Toubro, executing ₹3,000 Cr of rural water-supply projects under the Jal Jeevan Mission that now bring tap water to more than 8 lakh people in Rajasthan.",
    "At L&T I learned that operations problems are usually information problems. Site progress reached managers a day late, approvals waited on paper, and cash got stuck between teams. So I built the tools to fix it: a real-time progress tracker, an e-Sign workflow and a review rhythm that accelerated ₹73 Cr of collections. That work earned me a fast-track promotion, two Top Performer ratings and the role of L&T Digital Ambassador.",
    "I've always built things on the side: robots that won national contests at AMU, an ed-tech platform that reached 17K+ users, and EnnJoy, a micro-events start-up that won Pitch Fest 2026 at IIM Lucknow. Most recently I interned at Miebach Consulting, using AI agents to speed up supply-chain diagnostics.",
    "This site is where I keep it all together: the work so far, what I write, and short updates as life moves. Off the clock you'll find me in goal on a football pitch, at a chess board, or on a squash court.",
  ],
  nowPage: {
    updated: "2026-12-14",
    body: [
      "## Studying",
      "I'm in the final year of my MBA at **IIM Lucknow**, spending most of my time on strategy, operations and the ever-growing reading list that comes with them.",
      "## Writing",
      "I'm moving my writing to this site: notes on operations, supply chains, building products, and what I'm learning along the way. [Subscribe](/blogs) if you'd like new posts by email.",
      "## Playing",
      "Football (usually in goal), chess, and squash or badminton whenever a court is free.",
      "---",
      "*This is a [now page](https://nownownow.com/about): what I'm focused on at this point in my life.*",
    ].join("\n\n"),
  },
  contactEmail: "atuldeepyadav.ady@gmail.com",
  // No resume is hosted until one is uploaded through the admin panel.
  resumeUrl: null,
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/atuldeepyadav/",
    github: "https://github.com/AtulDeepYadav",
    medium: "https://medium.com/@atuldeepyadav",
    twitter: "https://twitter.com/atuldeepyadav",
    instagram: "https://instagram.com/atuldeepyadav",
    facebook: "https://facebook.com/atuldeepyadav",
    youtube: "https://www.youtube.com/@atuldeepyadav",
  },
};

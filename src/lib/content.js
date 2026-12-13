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
  };
}

export function normalizeGalleryImage(row) {
  return {
    src: getPublicUrl("gallery-images", row.image_path) || PLACEHOLDER_IMAGE,
    desc: row.description,
    alt: row.alt_text || row.description || "",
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

export const fallbackTimeline = [
  { year: "1999", title: "Born", description: "Born in India. The journey begins!", image: null },
  { year: "2000", title: "First Steps", description: "Started exploring the world, one step at a time.", image: null },
  { year: "2020", title: "Sample Event With Image", description: "This is an example event with an image.", image: PLACEHOLDER_IMAGE },
];

export const fallbackSettings = {
  heroTagline:
    "Hi, I'm Atul Deep Yadav, a passionate product-focused engineer. Explore my work, resume, and blogs below!",
  aboutBio: [
    "Hi, I'm Atul Deep Yadav, an engineer-turned-MBA candidate at IIM Lucknow with 3+ years of experience at L&T, where I drove digital transformation in water infrastructure projects.",
    "I am passionate about solving real-world problems through a blend of technology, product thinking, and user empathy. My journey has taken me from engineering to management, and I thrive at the intersection of business and technology.",
    "I enjoy exploring robotics, AI, and building human-like bots as side projects. I believe in continuous learning and love collaborating with diverse teams to create meaningful impact.",
  ],
  contactEmail: "atuldeepyadav@gmail.com",
  // No resume is hosted until one is uploaded through the admin panel.
  resumeUrl: null,
  socialLinks: {
    github: "https://github.com/AtulDeepYadav",
    linkedin: "https://www.linkedin.com/in/atuldeepyadav/",
    twitter: "https://twitter.com/atuldeepyadav",
    facebook: "https://facebook.com/atuldeepyadav",
    instagram: "https://instagram.com/atuldeepyadav",
    youtube: "https://www.youtube.com/@atuldeepyadav",
  },
};

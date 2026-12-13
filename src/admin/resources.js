// Field definitions for each content table the admin panel edits. ResourceManager
// renders the list + form from these, so adding a column to the schema only needs a
// new entry here.
//
// Field types: text, slug, textarea, url, date, number, checkbox, image (one Storage
// path), images (array of Storage paths).

const published = { name: "is_published", label: "Published (visible on the site)", type: "checkbox", default: true };

export const resources = {
  projects: {
    label: "Projects",
    singular: "project",
    table: "projects",
    bucket: "project-images",
    orderField: "display_order",
    titleField: "title",
    thumbField: "cover_image_path",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "URL slug", type: "slug", from: "title", required: true, help: "Used in the page address: /projects/<slug>" },
      { name: "short_description", label: "Short description", type: "textarea", rows: 2, help: "Shown on the project card." },
      { name: "detailed_description", label: "Detailed description", type: "textarea", rows: 6 },
      { name: "technologies", label: "Technologies", type: "text", help: "Comma-separated, e.g. React, Python, Figma" },
      { name: "contribution", label: "My contribution", type: "textarea", rows: 3 },
      { name: "challenges", label: "Challenges", type: "textarea", rows: 3 },
      { name: "impact", label: "Impact", type: "textarea", rows: 3 },
      { name: "link", label: "Link", type: "url" },
      { name: "cover_image_path", label: "Cover image", type: "image" },
      { name: "image_paths", label: "More images", type: "images" },
      published,
    ],
  },

  blogs: {
    label: "Blogs",
    singular: "blog post",
    table: "blogs",
    bucket: "blog-images",
    orderField: "display_order",
    titleField: "title",
    thumbField: "cover_image_path",
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "slug", label: "URL slug", type: "slug", from: "title", required: true, help: "Used in the page address: /blogs/<slug>" },
      { name: "summary", label: "Summary", type: "textarea", rows: 3 },
      { name: "category", label: "Category", type: "text" },
      { name: "published_date", label: "Published date", type: "date" },
      { name: "body", label: "Post (Markdown)", type: "textarea", rows: 20, help: "Write the full post here and it is published on your site. Markdown works: ## Heading, **bold**, *italic*, [link](https://...), - bullet lists, > quotes. Leave empty to link out to the article link below instead." },
      { name: "external_link", label: "External link (optional)", type: "url", help: "Only used when the post above is empty: the post then links to this page instead." },
      { name: "cover_image_path", label: "Cover image", type: "image" },
      published,
    ],
  },

  updates: {
    label: "Updates",
    singular: "update",
    table: "updates",
    // Update images live alongside the gallery's (same public-read/owner-write policies).
    bucket: "gallery-images",
    orderField: "display_order",
    titleField: "body",
    subtitleField: "posted_on",
    thumbField: "image_path",
    fields: [
      { name: "posted_on", label: "Date", type: "date", required: true, default: new Date().toISOString().slice(0, 10) },
      { name: "body", label: "Update", type: "textarea", rows: 4, required: true, help: "One to three lines. You can use **bold**, *italic* and [link text](https://...)." },
      { name: "link", label: "Link (optional)", type: "url" },
      { name: "image_path", label: "Photo (optional)", type: "image" },
      published,
    ],
  },

  gallery: {
    label: "Photo diary",
    singular: "image",
    table: "gallery_images",
    bucket: "gallery-images",
    orderField: "display_order",
    titleField: "description",
    thumbField: "image_path",
    fields: [
      { name: "image_path", label: "Image", type: "image", required: true },
      { name: "description", label: "Caption", type: "textarea", rows: 2 },
      { name: "taken_on", label: "Date", type: "date", help: "The photo diary is sorted by this date, newest first." },
      { name: "location", label: "Place", type: "text", help: "e.g. IIM Lucknow, or Jaipur" },
      { name: "alt_text", label: "Alt text", type: "text", help: "Describes the image for screen readers." },
      published,
    ],
  },

  timeline: {
    label: "Timeline",
    singular: "timeline event",
    table: "timeline_events",
    // The schema has no dedicated timeline bucket; these images live alongside the
    // gallery's, which has the same public-read/owner-write policies.
    bucket: "gallery-images",
    orderField: "sort_key",
    titleField: "title",
    subtitleField: "year",
    thumbField: "image_path",
    fields: [
      { name: "year", label: "Year or range", type: "text", required: true, help: "e.g. 2024 or 2021-2024" },
      { name: "title", label: "Title", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea", rows: 3 },
      { name: "image_path", label: "Image", type: "image" },
      published,
    ],
  },
};

export function slugify(text) {
  return (text || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function emptyValues(config) {
  const values = {};
  config.fields.forEach((f) => {
    if (f.default !== undefined) values[f.name] = f.default;
    else if (f.type === "images") values[f.name] = [];
    else if (f.type === "checkbox") values[f.name] = false;
    else values[f.name] = "";
  });
  return values;
}

// Every Storage path a row references, so the panel can clean up files that are
// no longer used after an edit, a cancelled edit, or a delete.
export function storagePaths(config, values) {
  const paths = [];
  config.fields.forEach((f) => {
    if (f.type === "image" && values[f.name]) paths.push(values[f.name]);
    if (f.type === "images") paths.push(...(values[f.name] || []));
  });
  return paths;
}

// Turn a Supabase/Postgres error into something actionable for the site owner.
export function friendlyError(error) {
  if (!error) return null;
  const msg = error.message || String(error);
  if (error.code === "23505") return "That slug is already used by another entry. Pick a different one.";
  if (/row-level security|violates.*policy|Unauthorized|403/i.test(msg)) {
    return "Supabase refused the change. The signed-in account is probably not the owner UUID set in supabase/schema.sql.";
  }
  return msg;
}

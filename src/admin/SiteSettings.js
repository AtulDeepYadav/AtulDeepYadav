import React, { useEffect, useRef, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { getPublicUrl, uploadFile, deleteFile } from "../lib/storage";
import { friendlyError } from "./resources";

const SOCIALS = ["linkedin", "github", "medium", "twitter", "instagram", "facebook", "youtube"];
const RESUME_BUCKET = "resume";

// Edits the key/value rows in site_settings (see supabase/schema.sql for the shape
// of each value).
export default function SiteSettings() {
  const [form, setForm] = useState(null);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const savedResume = useRef(null);
  const uploaded = useRef([]);

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase.from("site_settings").select("*");
      if (error) {
        setError(friendlyError(error));
        return;
      }
      const s = Object.fromEntries((data || []).map((r) => [r.key, r.value]));
      savedResume.current = s.resume_file_path || null;
      setForm({
        hero_tagline: s.hero_tagline || "",
        // One paragraph per blank-line-separated block.
        about_bio: Array.isArray(s.about_bio) ? s.about_bio.join("\n\n") : "",
        contact_email: s.contact_email || "",
        resume_file_path: s.resume_file_path || null,
        social_links: { ...Object.fromEntries(SOCIALS.map((k) => [k, ""])), ...(s.social_links || {}) },
        now_body: s.now_page?.body || "",
        now_updated: s.now_page?.updated || "",
      });
    })();
  }, []);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const setSocial = (key, value) => setForm((f) => ({ ...f, social_links: { ...f.social_links, [key]: value } }));

  async function uploadResume(file) {
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const path = await uploadFile(RESUME_BUCKET, file);
      uploaded.current.push(path);
      set("resume_file_path", path);
    } catch (e) {
      setError(friendlyError(e));
    }
    setUploading(false);
  }

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setNotice(null);

    const socials = Object.fromEntries(
      Object.entries(form.social_links).map(([k, v]) => [k, v.trim()]).filter(([, v]) => v)
    );
    const now = new Date().toISOString();
    const rows = [
      { key: "hero_tagline", value: form.hero_tagline.trim() },
      { key: "about_bio", value: form.about_bio.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean) },
      { key: "contact_email", value: form.contact_email.trim() },
      { key: "resume_file_path", value: form.resume_file_path },
      { key: "social_links", value: socials },
      // Saving the Now page stamps today's date unless one was set by hand.
      ...(form.now_body.trim()
        ? [{ key: "now_page", value: { body: form.now_body.trim(), updated: form.now_updated || new Date().toISOString().slice(0, 10) } }]
        : []),
    ].map((r) => ({ ...r, updated_at: now }));

    const { error } = await supabase.from("site_settings").upsert(rows);
    setSaving(false);
    if (error) {
      setError(friendlyError(error));
      return;
    }

    // Remove resume files that are no longer the current one.
    const stale = [savedResume.current, ...uploaded.current].filter((p) => p && p !== form.resume_file_path);
    await Promise.all([...new Set(stale)].map((p) => deleteFile(RESUME_BUCKET, p).catch(() => {})));
    savedResume.current = form.resume_file_path;
    uploaded.current = [];
    setNotice("Settings saved.");
  }

  if (!form) {
    return error ? <div className="alert alert-danger">{error}</div>
      : <div className="spinner-border spinner-border-sm" role="status" aria-label="Loading" />;
  }

  return (
    <form onSubmit={save} style={{ maxWidth: 820 }}>
      <h1 className="h4 mb-3">Site settings</h1>
      {notice && <div className="alert alert-success py-2">{notice}</div>}

      <div className="card card-body mb-3">
        <h2 className="h6 text-uppercase text-muted">Home & About</h2>
        <div className="mb-3">
          <label htmlFor="hero" className="form-label fw-semibold">Home page tagline</label>
          <textarea id="hero" className="form-control" rows={2}
            value={form.hero_tagline} onChange={(e) => set("hero_tagline", e.target.value)} />
        </div>
        <div className="mb-3">
          <label htmlFor="bio" className="form-label fw-semibold">About me</label>
          <textarea id="bio" className="form-control" rows={8}
            value={form.about_bio} onChange={(e) => set("about_bio", e.target.value)} />
          <div className="form-text">Leave a blank line between paragraphs.</div>
        </div>
      </div>

      <div className="card card-body mb-3">
        <h2 className="h6 text-uppercase text-muted">Now page</h2>
        <div className="mb-3">
          <label htmlFor="now" className="form-label fw-semibold">What I'm focused on now (Markdown)</label>
          <textarea id="now" className="form-control font-monospace" rows={10}
            value={form.now_body} onChange={(e) => set("now_body", e.target.value)} />
          <div className="form-text">Shown at /now. Use ## for headings. Leave empty to keep the built-in text.</div>
        </div>
        <div style={{ maxWidth: 240 }}>
          <label htmlFor="now-updated" className="form-label">Last updated</label>
          <input id="now-updated" type="date" className="form-control"
            value={form.now_updated} onChange={(e) => set("now_updated", e.target.value)} />
        </div>
      </div>

      <div className="card card-body mb-3">
        <h2 className="h6 text-uppercase text-muted">Resume</h2>
        {form.resume_file_path ? (
          <div className="d-flex align-items-center gap-3 mb-2">
            <a href={getPublicUrl(RESUME_BUCKET, form.resume_file_path)} target="_blank" rel="noopener noreferrer">
              Current resume (opens in new tab)
            </a>
            <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => set("resume_file_path", null)}>
              Remove
            </button>
          </div>
        ) : (
          <p className="text-muted small mb-2">No resume uploaded.</p>
        )}
        <input type="file" accept="application/pdf" className="form-control" disabled={uploading}
          aria-label="Upload resume PDF"
          onChange={(e) => { uploadResume(e.target.files[0]); e.target.value = ""; }} />
        {uploading && <div className="form-text">Uploading…</div>}
      </div>

      <div className="card card-body mb-3">
        <h2 className="h6 text-uppercase text-muted">Contact & social</h2>
        <div className="mb-3">
          <label htmlFor="email" className="form-label fw-semibold">Contact email</label>
          <input id="email" type="email" className="form-control"
            value={form.contact_email} onChange={(e) => set("contact_email", e.target.value)} />
        </div>
        <div className="row g-3">
          {SOCIALS.map((k) => (
            <div className="col-md-6" key={k}>
              <label htmlFor={`social-${k}`} className="form-label text-capitalize">{k}</label>
              <input id={`social-${k}`} type="url" className="form-control" placeholder="https://"
                value={form.social_links[k] || ""} onChange={(e) => setSocial(k, e.target.value)} />
            </div>
          ))}
        </div>
        <div className="form-text">Leave a link empty to hide that icon.</div>
      </div>

      {error && <div className="alert alert-danger py-2">{error}</div>}
      <button type="submit" className="btn btn-dark" disabled={saving || uploading}>
        {saving ? "Saving…" : "Save settings"}
      </button>
    </form>
  );
}

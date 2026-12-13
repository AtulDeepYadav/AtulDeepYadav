import React, { useState } from "react";

// Share buttons for a post. Uses plain share URLs, no third-party scripts.
export default function ShareLinks({ title }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? window.location.href : "";
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  }

  return (
    <div className="share">
      <span className="small-caps">Share</span>
      <a className="icon-btn" href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn"><i className="bi bi-linkedin" /></a>
      <a className="icon-btn" href={`https://twitter.com/intent/tweet?url=${u}&text=${t}`} target="_blank" rel="noopener noreferrer" aria-label="Share on X"><i className="bi bi-twitter-x" /></a>
      <a className="icon-btn" href={`https://wa.me/?text=${t}%20${u}`} target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp"><i className="bi bi-whatsapp" /></a>
      <button type="button" className="icon-btn" onClick={copy} aria-label="Copy link">
        <i className={`bi ${copied ? "bi-check2" : "bi-link-45deg"}`} />
      </button>
    </div>
  );
}

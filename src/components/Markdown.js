import React, { useMemo } from "react";
import { marked } from "marked";
import DOMPurify from "dompurify";

// Renders Markdown written in the admin panel (blog posts, the Now page).
// Loaded lazily via LazyMarkdown so the parser stays out of the main bundle.
marked.setOptions({ gfm: true });

// Open off-site links in a new tab.
DOMPurify.addHook("afterSanitizeAttributes", (node) => {
  if (node.tagName === "A") {
    const href = node.getAttribute("href") || "";
    if (/^https?:\/\//i.test(href) && !href.startsWith(window.location.origin)) {
      node.setAttribute("target", "_blank");
      node.setAttribute("rel", "noopener noreferrer");
    }
  }
});

export default function Markdown({ text, className = "" }) {
  const html = useMemo(() => DOMPurify.sanitize(marked.parse(text || "")), [text]);
  return <div className={`markdown ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

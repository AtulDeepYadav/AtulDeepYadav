import React, { Suspense, lazy } from "react";

const Markdown = lazy(() => import("./Markdown"));

export default function LazyMarkdown(props) {
  return (
    <Suspense fallback={<div className="muted">Loading…</div>}>
      <Markdown {...props} />
    </Suspense>
  );
}

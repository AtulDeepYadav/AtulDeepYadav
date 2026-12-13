import React from "react";

// Loading / error / empty placeholder for a content section. Renders nothing
// once there is content to show.
const ContentState = ({ loading, error, empty, emptyText, what = "this section" }) => {
  if (loading) {
    return (
      <div className="text-center py-4">
        <div className="spinner-border spinner-border-sm" role="status" aria-label={`Loading ${what}`} />
      </div>
    );
  }
  if (error) return <div className="text-center text-muted py-3">Couldn't load {what} right now. Please try again later.</div>;
  if (empty) return <div className="text-center text-muted py-3">{emptyText || `Nothing here yet.`}</div>;
  return null;
};

export default ContentState;

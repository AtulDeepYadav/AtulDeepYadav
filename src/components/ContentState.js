import React from "react";

// Loading / error / empty placeholder for a content section. Renders nothing
// once there is content to show.
const ContentState = ({ loading, error, empty, emptyText, what = "this section", icon = "bi-hourglass-split" }) => {
  if (loading) {
    return (
      <div className="text-center py-4 muted">
        <div className="spinner-border spinner-border-sm" role="status" aria-label={`Loading ${what}`} />
      </div>
    );
  }
  if (error) {
    return (
      <div className="empty-state">
        <i className="bi bi-cloud-slash" aria-hidden="true" />
        Couldn't load {what} right now. Please try again later.
      </div>
    );
  }
  if (empty) {
    return (
      <div className="empty-state">
        <i className={`bi ${icon}`} aria-hidden="true" />
        {emptyText || "Nothing here yet."}
      </div>
    );
  }
  return null;
};

export default ContentState;

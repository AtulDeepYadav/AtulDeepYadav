import React, { useState } from "react";
import { getPublicUrl, uploadFile } from "../lib/storage";
import { friendlyError } from "./resources";

const thumbStyle = { width: 120, height: 90, objectFit: "cover", borderRadius: 6, border: "1px solid #dee2e6" };

// Files upload as soon as they're picked, and the returned Storage path is what the
// form holds. RecordForm tracks those uploads so it can delete them if the edit is
// cancelled, and deletes replaced files once a save succeeds.
function useUploader(bucket, onUploaded) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  async function upload(files) {
    if (!files.length) return;
    setUploading(true);
    setError(null);
    try {
      const paths = [];
      for (const file of files) paths.push(await uploadFile(bucket, file));
      onUploaded(paths);
    } catch (e) {
      setError(friendlyError(e));
    } finally {
      setUploading(false);
    }
  }

  return { uploading, error, upload };
}

export function ImageField({ bucket, value, onChange, onUploaded, id, accept = "image/*" }) {
  const { uploading, error, upload } = useUploader(bucket, (paths) => {
    onUploaded(paths);
    onChange(paths[0]);
  });

  return (
    <div>
      {value && (
        <div className="d-flex align-items-center gap-3 mb-2">
          <img src={getPublicUrl(bucket, value)} alt="" style={thumbStyle} />
          <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => onChange("")}>
            Remove
          </button>
        </div>
      )}
      <input
        id={id}
        type="file"
        accept={accept}
        className="form-control"
        disabled={uploading}
        onChange={(e) => {
          upload([...e.target.files]);
          e.target.value = "";
        }}
      />
      {uploading && <div className="form-text">Uploading…</div>}
      {error && <div className="text-danger small mt-1">{error}</div>}
    </div>
  );
}

export function MultiImageField({ bucket, value = [], onChange, onUploaded, id }) {
  const { uploading, error, upload } = useUploader(bucket, (paths) => {
    onUploaded(paths);
    onChange([...value, ...paths]);
  });

  return (
    <div>
      {value.length > 0 && (
        <div className="d-flex flex-wrap gap-3 mb-2">
          {value.map((path) => (
            <div key={path} className="text-center">
              <img src={getPublicUrl(bucket, path)} alt="" style={thumbStyle} />
              <div>
                <button
                  type="button"
                  className="btn btn-link btn-sm text-danger p-0"
                  onClick={() => onChange(value.filter((p) => p !== path))}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      <input
        id={id}
        type="file"
        accept="image/*"
        multiple
        className="form-control"
        disabled={uploading}
        onChange={(e) => {
          upload([...e.target.files]);
          e.target.value = "";
        }}
      />
      {uploading && <div className="form-text">Uploading…</div>}
      {error && <div className="text-danger small mt-1">{error}</div>}
    </div>
  );
}

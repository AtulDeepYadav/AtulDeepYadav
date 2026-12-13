import React, { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import { getPublicUrl, deleteFile } from "../lib/storage";
import { resources, emptyValues, storagePaths, slugify, friendlyError } from "./resources";
import { ImageField, MultiImageField } from "./ImageFields";

export function ResourceRoute() {
  const { resource } = useParams();
  const config = resources[resource];
  if (!config) return <p>Unknown section.</p>;
  // key: reset all state when switching sections.
  return <ResourceManager key={resource} config={config} />;
}

async function deleteFilesQuietly(bucket, paths) {
  // Cleanup is best-effort: a leftover file in Storage is harmless, and failing
  // here shouldn't block the save/delete the owner asked for.
  await Promise.all(paths.map((p) => deleteFile(bucket, p).catch(() => {})));
}

function ResourceManager({ config }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(null); // null = list view; {} = new; row = edit
  const [notice, setNotice] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from(config.table)
      .select("*")
      .order(config.orderField, { ascending: true })
      .order("created_at", { ascending: true });
    if (error) setError(friendlyError(error));
    else {
      setRows(data || []);
      setError(null);
    }
    setLoading(false);
  }, [config]);

  useEffect(() => {
    load();
  }, [load]);

  async function move(index, delta) {
    const a = rows[index];
    const b = rows[index + delta];
    if (!a || !b) return;
    setBusyId(a.id);
    // Renumber the whole list in its new order rather than swapping the two values,
    // so rows that share an order number (e.g. all 0) still move as expected.
    const next = [...rows];
    next[index] = b;
    next[index + delta] = a;
    const updates = next
      .map((row, i) => ({ row, order: i + 1 }))
      .filter(({ row, order }) => row[config.orderField] !== order);
    for (const { row, order } of updates) {
      const { error } = await supabase.from(config.table).update({ [config.orderField]: order }).eq("id", row.id);
      if (error) {
        setError(friendlyError(error));
        break;
      }
    }
    setBusyId(null);
    load();
  }

  async function remove(row) {
    const name = row[config.titleField] || `this ${config.singular}`;
    if (!window.confirm(`Delete "${name}"? This also deletes its uploaded images and can't be undone.`)) return;
    setBusyId(row.id);
    const { error } = await supabase.from(config.table).delete().eq("id", row.id);
    if (error) setError(friendlyError(error));
    else {
      await deleteFilesQuietly(config.bucket, storagePaths(config, row));
      setNotice(`Deleted "${name}".`);
    }
    setBusyId(null);
    load();
  }

  async function togglePublished(row) {
    setBusyId(row.id);
    const { error } = await supabase
      .from(config.table)
      .update({ is_published: !row.is_published, updated_at: new Date().toISOString() })
      .eq("id", row.id);
    if (error) setError(friendlyError(error));
    setBusyId(null);
    load();
  }

  if (editing) {
    const nextOrder = rows.reduce((max, r) => Math.max(max, r[config.orderField] || 0), 0) + 1;
    return (
      <RecordForm
        config={config}
        initial={editing}
        nextOrder={nextOrder}
        onDone={(message) => {
          setEditing(null);
          if (message) setNotice(message);
          load();
        }}
      />
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h4 mb-0">{config.label}</h1>
        <button className="btn btn-dark" onClick={() => { setNotice(null); setEditing({}); }}>
          + New {config.singular}
        </button>
      </div>

      {notice && (
        <div className="alert alert-success py-2 d-flex justify-content-between">
          <span>{notice}</span>
          <button className="btn-close" aria-label="Dismiss" onClick={() => setNotice(null)} />
        </div>
      )}
      {error && <div className="alert alert-danger py-2">{error}</div>}

      {loading ? (
        <div className="spinner-border spinner-border-sm" role="status" aria-label="Loading" />
      ) : rows.length === 0 ? (
        <div className="text-muted border rounded bg-white p-4 text-center">
          No {config.label.toLowerCase()} yet.
        </div>
      ) : (
        <div className="list-group">
          {rows.map((row, i) => {
            const thumb = getPublicUrl(config.bucket, row[config.thumbField]);
            const busy = busyId === row.id;
            return (
              <div key={row.id} className="list-group-item d-flex align-items-center gap-3 flex-wrap">
                <div className="btn-group-vertical btn-group-sm">
                  <button className="btn btn-outline-secondary py-0" aria-label="Move up"
                    disabled={i === 0 || busyId} onClick={() => move(i, -1)}>▲</button>
                  <button className="btn btn-outline-secondary py-0" aria-label="Move down"
                    disabled={i === rows.length - 1 || busyId} onClick={() => move(i, 1)}>▼</button>
                </div>
                {thumb ? (
                  <img src={thumb} alt="" style={{ width: 64, height: 48, objectFit: "cover", borderRadius: 4 }} />
                ) : (
                  <div className="bg-secondary-subtle rounded" style={{ width: 64, height: 48 }} />
                )}
                <div className="flex-grow-1" style={{ minWidth: 160 }}>
                  <div className="fw-semibold">{row[config.titleField] || <em className="text-muted">Untitled</em>}</div>
                  {config.subtitleField && <div className="small text-muted">{row[config.subtitleField]}</div>}
                </div>
                <button
                  className={`badge border-0 ${row.is_published ? "text-bg-success" : "text-bg-secondary"}`}
                  title="Click to toggle"
                  disabled={busy}
                  onClick={() => togglePublished(row)}
                >
                  {row.is_published ? "Published" : "Draft"}
                </button>
                <div className="btn-group btn-group-sm">
                  <button className="btn btn-outline-dark" disabled={busy} onClick={() => { setNotice(null); setEditing(row); }}>
                    Edit
                  </button>
                  <button className="btn btn-outline-danger" disabled={busy} onClick={() => remove(row)}>
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function RecordForm({ config, initial, nextOrder, onDone }) {
  const isNew = !initial.id;
  const [values, setValues] = useState(() => {
    const base = emptyValues(config);
    config.fields.forEach((f) => {
      if (initial[f.name] !== undefined && initial[f.name] !== null) base[f.name] = initial[f.name];
    });
    return base;
  });
  // Auto-fill the slug from the title until the owner edits the slug by hand.
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const uploadedThisSession = useRef([]);

  const originalPaths = storagePaths(config, initial);

  function set(name, value) {
    setValues((prev) => {
      const next = { ...prev, [name]: value };
      config.fields.forEach((f) => {
        if (f.type === "slug" && f.from === name && !slugTouched) next[f.name] = slugify(value);
      });
      return next;
    });
  }

  async function cancel() {
    const unsaved = uploadedThisSession.current.filter((p) => !originalPaths.includes(p));
    await deleteFilesQuietly(config.bucket, unsaved);
    onDone(null);
  }

  async function save(e) {
    e.preventDefault();
    const missing = config.fields.filter((f) => f.required && !String(values[f.name] ?? "").trim());
    if (missing.length) {
      setError(`Please fill in: ${missing.map((f) => f.label).join(", ")}.`);
      return;
    }

    const payload = {};
    config.fields.forEach((f) => {
      let v = values[f.name];
      if (typeof v === "string") v = v.trim();
      // Store empty optional fields as NULL, not "", so the site can test for them.
      if (v === "" && f.type !== "slug") v = null;
      if (f.type === "slug") v = slugify(v);
      payload[f.name] = v;
    });

    setSaving(true);
    setError(null);
    let result;
    if (isNew) {
      result = await supabase.from(config.table).insert({ ...payload, [config.orderField]: nextOrder });
    } else {
      result = await supabase
        .from(config.table)
        .update({ ...payload, updated_at: new Date().toISOString() })
        .eq("id", initial.id);
    }
    setSaving(false);

    if (result.error) {
      setError(friendlyError(result.error));
      return;
    }

    // Delete files that were replaced/removed, plus uploads that ended up unused.
    const kept = storagePaths(config, payload);
    const stale = [...new Set([...originalPaths, ...uploadedThisSession.current])].filter((p) => !kept.includes(p));
    await deleteFilesQuietly(config.bucket, stale);

    const name = payload[config.titleField] || config.singular;
    onDone(isNew ? `Added "${name}".` : `Saved "${name}".`);
  }

  const trackUploads = (paths) => {
    uploadedThisSession.current.push(...paths);
  };

  return (
    <form onSubmit={save} style={{ maxWidth: 820 }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h4 mb-0">{isNew ? `New ${config.singular}` : `Edit ${config.singular}`}</h1>
        <button type="button" className="btn btn-link" onClick={cancel} disabled={saving}>
          ← Back to list
        </button>
      </div>

      <div className="card card-body">
        {config.fields.map((f) => {
          const id = `field-${f.name}`;
          const label = (
            <label htmlFor={id} className="form-label fw-semibold">
              {f.label}{f.required && <span className="text-danger"> *</span>}
            </label>
          );
          let input;
          switch (f.type) {
            case "checkbox":
              return (
                <div className="form-check mb-3" key={f.name}>
                  <input id={id} type="checkbox" className="form-check-input"
                    checked={!!values[f.name]} onChange={(e) => set(f.name, e.target.checked)} />
                  <label htmlFor={id} className="form-check-label">{f.label}</label>
                </div>
              );
            case "textarea":
              input = <textarea id={id} className="form-control" rows={f.rows || 3}
                value={values[f.name]} onChange={(e) => set(f.name, e.target.value)} />;
              break;
            case "image":
              input = <ImageField id={id} bucket={config.bucket} value={values[f.name]}
                onChange={(v) => set(f.name, v)} onUploaded={trackUploads} />;
              break;
            case "images":
              input = <MultiImageField id={id} bucket={config.bucket} value={values[f.name]}
                onChange={(v) => set(f.name, v)} onUploaded={trackUploads} />;
              break;
            case "slug":
              input = <input id={id} type="text" className="form-control font-monospace"
                value={values[f.name]}
                onChange={(e) => { setSlugTouched(true); set(f.name, e.target.value); }}
                onBlur={(e) => set(f.name, slugify(e.target.value))} />;
              break;
            default:
              input = <input id={id} type={f.type === "url" ? "url" : f.type === "date" ? "date" : "text"}
                className="form-control" placeholder={f.type === "url" ? "https://" : undefined}
                value={values[f.name]} onChange={(e) => set(f.name, e.target.value)} />;
          }
          return (
            <div className="mb-3" key={f.name}>
              {label}
              {input}
              {f.help && <div className="form-text">{f.help}</div>}
            </div>
          );
        })}

        {error && <div className="alert alert-danger py-2">{error}</div>}

        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-dark" disabled={saving}>
            {saving ? "Saving…" : isNew ? `Add ${config.singular}` : "Save changes"}
          </button>
          <button type="button" className="btn btn-outline-secondary" onClick={cancel} disabled={saving}>
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
}

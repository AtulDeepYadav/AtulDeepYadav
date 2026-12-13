import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { friendlyError } from "./resources";

// Newsletter sign-ups: view, export to CSV (for Mailchimp, Buttondown, etc.), remove.
export default function Subscribers() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState(null);

  async function load() {
    const { data, error } = await supabase.from("subscribers").select("*").order("created_at", { ascending: false });
    if (error) setError(friendlyError(error));
    else setRows(data || []);
  }

  useEffect(() => {
    load();
  }, []);

  function exportCsv() {
    const lines = ["email,subscribed_at", ...rows.map((r) => `${r.email},${r.created_at}`)];
    const blob = new Blob([lines.join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `subscribers-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  async function remove(row) {
    if (!window.confirm(`Remove ${row.email} from the list?`)) return;
    const { error } = await supabase.from("subscribers").delete().eq("id", row.id);
    if (error) setError(friendlyError(error));
    else setRows((rs) => rs.filter((r) => r.id !== row.id));
  }

  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!rows) return <div className="spinner-border spinner-border-sm" role="status" aria-label="Loading" />;

  return (
    <div style={{ maxWidth: 820 }}>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h4 mb-0">Subscribers <span className="text-muted fs-6">({rows.length})</span></h1>
        <button type="button" className="btn btn-sm btn-outline-dark" onClick={exportCsv} disabled={rows.length === 0}>
          Export CSV
        </button>
      </div>
      <p className="text-muted small">
        People who signed up on the site. To send a newsletter, export the list and import it into an email tool
        such as Buttondown or Mailchimp.
      </p>
      {rows.length === 0 ? (
        <p className="text-muted">No subscribers yet.</p>
      ) : (
        <ul className="list-group">
          {rows.map((r) => (
            <li key={r.id} className="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <div>{r.email}</div>
                <div className="small text-muted">{new Date(r.created_at).toLocaleDateString("en-IN")}</div>
              </div>
              <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => remove(r)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

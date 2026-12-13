import React, { useEffect, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { supabase, isSupabaseConfigured } from "../lib/supabaseClient";
import { useAuth } from "../hooks/useAuth";
import { resources } from "./resources";

// Everything under /admin. Signed-out visitors see the login form; there is no
// public sign-up, and Supabase RLS (owner UUID in supabase/schema.sql) is what
// actually guards writes, so this gate is about UX, not security.
export default function AdminApp() {
  const { session, user, loading } = useAuth();

  useEffect(() => {
    const prev = document.title;
    document.title = "Admin · ADY Portfolio";
    // Keep the admin area out of search results.
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => {
      document.title = prev;
      meta.remove();
    };
  }, []);

  if (!isSupabaseConfigured) return <NotConfigured />;
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
        <div className="spinner-border" role="status" aria-label="Loading" />
      </div>
    );
  }
  if (!session) return <Login />;

  const navClass = ({ isActive }) => `nav-link px-3 py-2 rounded ${isActive ? "active" : "text-dark"}`;

  return (
    <div className="bg-light" style={{ minHeight: "100vh" }}>
      <style>{"@media (min-width: 768px) { .admin-sidebar { min-height: calc(100vh - 56px); } }"}</style>
      <nav className="navbar navbar-dark bg-dark">
        <div className="container-fluid">
          <span className="navbar-brand fw-semibold">ADY Admin</span>
          <div className="d-flex align-items-center gap-3">
            <span className="text-white-50 small d-none d-sm-inline">{user?.email}</span>
            <Link className="btn btn-sm btn-outline-light" to="/" target="_blank" rel="noopener noreferrer">
              View site
            </Link>
            <button className="btn btn-sm btn-light" onClick={() => supabase.auth.signOut()}>
              Sign out
            </button>
          </div>
        </div>
      </nav>
      <div className="container-fluid">
        <div className="row">
          <aside className="col-md-3 col-lg-2 py-3 border-end bg-white admin-sidebar">
            <ul className="nav nav-pills flex-md-column gap-1">
              {Object.entries(resources).map(([key, r]) => (
                <li className="nav-item" key={key}>
                  <NavLink className={navClass} to={`/admin/${key}`}>{r.label}</NavLink>
                </li>
              ))}
              <li className="nav-item">
                <NavLink className={navClass} to="/admin/subscribers">Subscribers</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={navClass} to="/admin/settings">Site settings</NavLink>
              </li>
            </ul>
          </aside>
          <main className="col-md-9 col-lg-10 py-4 px-md-4">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
    setBusy(false);
  }

  return (
    <div className="bg-light d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
      <form className="card shadow-sm p-4" style={{ width: "100%", maxWidth: 380 }} onSubmit={handleSubmit}>
        <h1 className="h4 mb-3">Admin sign in</h1>
        <div className="mb-3">
          <label htmlFor="admin-email" className="form-label">Email</label>
          <input id="admin-email" type="email" className="form-control" autoComplete="username"
            value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label htmlFor="admin-password" className="form-label">Password</label>
          <input id="admin-password" type="password" className="form-control" autoComplete="current-password"
            value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        {error && <div className="alert alert-danger py-2 small">{error}</div>}
        <button className="btn btn-dark w-100" type="submit" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
        <Link to="/" className="small text-center mt-3">Back to site</Link>
      </form>
    </div>
  );
}

function NotConfigured() {
  return (
    <div className="container py-5" style={{ maxWidth: 640 }}>
      <h1 className="h4">Admin panel isn't connected yet</h1>
      <p>The app can't find its Supabase settings. To set it up:</p>
      <ol>
        <li>Create a Supabase project and an owner user (Authentication → Users → Add user).</li>
        <li>Put that user's UUID into <code>supabase/schema.sql</code> and run it in the SQL Editor.</li>
        <li>Copy <code>.env.example</code> to <code>.env.local</code> and fill in the Project URL and anon key.</li>
        <li>Restart <code>npm start</code>.</li>
      </ol>
      <Link to="/">Back to site</Link>
    </div>
  );
}

import React, { useState } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabaseClient";

// Newsletter sign-up. Stores the address in the `subscribers` table; the owner
// sees and exports the list from /admin/subscribers. Hidden until Supabase is set up.
export default function Subscribe({ title = "Get new posts by email", text = "Essays and the occasional update. No spam; unsubscribe any time by replying to any email.", compact = false }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [website, setWebsite] = useState(""); // honeypot: bots fill it, people don't see it

  if (!isSupabaseConfigured) return null;

  async function submit(e) {
    e.preventDefault();
    if (website) return setStatus("done");
    setStatus("sending");
    const { error } = await supabase.from("subscribers").insert({ email: email.trim() });
    // A duplicate (23505) is treated as success so the form never reveals who is subscribed.
    if (error && error.code !== "23505") {
      // eslint-disable-next-line no-console
      console.error("Subscribe failed:", error);
      setStatus("error");
    } else {
      setStatus("done");
      setEmail("");
    }
  }

  return (
    <div className={`subscribe ${compact ? "subscribe-compact" : ""}`}>
      <div>
        <h3 className="h-card mb-1">{title}</h3>
        <p className="muted small mb-0">{text}</p>
      </div>
      {status === "done" ? (
        <p className="subscribe-done mb-0">
          <i className="bi bi-check2-circle" /> You're on the list. Thank you!
        </p>
      ) : (
        <form onSubmit={submit} className="subscribe-form">
          <label htmlFor="subscribe-email" className="visually-hidden">Email address</label>
          <input id="subscribe-email" type="email" required placeholder="you@example.com" className="form-control"
            value={email} onChange={(e) => setEmail(e.target.value)} disabled={status === "sending"} />
          <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="d-none"
            value={website} onChange={(e) => setWebsite(e.target.value)} />
          <button type="submit" className="btn-x btn-primary-x" disabled={status === "sending"}>
            {status === "sending" ? "Subscribing…" : "Subscribe"}
          </button>
          {status === "error" && <p className="small text-danger w-100 mb-0">Couldn't subscribe right now. Please try again.</p>}
        </form>
      )}
    </div>
  );
}

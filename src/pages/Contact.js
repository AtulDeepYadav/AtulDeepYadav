import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";
import emailjs from "emailjs-com";
import { identity } from "../data/profile";
import { SocialLinks } from "../components/Footer";

const SERVICE_ID = "service_pgqtuwm";
const TEMPLATE_ID = "template_bx3n1kh";
const USER_ID = "kiW7kLCTBz2vStvSD"; // EmailJS public key

const Contact = () => {
  const { settings } = useOutletContext();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    emailjs
      .send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          to_email: "atuldeepyadav.ady@gmail.com",
        },
        USER_ID
      )
      .then(() => setStatus("sent"))
      .catch(() => setStatus("error"));
  };

  const channels = [
    settings.contactEmail && { icon: "bi-envelope", label: "Email", value: settings.contactEmail, href: `mailto:${settings.contactEmail}` },
    identity.secondaryEmail &&
      identity.secondaryEmail !== settings.contactEmail && {
        icon: "bi-envelope-at",
        label: "Alternate email",
        value: identity.secondaryEmail,
        href: `mailto:${identity.secondaryEmail}`,
      },
    { icon: "bi-telephone", label: "Phone", value: identity.phone, href: identity.phoneHref },
    settings.socialLinks?.linkedin && {
      icon: "bi-linkedin",
      label: "LinkedIn",
      value: settings.socialLinks.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
      href: settings.socialLinks.linkedin,
    },
    { icon: "bi-geo-alt", label: "Based in", value: identity.location },
  ].filter(Boolean);

  return (
    <section className="hero">
      <div className="wrap">
        <div className="row g-5">
          <div className="col-lg-6">
            <div className="eyebrow">Contact</div>
            <h1 className="display">
              Let's <em>talk</em>.
            </h1>
            <p className="lede mb-5">
              Open to conversations about consulting, operations and strategy roles, supply-chain and digital
              transformation projects, or start-ups. I usually reply within a day or two.
            </p>
            <div>
              {channels.map((c) => {
                const body = (
                  <>
                    <span className="icon-tile"><i className={`bi ${c.icon}`} /></span>
                    <span>
                      <span className="small-caps d-block">{c.label}</span>
                      <span className="contact-value">{c.value}</span>
                    </span>
                  </>
                );
                return c.href ? (
                  <a key={c.label} className="contact-row" href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {body}
                  </a>
                ) : (
                  <div key={c.label} className="contact-row">{body}</div>
                );
              })}
            </div>
            <div className="mt-4">
              <SocialLinks links={settings.socialLinks} />
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card-x p-4 p-md-5">
              {status === "sent" ? (
                <div className="text-center py-5">
                  <div className="icon-tile mx-auto"><i className="bi bi-check2" /></div>
                  <h2 className="h-section mb-2" style={{ fontSize: "1.8rem" }}>Message sent.</h2>
                  <p className="muted mb-0">Thanks for reaching out. I'll get back to you soon.</p>
                </div>
              ) : (
                <form className="form-x" onSubmit={handleSubmit}>
                  <h2 className="h-card mb-1" style={{ fontSize: "1.3rem" }}>Send a message</h2>
                  <p className="muted mb-4">It goes straight to my inbox.</p>
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input type="text" className="form-control" id="name" name="name" value={form.name} onChange={handleChange} required autoComplete="name" />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input type="email" className="form-control" id="email" name="email" value={form.email} onChange={handleChange} required autoComplete="email" />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="message" className="form-label">Message</label>
                    <textarea className="form-control" id="message" name="message" rows={6} value={form.message} onChange={handleChange} required />
                  </div>
                  {status === "error" && (
                    <div className="notice notice-err mb-3" role="alert">
                      Something went wrong sending that. Please try again, or email me directly.
                    </div>
                  )}
                  <button type="submit" className="btn-x btn-primary-x w-100 justify-content-center" disabled={status === "sending"}>
                    {status === "sending" ? "Sending…" : (<>Send message <i className="bi bi-send" /></>)}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

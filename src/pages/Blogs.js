import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Modal } from "react-bootstrap";
import { useBlogs } from "../hooks/useBlogs";
import ContentState from "../components/ContentState";
import { PLACEHOLDER_IMAGE } from "../lib/content";
import { identity } from "../data/profile";

// Distinct non-empty values of pick(item).
const getUnique = (arr, pick) => [...new Set(arr.map(pick).filter(Boolean))];
const blogYear = (blog) => (blog.date ? String(new Date(blog.date).getFullYear()) : null);
const formatDate = (date) =>
  date ? new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : null;

const Blogs = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedYear, setSelectedYear] = useState("All");
  const blogsQuery = useBlogs();
  const { blogs, loading } = blogsQuery;

  const categories = ["All", ...getUnique(blogs, (b) => b.category)];
  const years = ["All", ...getUnique(blogs, blogYear).sort().reverse()];

  const filtered = blogs.filter(
    (b) => (selectedCategory === "All" || b.category === selectedCategory) && (selectedYear === "All" || blogYear(b) === selectedYear)
  );

  const selected = slug ? blogs.find((b) => b.slug === slug) : null;

  // Wait for the data before treating a slug as unknown.
  useEffect(() => {
    if (!loading && slug && !selected) navigate("/blogs", { replace: true });
  }, [loading, slug, selected, navigate]);

  const close = () => navigate("/blogs");

  return (
    <>
      <section className="hero pb-4">
        <div className="wrap">
          <div className="eyebrow">Writing</div>
          <h1 className="display">
            Notes from <em>the field</em>.
          </h1>
          <p className="lede">
            Short essays on product thinking, digital transformation and what actually works on the ground. More on{" "}
            <a href={identity.medium} target="_blank" rel="noopener noreferrer">Medium</a>.
          </p>
        </div>
      </section>

      <section className="pb-5">
        <div className="wrap">
          {blogs.length > 1 && (
            <div className="d-flex flex-wrap gap-2 mb-4">
              <select className="form-select select-x w-auto" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} aria-label="Filter by topic">
                {categories.map((c) => (
                  <option key={c} value={c}>{c === "All" ? "All topics" : c}</option>
                ))}
              </select>
              <select className="form-select select-x w-auto" value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)} aria-label="Filter by year">
                {years.map((y) => (
                  <option key={y} value={y}>{y === "All" ? "All years" : y}</option>
                ))}
              </select>
            </div>
          )}

          <ContentState {...blogsQuery} empty={blogs.length === 0} what="posts" emptyText="Posts coming soon." icon="bi-pencil" />
          {blogs.length > 0 && filtered.length === 0 && <div className="empty-state">No posts match those filters.</div>}

          <div>
            {filtered.map((blog) => (
              <button key={blog.slug} type="button" className="blog-row" onClick={() => navigate(`/blogs/${blog.slug}`)}>
                <span className="small-caps">{formatDate(blog.date)}</span>
                <div>
                  {blog.category && <div className="eyebrow mb-2" style={{ fontSize: "0.7rem" }}>{blog.category}</div>}
                  <h2 className="blog-title">{blog.title}</h2>
                  <p>{blog.summary}</p>
                </div>
                <i className="bi bi-arrow-up-right" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <Modal show={Boolean(selected)} onHide={close} size="lg" centered className="modal-x">
        {selected && (
          <>
            <Modal.Header closeButton>
              <Modal.Title as="div" className="small-caps">
                {[selected.category, formatDate(selected.date)].filter(Boolean).join(" · ")}
              </Modal.Title>
            </Modal.Header>
            <Modal.Body>
              {selected.image && selected.image !== PLACEHOLDER_IMAGE && (
                <img src={selected.image} alt={selected.title} className="cover-img" style={{ aspectRatio: "16 / 7" }} />
              )}
              <div className="p-4 p-md-5">
                <h2 className="exp-company mb-3">{selected.title}</h2>
                <p className="lede">{selected.summary}</p>
                {selected.link && (
                  <a href={selected.link} target="_blank" rel="noopener noreferrer" className="btn-x btn-primary-x mt-3">
                    Read the full post <i className="bi bi-arrow-up-right" />
                  </a>
                )}
              </div>
            </Modal.Body>
          </>
        )}
      </Modal>
    </>
  );
};

export default Blogs;

import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useBlogs } from "../hooks/useBlogs";
import ContentState from "../components/ContentState";
import LazyMarkdown from "../components/LazyMarkdown";
import ShareLinks from "../components/ShareLinks";
import Subscribe from "../components/Subscribe";
import { PLACEHOLDER_IMAGE } from "../lib/content";

// Distinct non-empty values of pick(item).
const getUnique = (arr, pick) => [...new Set(arr.map(pick).filter(Boolean))];
const blogYear = (blog) => (blog.date ? String(new Date(blog.date).getFullYear()) : null);
const formatDate = (date) =>
  date ? new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : null;
const readingTime = (text) => Math.max(1, Math.round((text || "").split(/\s+/).filter(Boolean).length / 220));

// Newest first.
const byDate = (a, b) => String(b.date || "").localeCompare(String(a.date || ""));

const Article = ({ post, others }) => {
  useEffect(() => {
    const prev = document.title;
    document.title = `${post.title} · Atul Deep Yadav`;
    return () => {
      document.title = prev;
    };
  }, [post.title]);

  const meta = [post.category, formatDate(post.date), post.body ? `${readingTime(post.body)} min read` : null].filter(Boolean);

  return (
    <article className="page">
      <div className="wrap article">
        <Link to="/blogs" className="link-arrow mb-4 d-inline-flex">
          <i className="bi bi-arrow-left" /> All writing
        </Link>
        <div className="small-caps mb-3">{meta.join(" · ")}</div>
        <h1 className="display article-title">{post.title}</h1>
        {post.summary && <p className="lede">{post.summary}</p>}
        {post.image && post.image !== PLACEHOLDER_IMAGE && (
          <img src={post.image} alt="" className="article-cover" />
        )}

        {post.body ? (
          <LazyMarkdown text={post.body} className="article-body" />
        ) : (
          post.link && (
            <div className="panel mt-4">
              <p className="mb-3">This post is published on another site.</p>
              <a href={post.link} target="_blank" rel="noopener noreferrer" className="btn-x btn-primary-x">
                Read the full post <i className="bi bi-arrow-up-right" />
              </a>
            </div>
          )
        )}

        <hr className="article-rule" />
        <ShareLinks title={post.title} />
        <div className="mt-4">
          <Subscribe />
        </div>

        {others.length > 0 && (
          <div className="mt-5">
            <div className="small-caps mb-2">Keep reading</div>
            {others.map((b) => (
              <Link key={b.slug} to={`/blogs/${b.slug}`} className="blog-row">
                <span className="small-caps">{formatDate(b.date)}</span>
                <div>
                  <h2 className="blog-title">{b.title}</h2>
                  <p>{b.summary}</p>
                </div>
                <i className="bi bi-arrow-right" aria-hidden="true" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

const Blogs = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedYear, setSelectedYear] = useState("All");
  const blogsQuery = useBlogs();
  const { loading } = blogsQuery;
  const blogs = [...blogsQuery.blogs].sort(byDate);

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

  if (selected) {
    return <Article post={selected} others={blogs.filter((b) => b.slug !== selected.slug).slice(0, 3)} />;
  }

  return (
    <div className="page">
      <div className="wrap wrap-narrow">
        <section className="welcome pt-3 pb-4">
          <div className="eyebrow">Writing</div>
          <h1 className="display">
            Notes from <em>the field</em>.
          </h1>
          <p className="lede">
            Essays on operations, building products, and what I'm learning along the way. Subscribe below to get new posts by email.
          </p>
        </section>

        <div className="panel">
          {blogs.length > 1 && (
            <div className="d-flex flex-wrap gap-2 mb-3">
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

          {filtered.map((blog) => (
            <Link key={blog.slug} to={`/blogs/${blog.slug}`} className="blog-row">
              <span className="small-caps">{formatDate(blog.date)}</span>
              <div>
                {blog.category && <div className="eyebrow mb-2" style={{ fontSize: "0.7rem" }}>{blog.category}</div>}
                <h2 className="blog-title">{blog.title}</h2>
                <p>{blog.summary}</p>
              </div>
              <i className={`bi ${blog.body ? "bi-arrow-right" : "bi-arrow-up-right"}`} aria-hidden="true" />
            </Link>
          ))}
        </div>

        <Subscribe />
      </div>
    </div>
  );
};

export default Blogs;

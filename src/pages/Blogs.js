import React, { useEffect, useState } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import { useBlogs } from "../hooks/useBlogs";
import ContentState from "../components/ContentState";
import { Modal, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

// Distinct non-empty values of pick(item).
const getUnique = (arr, pick) => [...new Set(arr.map(pick).filter(Boolean))];
const blogYear = blog => (blog.date ? String(new Date(blog.date).getFullYear()) : null);
const formatDate = date => (date ? new Date(date).toLocaleDateString() : null);

const Blogs = () => {
  const { darkMode } = useOutletContext();
  const { slug } = useParams();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedYear, setSelectedYear] = useState("All");
  const blogsQuery = useBlogs();
  const { blogs, loading } = blogsQuery;

  const categories = ["All", ...getUnique(blogs, blog => blog.category)];
  const years = ["All", ...getUnique(blogs, blogYear).sort().reverse()];

  const filteredBlogs = blogs.filter(blog => {
    const matchCategory = selectedCategory === "All" || blog.category === selectedCategory;
    const matchYear = selectedYear === "All" || blogYear(blog) === selectedYear;
    return matchCategory && matchYear;
  });

  const selectedBlog = slug ? blogs.find(b => b.slug === slug) : null;
  const showModal = Boolean(selectedBlog);

  // Wait for the data before treating a slug as unknown.
  useEffect(() => {
    if (!loading && slug && !selectedBlog) {
      navigate("/blogs", { replace: true });
    }
  }, [loading, slug, selectedBlog, navigate]);

  const handleOpenModal = (blog) => navigate(`/blogs/${blog.slug}`);
  const handleCloseModal = () => navigate("/blogs");

  return (
    <div className={`container py-4 ${darkMode ? "bg-dark text-white" : "bg-light text-dark"}`}>
      <h2 className="fw-bold mb-4 text-center">Blogs</h2>
      <div className="row mb-4">
        <div className="col-md-6 mb-2">
          <select
            className="form-select"
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
          >
            {categories.map((cat, idx) => (
              <option key={idx} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div className="col-md-6 mb-2">
          <select
            className="form-select"
            value={selectedYear}
            onChange={e => setSelectedYear(e.target.value)}
          >
            {years.map((year, idx) => (
              <option key={idx} value={year}>{year}</option>
            ))}
          </select>
        </div>
      </div>
      <ContentState {...blogsQuery} empty={blogs.length === 0} what="blogs" emptyText="Blog posts coming soon." />
      <div className="row g-4">
        {blogs.length > 0 && filteredBlogs.length === 0 ? (
          <div className="text-center">No blogs found for selected filters.</div>
        ) : (
          filteredBlogs.map((blog) => (
            <div key={blog.slug} className="col-12 col-md-6 col-lg-4 d-flex">
              <div className={`card shadow border-0 w-100 ${darkMode ? "bg-secondary text-white" : ""}`}>
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="card-img-top"
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                    borderRadius: "1rem 1rem 0 0"
                  }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold">{blog.title}</h5>
                  <p className="card-text">{blog.summary}</p>
                  <div className="mb-2">
                    {blog.category && <span className="badge bg-info text-dark me-2">{blog.category}</span>}
                    <span className="text-muted small">{formatDate(blog.date)}</span>
                  </div>
                  <Button
                    variant={darkMode ? "info" : "primary"}
                    className="mt-auto fw-semibold"
                    onClick={() => handleOpenModal(blog)}
                  >
                    Read More
                  </Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Blog Modal */}
      <Modal
        show={showModal}
        onHide={handleCloseModal}
        size="lg"
        centered
        contentClassName={darkMode ? "bg-dark text-white" : ""}
      >
        {selectedBlog && (
          <>
            <Modal.Header closeButton>
              <Modal.Title>{selectedBlog.title}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <img
                src={selectedBlog.image}
                alt={selectedBlog.title}
                className="img-fluid mb-3"
                style={{
                  width: "100%",
                  maxHeight: "300px",
                  objectFit: "cover",
                  borderRadius: "1rem"
                }}
              />
              <div className="mb-2">
                {selectedBlog.category && <span className="badge bg-info text-dark me-2">{selectedBlog.category}</span>}
                <span className="text-muted small">{formatDate(selectedBlog.date)}</span>
              </div>
              <p className="mt-3">{selectedBlog.summary}</p>
              {selectedBlog.link && (
                <a
                  href={selectedBlog.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-info fw-semibold mt-2"
                >
                  Read Full Post
                </a>
              )}
            </Modal.Body>
            <Modal.Footer>
              <Button variant={darkMode ? "secondary" : "light"} onClick={handleCloseModal}>
                Close
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </div>
  );
};

export default Blogs;

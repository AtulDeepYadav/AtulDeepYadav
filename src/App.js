import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Blogs from "./pages/Blogs";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Updates from "./pages/Updates";
import Now from "./pages/Now";
import NotFound from "./pages/NotFound";

// Admin code is split into its own chunk so public visitors never download it.
const AdminApp = lazy(() => import("./admin/AdminApp"));
const ResourceRoute = lazy(() => import("./admin/ResourceManager").then((m) => ({ default: m.ResourceRoute })));
const SiteSettings = lazy(() => import("./admin/SiteSettings"));
const Subscribers = lazy(() => import("./admin/Subscribers"));

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="admin"
          element={
            <Suspense fallback={null}>
              <AdminApp />
            </Suspense>
          }
        >
          <Route index element={<Navigate to="projects" replace />} />
          <Route path="settings" element={<Suspense fallback={null}><SiteSettings /></Suspense>} />
          <Route path="subscribers" element={<Suspense fallback={null}><Subscribers /></Suspense>} />
          <Route path=":resource" element={<Suspense fallback={null}><ResourceRoute /></Suspense>} />
        </Route>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<Projects />} />
          <Route path="blogs" element={<Blogs />} />
          <Route path="blogs/:slug" element={<Blogs />} />
          <Route path="updates" element={<Updates />} />
          <Route path="now" element={<Now />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

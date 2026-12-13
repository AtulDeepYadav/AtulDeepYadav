import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { useSiteSettings } from "../hooks/useSiteSettings";

const Layout = () => {
  const [darkMode, setDarkMode] = useState(true);
  // Fetched once here and shared, since the header, footer and several pages use it.
  const { settings } = useSiteSettings();

  return (
    <div className={darkMode ? "bg-dark text-white" : "bg-light text-dark"} style={{ minHeight: "100vh" }}>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} resumeUrl={settings.resumeUrl} />
      <Outlet context={{ darkMode, settings }} />
      <Footer darkMode={darkMode} settings={settings} />
    </div>
  );
};

export default Layout;

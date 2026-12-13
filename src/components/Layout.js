import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { useSiteSettings } from "../hooks/useSiteSettings";
import { useTheme } from "../hooks/useTheme";

const Layout = () => {
  const { theme, toggle } = useTheme();
  const { pathname, hash } = useLocation();
  // Fetched once here and shared, since the header, footer and several pages use it.
  const { settings } = useSiteSettings();

  // New page -> start at the top (in-page #anchors scroll themselves).
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="site">
      <Header theme={theme} onToggleTheme={toggle} resumeUrl={settings.resumeUrl} />
      <main>
        <Outlet context={{ darkMode: theme === "dark", settings }} />
      </main>
      <Footer settings={settings} />
    </div>
  );
};

export default Layout;

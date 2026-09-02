import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const Layout = () => {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={darkMode ? "bg-dark text-white" : "bg-light text-dark"} style={{ minHeight: "100vh" }}>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <Outlet context={{ darkMode }} />
      <Footer darkMode={darkMode} />
    </div>
  );
};

export default Layout;

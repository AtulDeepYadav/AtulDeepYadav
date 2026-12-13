import { useCallback, useEffect, useState } from "react";

const KEY = "ady-theme";

// Dark by default; the choice is remembered. public/index.html applies the
// saved theme before React loads so there's no flash on refresh.
export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute("data-theme") || "dark");

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.setAttribute("data-bs-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0b0d11" : "#f6f4ef");
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      // Private mode etc.: the theme just won't be remembered.
    }
  }, [theme]);

  const toggle = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);
  return { theme, toggle };
}

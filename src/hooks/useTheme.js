import { useEffect, useState } from "react";

/* ═══ useTheme — light / dark toggle ════════════════════════════
   Choice localStorage me save hoti hai ("mahak-theme") aur
   <html data-theme="..."> par apply hoti hai — CSS usi se switch
   karta hai (index.css → styles/base.css me dono themes defined). */

export default function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("mahak-theme") || "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("mahak-theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  return { theme, toggle: () => setTheme((t) => (t === "light" ? "dark" : "light")) };
}

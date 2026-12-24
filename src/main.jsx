import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

/* ═══ Styles — global stylesheet, split by section ══════════════
   IMPORTANT: import order = CSS cascade order. Responsive rules
   sab se aakhir me honi chahiye (media queries override karein).  */
import "./styles/base.css";
import "./styles/navbar.css";
import "./styles/hero.css";
import "./styles/sections.css";
import "./styles/about.css";
import "./styles/skills.css";
import "./styles/projects.css";
import "./styles/experience.css";
import "./styles/contact.css";
import "./styles/footer.css";
import "./styles/motion.css";
import "./styles/responsive.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

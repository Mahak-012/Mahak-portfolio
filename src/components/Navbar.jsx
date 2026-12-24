import { PROFILE } from "../data/profile.js";
import { IconSun, IconMoon } from "./icons.jsx";

/* ═══ Navbar — logo + section links + theme toggle ═════════════ */

export default function Navbar({ theme, toggle }) {
  return (
    <header className="nav">
      <div className="nav__inner container">
        <a href="#home" className="logo">
          {PROFILE.name}
        </a>
        <nav className="nav__links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <button
          className="theme-btn"
          onClick={toggle}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          title="Light / Dark"
        >
          {theme === "light" ? <IconMoon /> : <IconSun />}
        </button>
      </div>
    </header>
  );
}

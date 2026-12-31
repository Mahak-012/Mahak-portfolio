import { useEffect, useState } from "react";
import { PROFILE } from "../data/profile.js";
import { IconSun, IconMoon } from "./icons.jsx";

/* ═══ Navbar — desktop links + mobile hamburger menu ═══════════
   Chhoti screens par links capsule ke neeche glass dropdown me
   khulte hain — koi link ab gayab nahi hota.                     */

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar({ theme, toggle }) {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  /* Escape dabao to menu band ho jaye */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="nav">
      <div className="nav__inner container">
        <a href="#home" className="logo" onClick={close}>
          {PROFILE.name}
        </a>

        <nav className="nav__links" aria-label="Sections">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <button
            className="theme-btn"
            onClick={toggle}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            title="Light / Dark"
          >
            {theme === "light" ? <IconMoon /> : <IconSun />}
          </button>

          <button
            className={`nav__burger ${open ? "nav__burger--open" : ""}`}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* mobile dropdown — sirf chhoti screens par dikhta hai */}
      <div className={`nav__menu ${open ? "nav__menu--open" : ""}`}>
        {LINKS.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            onClick={close}
            style={{ transitionDelay: open ? `${i * 45}ms` : "0ms" }}
          >
            {l.label}
          </a>
        ))}
        <a
          className="nav__menu-cta"
          href={`mailto:${PROFILE.email}`}
          onClick={close}
        >
          Email me →
        </a>
      </div>
    </header>
  );
}
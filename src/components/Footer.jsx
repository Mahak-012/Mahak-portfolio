import { PROFILE } from "../data/profile.js";
import { IconExternal } from "./icons.jsx";

/* ═══ Footer — brand + Okiiee pill + copyright (centered) ══════ */

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#home" className="logo logo--footer">
          {PROFILE.name}
        </a>
        <a
          className="footer__okiiee"
          href="https://okiiee.com"
          target="_blank"
          rel="noreferrer"
        >
          Okiiee • Software Company <IconExternal />
        </a>
        <p className="footer__copy">
          © {new Date().getFullYear()} {PROFILE.fullName} — designed &amp; built with React + Vite.
        </p>
      </div>
    </footer>
  );
}
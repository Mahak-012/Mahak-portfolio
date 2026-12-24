import { PROFILE } from "../data/profile.js";

/* ═══ Footer — brand + copyright ═══════════════════════════════ */

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#home" className="logo logo--footer">
          {PROFILE.name}
        </a>
        <p className="footer__copy">© {new Date().getFullYear()} {PROFILE.fullName} — designed & built with React + Vite.</p>
      </div>
    </footer>
  );
}

import { PROFILE } from "../data/profile.js";
import {
  IconExternal,
  IconLinkedIn,
  IconGitHub,
  IconInstagram,
  IconThreads,
  IconX,
} from "./icons.jsx";

/* ═══ Footer — brand + Okiiee pill + socials + copyright ═══════ */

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

        {/* social row — LinkedIn, GitHub, Instagram, Threads, X */}
        <div className="footer__social">
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <IconLinkedIn />
          </a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <IconGitHub />
          </a>
          <a href={PROFILE.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
            <IconInstagram />
          </a>
          <a href={PROFILE.threads} target="_blank" rel="noreferrer" aria-label="Threads">
            <IconThreads />
          </a>
          <a href={PROFILE.twitter} target="_blank" rel="noreferrer" aria-label="X (Twitter)">
            <IconX />
          </a>
        </div>

        <p className="footer__copy">
          © {new Date().getFullYear()} {PROFILE.fullName} — designed &amp; built with React + Vite.
        </p>
      </div>
    </footer>
  );
}
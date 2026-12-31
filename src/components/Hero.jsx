import { PROFILE } from "../data/profile.js";
import {
  IconArrow,
  IconLinkedIn,
  IconGitHub,
  IconInstagram,
  IconThreads,
  IconX,
  IconMail,
} from "./icons.jsx";

/* ═══ Hero — name, headline, CTA buttons, social rail + photo ═══ */

export default function Hero() {
  const words = PROFILE.headline.split(" ");
  const lastWord = words.pop();

  return (
    <section className="hero container reveal" id="home">
      <div className="hero__text">
        <p className="hero__kicker">{PROFILE.kicker}</p>
        <h1 className="hero__headline">
          {words.join(" ")}{" "}
          <span className="hero__grad">{lastWord}</span>
        </h1>
        <p className="hero__roleline">{PROFILE.roleLine}</p>
        <p className="hero__intro">{PROFILE.intro}</p>

        <div className="hero__cta">
          <a className="btn btn--primary" href="#projects">
            View My Projects <IconArrow />
          </a>
          <a className="btn btn--ghost" href="#contact">
            Let's Connect
          </a>
        </div>

        <div className="hero__social">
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
          <a href={`mailto:${PROFILE.email}`} aria-label="Email">
            <IconMail />
          </a>
          <span className="hero__social-line" />
        </div>
      </div>

      <div className="hero__visual">
        <span className="hero__glow" aria-hidden="true" />
        <span className="hero__dots" aria-hidden="true" />
        <span className="hero__ground" aria-hidden="true" />
        <img className="hero__figure" src={PROFILE.photo} alt="Mahak — Web Developer" />
      </div>
    </section>
  );
}
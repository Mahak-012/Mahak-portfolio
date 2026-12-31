import { ABOUT } from "../data/profile.js";
import SectionHeader from "./SectionHeader.jsx";
import { IconExternal } from "./icons.jsx";

/* ═══ About — intro, Okiiee company card (link) + focus cards ══ */

export default function About() {
  return (
    <section className="section container reveal" id="about">
      <SectionHeader kicker={ABOUT.kicker} title={ABOUT.title} />

      <div className="about">
        <div className="about__text">
          <p className="about__lead">{ABOUT.lead}</p>
          {ABOUT.paragraphs.map((p, i) => (
            <p className="about__p" key={i}>{p}</p>
          ))}
          <div className="about__focus">
            <span className="about__focus-label">{ABOUT.focusedLabel}:</span>
            {ABOUT.focused.map((f) => (
              <span className="about__focus-chip" key={f}>{f}</span>
            ))}
          </div>
        </div>

        <div className="about__cards">
          {/* Okiiee card — ab clickable hai, seedha okiiee.com khulta hai */}
          <a
            className="about__company"
            href="https://okiiee.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Okiiee — okiiee.com"
          >
            <img src={ABOUT.company.logo} alt="Okiiee logo" loading="lazy" />
            <div>
              <span className="about__company-badge">{ABOUT.company.role}</span>
              <h3>{ABOUT.company.name}</h3>
              <p>{ABOUT.company.desc}</p>
              <span className="about__company-visit">
                Visit okiiee.com <IconExternal />
              </span>
            </div>
          </a>
          {ABOUT.cards.map((c) => (
            <div className="about-card" key={c.title}>
              <span className="about-card__dot" />
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
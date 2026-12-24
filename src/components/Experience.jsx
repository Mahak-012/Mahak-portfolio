import { EXPERIENCE } from "../data/profile.js";
import SectionHeader from "./SectionHeader.jsx";

/* ═══ Experience — timeline cards, Okiiee featured glow ════════ */

export default function Experience() {
  return (
    <section className="section container reveal" id="experience">
      <SectionHeader kicker="Experience" title="Where I've worked." />

      <div className="xp">
        {EXPERIENCE.map((x) => (
          <div className={`xp__card${x.featured ? " xp__card--featured" : ""}`} key={x.role + (x.org || "")}>
            <div className="xp__top">
              {x.logo && <img className="xp__logo" src={x.logo} alt={`${x.org} logo`} loading="lazy" />}
              {x.period && <span className="xp__period">{x.period}</span>}
            </div>
            <h3>
              {x.role}
              {x.org && <span className="xp__org"> · {x.org}</span>}
            </h3>
            <ul>
              {x.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

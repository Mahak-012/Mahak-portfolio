import { SKILLS } from "../data/profile.js";
import { SKILL_ICONS } from "./icons.jsx";
import SectionHeader from "./SectionHeader.jsx";

/* ═══ Skills — 6 confident technologies, brand-color tiles ══════ */

export default function Skills() {
  return (
    <section className="section container reveal" id="skills">
      <SectionHeader
        kicker="Skills"
        title="Tools I actually use."
        sub="Six technologies I know well enough to build with, debug and explain — no filler, no buzzwords."
      />
      <div className="skills__grid">
        {SKILLS.map((s) => (
          <div className="skill-card" key={s.name}>
            <div className="skill-card__top">
              <span className={`skill-icon skill-icon--${s.name.toLowerCase().replace(/[^a-z]/g, "")}`}>{SKILL_ICONS[s.name]}</span>
              <div className="skill-card__heading">
                <h3>{s.name}</h3>
                <span className="skill-card__group">{s.group}</span>
              </div>
            </div>
            <p>{s.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

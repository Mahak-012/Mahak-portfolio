import { PROJECTS } from "../data/profile.js";
import { IconExternal, IconGitHub } from "./icons.jsx";
import SectionHeader from "./SectionHeader.jsx";

/* ═══ Featured Projects — 4 live sites, Live Demo + GitHub links ═ */

export default function Projects() {
  return (
    <section className="section container reveal" id="projects">
      <SectionHeader
        kicker="Featured Projects"
        title="Selected Work."
        sub="A few projects I'm proud of — websites and digital experiences I've designed and built."
      />

      <div className="work-grid">
        {PROJECTS.map((p) => (
          <article className="proj-card" key={p.id}>
            <a
              className="proj-card__screenlink"
              href={p.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${p.name} — open live site`}
            >
              <div className="proj-card__chrome">
                <span className="chrome-dots">
                  <i /><i /><i />
                </span>
                <span className="chrome-url">{p.domain}</span>
              </div>
              <div className="proj-card__screen">
                <img src={p.screen} alt={`${p.name} website preview`} loading="lazy" />
              </div>
            </a>
            <div className="proj-card__body">
              <div className="proj-card__row">
                <h3>{p.name}</h3>
                <span className={`proj-tag proj-tag--${p.id}`}>{p.tag}</span>
              </div>
              <p className="proj-card__tech">{p.tech}</p>
              <div className="proj-card__links">
                <a className="proj-card__visit" href={p.url} target="_blank" rel="noreferrer">
                  Live Demo <IconExternal />
                </a>
                <a className="proj-card__repo" href={p.repo} target="_blank" rel="noreferrer">
                  <IconGitHub /> GitHub
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

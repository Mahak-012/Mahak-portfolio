import { PROJECTS } from "../data/profile.js";
import { IconExternal, IconGitHub } from "./icons.jsx";
import SectionHeader from "./SectionHeader.jsx";

/* ═══ Featured Projects — clean editorial showcase (V3) ════════
   Pehla project = full-width featured card (desktop + mobile
   screenshots side by side), baqi 4 cards clean 2x2 grid.
   No browser chrome, no overlay clutter — bada number, tag,
   badi screenshot, smooth hover aur clear buttons.              */

export default function Projects() {
  return (
    <section className="section container reveal" id="projects">
      <SectionHeader
        kicker="Featured Projects"
        title="Selected Work."
        sub="Five live projects — from e-commerce to dashboards. Every card is a real, deployed product; open the live site or the code."
      />

      <div className="work-grid">
        {PROJECTS.map((p, i) => (
          <article
            className={`proj-card${i === 0 ? " proj-card--featured" : ""}`}
            key={p.id}
          >
            <a
              className="proj-card__screenlink"
              href={p.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${p.name} — open live site`}
            >
              <div className="proj-card__screen">
                <figure className="proj-card__shot proj-card__shot--desk">
                  <img
                    src={p.screen}
                    alt={`${p.name} website preview — desktop`}
                    loading="lazy"
                  />
                </figure>
                {i === 0 && (
                  <figure className="proj-card__shot proj-card__shot--mob">
                    <img
                      src={p.screenMobile}
                      alt={`${p.name} website preview — mobile`}
                      loading="lazy"
                    />
                  </figure>
                )}
              </div>
            </a>

            <div className="proj-card__body">
              <div className="proj-card__meta">
                <span className="proj-card__num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="proj-tag">{p.tag}</span>
              </div>
              <h3>{p.name}</h3>
              <p className="proj-card__tech">{p.tech}</p>
              <div className="proj-card__links">
                <a
                  className="proj-card__visit"
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo <IconExternal />
                </a>
                <a
                  className="proj-card__repo"
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                >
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
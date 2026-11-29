import { useLang } from "../i18n";
import type { Project } from "../content";
import unbLogo from "../assets/unb.png";
import googleLogo from "../assets/google.png";
import orionLogo from "../assets/orion-logo.jpg";

const LOGOS: Record<Project["logo"], string> = {
  unb: unbLogo,
  google: googleLogo,
  orion: orionLogo,
};

function toExternalPdf(preview?: string) {
  return preview ? preview.replace("/preview", "/view") : undefined;
}

export default function Projects() {
  const { t } = useLang();
  const { projects } = t;

  return (
    <section id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-head">
          <h2 id="projects-heading">{projects.heading}</h2>
          <p>{projects.intro}</p>
        </div>
        <div className="project-grid">
          {projects.items.map((p) => (
            <article className="project-card" key={p.title}>
              <img src={LOGOS[p.logo]} alt="" loading="lazy" />
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="badge-row">
                {p.badges.map((b) => (
                  <span className="badge" key={b}>
                    {b}
                  </span>
                ))}
              </div>
              <div className="project-actions">
                {p.pdf && (
                  <a href={toExternalPdf(p.pdf)} target="_blank" rel="noopener noreferrer">
                    {projects.openPdf} ↗
                  </a>
                )}
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer">
                    {projects.openGithub} ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { useLang } from "../i18n";
import { getProjects, type Paper } from "../content";
import { ThesisCover, HepatitisCover, EcommerceCover, ForecastCover, DashboardCover } from "./ProjectCovers";
import PaperModal from "./PaperModal";
import governanceCoverImg from "../assets/governance-cover.png";
import marktzeitHeroImg from "../assets/marktzeit-hero.webp";

const COVERS = {
  thesis: ThesisCover,
  hepatitis: HepatitisCover,
  ecommerce: EcommerceCover,
  forecast: ForecastCover,
  dashboard: DashboardCover,
};

const IMG_SRC = {
  governance: governanceCoverImg,
  marktzeit: marktzeitHeroImg,
};

function PrivateIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

export default function Projects() {
  const { lang, t } = useLang();
  const projects = getProjects(lang);
  const [openPaper, setOpenPaper] = useState<Paper | null>(null);

  return (
    <>
      <section id="projects" className="container" data-node="03">
        <div className="section-head">
          <div className="eyebrow-row">
            <span className="eyebrow num">03</span>
          </div>
          <h2>{t.projects.heading}</h2>
          <p className="lede2">{t.projects.intro}</p>
        </div>
        <div className="project-grid">
          {projects.map((p) => {
            const Cover = p.cover ? COVERS[p.cover] : null;
            const imgSrc = p.imgSrc ? IMG_SRC[p.imgSrc] : null;
            return (
              <article className="project-card" key={p.title}>
                {imgSrc ? (
                  <div className="cover">
                    <img src={imgSrc} alt={p.title} />
                  </div>
                ) : Cover ? (
                  <div className="cover">
                    <Cover />
                  </div>
                ) : (
                  <div className="logo">{p.logo}</div>
                )}
                <div className="title-row">
                  <h3>{p.title}</h3>
                  {p.live && <span className="live-dot">{p.live}</span>}
                </div>
                <p>{p.description}</p>
                <div className="badge-row">
                  {p.badges.map((b) => (
                    <span className="badge" key={b}>
                      {b}
                    </span>
                  ))}
                </div>
                <div className="project-actions">
                  {p.paper && (
                    <button type="button" onClick={() => setOpenPaper(p.paper!)}>
                      {p.paperLabel || t.projects.openPaper}
                    </button>
                  )}
                  {p.pdf && (
                    <a href={p.pdf} target="_blank" rel="noopener noreferrer">
                      {t.projects.openPdf} ↗
                    </a>
                  )}
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                      {t.projects.visitSite} ↗
                    </a>
                  )}
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer">
                      {t.projects.openGithub} ↗
                    </a>
                  )}
                  {p.baseModel && (
                    <a href={p.baseModel} target="_blank" rel="noopener noreferrer">
                      {t.projects.baseModel} ↗
                    </a>
                  )}
                  {p.private && (
                    <span className="private-note">
                      <PrivateIcon />
                      {t.projects.privateNote}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {openPaper && <PaperModal paper={openPaper} onClose={() => setOpenPaper(null)} />}
    </>
  );
}

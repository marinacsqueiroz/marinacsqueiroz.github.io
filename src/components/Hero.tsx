import { useLang } from "../i18n";
import { LINKEDIN, GITHUB, EMAIL } from "../content";

export default function Hero() {
  const { t } = useLang();

  return (
    <section className="hero container">
      <p className="eyebrow">{t.hero.eyebrow}</p>
      <h1>
        <span>{t.hero.titleLine1}</span> <span>{t.hero.titleLine2}</span>{" "}
        <span className="accent">{t.hero.titleAccent}</span>
      </h1>
      <p className="lede">{t.hero.lede}</p>

      <div className="hero-facts">
        <p className="location">
          <span className="pin">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M12 22s7-7.58 7-13a7 7 0 1 0-14 0c0 5.42 7 13 7 13Z" />
              <circle cx="12" cy="9" r="2.5" />
            </svg>
          </span>
          <span>{t.hero.facts.location}</span>
        </p>
        <div className="facts-grid">
          {t.hero.facts.items.map((f) => (
            <div key={f.label}>
              <span className="lbl">{f.label}</span>
              <span className="val">{f.value}</span>
            </div>
          ))}
        </div>
      </div>

      <span className="role-tag">{t.hero.roleTag}</span>

      <div className="hero-cta">
        <a className="btn primary" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
          {t.hero.cta.linkedin}
        </a>
        <a className="btn" href={GITHUB} target="_blank" rel="noopener noreferrer">
          {t.hero.cta.github}
        </a>
        <a className="btn" href={`mailto:${EMAIL}`}>
          {t.hero.cta.email}
        </a>
      </div>

      <div className="impact-grid hero-impact">
        {t.impact.items.map((item) => (
          <div key={item.value}>
            <b>{item.value}</b>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

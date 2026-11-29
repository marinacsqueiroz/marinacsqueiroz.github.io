import { useLang } from "../i18n";
import { EMAIL, GITHUB, LINKEDIN } from "../content";

export default function Hero() {
  const { t } = useLang();
  const { hero } = t;

  return (
    <section className="hero">
      <svg
        className="hero-trail"
        viewBox="0 0 1040 400"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          d="M 1080 40 C 950 10, 900 90, 800 95 S 680 60, 620 130 S 520 230, 600 280 S 760 340, 700 400"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="5 9"
        />
      </svg>
      <div className="container">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1>
          {hero.titleLine1} {hero.titleLine2} <span className="accent">{hero.titleAccent}</span>
        </h1>
        <p className="lede">{hero.lede}</p>
        <span className="role-tag">{hero.roleTag}</span>
        <div className="hero-cta">
          <a className="btn primary" href={`mailto:${EMAIL}`}>
            {hero.cta.email}
          </a>
          <a className="btn" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
            {hero.cta.linkedin}
          </a>
          <a className="btn" href={GITHUB} target="_blank" rel="noopener noreferrer">
            {hero.cta.github}
          </a>
        </div>
      </div>
    </section>
  );
}

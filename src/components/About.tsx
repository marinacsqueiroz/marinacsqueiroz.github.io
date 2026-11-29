import { useLang } from "../i18n";

export default function About() {
  const { t } = useLang();

  return (
    <section id="about" className="container" data-node="01">
      <div className="section-head">
        <div className="eyebrow-row">
          <span className="eyebrow num">01</span>
        </div>
        <h2>{t.about.heading}</h2>
      </div>
      <div className="about-layout">
        <div className="about-bio">
          {t.about.bio.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="about-focus-col">
          <span className="focus-label">{t.about.focusLabel}</span>
          <div className="about-focus">
            {t.about.focus.map((f) => (
              <div key={f.title}>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useLang } from "../i18n";

export default function Stack() {
  const { t } = useLang();

  return (
    <section id="stack" className="container" data-node="04">
      <div className="section-head">
        <div className="eyebrow-row">
          <span className="eyebrow num">04</span>
        </div>
        <h2>{t.stack.heading}</h2>
      </div>
      <div className="stack-grid">
        {t.stack.groups.map((g) => (
          <div className="skill-group" key={g.label}>
            <h3>{g.label}</h3>
            <ul>
              {g.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

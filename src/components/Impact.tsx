import { useLang } from "../i18n";

export default function Impact() {
  const { t } = useLang();

  return (
    <section aria-labelledby="impact-heading">
      <div className="container">
        <div className="section-head">
          <h2 id="impact-heading">{t.impact.heading}</h2>
        </div>
        <div className="impact-grid">
          {t.impact.stats.map((s) => (
            <div key={s.label}>
              <b>{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

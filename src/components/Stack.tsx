import { useLang } from "../i18n";

export default function Stack() {
  const { t } = useLang();
  const { stack } = t;

  return (
    <section aria-labelledby="stack-heading">
      <div className="container">
        <div className="section-head">
          <h2 id="stack-heading">{stack.heading}</h2>
        </div>
        <div className="stack-grid">
          {stack.groups.map((g) => (
            <div className="skill-group" key={g.label}>
              <h3>{g.label}</h3>
              <ul>
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="edu-card">
          <span className="eyebrow">{stack.education.heading}</span>
          <strong>{stack.education.degree}</strong>
          <span className="school">{stack.education.school}</span>
          <span className="dates">{stack.education.dates}</span>
          <span className="note">{stack.education.note}</span>
        </div>
        <div className="languages">
          <b>{stack.languages.heading}</b>
          {stack.languages.items}
        </div>
      </div>
    </section>
  );
}

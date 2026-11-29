import { useState } from "react";
import { useLang } from "../i18n";
import type { Role } from "../content";

function RoleCard({ role, more, less }: { role: Role; more: string; less: string }) {
  const [expanded, setExpanded] = useState(role.bullets.length <= 3);
  const visible = expanded ? role.bullets : role.bullets.slice(0, 3);

  return (
    <div className="role">
      <div className="role-head">
        <h4>{role.title}</h4>
        <span className="dates">{role.dates}</span>
      </div>
      <ul className="role-bullets">
        {visible.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      {role.bullets.length > 3 && (
        <button type="button" className="role-toggle" onClick={() => setExpanded((v) => !v)} aria-expanded={expanded}>
          {expanded ? less : more}
        </button>
      )}
    </div>
  );
}

export default function Experience() {
  const { t } = useLang();
  const { experience } = t;

  return (
    <section id="experience" aria-labelledby="experience-heading">
      <div className="container">
        <div className="section-head">
          <h2 id="experience-heading">{experience.heading}</h2>
          <p>{experience.intro}</p>
        </div>
        <div className="timeline">
          {experience.employers.map((employer) => (
            <div className="employer" key={employer.company}>
              <div className="employer-head">
                <h3>{employer.company}</h3>
                <span className="loc">{employer.location}</span>
              </div>
              {employer.blurb && <p className="employer-blurb">{employer.blurb}</p>}
              {employer.roles.map((role) => (
                <RoleCard key={role.title + role.dates} role={role} more={experience.more} less={experience.less} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

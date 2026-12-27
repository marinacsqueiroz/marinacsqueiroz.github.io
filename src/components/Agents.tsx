import { useState } from "react";
import { useLang } from "../i18n";
import { getAgents, getDemo, type DemoKey } from "../content";
import DemoModal from "./DemoModal";

export default function Agents() {
  const { lang, t } = useLang();
  const agents = getAgents(lang);
  const [openDemo, setOpenDemo] = useState<DemoKey | null>(null);

  return (
    <>
      <section id="agents" className="container" data-node="02">
        <div className="section-head">
          <div className="eyebrow-row">
            <span className="eyebrow num">02</span>
          </div>
          <div className="agent-count">
            <span className="big">18</span>
            <span className="lbl">{t.agents.countLabel}</span>
          </div>
          <h2>{t.agents.heading}</h2>
          <p className="lede2">{t.agents.intro}</p>
        </div>
        <div className="agent-grid">
          {agents.map((a) => (
            <article className="agent-card" key={a.name}>
              <div className="row1">
                <h4>{a.name}</h4>
                <span className="live-dot">live</span>
              </div>
              <span className="trigger">{a.trigger}</span>
              <p className="does">{a.does}</p>
              <p className="safe">{a.safe}</p>
              {a.demoKey && (
                <button type="button" className="try-btn" onClick={() => setOpenDemo(a.demoKey!)}>
                  {getDemo(lang, a.demoKey).label} →
                </button>
              )}
            </article>
          ))}
        </div>

        <h3 className="roster-heading">{t.agents.rosterHeading}</h3>
        <div className="roster-grid">
          {t.agents.roster.map((r) => (
            <div className="roster-item" key={r.name}>
              <strong>{r.name}</strong>
              <span>{r.does}</span>
            </div>
          ))}
        </div>
      </section>

      {openDemo && <DemoModal demoKey={openDemo} onClose={() => setOpenDemo(null)} />}
    </>
  );
}

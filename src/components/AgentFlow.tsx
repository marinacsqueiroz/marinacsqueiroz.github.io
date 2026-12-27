import { useEffect, useRef, useState } from "react";
import { useLang } from "../i18n";

// Generic workflow diagram for the agents the site doesn't demo individually.
// Each node lights up as the viewer scrolls it into view, like the agent
// itself stepping through the same five stages in order.
export default function AgentFlow() {
  const { t } = useLang();
  const steps = t.agents.flowSteps;
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeCount, setActiveCount] = useState(0);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    nodeRefs.current.forEach((el, i) => {
      if (!el) return;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveCount((n) => Math.max(n, i + 1));
          }
        },
        { rootMargin: "0px 0px -30% 0px", threshold: 0.4 },
      );
      io.observe(el);
      observers.push(io);
    });
    return () => observers.forEach((io) => io.disconnect());
  }, [steps.length]);

  return (
    <div className="agent-flow">
      <h3 className="flow-heading">{t.agents.flowHeading}</h3>
      <div className="flow-track">
        {steps.map((s, i) => (
          <div
            className={`flow-node${i < activeCount ? " active" : ""}`}
            key={s.label}
            ref={(el) => {
              nodeRefs.current[i] = el;
            }}
          >
            <span className="flow-dot">{i < activeCount ? "✓" : i + 1}</span>
            <div className="flow-copy">
              <strong>{s.label}</strong>
              <span>{s.detail}</span>
            </div>
            {i < steps.length - 1 && <span className="flow-arrow" aria-hidden="true" />}
          </div>
        ))}
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { useLang } from "../i18n";
import { getDemo, type DemoKey, type MatchStep, type PriceStep } from "../content";

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function toyIconMarkup(color: string, extra: boolean, variant: "stock" | "genuine" | "wrong" | undefined) {
  return (
    <>
      <rect x="30" y="15" width="40" height="30" rx="6" fill={color} />
      <circle cx="42" cy="30" r="5" fill="#fff" />
      <circle cx="58" cy="30" r="5" fill="#fff" />
      <circle cx="42" cy="30" r="2.4" fill="#1a1a1a" />
      <circle cx="58" cy="30" r="2.4" fill="#1a1a1a" />
      <line x1="50" y1="15" x2="50" y2="6" stroke={color} strokeWidth={3} />
      <circle cx="50" cy="5" r="3" fill={color} />
      <rect x="22" y="48" width="56" height="38" rx="8" fill={color} opacity={0.85} />
      <rect x="32" y="58" width="12" height="12" rx="2" fill="#fff" opacity={0.4} />
      <rect x="56" y="58" width="12" height="12" rx="2" fill="#fff" opacity={0.4} />
      <rect x="10" y="50" width="10" height="28" rx="5" fill={color} />
      <rect x="80" y="50" width="10" height="28" rx="5" fill={color} />
      {extra && variant === "genuine" && (
        <>
          <line x1="34" y1="54" x2="48" y2="66" stroke="#00000055" strokeWidth={3} strokeLinecap="round" />
          <circle cx="63" cy="73" r="3" fill="#00000040" />
        </>
      )}
      {extra && variant === "stock" && <path d="M18,18 L34,18 L18,50 Z" fill="#ffffff" opacity={0.18} />}
    </>
  );
}

function ToyIcon({ variant }: { variant: "stock" | "genuine" | "wrong" }) {
  const color = variant === "wrong" ? "#6ea8ff" : "var(--accent)";
  return (
    <svg className="photo-icon" viewBox="0 0 100 100" aria-hidden="true">
      {toyIconMarkup(color, true, variant)}
    </svg>
  );
}

export default function DemoModal({ demoKey, onClose }: { demoKey: DemoKey; onClose: () => void }) {
  const { lang } = useLang();
  const demo = getDemo(lang, demoKey);

  const [shownSteps, setShownSteps] = useState(0);
  const [checking, setChecking] = useState(false);
  const [running, setRunning] = useState(false);
  const [guardrailsShown, setGuardrailsShown] = useState(false);
  const [finalShown, setFinalShown] = useState(false);
  const timers = useRef<number[]>([]);
  const closeRef = useRef<HTMLButtonElement>(null);

  function clearTimers() {
    timers.current.forEach((id) => clearTimeout(id));
    timers.current = [];
  }

  function reset() {
    clearTimers();
    setShownSteps(0);
    setGuardrailsShown(false);
    setFinalShown(false);
    setChecking(false);
    setRunning(false);
  }

  // Reset animation state whenever a different demo is opened.
  useEffect(() => {
    reset();
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [demoKey]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  function run() {
    setRunning(true);
    setChecking(true);
    const instant = prefersReducedMotion();
    const gap = instant ? 0 : 650;
    const delay = instant ? 0 : 300;

    demo.steps.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => setShownSteps((n) => Math.max(n, i + 1)), delay + i * gap));
    });
    const afterSteps = delay + demo.steps.length * gap + (instant ? 0 : 350);
    timers.current.push(window.setTimeout(() => setGuardrailsShown(true), afterSteps));
    timers.current.push(
      window.setTimeout(() => {
        setChecking(false);
        setFinalShown(true);
      }, afterSteps + (instant ? 0 : 750)),
    );
  }

  function replay() {
    reset();
    run();
  }

  return (
    <div
      className="demo-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="demo-modal">
        <button type="button" className="demo-close" aria-label={demo.closeLabel} onClick={onClose} ref={closeRef}>
          ×
        </button>
        <span className="demo-badge">{demo.badge}</span>
        <h3 id="demo-title">{demo.title}</h3>
        <div className="demo-context">
          <div>
            <b>{demo.before}:</b> <span>{demo.beforeText}</span>
          </div>
          <div>
            <b>{demo.after}:</b> <span>{demo.afterText}</span>
          </div>
        </div>
        <div className="demo-toy">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            {toyIconMarkup("var(--accent)", false, undefined)}
          </svg>
          <div>
            <span className="name">{demo.toyName}</span>
            <span className="cond">{demo.toyCond}</span>
          </div>
        </div>

        {!running && (
          <button type="button" className="try-btn demo-run" onClick={run}>
            {demo.runLabel}
          </button>
        )}
        {checking && <p className="demo-checking">{demo.checking}</p>}

        <div className="demo-steps">
          {demo.kind === "match"
            ? (demo.steps as MatchStep[]).map((s, i) => (
                <div key={i} className={`demo-step${i < shownSteps ? " shown" : ""}`}>
                  <ToyIcon variant={s.icon} />
                  <span className="mp">{s.label}</span>
                  <span className={`verdict ${s.ok ? "ok" : "bad"}`}>{s.verdict}</span>
                  <span className="detail">{s.detail}</span>
                </div>
              ))
            : (demo.steps as PriceStep[]).map((s, i) => (
                <div key={i} className={`demo-step${i < shownSteps ? " shown" : ""}`}>
                  <span className="mp">{s.label}</span>
                  <span className="price">{s.price}</span>
                  <span className="detail">{s.detail}</span>
                </div>
              ))}
        </div>

        <div className={`demo-guardrails${guardrailsShown ? " shown" : ""}`}>
          <h4>{demo.guardHeading}</h4>
          <ul>
            {demo.guards.map((g, i) => (
              <li key={i}>{g}</li>
            ))}
          </ul>
        </div>

        <div className={`demo-final${finalShown ? " shown" : ""}`}>
          <h4>{demo.finalHeading}</h4>
          {demo.finalPrice && <div className="amount">{demo.finalPrice}</div>}
          {demo.finalBadge && <div className="verdict-pill">{demo.finalBadge}</div>}
          <p>{demo.finalExplain}</p>
          {finalShown && (
            <button type="button" className="btn demo-replay" onClick={replay}>
              {demo.againLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

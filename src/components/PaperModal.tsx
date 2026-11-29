import { useEffect, useRef } from "react";
import type { Paper } from "../content";

export default function PaperModal({ paper, onClose }: { paper: Paper; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className="paper-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="paper-modal" role="dialog" aria-modal="true" aria-labelledby="paper-title">
        <button type="button" className="paper-close" onClick={onClose} ref={closeRef}>
          ✕ Close
        </button>
        <h3 id="paper-title">{paper.title}</h3>
        <div className="paper-sections">
          {paper.sections.map((s, i) => (
            <div key={i}>
              <h4>{s.heading}</h4>
              {s.badges ? (
                <div className="badge-row">
                  {s.badges.map((b) => (
                    <span className="badge" key={b}>
                      {b}
                    </span>
                  ))}
                </div>
              ) : s.list ? (
                <ul>
                  {s.list.map((li, j) => (
                    <li key={j}>{li}</li>
                  ))}
                </ul>
              ) : (
                <p>{s.text}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

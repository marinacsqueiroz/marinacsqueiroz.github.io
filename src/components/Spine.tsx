import { useEffect, useRef, useState } from "react";

interface Dot {
  id: string;
  top: number;
  left: number;
}

const WIDTH = 32;
const CX = 16;
const AMP = 9;
const WAVELENGTH = 260;

function waveX(y: number): number {
  return CX + AMP * Math.sin((y / WAVELENGTH) * Math.PI * 2);
}

// Decorative wavy "trail" line that runs down the left edge of the content
// column, with a dot marking each section. Purely visual; recomputed on
// resize and whenever content height changes.
export default function Spine({ containerRef }: { containerRef: React.RefObject<HTMLDivElement | null> }) {
  const [path, setPath] = useState("");
  const [height, setHeight] = useState(0);
  const [dots, setDots] = useState<Dot[]>([]);
  const frame = useRef(0);

  useEffect(() => {
    function layout() {
      const col = containerRef.current;
      if (!col) return;
      const h = col.scrollHeight;
      setHeight(h);
      let d = `M ${waveX(0)} 0`;
      for (let y = 10; y <= h; y += 10) d += ` L ${waveX(y).toFixed(2)} ${y}`;
      setPath(d);

      const nextDots: Dot[] = [];
      col.querySelectorAll<HTMLElement>("[data-node]").forEach((sec) => {
        const top = sec.offsetTop;
        nextDots.push({ id: sec.dataset.node ?? "", top, left: waveX(top) });
      });
      setDots(nextDots);
    }

    function schedule() {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => requestAnimationFrame(layout));
    }

    schedule();
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <svg
        className="spine-svg"
        aria-hidden="true"
        viewBox={`0 0 ${WIDTH} ${height}`}
        preserveAspectRatio="none"
        style={{ height }}
      >
        <path d={path} />
      </svg>
      {dots.map((d, i) => (
        <div key={i} className="spine-node" style={{ top: d.top, left: d.left }} />
      ))}
    </>
  );
}

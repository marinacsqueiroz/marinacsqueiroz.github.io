import { useEffect, useRef } from "react";
import { useLang } from "../i18n";
import { useTheme } from "../theme";

export default function Header() {
  const { lang, setLang, t } = useLang();
  const { theme, setTheme } = useTheme();
  const navRef = useRef<HTMLElement>(null);

  // Highlight the nav link for whichever section is currently in view.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>("a[data-sec]"));
    const sections = document.querySelectorAll<HTMLElement>("section[id], footer[id]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          links.forEach((a) => a.classList.toggle("active", a.dataset.sec === e.target.id));
        });
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [lang]);

  return (
    <aside className="sidebar">
      <div className="brand">
        <strong>Marina Lucchesi</strong>
        <span className="degree">{t.stack.education.degree}</span>
      </div>
      <nav className="nav-compact" aria-label="Primary" ref={navRef}>
        <a href="#about" data-sec="about">{t.nav.about}</a>
        <a href="#agents" data-sec="agents">{t.nav.agents}</a>
        <a href="#projects" data-sec="projects">{t.nav.projects}</a>
        <a href="#contact" data-sec="contact">{t.nav.contact}</a>
      </nav>
      <div className="sidebar-right">
        <div className="theme-toggle" role="group" aria-label="Theme">
          <button type="button" aria-pressed={theme === "light"} onClick={() => setTheme("light")} aria-label="Light theme">
            ☀
          </button>
          <button type="button" aria-pressed={theme === "dark"} onClick={() => setTheme("dark")} aria-label="Dark theme">
            ●
          </button>
          <button type="button" aria-pressed={theme === "system"} onClick={() => setTheme("system")} aria-label="System theme">
            ◐
          </button>
        </div>
        <div className="lang-toggle" role="group" aria-label="Language">
          <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
            EN
          </button>
          <button type="button" aria-pressed={lang === "de"} onClick={() => setLang("de")}>
            DE
          </button>
        </div>
      </div>
    </aside>
  );
}

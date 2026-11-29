import { useLang } from "../i18n";

export default function Header() {
  const { lang, setLang, t } = useLang();

  return (
    <header className="site-header">
      <div className="container">
        <div className="brand">
          <strong>Marina Lucchesi</strong>
          <span>{t.hero.roleTag}</span>
        </div>
        <nav className="site-nav" aria-label="Primary">
          <ul className="nav-links">
            <li>
              <a href="#experience">{t.nav.experience}</a>
            </li>
            <li>
              <a href="#projects">{t.nav.projects}</a>
            </li>
            <li>
              <a href="#contact">{t.nav.contact}</a>
            </li>
          </ul>
          <div className="lang-toggle" role="group" aria-label="Language">
            <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
              EN
            </button>
            <button type="button" aria-pressed={lang === "pt"} onClick={() => setLang("pt")}>
              PT
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}

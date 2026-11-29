import { useLang } from "../i18n";
import { LINKEDIN, GITHUB, EMAIL } from "../content";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="site-footer" id="contact" data-node="05">
      <div className="container">
        <div className="eyebrow-row">
          <span className="eyebrow num">05</span>
        </div>
        <h2>{t.footer.heading}</h2>
        <p className="cta">{t.footer.cta}</p>
        <div className="footer-links">
          <a className="btn primary" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="btn" href={GITHUB} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="btn" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </div>
        <div className="footer-meta">
          <span>{t.footer.location}</span>
          <span>
            © {new Date().getFullYear()} {t.footer.rights}
          </span>
        </div>
      </div>
    </footer>
  );
}

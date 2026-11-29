import { useLang } from "../i18n";
import { EMAIL, GITHUB, LINKEDIN } from "../content";

export default function Footer() {
  const { t } = useLang();
  const { footer } = t;

  return (
    <footer className="site-footer" id="contact">
      <div className="container">
        <h2>{footer.heading}</h2>
        <p className="cta">{footer.cta}</p>
        <div className="footer-links">
          <a className="btn primary" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <a className="btn" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <a className="btn" href={GITHUB} target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </div>
        <div className="footer-meta">
          <span>{footer.location}</span>
          <span>
            © {new Date().getFullYear()} {footer.rights}
          </span>
        </div>
      </div>
    </footer>
  );
}

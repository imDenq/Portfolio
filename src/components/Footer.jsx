import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div>
            <div className="footer-mark">Théo K.</div>
            <div className="footer-tag">
              Admin système & réseau · développeur full-stack. Reims, France.
            </div>
          </div>
          <div className="footer-col">
            <h5>Site</h5>
            <Link to="/">Index</Link>
            <Link to="/about">À propos</Link>
            <Link to="/work">Projets</Link>
            <Link to="/cv">CV</Link>
            <Link to="/skills">Compétences</Link>
          </div>
          <div className="footer-col">
            <h5>Ailleurs</h5>
            <a href="https://github.com/imDenq" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/th%C3%A9o-kaszak-01294a255/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href="mailto:contact@theokaszak.fr">Email ↗</a>
          </div>
          <div className="footer-col">
            <h5>Contact</h5>
            <a href="tel:0640861929">06 40 86 19 29</a>
            <a href="mailto:contact@theokaszak.fr">contact@theokaszak.fr</a>
            <span>Reims, 51100</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} · Théo Kaszak · Codé avec soin.</span>
          <span>v2.0</span>
        </div>
      </div>
    </footer>
  );
}

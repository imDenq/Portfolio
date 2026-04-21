import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import Terminal from '../components/Terminal.jsx';
import ProjectRow from '../components/ProjectRow.jsx';
import { PROJECTS } from '../data/projects.js';

const Arrow = () => (
  <svg className="arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);

export default function Home() {
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <section className="page active" data-page="/">
      <div className="shell">
        <div className="hero">
          <div className="hero-label">
            <span className="i">01 /</span>
            Disponible <span className="sep">—</span> Ouvert aux échanges techniques
          </div>

          <h1 className="display hero-title">
            <span className="line"><span>Administrateur</span></span>
            <span className="line"><span>systèmes <em>& réseaux</em></span></span>
            <span className="line"><span>développeur full-stack.</span></span>
          </h1>

          <p className="lede hero-lede">
            Je conçois, administre et développe des infrastructures et des outils pensés
            pour tenir en production. Actuellement en Mastère Systèmes, Réseaux & Cloud
            computing à l'ESGI Reims, en alternance chez Trekk.
          </p>

          <div className="hero-cta">
            <Link className="btn btn-primary" to="/work">
              Voir les projets <Arrow />
            </Link>
            <Link className="btn" to="/cv">Consulter le CV</Link>
            <a className="btn" href="https://github.com/imDenq" target="_blank" rel="noopener noreferrer">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
              </svg>
              GitHub
            </a>
          </div>

          <div className="hero-meta">
            <div className="meta-cell">
              <div className="meta-label">Formation</div>
              <div className="meta-value">Mastère Systèmes,<br/>Réseaux & Cloud — ESGI</div>
            </div>
            <div className="meta-cell">
              <div className="meta-label">Alternance</div>
              <div className="meta-value">Communauté Urbaine<br/>du Grand Reims · Admin Réseau</div>
            </div>
            <div className="meta-cell">
              <div className="meta-label">Certifications</div>
              <div className="meta-value">
                <span className="tick">→</span>CCNA 1 · 2 · 3<br/>
                <span className="tick">→</span>Routage & Switching
              </div>
            </div>
            <div className="meta-cell">
              <div className="meta-label">Basé à</div>
              <div className="meta-value">Reims, France<br/>51100 · Permis B</div>
            </div>
          </div>
        </div>

        {/* TERMINAL */}
        <div className="sec" style={{ borderTop: '1px solid var(--line)', paddingTop: 80 }}>
          <div className="sec-head">
            <div><div className="sec-num">/ 01 · SIGNATURE</div></div>
            <div>
              <h2 className="sec-title">
                Un shell ouvert,{' '}
                <em style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', color: 'var(--fg-2)' }}>
                  pour les curieux.
                </em>
              </h2>
            </div>
          </div>
          <Terminal />
        </div>

        {/* Featured */}
        <div className="sec">
          <div className="sec-head">
            <div><div className="sec-num">/ 02 · SÉLECTION</div></div>
            <div>
              <h2 className="sec-title">Projets mis <em>en avant.</em></h2>
              <p className="lede" style={{ marginTop: 24 }}>
                Trois réalisations qui résument bien mon approche : réseau, sécurité, et
                outils que je construis moi-même pour résoudre de vrais problèmes.
              </p>
            </div>
          </div>

          <Reveal stagger className="proj-list">
            {featured.map((p) => <ProjectRow key={p.id} project={p} />)}
          </Reveal>

          <div style={{ marginTop: 40, textAlign: 'right' }}>
            <Link className="btn" to="/work">
              Voir tous les projets <Arrow />
            </Link>
          </div>
        </div>

        {/* CTA */}
        <div className="cta-big">
          <div className="sec-num" style={{ marginBottom: 24 }}>/ 03 · CONTACT</div>
          <h2>Envie d'échanger <em>sur un projet, un serveur ou un bout de code ?</em></h2>
          <div className="cta-row">
            <a className="btn btn-primary" href="mailto:contact@theokaszak.fr">
              contact@theokaszak.fr <Arrow />
            </a>
            <a className="btn" href="https://www.linkedin.com/in/th%C3%A9o-kaszak-01294a255/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="btn" href="https://github.com/imDenq" target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
      </div>
    </section>
  );
}

import Reveal from '../components/Reveal.jsx';
import ProjectRow from '../components/ProjectRow.jsx';
import { PROJECTS } from '../data/projects.js';

export default function Work() {
  return (
    <section className="page active" data-page="/work">
      <div className="shell">
        <div className="hero" style={{ paddingBottom: 40 }}>
          <div className="hero-label">
            <span className="i">03 /</span>
            Projets <span className="sep">—</span> {PROJECTS.length} entrées · 2012 → 2026
          </div>
          <h1 className="display">Projets <em>sélectionnés.</em></h1>
          <p className="lede hero-lede" style={{ animationDelay: '.3s' }}>
            Du gestionnaire de mots de passe zero-knowledge au pilulier connecté sécurisé en
            passant par l'infra AWS en OpenTofu, voici ce que je construis sur mon temps libre
            et en alternance.
          </p>
        </div>

        <div className="sec" style={{ borderTop: 'none', paddingTop: 60 }}>
          <Reveal stagger className="proj-list">
            {PROJECTS.map((p) => <ProjectRow key={p.id} project={p} />)}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

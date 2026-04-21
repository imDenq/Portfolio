import { useParams, Link } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import { PROJECTS } from '../data/projects.js';

export default function ProjectDetail() {
  const { id } = useParams();
  const p = PROJECTS.find((x) => x.id === id);

  if (!p) {
    return (
      <section className="page active" data-page="/project">
        <div className="shell">
          <div className="pd-hero">
            <Link className="eyebrow" to="/work">← RETOUR AUX PROJETS</Link>
            <h1 className="display" style={{ marginTop: 24 }}>Projet <em>introuvable.</em></h1>
            <p className="lede" style={{ marginTop: 20 }}>
              Ce projet n'existe pas ou a été archivé. Retournez à la liste.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const idx = PROJECTS.findIndex((x) => x.id === id);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];

  return (
    <section className="page active" data-page="/project">
      <div className="shell">
        <div className="pd-hero">
          <Link className="eyebrow" to="/work">← RETOUR</Link>
          <h1 className="display" style={{ marginTop: 32 }}>
            {p.title} <em>—</em> <em>{p.subtitle}</em>
          </h1>

          <div className="pd-meta-row">
            <div><span className="k">Année</span>{p.year}</div>
            <div><span className="k">Rôle</span>{p.role}</div>
            <div><span className="k">Statut</span>{p.statusLabel}</div>
            <div><span className="k">Num</span>{p.num}/{String(PROJECTS.length).padStart(2, '0')}</div>
          </div>
        </div>

        <div className="pd-body-grid">
          <Reveal className="pd-body">
            <h3>Le projet</h3>
            <p>{p.body.intro}</p>

            <h3>Défi technique</h3>
            <p>{p.body.challenge}</p>

            <h3>Points clés</h3>
            <ul>
              {p.body.highlights.map((h, i) => <li key={i}>{h}</li>)}
            </ul>

            <h3>Stack</h3>
            <p style={{ fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--fg-1)' }}>
              {p.body.stack}
            </p>

            {(p.github?.length || p.live || p.privateRepo) && (
              <div style={{ marginTop: 40, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                {p.live && (
                  <a className="btn btn-primary" href={p.live} target="_blank" rel="noopener noreferrer">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M10 14L21 3M21 3h-7M21 3v7M19 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6"/>
                    </svg>
                    {p.liveLabel || 'Voir en ligne'}
                  </a>
                )}
                {p.github?.map((r) => (
                  <a key={r.url} className="btn" href={r.url} target="_blank" rel="noopener noreferrer">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                    </svg>
                    {r.label}
                  </a>
                ))}
                {p.privateRepo && !p.github?.length && (
                  <span
                    className="btn"
                    aria-disabled="true"
                    style={{ cursor: 'not-allowed', opacity: 0.55, pointerEvents: 'none' }}
                    title="Le code source de ce projet n'est pas public"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                    Repo privé
                  </span>
                )}
              </div>
            )}
          </Reveal>

          <Reveal as="aside" className="pd-aside">
            <div className="pd-aside-block">
              <div className="pd-aside-key">Technologies</div>
              <div className="pd-aside-val">
                {p.tech.map((t) => (
                  <span key={t} className="tag" style={{ margin: '2px 4px 2px 0', display: 'inline-block' }}>{t}</span>
                ))}
              </div>
            </div>
            <div className="pd-aside-block">
              <div className="pd-aside-key">Période</div>
              <div className="pd-aside-val">{p.year}</div>
            </div>
            <div className="pd-aside-block">
              <div className="pd-aside-key">Rôle</div>
              <div className="pd-aside-val">{p.role}</div>
            </div>
            <div className="pd-aside-block">
              <div className="pd-aside-key">Statut</div>
              <div className="pd-aside-val">
                <span className={`proj-status ${p.status}`} style={{ margin: 0 }}>
                  <span className="dot"></span>{p.statusLabel}
                </span>
              </div>
            </div>
            {p.live && (
              <div className="pd-aside-block">
                <div className="pd-aside-key">En ligne</div>
                <div className="pd-aside-val" style={{ fontFamily: 'var(--mono)', fontSize: 12, wordBreak: 'break-all' }}>
                  <a href={p.live} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>
                    {p.live.replace(/^https?:\/\//, '')}
                  </a>
                </div>
              </div>
            )}
          </Reveal>
        </div>

        <div className="pd-next">
          <Link to={`/project/${prev.id}`}>
            <span className="lbl">← PROJET PRÉCÉDENT</span>
            {prev.title}
          </Link>
          <Link to={`/project/${next.id}`} style={{ textAlign: 'right' }}>
            <span className="lbl">PROJET SUIVANT →</span>
            {next.title}
          </Link>
        </div>
      </div>
    </section>
  );
}

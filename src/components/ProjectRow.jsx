import { Link } from 'react-router-dom';

export default function ProjectRow({ project: p }) {
  const displayed = p.tech.slice(0, 3);
  const extra = p.tech.length - 3;
  return (
    <Link className="proj-row" to={`/project/${p.id}`}>
      <div className="proj-num">{p.num}</div>
      <div>
        <h3 className="proj-title">{p.title}</h3>
        <p className="proj-desc">{p.desc}</p>
        <div className={`proj-status ${p.status}`}>
          <span className="dot"></span>
          {p.statusLabel} · {p.year}
        </div>
      </div>
      <div className="proj-tech">
        {displayed.map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
        {extra > 0 && <span className="tag">+{extra}</span>}
      </div>
      <div className="proj-arrow">→</div>
    </Link>
  );
}

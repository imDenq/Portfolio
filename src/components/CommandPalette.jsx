import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PROJECTS } from '../data/projects.js';
import { useTheme } from '../context/ThemeContext.jsx';

export default function CommandPalette({ open, onClose }) {
  const [q, setQ] = useState('');
  const [idx, setIdx] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { toggle } = useTheme();

  const items = useMemo(() => {
    const base = [
      { section: 'Navigation' },
      { label: 'Accueil', hint: '/', action: () => navigate('/') },
      { label: 'À propos', hint: '/about', action: () => navigate('/about') },
      { label: 'Projets', hint: '/work', action: () => navigate('/work') },
      { label: 'CV', hint: '/cv', action: () => navigate('/cv') },
      { label: 'Compétences', hint: '/skills', action: () => navigate('/skills') },
      { section: 'Projets' },
      ...PROJECTS.map((p) => ({
        label: p.title,
        hint: p.year,
        action: () => navigate('/project/' + p.id),
      })),
      { section: 'Actions' },
      { label: 'Basculer thème clair / sombre', hint: '⌘T', action: toggle },
      { label: 'Écrire un email', hint: 'contact@theokaszak.fr', action: () => (window.location.href = 'mailto:contact@theokaszak.fr') },
      { label: 'GitHub', hint: '↗', action: () => window.open('https://github.com/imDenq', '_blank') },
      { label: 'LinkedIn', hint: '↗', action: () => window.open('https://www.linkedin.com/in/th%C3%A9o-kaszak-01294a255/', '_blank') },
    ];
    return base;
  }, [navigate, toggle]);

  const filtered = useMemo(() => {
    const query = q.toLowerCase().trim();
    const out = [];
    let curSection = null;
    for (const it of items) {
      if (it.section) { curSection = it.section; continue; }
      if (query && !it.label.toLowerCase().includes(query) && !(it.hint || '').toLowerCase().includes(query)) continue;
      if (curSection) { out.push({ _section: curSection }); curSection = null; }
      out.push(it);
    }
    return out;
  }, [q, items]);

  const flatActionable = filtered.filter((x) => !x._section);

  useEffect(() => { setIdx(0); }, [q]);

  useEffect(() => {
    if (open) {
      setQ('');
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e) => {
      if (!open) return;
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowDown') { e.preventDefault(); setIdx((i) => Math.min(i + 1, flatActionable.length - 1)); }
      else if (e.key === 'ArrowUp')   { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)); }
      else if (e.key === 'Enter')     { e.preventDefault(); flatActionable[idx]?.action(); onClose(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, idx, flatActionable, onClose]);

  return (
    <div
      className={`palette-overlay ${open ? 'open' : ''}`}
      onClick={onClose}
      style={{ display: open ? 'flex' : 'none' }}
    >
      <div className="palette" onClick={(e) => e.stopPropagation()}>
        <input
          ref={inputRef}
          className="palette-input"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Tapez une commande ou cherchez une page…"
          autoComplete="off"
        />
        <div className="palette-list">
          {flatActionable.length === 0 && (
            <div style={{ padding: 24, color: 'var(--fg-3)', fontSize: 13 }}>
              Aucun résultat pour « {q} »
            </div>
          )}
          {(() => {
            let actionableIdx = -1;
            return filtered.map((it, i) => {
              if (it._section) {
                return <div key={`s-${i}`} className="palette-section">{it._section}</div>;
              }
              actionableIdx++;
              const isActive = actionableIdx === idx;
              const thisActionIdx = actionableIdx;
              return (
                <div
                  key={i}
                  className={`palette-item ${isActive ? 'active' : ''}`}
                  onMouseEnter={() => setIdx(thisActionIdx)}
                  onClick={() => { it.action(); onClose(); }}
                >
                  <span>{it.label}</span>
                  <span className="hint">{it.hint || ''}</span>
                </div>
              );
            });
          })()}
        </div>
      </div>
    </div>
  );
}

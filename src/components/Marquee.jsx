export default function Marquee() {
  const items = [
    'Linux', 'Cisco', 'Docker', 'React', 'Node', 'Python',
    'Automatisation', 'Sécurité',
  ];
  // doubled so animation loops seamlessly
  const all = [...items, ...items];
  return (
    <div className="marquee">
      <div className="marquee-inner">
        {all.map((w, i) => (
          <span key={i}>
            {w} <em>·</em>
          </span>
        ))}
      </div>
    </div>
  );
}

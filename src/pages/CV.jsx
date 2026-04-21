import Reveal from '../components/Reveal.jsx';

const Arrow = () => (
  <svg className="arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);

export default function CV() {
  return (
    <section className="page active" data-page="/cv">
      <div className="shell">
        <div className="hero" style={{ paddingBottom: 40 }}>
          <div className="hero-label">
            <span className="i">04 /</span>
            CV <span className="sep">—</span> Dernière mise à jour avril 2026
          </div>
          <h1 className="display">CV <em>& parcours.</em></h1>
          <p className="lede hero-lede" style={{ animationDelay: '.3s' }}>
            Un profil hybride sysadmin / dev, forgé en alternance depuis 2022 et en projets
            personnels depuis bien plus longtemps.
          </p>
          <div className="hero-cta" style={{ animationDelay: '.5s' }}>
            <a className="btn btn-primary" href="mailto:contact@theokaszak.fr">
              Me contacter <Arrow />
            </a>
            <a className="btn" href="#" onClick={(e) => { e.preventDefault(); window.print(); }}>
              Imprimer en PDF
            </a>
          </div>
        </div>

        {/* EXPÉRIENCE */}
        <div className="sec">
          <div className="sec-head">
            <div><div className="sec-num">/ 01 · EXPÉRIENCE</div></div>
            <div><h2 className="sec-title">Expérience <em>professionnelle.</em></h2></div>
          </div>

          <Reveal stagger className="tl">
            <TlItem
              date={<>2025 — 2027<br/><span className="dimmed">alternance · en cours</span></>}
              role="Administrateur réseau"
              org="Communauté Urbaine du Grand Reims" city="Reims"
            >
              <p>Alternance au sein de la DSI d'une collectivité territoriale. Exploitation
              et évolution d'une infrastructure réseau à l'échelle de l'agglomération.</p>
              <ul>
                <li>Administration d'équipements Cisco (switching, routage, segmentation VLAN)</li>
                <li>Supervision, sécurité périmétrique, gestion des accès</li>
                <li>Contribution à l'évolution de l'infra et à la documentation technique</li>
                <li>Support de proximité pour les services métiers</li>
              </ul>
            </TlItem>

            <TlItem
              date={<>2022 — 2025<br/><span className="dimmed">alternance</span></>}
              role="Technicien Systèmes & Réseaux"
              org="Trekk (Ros Digital)" city="Reims"
            >
              <p>Alternance longue durée au sein d'une filiale digitale, en support de l'infrastructure
              et du parc client.</p>
              <ul>
                <li>Support utilisateurs N1 / N2 (poste client, réseau, télécoms)</li>
                <li>Participation à l'obtention de la certification ISO 27001</li>
                <li>Gestion de projets internes — documentation, process, sécurité</li>
                <li>Développement d'outils internes d'automatisation et de sécurité</li>
              </ul>
            </TlItem>

            <TlItem
              date={<>Fév — Mars 2022<br/>Juin — Juil 2022<br/><span className="dimmed">stages</span></>}
              role="Technicien informatique"
              org="L'Univers Informatique" city="Reims"
            >
              <p>Deux périodes de stage en magasin d'assemblage et réparation.
              Diagnostic matériel, remise en service, configuration de postes clients.</p>
            </TlItem>

            <TlItem
              date={<>Mai — Juin 2021<br/><span className="dimmed">stage</span></>}
              role="Technicien fibre optique"
              org="RCI Reims" city="Reims"
            >
              <p>Immersion terrain sur des chantiers FTTO entreprise. Pose d'infrastructure,
              câblage, tirage, raccordement, mesures.</p>
            </TlItem>
          </Reveal>
        </div>

        {/* FORMATION */}
        <div className="sec" style={{ borderTop: 'none' }}>
          <div className="sec-head">
            <div><div className="sec-num">/ 02 · FORMATION</div></div>
            <div><h2 className="sec-title">Formation <em>académique.</em></h2></div>
          </div>

          <Reveal stagger className="tl">
            <TlItem
              date={<>2025 — 2027<br/><span className="dimmed">en cours</span></>}
              role="Mastère Systèmes, Réseaux & Cloud computing"
              org="ESGI" city="Reims"
            >
              <p>Spécialisation autour des infrastructures cloud, automatisation,
              orchestration et sécurité des systèmes distribués.</p>
            </TlItem>
            <TlItem
              date={<>2022 — 2025<br/><span className="dimmed">obtenu</span></>}
              role="Bachelor Systèmes & Réseaux"
              org="ESGI" city="Reims"
            >
              <p>Formation généraliste réseau et système. Passage des certifications
              Cisco CCNA 1, 2 et 3 pendant le cursus.</p>
            </TlItem>
            <TlItem
              date={<>2020 — 2022<br/><span className="dimmed">Bac Mention Bien</span></>}
              role="Bac Pro SN — Systèmes Numériques, Réseaux"
              org="Lycée Saint Jean-Baptiste de la Salle" city="Reims"
            >
              <p>Première spécialisation technique. Diagnostic, câblage, réseau,
              systèmes, soudure, électronique appliquée.</p>
            </TlItem>
          </Reveal>
        </div>

      </div>
    </section>
  );
}

function TlItem({ date, role, org, city, children }) {
  return (
    <div className="tl-item">
      <div className="tl-date">{date}</div>
      <div>
        <h3 className="tl-role">{role}</h3>
        <div className="tl-org">{org} <span className="sep">·</span> {city}</div>
        <div className="tl-desc">{children}</div>
      </div>
    </div>
  );
}


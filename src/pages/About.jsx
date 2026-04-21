import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import Marquee from '../components/Marquee.jsx';

const Arrow = () => (
  <svg className="arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);

export default function About() {
  return (
    <section className="page active" data-page="/about">
      <div className="shell">
        <div className="hero" style={{ paddingBottom: 60 }}>
          <div className="hero-label">
            <span className="i">02 /</span>
            À propos <span className="sep">—</span> Index personnel
          </div>
          <h1 className="display">
            <span>Passionné <em>d'infrastructure</em></span><br/>
            <span>depuis l'<em>adolescence.</em></span>
          </h1>
        </div>

        <Marquee />

        <div className="sec" style={{ borderTop: 'none', paddingTop: 100 }}>
          <div className="about-grid">
            <Reveal className="about-body">
              <p className="first">
                Mon parcours a commencé côté administration système : un serveur Minecraft
                bricolé à 12 ans qui m'a poussé à lire de la doc Linux, à configurer des
                plugins Java, et à comprendre ce qu'est vraiment un port, un process, une
                permission. Cette curiosité ne m'a jamais lâché.
              </p>
              <p>
                Aujourd'hui, je construis des outils et j'administre des infrastructures
                avec la même logique : comprendre avant d'agir, documenter, automatiser
                ce qui peut l'être, et ne jamais laisser un serveur dans un état que je
                ne pourrais pas reproduire. J'aime autant écrire un playbook Ansible qu'une
                interface React bien pensée.
              </p>
              <p>
                Aujourd'hui en alternance à la <strong>Communauté Urbaine du Grand
                Reims</strong> comme <strong>administrateur réseau</strong>, j'opère sur
                une infrastructure à l'échelle d'une collectivité&nbsp;: équipements Cisco,
                supervision, segmentation, sécurité périmétrique. Avant ça, chez Trekk
                (Ros Digital) de 2022 à 2025, j'ai participé à l'obtention de la
                certification ISO 27001, géré du support N1/N2 et monté des outils
                internes d'automatisation. À côté, je développe des projets perso qui
                prolongent mon terrain de jeu&nbsp;: <strong>DenqPass</strong>, un
                gestionnaire de mots de passe zero-knowledge (desktop + cloud),
                <strong>&nbsp;MedBox v2</strong>, un pilulier connecté avec firmware
                ESP32 sécurisé (Secure Boot, mTLS), et <strong>Deal Monitor</strong>,
                un poller Keepa qui alimente un bot Discord — tous pensés en Clean
                Architecture et déployés en Docker.
              </p>
              <p>
                J'aime les problèmes qui croisent plusieurs disciplines. C'est en réseau
                qu'on apprend vraiment la patience&nbsp;; c'est en dev qu'on apprend à
                douter&nbsp;; c'est en sysadmin qu'on apprend à respecter ce qui tourne.
              </p>
              <p>
                En dehors du clavier&nbsp;: moteurs 2 temps, impression 3D, un peu de
                musique, et une affinité marquée pour tout ce qui se démonte.
              </p>
            </Reveal>

            <Reveal as="aside" className="about-aside">
              <div className="about-photo">
                <img src="/photo.jpg" alt="Portrait Théo Kaszak" onError={(e) => e.currentTarget.style.display = 'none'} />
              </div>
              <Fact k="Nom" v="Théo Kaszak" />
              <Fact k="Basé à" v="Reims, France" />
              <Fact k="Formation" v="Mastère Systèmes, Réseaux & Cloud — ESGI" />
              <Fact k="Entreprise" v="Communauté Urbaine du Grand Reims" />
              <Fact k="Rôle" v="Administrateur réseau (alt.)" />
              <Fact k="Langues" v="Français natif · Anglais B2 (TOEIC 825)" />
              <Fact k="Mobilité" v="Permis B · Véhiculé" />
              <Fact k="Anglais" v="Lecture, écriture, documentation technique" />
            </Reveal>
          </div>
        </div>

        <div className="cta-big">
          <div className="sec-num" style={{ marginBottom: 24 }}>/ SUITE</div>
          <h2>Curieux&nbsp;? <em>Regardez les projets.</em></h2>
          <div className="cta-row">
            <Link className="btn btn-primary" to="/work">
              Parcourir les projets <Arrow />
            </Link>
            <Link className="btn" to="/cv">CV détaillé</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Fact({ k, v }) {
  return (
    <div className="fact">
      <div className="fact-key">{k}</div>
      <div className="fact-val">{v}</div>
    </div>
  );
}

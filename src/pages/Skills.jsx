import Reveal from '../components/Reveal.jsx';

const Arrow = () => (
  <svg className="arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);

function Chip({ primary, children }) {
  return <span className={`chip ${primary ? 'primary' : ''}`}>{children}</span>;
}

function SkillCell({ title, num, wide = false, chips = [], children }) {
  return (
    <div className={`skill-cell ${wide ? 'wide' : ''}`}>
      <div className="skill-cell-head">
        <h4>{title}</h4>
        <span className="skill-cell-num">{num}</span>
      </div>
      {chips.length > 0 ? (
        <div className="chip-row">
          {chips.map(([label, primary], i) => (
            <Chip key={i} primary={primary}>{label}</Chip>
          ))}
        </div>
      ) : children}
    </div>
  );
}

export default function Skills() {
  return (
    <section className="page active" data-page="/skills">
      <div className="shell">
        <div className="hero" style={{ paddingBottom: 40 }}>
          <div className="hero-label">
            <span className="i">05 /</span>
            Compétences <span className="sep">—</span> Stack profil hybride
          </div>
          <h1 className="display">Compétences <em>détaillées.</em></h1>
          <p className="lede hero-lede" style={{ animationDelay: '.3s' }}>
            Infra, réseau, embarqué, crypto, dev. Ce qui est marqué est utilisé en prod
            ou sur des projets perso aboutis. Le reste, je sais lire, manipuler ou
            dépanner sans m'y perdre.
          </p>
        </div>

        {/* INFRA — 2 wides (row 1) + 3 normals (row 2) */}
        <div className="sec" style={{ borderTop: '1px solid var(--line)' }}>
          <div className="sec-head">
            <div><div className="sec-num">/ 01 · INFRASTRUCTURE</div></div>
            <div><h2 className="sec-title">Systèmes <em>& administration.</em></h2></div>
          </div>
          <Reveal className="skills-grid">
            <SkillCell title="Systèmes d'exploitation" num="daily driver" wide chips={[
              ['Debian / Ubuntu', true], ['Bash', true], ['Windows Server', true],
              ['AD DS'], ['Azure AD / Entra'], ['M365'], ['Intune'], ['PowerShell'],
              ['systemd'], ['Arch Linux'], ['WSL 2'],
            ]} />
            <SkillCell title="Virtualisation & conteneurs" num="/ prod" wide chips={[
              ['Docker', true], ['Docker Compose', true], ['VMware', true],
              ['Proxmox'], ['Nginx'], ['Traefik'], ['LXC'],
            ]} />
            <SkillCell title="Monitoring" num="/ daily" chips={[
              ['Zabbix', true], ['PRTG', true],
              ['Grafana'], ['Prometheus'], ['SNMP'],
            ]} />
            <SkillCell title="Automatisation" num="/ daily" chips={[
              ['Bash', true], ['PowerShell', true], ['Python', true],
              ['Ansible'], ['Cron / timers'],
            ]} />
            <SkillCell title="Mail & services" num="/ stack" chips={[
              ['Postfix'], ['Dovecot'], ['SPF / DKIM / DMARC'], ['OpenLDAP'], ['Samba'],
            ]} />
          </Reveal>
        </div>

        {/* RÉSEAU — 3 normals (row 1) + 2 wides (row 2) */}
        <div className="sec">
          <div className="sec-head">
            <div><div className="sec-num">/ 02 · RÉSEAU</div></div>
            <div><h2 className="sec-title">Routage, <em>switching, sécu.</em></h2></div>
          </div>
          <Reveal className="skills-grid">
            <SkillCell title="Cisco" num="CCNA 1·2·3" chips={[
              ['OSPF', true], ['EIGRP', true], ['VLAN 802.1Q', true],
              ['STP / RSTP'], ['HSRP / VRRP'], ['BGP'], ['ACL'], ['QoS'],
            ]} />
            <SkillCell title="Firewalls" num="/ prod" chips={[
              ['Fortinet', true], ['SonicWall', true],
              ['pfSense'], ['OPNsense'], ['NAT / DNAT'], ['WireGuard'],
            ]} />
            <SkillCell title="Services réseau & AAA" num="/ fond" chips={[
              ['DNS (BIND / Unbound)', true], ['DHCP', true], ['TACACS+', true],
              ['RADIUS'], ['802.1X'], ['LLDP'],
            ]} />
            <SkillCell title="Analyse & capture" num="/ debug" wide chips={[
              ['Wireshark', true], ['tcpdump', true],
              ['nmap'], ['netcat'], ['iperf3'], ['mtr / traceroute'],
            ]} />
            <SkillCell title="VPN & accès distant" num="/ site-to-site" wide chips={[
              ['IPSec site-to-site', true], ['VPN SSL', true],
              ['WireGuard'], ['OpenVPN'], ['Split tunneling'],
            ]} />
          </Reveal>
        </div>

        {/* EMBARQUÉ — 2 wides + 2 wides (4 cells toutes wide) */}
        <div className="sec">
          <div className="sec-head">
            <div><div className="sec-num">/ 03 · EMBARQUÉ & IOT</div></div>
            <div><h2 className="sec-title">Bas niveau, <em>firmware, hardware.</em></h2></div>
          </div>
          <Reveal className="skills-grid">
            <SkillCell title="ESP32 — ESP-IDF" num="firmware MedBox v2" wide chips={[
              ['ESP-IDF (C)', true], ['FreeRTOS', true], ['Secure Boot v2', true], ['Flash Encryption', true],
              ['NVS chiffrée'], ['OTA signée'], ['eFuse'],
              ['I2C'], ['SPI'], ['UART'], ['ADC / PWM'],
            ]} />
            <SkillCell title="Protocoles IoT" num="/ MedBox" wide chips={[
              ['MQTT', true], ['mTLS', true],
              ['WebSocket'], ['HTTP / TLS 1.3'], ['BLE'], ['Modbus'],
            ]} />
            <SkillCell title="Arduino & microcontrôleurs" num="/ maker" wide chips={[
              ['Arduino (C++)', true], ['ESP8266', true],
              ['AVR'], ['Capteurs'], ['Servos / steppers'],
            ]} />
            <SkillCell title="CAO & impression 3D" num="/ hardware" wide chips={[
              ['SolidWorks', true], ['Impression 3D FDM', true],
              ['PrusaSlicer'], ['Design boîtier'], ['Tolérances méca.'],
            ]} />
          </Reveal>
        </div>

        {/* CLOUD — 2 wides + 2 wides (4 cells toutes wide) */}
        <div className="sec">
          <div className="sec-head">
            <div><div className="sec-num">/ 04 · CLOUD & IAC</div></div>
            <div><h2 className="sec-title">Infra <em>as code.</em></h2></div>
          </div>
          <Reveal className="skills-grid">
            <SkillCell title="AWS" num="AWS Lab M1 — OpenTofu" wide chips={[
              ['VPC / Subnets / NAT', true], ['EKS (Kubernetes)', true], ['EC2', true],
              ['IAM / OIDC'], ['S3'], ['Route53'], ['ACM'], ['ALB / NLB'], ['CloudWatch'],
            ]} />
            <SkillCell title="Infrastructure as Code" num="/ GitOps" wide chips={[
              ['OpenTofu / Terraform', true], ['Modules / State', true],
              ['Helm'], ['Kustomize'], ['Ansible'],
            ]} />
            <SkillCell title="Kubernetes" num="/ cluster" wide chips={[
              ['kubectl', true], ['Deployments', true],
              ['Ingress'], ['Secrets / ConfigMaps'], ['RBAC'],
            ]} />
            <SkillCell title="CI/CD" num="/ pipeline" wide chips={[
              ['GitHub Actions', true], ['Docker registries', true],
              ['GitLab CI'], ['Pre-commit hooks'], ['Semver / tags'],
            ]} />
          </Reveal>
        </div>

        {/* DEV — 2 wides (row 1) + 3 normals (row 2) + 2 wides (row 3) = 7 */}
        <div className="sec">
          <div className="sec-head">
            <div><div className="sec-num">/ 05 · DÉVELOPPEMENT</div></div>
            <div><h2 className="sec-title">Dev <em>full-stack.</em></h2></div>
          </div>
          <Reveal className="skills-grid">
            <SkillCell title="Langages — systèmes & bas niveau" num="/ core" wide chips={[
              ['C', true], ['C++', true], ['Rust'],
              ['Bash'], ['PowerShell'], ['Assembleur x86 (lecture)'],
            ]} />
            <SkillCell title="Langages — applicatifs" num="/ daily" wide chips={[
              ['Python', true], ['JavaScript', true], ['TypeScript', true],
              ['Java'], ['Kotlin'], ['SQL'],
            ]} />
            <SkillCell title="Front-end" num="/ 01" chips={[
              ['React', true], ['Vite', true],
              ['Tailwind'], ['Material UI'], ['HTML / CSS'],
            ]} />
            <SkillCell title="Back-end" num="/ 02" chips={[
              ['Node.js', true], ['Express', true],
              ['Django'], ['FastAPI'], ['REST'], ['JWT'],
            ]} />
            <SkillCell title="Mobile & desktop" num="/ 03" chips={[
              ['Android (Kotlin)', true], ['Electron', true],
              ['Jetpack Compose'], ['Tauri'],
            ]} />
            <SkillCell title="Bases de données" num="/ data" wide chips={[
              ['PostgreSQL', true], ['MariaDB / MySQL', true],
              ['SQLite'], ['Redis'], ['MongoDB'], ['Migrations'], ['Indexation'],
            ]} />
            <SkillCell title="Architecture & patterns" num="/ rigueur" wide chips={[
              ['Clean Architecture', true], ['SOLID', true],
              ['DDD léger'], ['Event-driven'], ['Repository pattern'], ['Dependency injection'],
            ]} />
          </Reveal>
        </div>

        {/* SÉCU — 2 wides + 2 wides (4 cells toutes wide) */}
        <div className="sec">
          <div className="sec-head">
            <div><div className="sec-num">/ 06 · SÉCURITÉ & CRYPTO</div></div>
            <div><h2 className="sec-title">Zero-knowledge, <em>hardening, PKI.</em></h2></div>
          </div>
          <Reveal className="skills-grid">
            <SkillCell title="Cryptographie appliquée" num="DenqPass — zero-knowledge" wide chips={[
              ['AES-256-GCM', true], ['PBKDF2 / Argon2id', true], ['Zero-knowledge', true],
              ['HMAC-SHA256'], ['X25519 / Curve25519'], ['libsodium'], ['WebCrypto API'],
            ]} />
            <SkillCell title="Hardening & secops" num="/ ISO 27001" wide chips={[
              ['ISO 27001', true], ['Hardening Linux / SSH', true],
              ['nftables'], ['Fail2ban'], ['Audit logs'], ['Least privilege'],
              ['Vault / SOPS'],
            ]} />
            <SkillCell title="Auth & identité" num="/ prod" wide chips={[
              ['2FA / TOTP', true], ['OAuth 2.0 / OIDC', true],
              ['SAML'], ['JWT'], ['Argon2'],
            ]} />
            <SkillCell title="PKI & TLS" num="/ mTLS" wide chips={[
              ['TLS 1.3', true], ['Let\'s Encrypt / ACME', true],
              ['mTLS'], ['CA interne / OpenSSL'], ['Cert pinning'],
            ]} />
          </Reveal>
        </div>

        {/* OUTILS — 2 wides (row 1) + 3 normals (row 2) */}
        <div className="sec">
          <div className="sec-head">
            <div><div className="sec-num">/ 07 · OUTILS & MÉTHODO</div></div>
            <div><h2 className="sec-title">Au <em>quotidien.</em></h2></div>
          </div>
          <Reveal className="skills-grid">
            <SkillCell title="Git & collaboration" num="/ daily" wide chips={[
              ['Git / GitHub', true], ['Rebase / cherry-pick', true],
              ['Conventional commits'], ['Pull request reviews'], ['GitFlow'],
            ]} />
            <SkillCell title="API & debug" num="/ toolbox" wide chips={[
              ['Postman', true], ['curl', true],
              ['Chrome DevTools'], ['htop / iotop'], ['journalctl'], ['strace'],
            ]} />
            <SkillCell title="Éditeurs" num="/ setup" chips={[
              ['VSCode', true],
              ['Neovim'], ['tmux'], ['zsh'],
            ]} />
            <SkillCell title="Documentation" num="/ culture" chips={[
              ['Markdown', true],
              ['Mermaid'], ['OpenAPI'], ['Draw.io'], ['Obsidian'],
            ]} />
            <SkillCell title="Moteurs & autres" num="/ curieux" chips={[
              ['Unreal Engine 5'], ['Unity'],
              ['Blender'], ['FFmpeg'], ['OBS'],
            ]} />
          </Reveal>
        </div>

        <div className="cta-big">
          <div className="sec-num" style={{ marginBottom: 24 }}>/ SUITE</div>
          <h2>Un besoin spécifique&nbsp;? <em>Écrivez-moi.</em></h2>
          <div className="cta-row">
            <a className="btn btn-primary" href="mailto:contact@theokaszak.fr">
              contact@theokaszak.fr <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import { useReveal } from './Reveal.jsx';

const TERM_LINES = [
  { prompt: true, html: '<span class="user">theo</span><span class="at">@</span><span class="host">portfolio</span><span class="sym">:</span><span class="path">~</span><span class="sym">$</span> <span class="cmd">whoami</span>' },
  { out: true,    html: '<span class="tout"><span class="a">→</span> Théo Kaszak · Admin systèmes & réseau / dev full-stack</span>' },
  { gap: true },
  { prompt: true, html: '<span class="user">theo</span><span class="at">@</span><span class="host">portfolio</span><span class="sym">:</span><span class="path">~</span><span class="sym">$</span> <span class="cmd">cat</span> <span class="flag">./stack.json</span>' },
  { out: true,    html:
`<span class="tout">{
  <span class="k">"systems"</span>:      [<span class="v">"Debian"</span>, <span class="v">"Ubuntu"</span>, <span class="v">"Windows Server"</span>],
  <span class="k">"network"</span>:      [<span class="v">"Cisco CCNA"</span>, <span class="v">"Routage & Switching"</span>, <span class="v">"Fortinet"</span>, <span class="v">"SonicWall"</span>],
  <span class="k">"programming"</span>:  [<span class="v">"C++"</span>, <span class="v">"C"</span>, <span class="v">"Python"</span>, <span class="v">"JavaScript"</span>, <span class="v">"TypeScript"</span>, <span class="v">"Java"</span>, <span class="v">"Kotlin"</span>, <span class="v">"Bash"</span>],
  <span class="k">"databases"</span>:    [<span class="v">"PostgreSQL"</span>, <span class="v">"MariaDB"</span>, <span class="v">"Redis"</span>, <span class="v">"MongoDB"</span>],
  <span class="k">"frameworks"</span>:   [<span class="v">"React"</span>, <span class="v">"Vite"</span>, <span class="v">"Node.js / Express"</span>, <span class="v">"Django"</span>, <span class="v">"Android SDK"</span>],
  <span class="k">"containers"</span>:   [<span class="v">"Docker"</span>, <span class="v">"VMware"</span>, <span class="v">"Nginx"</span>],
  <span class="k">"security"</span>:     [<span class="v">"AES-256-GCM"</span>, <span class="v">"PBKDF2"</span>, <span class="v">"2FA / TOTP"</span>, <span class="v">"zero-knowledge"</span>],
  <span class="k">"iot_cao"</span>:      [<span class="v">"ESP32"</span>, <span class="v">"MQTT"</span>, <span class="v">"SolidWorks"</span>, <span class="v">"Impression 3D"</span>],
  <span class="k">"focus"</span>: <span class="y">"infra fiable, outils réels, code qui tient"</span>
}</span>` },
  { gap: true },
  { prompt: true, html: '<span class="user">theo</span><span class="at">@</span><span class="host">portfolio</span><span class="sym">:</span><span class="path">~</span><span class="sym">$</span> <span class="cmd">ls</span> <span class="flag">-la</span> ./projets' },
  { out: true, html:
`<span class="tout"><span class="dim">drwxr-xr-x</span>  denqpass/         <span class="a">● live</span>   gestionnaire de mots de passe zero-knowledge
<span class="dim">drwxr-xr-x</span>  medbox-v2/        <span class="a">● live</span>   pilulier connecté · ESP32 · mTLS
<span class="dim">drwxr-xr-x</span>  deal-monitor/     <span class="a">● live</span>   poller Keepa + bot Discord · clean arch
<span class="dim">drwxr-xr-x</span>  rmb-badminton/    <span class="c">● done</span>   site web du club, refait de zéro
<span class="dim">drwxr-xr-x</span>  rosin/            <span class="a">● live</span>   password pusher · partage de secrets
<span class="dim">drwxr-xr-x</span>  aws-lab/          <span class="c">● done</span>   VPC → EKS en OpenTofu (M1)
<span class="dim">-rw-r--r--</span>  <span class="y">contact.md</span>       <span class="dim">→ écris-moi, c'est ouvert</span></span>` },
  { gap: true },
  { prompt: true, html: '<span class="user">theo</span><span class="at">@</span><span class="host">portfolio</span><span class="sym">:</span><span class="path">~</span><span class="sym">$</span> <span class="cursor-holder"></span>', cursor: true }
];

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export default function Terminal() {
  const bodyRef = useRef(null);
  const rootRef = useReveal();

  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    let cancelled = false;

    async function run() {
      body.innerHTML = '';
      for (const ln of TERM_LINES) {
        if (cancelled) return;
        const div = document.createElement('div');
        div.className = 'tline';
        if (ln.gap) {
          div.style.height = '10px';
          body.appendChild(div);
          await wait(80);
          div.classList.add('visible');
          continue;
        }
        if (ln.prompt) {
          div.className = 'tprompt tline';
          div.innerHTML = ln.html;
          if (ln.cursor) {
            const holder = div.querySelector('.cursor-holder');
            if (holder) {
              const cur = document.createElement('span');
              cur.className = 'cursor';
              holder.replaceWith(cur);
            }
          }
          body.appendChild(div);
          await wait(260);
        } else {
          div.innerHTML = ln.html;
          body.appendChild(div);
          await wait(200);
        }
        div.classList.add('visible');
      }
    }

    // small delay so intersection has time to add `.in`
    const t = setTimeout(run, 300);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, []);

  return (
    <div ref={rootRef} className="terminal reveal">
      <div className="terminal-chrome">
        <div className="terminal-dots"><span></span><span></span><span></span></div>
        <div className="terminal-title">theo@portfolio — zsh — 96×28</div>
        <div className="terminal-tabs">
          <span className="terminal-tab">~</span>
          <span className="terminal-tab active">portfolio</span>
        </div>
      </div>
      <div className="terminal-body" ref={bodyRef}></div>
    </div>
  );
}

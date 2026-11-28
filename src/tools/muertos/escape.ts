import { calaveraAzucar, cempasuchil, vela, foto, pan } from './dibujos';
import { startTimer, type Timer } from '../../lib/timer';
import { speak } from '../../lib/speech';
import { applaudissements, beep, chime, clic, gong } from '../../lib/sound';
import { $, $$, esc, shuffle } from '../../lib/ui';
import { nettoie, petales, secouer } from './commun';

/**
 * Escape game « ¡Salva la ofrenda! » : 4 énigmes, chacune rallume une bougie et donne un chiffre du code.
 * Code final : 7 · 3 · 2 · 5.
 */
type Enigme = { titre: string; ico: string; chiffre: number; corps: () => string; reponses: string[]; indice: string; type: 'texte' | 'qcm' };

const FLEURS = shuffle([...Array(5).fill('c'), '🌹', '🌹', '🌻', '🌷', '🌹', '🌻']);

const ENIGMES: Enigme[] = [
  {
    titre: 'La carta de la abuela', ico: '✉️', chiffre: 7, type: 'texte', reponses: ['7', 'siete'],
    indice: 'Cherche le mot « velas » dans la lettre : le nombre est juste devant.',
    corps: () => `<div class="dm-lettre" lang="es"><p>Querida familia:</p><p>Este año, en mi ofrenda, quiero dos panes de muerto, tres fotos de la familia y <span class="dm-surligne">siete velas</span>, una para cada nieto. ¡No olviden las flores de cempasúchil!</p><p class="dm-signature">Con cariño, la abuela Rosa</p></div>
      <p class="dm-question" lang="es">¿Cuántas velas quiere la abuela? Escribe el número.</p>`
  },
  {
    titre: 'El espejo de la Catrina', ico: '🪞', chiffre: 3, type: 'texte', reponses: ['3', 'tres'],
    indice: 'Le message est écrit à l’envers, comme dans un miroir : lis-le de droite à gauche.',
    corps: () => `<div class="dm-miroir"><div class="dm-catrina">${calaveraAzucar('CATRINA')}</div><p class="dm-ecrit-miroir" aria-label="Message écrit en miroir">EL NÚMERO SECRETO ES TRES</p></div>
      <p class="dm-question" lang="es">La Catrina escribió un mensaje en el espejo. ¿Cuál es el número secreto?</p>`
  },
  {
    titre: 'El calendario', ico: '📅', chiffre: 2, type: 'qcm', reponses: ['2'],
    indice: 'Le 1er novembre est pour les enfants (los angelitos)… les adultes, c’est le lendemain.',
    corps: () => `<div class="dm-cal-enigme" lang="es"><p>El 1 de noviembre se recuerda a los niños: los «angelitos».</p><p>A los adultos se les recuerda el <b>___</b> de noviembre.</p></div>
      <div class="dm-qcm">${['31', '2', '6', '12'].map(v => `<button class="dm-choix" data-choix="${v}">${v}</button>`).join('')}</div>`
  },
  {
    titre: 'Las flores', ico: '🌼', chiffre: 5, type: 'texte', reponses: ['5', 'cinco'],
    indice: 'Seule la fleur orange, ronde et pleine de pétales est un cempasúchil. Pas les roses, ni les tournesols !',
    corps: () => `<div class="dm-jardin">${FLEURS.map(f => `<span>${f === 'c' ? cempasuchil() : f}</span>`).join('')}</div>
      <p class="dm-question" lang="es">¿Cuántas flores de cempasúchil hay en el jardín?</p>`
  }
];
const CODE = ENIGMES.map(e => e.chiffre);

type Etat = { phase: 'intro' | 'jeu' | 'cadenas' | 'gagne'; resolues: boolean[]; ouverte: number | null; indices: number; minutes: number; reste: number; debut: number; fin: number; roues: number[] };
const neuf = (): Etat => ({ phase: 'intro', resolues: [false, false, false, false], ouverte: null, indices: 0, minutes: 20, reste: 0, debut: 0, fin: 0, roues: [0, 0, 0, 0] });
let etat = neuf();
/** Énigme tout juste résolue : seule sa bougie et son chiffre s'animent. */
let nouvelle: number | null = null;

export function escape(el: HTMLElement): () => void {
  let timer: Timer | null = null;
  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  const lancerChrono = () => {
    timer?.stop();
    if (!etat.minutes) return;
    timer = startTimer(etat.reste || etat.minutes * 60, () => { gong(); const c = $('#dm-chrono', el); if (c) c.textContent = '¡Tiempo!'; }, l => {
      etat.reste = l; const c = $('#dm-chrono', el); if (c) { c.textContent = fmt(l); c.classList.toggle('urgent', l <= 60); }
    });
  };

  const velas = () => `<div class="dm-velas">${etat.resolues.map((ok, i) => `<div class="dm-v ${ok ? 'allumee' : 'eteinte'} ${i === nouvelle ? 'nouveau' : ''}" title="Énigme ${i + 1}">${vela()}</div>`).join('')}</div>`;
  const codeHtml = () => `<div class="dm-code" aria-label="Code trouvé">${CODE.map((c, i) => `<span class="${etat.resolues[i] ? 'ok' : ''} ${i === nouvelle ? 'nouveau' : ''}">${etat.resolues[i] ? c : '?'}</span>`).join('')}</div>`;

  const render = () => {
    if (etat.phase === 'intro') {
      el.innerHTML = `
        <div class="dm-escape dm-nuit">
          <div class="dm-esc-intro">
            <p class="dm-sur">Escape game · 4 énigmes · 1 code</p>
            <h2 lang="es">¡Salva la ofrenda!</h2>
            <div class="dm-ofrenda-mini eteinte">${[foto(), vela(), pan(), vela(), calaveraAzucar()].map(s => `<span>${s}</span>`).join('')}</div>
            <p class="dm-histoire">C’est la nuit du 1er novembre. Les âmes vont arriver… mais un vent malicieux a <b>éteint toutes les bougies</b> de l’ofrenda et enfermé les allumettes dans un coffre à cadenas.</p>
            <p class="dm-histoire">Résolvez les <b>4 énigmes</b> : chacune rallume une bougie et donne un chiffre du code. À minuit, il sera trop tard !</p>
            <div class="row wrap center-row" role="group" aria-label="Durée">${[0, 15, 20, 30].map(m => `<button class="btn ghost sm" data-min="${m}" aria-pressed="${etat.minutes === m}">${m ? `⏱ ${m} min` : 'Sans chrono'}</button>`).join('')}</div>
            <button class="btn bigbtn dm-btn" id="dm-go" lang="es">¡Empezamos!</button>
          </div>
        </div>`;
      $$('[data-min]', el).forEach(b => b.onclick = () => { etat.minutes = Number(b.dataset.min); render(); });
      $('#dm-go', el).onclick = () => { etat.phase = 'jeu'; etat.debut = Date.now(); etat.reste = etat.minutes * 60; lancerChrono(); speak('¡Salva la ofrenda!', 'es-MX'); render(); };
      return;
    }
    if (etat.phase === 'gagne') {
      const duree = Math.round((etat.fin - etat.debut) / 1000);
      el.innerHTML = `
        <div class="dm-escape dm-nuit dm-victoire">
          <h2 lang="es">¡Salvaste la ofrenda!</h2>
          <div class="dm-ofrenda-mini">${[foto(), vela(), pan(), vela(), calaveraAzucar(), vela(), cempasuchil()].map(s => `<span>${s}</span>`).join('')}</div>
          <p class="dm-histoire" lang="es">Las velas brillan, las almas llegan… ¡y la abuela Rosa sonríe!</p>
          <p class="big">⏱ ${fmt(duree)} · 💡 ${etat.indices} indice${etat.indices > 1 ? 's' : ''}</p>
          <button class="btn dm-btn" id="dm-rejouer">↺ Rejouer</button>
        </div>`;
      petales($('.dm-victoire', el), 60);
      $('#dm-rejouer', el).onclick = () => { etat = neuf(); render(); };
      return;
    }
    const toutes = etat.resolues.every(Boolean);
    el.innerHTML = `
      <div class="dm-escape dm-nuit">
        <div class="dm-esc-barre">
          ${velas()}
          ${codeHtml()}
          ${etat.minutes ? `<span class="dm-chrono" id="dm-chrono" role="timer">${fmt(etat.reste)}</span>` : ''}
        </div>
        ${etat.phase === 'cadenas' ? `
          <div class="dm-cadenas-zone">
            <div class="dm-coffre" aria-hidden="true">🧰</div>
            <p class="dm-histoire" lang="es">Introduce el código para abrir el cofre.</p>
            <div class="dm-cadenas">${etat.roues.map((v, i) => `<div class="dm-roue"><button data-up="${i}" aria-label="Chiffre ${i + 1} plus">▲</button><span>${v}</span><button data-down="${i}" aria-label="Chiffre ${i + 1} moins">▼</button></div>`).join('')}</div>
            <div class="row wrap center-row"><button class="btn ghost" id="dm-retour-enig">← Énigmes</button><button class="btn bigbtn dm-btn" id="dm-ouvrir" lang="es">🔓 Abrir</button></div>
          </div>` : etat.ouverte === null ? `
          <div class="dm-enigmes">${ENIGMES.map((e, i) => `
            <button class="dm-enigme-carte ${etat.resolues[i] ? 'ok' : ''}" data-ouvre="${i}">
              <span class="dm-enigme-n">${i + 1}</span><span class="dm-enigme-ico">${etat.resolues[i] ? '🕯' : e.ico}</span>
              <b lang="es">${esc(e.titre)}</b><span class="small">${etat.resolues[i] ? `Résolue : chiffre ${e.chiffre}` : 'À résoudre'}</span>
            </button>`).join('')}</div>
          <div class="center">${toutes ? '<button class="btn bigbtn dm-btn" id="dm-vers-cadenas">🔐 Aller au cadenas</button>' : '<p class="dm-histoire">Choisissez une énigme. Le cadenas apparaîtra quand les 4 bougies seront rallumées.</p>'}</div>` : (() => {
            const e = ENIGMES[etat.ouverte!];
            return `<div class="dm-enigme" id="dm-enigme">
              <h3 lang="es">${e.ico} ${esc(e.titre)}</h3>
              ${e.corps()}
              ${etat.resolues[etat.ouverte!] ? `<p class="dm-bien">✓ ¡Correcto! Chiffre du code : <b>${e.chiffre}</b></p>` : e.type === 'texte' ? `<form id="dm-rep" class="row wrap center-row"><input name="r" autocomplete="off" aria-label="Réponse" lang="es" placeholder="Tu respuesta"><button class="btn dm-btn" type="submit" lang="es">Comprobar</button></form>` : ''}
              <p class="dm-indice" id="dm-indice" hidden>💡 ${esc(e.indice)}</p>
              <div class="row wrap center-row"><button class="btn ghost sm" id="dm-retour">← Toutes les énigmes</button>${etat.resolues[etat.ouverte!] ? '' : '<button class="btn ghost sm" id="dm-voir-indice">💡 Indice</button>'}</div>
            </div>`;
          })()}
      </div>`;

    const reussir = (i: number) => {
      etat.resolues[i] = true; nouvelle = i; chime(); speak('¡Correcto!', 'es-MX');
      if (etat.resolues.every(Boolean)) setTimeout(() => applaudissements(1.4), 500);
      render();
      nouvelle = null;
    };
    const verifier = (i: number, rep: string, cible: HTMLElement) => {
      if (ENIGMES[i].reponses.some(r => nettoie(r) === nettoie(rep))) reussir(i);
      else { beep(200, 0.25); secouer(cible); }
    };
    $$('[data-ouvre]', el).forEach(b => b.onclick = () => { etat.ouverte = Number(b.dataset.ouvre); clic(); render(); });
    const f = $<HTMLFormElement>('#dm-rep', el);
    if (f) { f.onsubmit = ev => { ev.preventDefault(); verifier(etat.ouverte!, String(new FormData(f).get('r') ?? ''), f); }; $<HTMLInputElement>('input', f).focus(); }
    $$('[data-choix]', el).forEach(b => b.onclick = () => verifier(etat.ouverte!, b.dataset.choix!, b));
    $('#dm-retour', el)?.addEventListener('click', () => { etat.ouverte = null; render(); });
    $('#dm-voir-indice', el)?.addEventListener('click', () => { const p = $('#dm-indice', el); if (p.hidden) { p.hidden = false; etat.indices++; } });
    $('#dm-vers-cadenas', el)?.addEventListener('click', () => { etat.phase = 'cadenas'; render(); });
    $('#dm-retour-enig', el)?.addEventListener('click', () => { etat.phase = 'jeu'; render(); });
    $$('[data-up]', el).forEach(b => b.onclick = () => { const i = Number(b.dataset.up); etat.roues[i] = (etat.roues[i] + 1) % 10; clic(); render(); });
    $$('[data-down]', el).forEach(b => b.onclick = () => { const i = Number(b.dataset.down); etat.roues[i] = (etat.roues[i] + 9) % 10; clic(); render(); });
    $('#dm-ouvrir', el)?.addEventListener('click', () => {
      if (etat.roues.every((v, i) => v === CODE[i])) {
        timer?.stop(); etat.fin = Date.now(); etat.phase = 'gagne';
        applaudissements(3); setTimeout(() => speak('¡Salvaste la ofrenda! ¡Bienvenidas, almas!', 'es-MX'), 600);
        render();
      } else { beep(160, 0.3); secouer($('.dm-cadenas', el)); }
    });
  };

  if (etat.phase === 'jeu' || etat.phase === 'cadenas') lancerChrono();
  render();
  return () => timer?.stop();
}

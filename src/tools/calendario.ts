import type { Tool } from './index';
import { MESES, TIPOS, caseDuJour, moisCourant, type Casilla, type Mes } from '../lib/calendario';
import { ouvrirOverlay } from '../lib/overlay';
import { startTimer, type Timer } from '../lib/timer';
import { speak } from '../lib/speech';
import { state } from '../lib/state';
import { chime, beep } from '../lib/sound';
import { $, $$, esc } from '../lib/ui';

/** Cases déjà ouvertes : simple confort d'affichage, gardé sur cet appareil. */
const anneeScolaire = (d = new Date()) => (d.getMonth() >= 7 ? d.getFullYear() : d.getFullYear() - 1);
const cle = (m: Mes) => `calendario.${anneeScolaire()}.${m.id}`;
const lire = (m: Mes): number[] => { try { return JSON.parse(localStorage.getItem(cle(m)) ?? '[]'); } catch { return []; } };
const ecrire = (m: Mes, v: number[]) => { try { localStorage.setItem(cle(m), JSON.stringify(v)); } catch { /* ignore */ } };

/** Tailles variées des portes, comme un vrai calendrier de l'Avent (motif répété). */
/** 24 cases sur 6 colonnes : 6 portes larges = 5 lignes complètes. */
const LARGES_AVENT = new Set([1, 6, 10, 14, 19, 23]);
/** 12 cases sur 4 colonnes : 4 portes larges placées pour remplir 4 lignes complètes. */
const TAILLES_MOIS = ['large', '', '', '', '', 'large', '', '', 'large', '', '', 'large'];

function flocons(mes: Mes): string {
  const n = mes.id === 'diciembre' ? 26 : 14;
  return `<div class="cal-flocons" aria-hidden="true">${Array.from({ length: n }, (_, i) => {
    const e = mes.id === 'diciembre' && i % 3 ? '❄' : mes.deco[i % mes.deco.length];
    return `<span style="left:${(i * 37) % 100}%;animation-delay:${-(i * 1.7) % 12}s;animation-duration:${9 + (i % 5) * 2}s;font-size:${0.9 + (i % 4) * 0.35}rem">${e}</span>`;
  }).join('')}</div>`;
}

function ouvrirCase(mes: Mes, i: number, cas: Casilla): void {
  const tipo = TIPOS[cas.tipo];
  let timer: Timer | null = null;
  const { zone } = ouvrirOverlay('cal-overlay', `${mes.titulo} : case ${i + 1}`, `
    <div class="cal-carte" style="--t:${tipo.coul};--f:${mes.fond}">
      <div class="cal-carte-tete">
        <span class="cal-jour">${i + 1}</span>
        <span class="cal-tipo" lang="es">${tipo.es}</span>
        <span class="cal-mois" lang="es">${esc(mes.es)}</span>
      </div>
      <div class="cal-ico" aria-hidden="true">${cas.ico}</div>
      <h2 lang="es">${esc(cas.titulo)}</h2>
      <div class="cal-lignes" lang="es">${cas.lineas.map(l => `<p>${esc(l)}</p>`).join('')}</div>
      <p class="cal-consigne">👉 ${esc(cas.consigna)}</p>
      ${cas.respuesta ? `<div class="cal-rep" hidden lang="es">💡 ${esc(cas.respuesta)}</div>` : ''}
      <div class="row wrap center-row cal-actions">
        <button class="btn ghost" data-a="ecouter">🔊 Escuchar</button>
        ${cas.respuesta ? '<button class="btn" data-a="rep">💡 Ver la respuesta</button>' : ''}
        <button class="btn ghost" data-a="chrono">⏱ <span class="cal-chrono">5:00</span></button>
      </div>
    </div>`, () => timer?.stop());
  chime();
  $<HTMLButtonElement>('[data-a="ecouter"]', zone).onclick = () => speak(cas.lineas.join('. '), state.reglages.accent);
  const rep = $<HTMLButtonElement>('[data-a="rep"]', zone);
  if (rep) rep.onclick = () => { $('.cal-rep', zone).hidden = false; rep.remove(); beep(880, 0.15); };
  const chrono = $<HTMLButtonElement>('[data-a="chrono"]', zone);
  chrono.onclick = () => {
    timer?.stop();
    const aff = $('.cal-chrono', zone);
    timer = startTimer(300, () => { aff.textContent = '¡Tiempo!'; chime(); }, l => { aff.textContent = `${Math.floor(l / 60)}:${String(l % 60).padStart(2, '0')}`; });
  };
}

const calendario: Tool = (el, params) => {
  let mes = MESES.find(m => m.id === params.get('mes')) ?? moisCourant();

  const render = () => {
    const ouvertes = new Set(lire(mes));
    const aujourd = caseDuJour(mes);
    const avent = mes.id === 'diciembre';
    el.innerHTML = `
      <nav class="cal-mois-nav" aria-label="Choisir le mois">${MESES.map(m => `<button class="cal-pill ${m.id === mes.id ? 'on' : ''}" data-mes="${m.id}" aria-pressed="${m.id === mes.id}">${m.deco[0]} <span lang="es">${m.es}</span></button>`).join('')}</nav>
      <section class="cal-scene ${avent ? 'cal-avent' : ''}" style="--fond:${mes.fond}">
        ${flocons(mes)}
        <span class="cal-coin g" aria-hidden="true">${mes.deco[1] ?? mes.deco[0]}</span><span class="cal-coin d" aria-hidden="true">${mes.deco[2] ?? mes.deco[0]}</span>
        <header class="cal-titre">
          <p class="cal-sur" lang="es">${avent ? '24 sorpresas hasta Navidad' : `12 sorpresas para ${esc(mes.es)}`}</p>
          <h2 lang="es">${esc(mes.titulo)}</h2>
          <p class="cal-sous">Une mini-activité de 5 minutes par case : en rituel d’entrée ou pour finir la séance.</p>
          ${mes.id === 'noviembre' || mes.id === 'octubre' ? '<p><a class="dm-lien" href="#/herramientas/dia-de-muertos">💀 Especial Día de Muertos : 6 activités →</a></p>' : ''}
        </header>
        <div class="cal-grille ${avent ? 'cal-grille-avent' : ''}">
          ${mes.casillas.map((cas, i) => {
            const ouverte = ouvertes.has(i), coul = mes.portes[i % mes.portes.length];
            return `<button class="cal-porte ${avent ? (LARGES_AVENT.has(i) ? 'large' : '') : TAILLES_MOIS[i]} ${ouverte ? 'ouverte' : ''} ${i === aujourd ? 'hoy' : ''}" data-i="${i}" style="--p:${coul}" aria-label="Case ${i + 1}${ouverte ? ' : ' + esc(cas.titulo) : ''}">
              <span class="cal-dedans" aria-hidden="true"><span class="cal-dedans-ico">${cas.ico}</span><span class="cal-dedans-t" lang="es">${esc(cas.titulo)}</span></span>
              <span class="cal-battant" aria-hidden="true"><span class="cal-num">${i + 1}</span><span class="cal-noeud">${avent ? '🎀' : mes.deco[i % mes.deco.length]}</span>${i === aujourd ? '<span class="cal-hoy" lang="es">¡Hoy!</span>' : ''}</span>
            </button>`;
          }).join('')}
        </div>
        <p class="cal-pied">${avent ? '🎄 Les vacances arrivent avant le 24 ? Ouvrez deux cases par jour la dernière semaine.' : '📅 Une case par séance, dans l’ordre ou au hasard : la case du jour brille.'}
          <button class="btn ghost sm" id="refermer">↺ Refermer toutes les cases</button></p>
      </section>`;
    $$('[data-mes]', el).forEach(b => b.onclick = () => { mes = MESES.find(m => m.id === b.dataset.mes)!; render(); });
    $$<HTMLButtonElement>('.cal-porte', el).forEach(b => b.onclick = () => {
      const i = Number(b.dataset.i);
      const deja = b.classList.contains('ouverte');
      b.classList.add('ouverte');
      if (!deja) { const v = new Set(lire(mes)); v.add(i); ecrire(mes, [...v]); }
      setTimeout(() => ouvrirCase(mes, i, mes.casillas[i]), deja ? 0 : 650);
    });
    $('#refermer', el).onclick = () => { ecrire(mes, []); render(); };
  };

  render();
};

export default calendario;

import type { Tool } from '../index';
import { calaveraAzucar, cempasuchil, guirnalda, pan, vela } from './dibujos';
import { ofrenda } from './ofrenda';
import { calaveritas } from './calaveritas';
import { taller } from './taller';
import { panDeMuerto } from './pan';
import { escape } from './escape';
import { vraiFaux } from './vf';
import { $, $$ } from '../../lib/ui';
import { clic } from '../../lib/sound';

type Act = { id: string; es: string; fr: string; desc: string; dessin: () => string; coul: string; run: (el: HTMLElement) => void | (() => void); vedette?: boolean };
const ACTS: Act[] = [
  { id: 'escape', es: '¡Salva la ofrenda!', fr: 'Escape game', desc: '4 énigmes, 4 bougies à rallumer, un cadenas à ouvrir avant minuit.', dessin: vela, coul: '#e91e63', run: escape, vedette: true },
  { id: 'ofrenda', es: 'La ofrenda', fr: 'L’autel interactif', desc: 'Glisser les éléments sur l’autel : le mot, le son et le sens.', dessin: cempasuchil, coul: '#ff9800', run: ofrenda },
  { id: 'calaveritas', es: 'El muro de las calaveritas', fr: 'Poèmes à trous', desc: 'Écrire de petits poèmes rigolos et les afficher au mur.', dessin: () => calaveraAzucar(), coul: '#8e24aa', run: calaveritas },
  { id: 'taller', es: 'El taller de la calavera', fr: 'Coloriage', desc: 'Colorier un crâne et le décrire : couleurs et formes.', dessin: () => calaveraAzucar('¡Hola!'), coul: '#00acc1', run: taller },
  { id: 'pan', es: 'El chef del pan de muerto', fr: 'Recette', desc: 'Ingrédients, quantités et étapes de la recette dans l’ordre.', dessin: pan, coul: '#f4511e', run: panDeMuerto },
  { id: 'vf', es: '¿Muertos o Halloween?', fr: 'Vrai ou faux', desc: '14 affirmations : quelle fête ? Parfois… les deux !', dessin: () => '<span class="dm-emoji">🎃</span>', coul: '#43a047', run: vraiFaux }
];

/** « Especial Día de Muertos » : une page de fête avec 6 activités. */
const muertos: Tool = (el, params) => {
  let actif = ACTS.find(a => a.id === params.get('act')) ?? null;
  let stop: void | (() => void);

  const render = () => {
    if (typeof stop === 'function') stop();
    stop = undefined;
    if (actif) {
      el.innerHTML = `<div class="dm dm-page dm-act" style="--ac:${actif.coul}">
        ${guirnalda(14)}
        <div class="dm-act-nav"><button class="btn dm-retour" id="dm-hub">← Especial Día de Muertos</button>
          <div class="dm-act-pills">${ACTS.map(a => `<button class="dm-mini ${a === actif ? 'on' : ''}" data-act="${a.id}" style="--ac:${a.coul}" title="${a.fr}">${a.dessin()}</button>`).join('')}</div></div>
        <div id="dm-zone" class="dm-zone"></div></div>`;
      $('#dm-hub', el).onclick = () => { actif = null; render(); };
      $$('[data-act]', el).forEach(b => b.onclick = () => { actif = ACTS.find(a => a.id === b.dataset.act)!; clic(); render(); });
      stop = actif.run($('#dm-zone', el));
      return;
    }
    el.innerHTML = `
      <div class="dm dm-page dm-hub">
        ${guirnalda(14)}
        <div class="dm-ciel" aria-hidden="true"><span class="dm-lune"></span>${Array.from({ length: 30 }, (_, i) => `<i class="dm-etoile" style="left:${(i * 37) % 100}%;top:${(i * 23) % 60}%;animation-delay:${(i % 7) * 0.4}s"></i>`).join('')}</div>
        <header class="dm-hero">
          <p class="dm-sur">1 y 2 de noviembre · México</p>
          <h2 lang="es"><span>Especial</span> Día de Muertos</h2>
          <p class="dm-accroche">Fleurs orange, bougies, pain sucré et crânes qui sourient : au Mexique, on ne pleure pas les morts, <b>on les fête</b>. ¡Bienvenidos!</p>
          <div class="dm-hero-art" aria-hidden="true"><span class="h1">${cempasuchil()}</span><span class="h2">${calaveraAzucar()}</span><span class="h3">${vela()}</span><span class="h4">${cempasuchil()}</span></div>
        </header>
        <div class="dm-tuiles">${ACTS.map((a, i) => `
          <button class="dm-tuile ${a.vedette ? 'vedette' : ''}" data-act="${a.id}" style="--ac:${a.coul};--i:${i}">
            ${a.vedette ? '<span class="dm-badge">⭐ Le préféré</span>' : ''}
            <span class="dm-tuile-art">${a.dessin()}</span>
            <span class="dm-tuile-txt"><small>${a.fr}</small><b lang="es">${a.es}</b><span>${a.desc}</span></span>
          </button>`).join('')}</div>
        <div class="dm-velas-sol" aria-hidden="true">${Array.from({ length: 9 }, () => vela()).join('')}</div>
      </div>`;
    $$('[data-act]', el).forEach(b => b.onclick = () => { actif = ACTS.find(a => a.id === b.dataset.act)!; clic(); render(); });
  };

  render();
  return () => { if (typeof stop === 'function') stop(); };
};

export default muertos;

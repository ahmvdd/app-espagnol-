import { pan } from './dibujos';
import { speak } from '../../lib/speech';
import { applaudissements, beep, clic } from '../../lib/sound';
import { $, $$, esc, shuffle } from '../../lib/ui';
import { petales, secouer } from './commun';

const INGREDIENTES: [string, string, string][] = [
  ['🌾', 'la harina', '500 gramos'],
  ['🍬', 'el azúcar', '100 gramos'],
  ['🧈', 'la mantequilla', '100 gramos'],
  ['🥚', 'los huevos', '4 huevos'],
  ['🥛', 'la leche', '100 mililitros'],
  ['🫧', 'la levadura', '10 gramos'],
  ['🍊', 'la ralladura de naranja', '1 naranja'],
  ['🌸', 'el agua de azahar', '1 cucharada']
];
const PASOS = [
  'Mezclar la harina, el azúcar y la levadura.',
  'Añadir los huevos, la leche y la mantequilla.',
  'Amasar la masa durante diez minutos.',
  'Dejar reposar la masa una hora.',
  'Formar una bola y hacer los «huesos» con un poco de masa.',
  'Hornear treinta minutos a ciento ochenta grados.',
  'Pintar con mantequilla y espolvorear azúcar.'
];

export function panDeMuerto(el: HTMLElement): void {
  let etape: 'ingredientes' | 'pasos' | 'listo' = 'ingredientes';
  let ordreQ = shuffle(INGREDIENTES.map((_, i) => i));
  let trouves = new Set<number>(), qtesPrises = new Set<number>();
  let choixIng: number | null = null;
  let ordreP = shuffle(PASOS.map((_, i) => i));
  let faits: number[] = [];
  let erreurs = 0;

  const render = () => {
    el.innerHTML = `
      <div class="dm-act-tete"><h2 lang="es">👩‍🍳 El chef del pan de muerto</h2>
        <p>${etape === 'ingredientes' ? 'Étape 1 : associe chaque ingrédient à sa quantité (touche un ingrédient, puis une quantité).' : etape === 'pasos' ? 'Étape 2 : remets la recette dans l’ordre (touche les étapes une par une, de la première à la dernière).' : '¡Buen provecho!'}</p></div>
      <div class="dm-cuisine">
        <div class="dm-progres" aria-hidden="true"><span class="${etape !== 'ingredientes' ? 'ok' : 'on'}">1 · Ingredientes</span><span class="${etape === 'listo' ? 'ok' : etape === 'pasos' ? 'on' : ''}">2 · Preparación</span><span class="${etape === 'listo' ? 'on' : ''}">3 · ¡Al horno!</span></div>
        ${etape === 'ingredientes' ? `
          <div class="dm-associer">
            <div class="dm-col">${INGREDIENTES.map(([ico, es], i) => `<button class="dm-ing ${trouves.has(i) ? 'ok' : ''} ${choixIng === i ? 'choisi' : ''}" data-ing="${i}" ${trouves.has(i) ? 'disabled' : ''}><span class="dm-ing-ico">${ico}</span><span lang="es">${esc(es)}</span></button>`).join('')}</div>
            <div class="dm-col">${ordreQ.map(i => `<button class="dm-qte ${qtesPrises.has(i) ? 'ok' : ''}" data-qte="${i}" ${qtesPrises.has(i) ? 'disabled' : ''} lang="es">${esc(INGREDIENTES[i][2])}${qtesPrises.has(i) ? ' ✓' : ''}</button>`).join('')}</div>
          </div>` : etape === 'pasos' ? `
          <div class="dm-recette">
            <ol class="dm-faits">${faits.map(i => `<li lang="es">${esc(PASOS[i])}</li>`).join('')}${faits.length < PASOS.length ? `<li class="dm-vide">…</li>` : ''}</ol>
            <div class="dm-etiquettes">${ordreP.filter(i => !faits.includes(i)).map(i => `<button class="dm-pas" data-pas="${i}" lang="es">${esc(PASOS[i])}</button>`).join('')}</div>
          </div>` : `
          <div class="dm-four">
            <div class="dm-four-pan">${pan()}</div>
            <p class="dm-bravo" lang="es">¡El pan de muerto está listo!</p>
            <p>${erreurs === 0 ? '⭐⭐⭐ Sans aucune erreur, chef !' : erreurs < 4 ? `⭐⭐ ${erreurs} erreur${erreurs > 1 ? 's' : ''} seulement.` : `⭐ ${erreurs} erreurs : on recommence pour faire mieux ?`}</p>
            <button class="btn dm-btn" id="dm-encore">↺ Recommencer</button>
          </div>`}
      </div>`;

    $$('[data-ing]', el).forEach(b => b.onclick = () => { choixIng = Number(b.dataset.ing); clic(); speak(INGREDIENTES[choixIng][1], 'es-MX'); render(); });
    $$('[data-qte]', el).forEach(b => b.onclick = () => {
      if (choixIng === null) { secouer(b); return; }
      const i = Number(b.dataset.qte);
      // Deux ingrédients peuvent avoir la même quantité (100 gramos) : on compare le texte.
      if (INGREDIENTES[i][2] === INGREDIENTES[choixIng][2]) {
        trouves.add(choixIng); qtesPrises.add(i); choixIng = null; beep(880, 0.12);
        if (trouves.size === INGREDIENTES.length) { etape = 'pasos'; applaudissements(1.2); }
        render();
      } else { erreurs++; beep(220, 0.2); secouer(b); }
    });
    $$('[data-pas]', el).forEach(b => b.onclick = () => {
      const i = Number(b.dataset.pas);
      if (i === faits.length) {
        faits.push(i); beep(660 + faits.length * 40, 0.1); speak(PASOS[i], 'es-MX');
        if (faits.length === PASOS.length) { etape = 'listo'; setTimeout(() => { applaudissements(); petales($('.dm-four', el), 36); }, 200); }
        render();
      } else { erreurs++; beep(220, 0.2); secouer(b); }
    });
    const encore = $('#dm-encore', el);
    if (encore) encore.onclick = () => { etape = 'ingredientes'; trouves = new Set(); qtesPrises = new Set(); faits = []; erreurs = 0; ordreQ = shuffle(ordreQ); ordreP = shuffle(ordreP); render(); };
  };
  render();
}

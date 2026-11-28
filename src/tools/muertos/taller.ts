import { calaveraColoriage } from './dibujos';
import { speak } from '../../lib/speech';
import { applaudissements, clic } from '../../lib/sound';
import { $, $$, esc } from '../../lib/ui';
import { petales } from './commun';
import { apercu } from '../../lib/documents';

/** Couleurs : [masculin, féminin, masc. pluriel, fém. pluriel], code couleur. */
const COLORES: { es: [string, string, string, string]; hex: string }[] = [
  { es: ['rojo', 'roja', 'rojos', 'rojas'], hex: '#e53935' },
  { es: ['naranja', 'naranja', 'naranjas', 'naranjas'], hex: '#fb8c00' },
  { es: ['amarillo', 'amarilla', 'amarillos', 'amarillas'], hex: '#fdd835' },
  { es: ['verde', 'verde', 'verdes', 'verdes'], hex: '#43a047' },
  { es: ['azul', 'azul', 'azules', 'azules'], hex: '#1e88e5' },
  { es: ['morado', 'morada', 'morados', 'moradas'], hex: '#8e24aa' },
  { es: ['rosa', 'rosa', 'rosas', 'rosas'], hex: '#f06292' },
  { es: ['blanco', 'blanca', 'blancos', 'blancas'], hex: '#ffffff' },
  { es: ['negro', 'negra', 'negros', 'negras'], hex: '#263238' },
  { es: ['marrón', 'marrón', 'marrones', 'marrones'], hex: '#6d4c41' }
];
/** Zones : nom espagnol, genre/nombre (0 m, 1 f, 2 m pl, 3 f pl), forme. */
const ZONES: Record<string, { es: string; g: 0 | 1 | 2 | 3; forme: string }> = {
  craneo: { es: 'el cráneo', g: 0, forme: 'redondo' },
  ojos: { es: 'los ojos', g: 2, forme: 'redondos, como círculos' },
  petalos: { es: 'los pétalos de los ojos', g: 2, forme: 'ovalados' },
  centro: { es: 'el centro de las flores', g: 0, forme: 'pequeño y redondo' },
  nariz: { es: 'la nariz', g: 1, forme: 'en forma de corazón' },
  frente: { es: 'el rombo de la frente', g: 0, forme: 'un rombo' },
  mejillas: { es: 'las mejillas', g: 3, forme: 'en forma de hoja' },
  dientes: { es: 'los dientes', g: 2, forme: 'rectangulares' },
  corona: { es: 'las flores de la corona', g: 3, forme: 'redondas' }
};
const verbe = (g: number) => (g >= 2 ? 'son' : 'es');
const maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Fiche imprimable : la calavera (coloriée ou vierge), son nom, sa description ou des lignes à remplir. */
function fiche(c: Record<string, string>, nom: string, texte: string, vierge: boolean): string {
  return `<article class="doc dm-doc">
    <header class="dm-doc-tete"><span class="dm-doc-site">Clase Viva · Día de Muertos</span>
      <h1 lang="es">${vierge ? 'Colorea tu calavera' : esc(nom || 'Mi calavera')}</h1>
      <p>${vierge ? 'Nombre : ______________________ &nbsp; Clase : ________' : 'El taller de la calavera'}</p></header>
    <div class="dm-doc-dessin">${calaveraColoriage(vierge ? {} : c)}</div>
    ${vierge ? `<p class="dm-doc-consigne" lang="es">1. Colorea la calavera. 2. Descríbela: colores y formas.</p>
      <p class="dm-doc-mots" lang="es">rojo/a · naranja · amarillo/a · verde · azul · morado/a · rosa · blanco/a · negro/a — redondo/a · en forma de corazón · en forma de flor</p>
      <div class="doc-lignes"><span></span><span></span><span></span><span></span></div>`
      : `<p class="dm-doc-texte" lang="es">${esc(texte)}</p>`}
  </article>`;
}

type Galerie = { c: Record<string, string>; texte: string; nom: string };
const CLE = 'muertos.galeria';
const lire = (): Galerie[] => { try { return JSON.parse(localStorage.getItem(CLE) ?? '[]'); } catch { return []; } };
const ecrire = (g: Galerie[]) => { try { localStorage.setItem(CLE, JSON.stringify(g)); } catch { /* ignore */ } };

export function taller(el: HTMLElement): void {
  let couleurs: Record<string, string> = {};
  let pinceau = 0;
  let texte = '', nom = '';

  /** Description modèle, accordée en genre et en nombre. */
  const modele = () => Object.entries(ZONES).filter(([id]) => couleurs[id]).map(([id, z]) => {
    const c = COLORES.find(x => x.hex === couleurs[id])!;
    return `${maj(z.es)} ${verbe(z.g)} ${c.es[z.g]}.`;
  }).join(' ');

  const render = () => {
    const gal = lire();
    el.innerHTML = `
      <div class="dm-act-tete"><h2 lang="es">🎨 El taller de la calavera</h2>
        <p>Choisis une couleur, touche une partie de la calavera pour la colorier. Puis décris-la en espagnol : couleurs et formes.</p></div>
      <div class="dm-taller">
        <div class="dm-toile">${calaveraColoriage(couleurs)}</div>
        <div class="dm-taller-cote">
          <div class="dm-palette" role="radiogroup" aria-label="Couleur">${COLORES.map((c, i) => `
            <button class="dm-pot ${i === pinceau ? 'on' : ''}" data-c="${i}" role="radio" aria-checked="${i === pinceau}" style="--pc:${c.hex}"><span></span><b lang="es">${c.es[0]}</b></button>`).join('')}</div>
          <p class="dm-aide-zones small">Les parties : ${Object.values(ZONES).map(z => `<span lang="es">${z.es.replace(/^(el|la|los|las) /, '')}</span>`).join(' · ')}</p>
          <label class="field">Mi calavera se llama… <input id="dm-nom" maxlength="24" value="${esc(nom)}" lang="es" placeholder="Doña Flor"></label>
          <label class="field">Describe tu calavera
            <textarea id="dm-texte" rows="4" lang="es" placeholder="Mi calavera tiene los ojos azules. La nariz es roja y tiene forma de corazón…">${esc(texte)}</textarea></label>
          <p class="dm-amorces small" lang="es">Ayuda : <b>tiene</b> · <b>es / son</b> · <b>en forma de</b> corazón, estrella, flor · <b>redondo/a</b> · <b>grande / pequeño/a</b></p>
          <div class="row wrap">
            <button class="btn ghost sm" id="dm-modele">💡 Voir un modèle</button>
            <button class="btn ghost sm" id="dm-ecoute">🔊 Écouter ma description</button>
            <button class="btn dm-btn" id="dm-garder">🖼 Exposer dans la galerie</button>
            <button class="btn ghost sm" id="dm-raz">↺ Nouvelle calavera</button>
          </div>
          <div class="row wrap">
            <button class="btn ghost sm" id="dm-imprimer">🖨 Imprimer ma calavera</button>
            <button class="btn ghost sm" id="dm-vierge">🖨 Calavera à colorier sur papier</button>
          </div>
          <p class="dm-modele-txt" id="dm-modele-txt" lang="es" hidden></p>
        </div>
      </div>
      ${gal.length ? `<h3 class="dm-mur-titre" lang="es">🖼 La galería <span class="pill">${gal.length}</span> <button class="btn ghost sm" id="dm-imp-gal">🖨 Imprimer la galerie</button></h3>
      <div class="dm-galerie">${gal.map((g, i) => `<figure class="dm-cadre">${calaveraColoriage(g.c)}<figcaption><b lang="es">${esc(g.nom || 'Calavera ' + (i + 1))}</b><span lang="es">${esc(g.texte)}</span></figcaption><button class="dm-post-x" data-x="${i}" aria-label="Retirer">✕</button></figure>`).join('')}</div>` : ''}`;

    $$('[data-c]', el).forEach(b => b.onclick = () => { pinceau = Number(b.dataset.c); $$('[data-c]', el).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', String(x === b)); }); });
    $$<SVGElement>('.dm-toile [data-zone]', el).forEach(z => z.addEventListener('click', () => {
      const id = z.getAttribute('data-zone')!;
      couleurs[id] = COLORES[pinceau].hex;
      $$<SVGElement>(`.dm-toile [data-zone="${id}"]`, el).forEach(x => x.setAttribute('fill', couleurs[id]));
      clic();
      const m = $('#dm-modele-txt', el); if (!m.hidden) m.textContent = modele();
    }));
    const ta = $<HTMLTextAreaElement>('#dm-texte', el);
    ta.oninput = () => { texte = ta.value; };
    const ni = $<HTMLInputElement>('#dm-nom', el);
    ni.oninput = () => { nom = ni.value; };
    $('#dm-modele', el).onclick = () => { const m = $('#dm-modele-txt', el); m.hidden = !m.hidden; m.textContent = modele() || 'Colorie d’abord quelques parties !'; };
    $('#dm-ecoute', el).onclick = () => speak(texte || modele(), 'es-MX');
    $('#dm-garder', el).onclick = () => {
      if (!Object.keys(couleurs).length) return;
      ecrire([{ c: { ...couleurs }, texte: texte.trim() || modele(), nom: nom.trim() }, ...lire()].slice(0, 30));
      applaudissements(1.6);
      couleurs = {}; texte = ''; nom = '';
      render();
      petales($('.dm-galerie', el), 24);
    };
    $('#dm-raz', el).onclick = () => { couleurs = {}; render(); };
    $('#dm-imprimer', el).onclick = () => apercu('Ma calavera', fiche(couleurs, nom.trim(), texte.trim() || modele(), false));
    $('#dm-vierge', el).onclick = () => apercu('Calavera à colorier', fiche({}, '', '', true));
    $('#dm-imp-gal', el)?.addEventListener('click', () => apercu('La galería de calaveras', gal.map(g => fiche(g.c, g.nom, g.texte, false)).join('')));
    $$('[data-x]', el).forEach(b => b.onclick = () => { const g = lire(); g.splice(Number(b.dataset.x), 1); ecrire(g); render(); });
  };
  render();
}

import { agua, calaveraAzucar, cempasuchil, foto, pan, papel, sal, vela } from './dibujos';
import { speak } from '../../lib/speech';
import { applaudissements, beep, clic } from '../../lib/sound';
import { $, $$, esc, shuffle } from '../../lib/ui';
import { petales, secouer } from './commun';

type Item = { id: string; es: string; fr: string; sens: string; frase: string; dessin: () => string };
export const ITEMS: Item[] = [
  { id: 'cempasuchil', es: 'la flor de cempasúchil', fr: 'la fleur d’œillet d’Inde', sens: 'Sa couleur orange et son parfum guident les âmes jusqu’à l’ofrenda. On fait parfois un chemin de pétales.', frase: 'Las flores de cempasúchil guían a las almas.', dessin: cempasuchil },
  { id: 'vela', es: 'la vela', fr: 'la bougie', sens: 'La lumière éclaire le chemin des âmes dans la nuit.', frase: 'La luz de las velas ilumina el camino.', dessin: vela },
  { id: 'pan', es: 'el pan de muerto', fr: 'le pain des morts', sens: 'Une brioche sucrée offerte aux défunts ; les décorations sur le dessus représentent les os.', frase: 'El pan de muerto es dulce y tiene forma de huesos.', dessin: pan },
  { id: 'papel', es: 'el papel picado', fr: 'le papier découpé', sens: 'Des fanions de papier découpé, très colorés : ils bougent avec le vent et montrent que la vie est fragile.', frase: 'El papel picado tiene muchos colores.', dessin: () => papel('#e91e63') },
  { id: 'foto', es: 'la foto', fr: 'la photo', sens: 'La photo de la personne dont on se souvient : c’est elle qu’on accueille.', frase: 'En la foto está mi bisabuela.', dessin: foto },
  { id: 'calavera', es: 'la calavera de azúcar', fr: 'la tête de mort en sucre', sens: 'Un crâne en sucre décoré, souvent avec un prénom sur le front : on rit de la mort avec douceur.', frase: 'La calavera de azúcar tiene mi nombre.', dessin: () => calaveraAzucar() },
  { id: 'agua', es: 'el vaso de agua', fr: 'le verre d’eau', sens: 'Pour que les âmes puissent boire après leur long voyage.', frase: 'Las almas tienen sed después del viaje.', dessin: agua },
  { id: 'sal', es: 'la sal', fr: 'le sel', sens: 'Elle symbolise la purification.', frase: 'La sal está en un plato pequeño.', dessin: sal }
];

/** Intrus : ils ne vont PAS sur l'ofrenda. L'élève doit se souvenir des bons éléments. */
const emoji = (e: string) => () => `<span class="dm-emoji">${e}</span>`;
type Intrus = { id: string; es: string; fr: string; pourquoi: string; dessin: () => string };
const INTRUS: Intrus[] = [
  { id: 'calabaza', es: 'la calabaza de Halloween', fr: 'la citrouille d’Halloween', pourquoi: 'La citrouille sculptée, c’est Halloween, pas le Día de Muertos.', dessin: emoji('🎃') },
  { id: 'arbol', es: 'el árbol de Navidad', fr: 'le sapin de Noël', pourquoi: 'Le sapin, c’est pour Noël, en décembre !', dessin: emoji('🎄') },
  { id: 'huevo', es: 'el huevo de Pascua', fr: 'l’œuf de Pâques', pourquoi: 'Les œufs en chocolat, c’est Pâques, au printemps.', dessin: emoji('🥚') },
  { id: 'fantasma', es: 'el fantasma', fr: 'le fantôme', pourquoi: 'Le Día de Muertos n’est pas une fête pour faire peur : on accueille les âmes avec joie.', dessin: emoji('👻') }
];

type Pose = { id: string; x: number; y: number };
const CLE = 'muertos.ofrenda';
const lire = (): Pose[] => { try { return JSON.parse(localStorage.getItem(CLE) ?? '[]'); } catch { return []; } };
const ecrire = (p: Pose[]) => { try { localStorage.setItem(CLE, JSON.stringify(p)); } catch { /* ignore */ } };

export function ofrenda(el: HTMLElement): () => void {
  let poses = lire();
  let choisi: string | null = null;
  let fini = poses.length === ITEMS.length;
  let erreurs = 0;
  /** Ordre mélangé une fois : bons éléments et intrus mêlés. */
  const ordre = shuffle([...ITEMS.map(i => i.id), ...INTRUS.map(i => i.id)]);
  const tout = (id: string) => ITEMS.find(i => i.id === id) ?? INTRUS.find(i => i.id === id)!;
  const estIntrus = (id: string) => INTRUS.some(i => i.id === id);

  /** Dans le plateau : seulement le mot et sa traduction (le sens se découvre une fois posé). */
  const nommer = (id: string) => {
    const it = tout(id), z = $('#dm-info', el);
    z.innerHTML = `<div class="dm-info-art">${it.dessin()}</div>
      <p class="dm-mot" lang="es">${esc(it.es)}</p><p class="dm-trad">${esc(it.fr)}</p>
      <p class="dm-sens">¿Va en la ofrenda? Glisse-le sur l’autel… si tu penses que oui !</p>
      <button class="btn dm-btn" id="dm-say">🔊 Escuchar</button>`;
    z.classList.remove('dm-pop', 'dm-non'); void z.offsetWidth; z.classList.add('dm-pop');
    $('#dm-say', z).onclick = () => speak(it.es, 'es-MX');
    speak(it.es, 'es-MX');
  };

  /** Un intrus posé sur l'autel : refusé, avec l'explication. */
  const refuser = (id: string) => {
    const it = INTRUS.find(i => i.id === id)!, z = $('#dm-info', el);
    erreurs++;
    beep(160, 0.35);
    secouer($('.dm-autel', el));
    z.innerHTML = `<div class="dm-info-art">${it.dessin()}</div>
      <p class="dm-mot dm-mot-non" lang="es">✗ ¡No va en la ofrenda!</p>
      <p class="dm-trad" lang="es">${esc(it.es)} · ${esc(it.fr)}</p>
      <p class="dm-sens">${esc(it.pourquoi)}</p>`;
    z.classList.remove('dm-pop'); void z.offsetWidth; z.classList.add('dm-pop', 'dm-non');
    speak(`¡No! ${it.es} no va en la ofrenda.`, 'es-MX');
    const c = $('.dm-compte-err', el); if (c) c.textContent = `✗ ${erreurs}`;
  };

  const info = (it: Item) => {
    const z = $('#dm-info', el);
    z.classList.remove('dm-non');
    z.innerHTML = `<div class="dm-info-art">${it.dessin()}</div>
      <p class="dm-mot" lang="es">${esc(it.es)}</p>
      <p class="dm-trad">${esc(it.fr)}</p>
      <p class="dm-sens">${esc(it.sens)}</p>
      <p class="dm-frase" lang="es">« ${esc(it.frase)} »</p>
      <button class="btn dm-btn" id="dm-say">🔊 Escuchar</button>`;
    z.classList.remove('dm-pop'); void z.offsetWidth; z.classList.add('dm-pop');
    $('#dm-say', z).onclick = () => speak(`${it.es}. ${it.frase}`, 'es-MX');
    speak(it.es, 'es-MX');
  };

  const poser = (id: string, x: number, y: number) => {
    if (estIntrus(id)) { render(); refuser(id); return; }
    poses = [...poses.filter(p => p.id !== id), { id, x: Math.max(6, Math.min(94, x)), y: Math.max(14, Math.min(92, y)) }];
    ecrire(poses); clic(); beep(700, 0.08);
    const it = ITEMS.find(i => i.id === id)!;
    render(); info(it);
    if (poses.length === ITEMS.length && !fini) {
      fini = true;
      applaudissements();
      petales($('.dm-autel', el), 40);
      setTimeout(() => speak('¡La ofrenda está lista! ¡Bienvenidos!', 'es-MX'), 900);
    }
  };

  const render = () => {
    const libres = ordre.filter(id => !poses.some(p => p.id === id)).map(tout);
    const reste = ITEMS.length - poses.length;
    el.innerHTML = `
      <div class="dm-act-tete"><h2 lang="es">🕯 La ofrenda</h2>
        <p>Attention, des <b>intrus</b> se sont glissés parmi les objets ! Retrouve les ${ITEMS.length} éléments qui vont vraiment sur l’ofrenda et glisse-les sur l’autel (ou touche un objet puis l’autel). Clique sur un élément posé pour découvrir son sens.</p></div>
      <div class="dm-ofrenda">
        <div class="dm-autel ${poses.length === ITEMS.length ? 'complet' : ''}" aria-label="Autel : ${poses.length} éléments sur ${ITEMS.length}">
          <div class="dm-arco" aria-hidden="true">${Array.from({ length: 15 }, (_, i) => { const a = Math.PI - (i * Math.PI) / 14; return `<span style="left:${50 + 46 * Math.cos(a)}%;top:${62 - 56 * Math.sin(a)}%">${cempasuchil()}</span>`; }).join('')}</div>
          <div class="dm-marches" aria-hidden="true"><i></i><i></i><i></i></div>
          ${poses.map(p => { const it = ITEMS.find(i => i.id === p.id)!; return `<button class="dm-pose" data-pose="${p.id}" style="left:${p.x}%;top:${p.y}%" aria-label="${esc(it.es)}">${it.dessin()}</button>`; }).join('')}
          ${poses.length === ITEMS.length ? `<p class="dm-bravo" lang="es">¡La ofrenda está lista!${erreurs ? '' : ' ⭐'}</p>` : ''}
        </div>
        <aside class="dm-info" id="dm-info" aria-live="polite"><p class="dm-info-vide">👆 Touche un élément pour découvrir son nom et son sens.</p></aside>
      </div>
      <div class="dm-plateau" role="list" aria-label="Éléments à poser">
        ${reste ? libres.map(it => `<button class="dm-objet ${choisi === it.id ? 'choisi' : ''}" data-objet="${it.id}" role="listitem">${it.dessin()}<span lang="es">${esc(it.es)}</span></button>`).join('')
          : `<p class="dm-bravo-txt" lang="es">✨ ¡Todo está en la ofrenda! ✨</p><p class="dm-intrus-fin">Les intrus qui restent : ${INTRUS.map(i => `<span lang="es">${i.dessin()} ${esc(i.es)}</span>`).join(' ')}</p>`}
      </div>
      <div class="row center-row"><span class="pill">✓ ${poses.length} / ${ITEMS.length}</span><span class="pill dm-compte-err">✗ ${erreurs}</span><button class="btn ghost sm" id="dm-vider">↺ Vider l’autel</button></div>`;

    const autel = $('.dm-autel', el);
    const pos = (e: PointerEvent) => { const r = autel.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100, dedans: e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom }; };

    /** Glisser-déposer au doigt ou à la souris ; un simple toucher sélectionne. */
    const glisser = (b: HTMLElement, id: string, depuisAutel: boolean) => {
      b.onpointerdown = e => {
        e.preventDefault();
        const x0 = e.clientX, y0 = e.clientY;
        let fantome: HTMLElement | null = null;
        const bouge = (m: PointerEvent) => {
          if (!fantome && Math.hypot(m.clientX - x0, m.clientY - y0) > 6) {
            fantome = document.createElement('div');
            fantome.className = 'dm-fantome';
            fantome.innerHTML = tout(id).dessin();
            document.body.append(fantome);
            b.classList.add('dm-tire');
          }
          if (fantome) { fantome.style.left = m.clientX + 'px'; fantome.style.top = m.clientY + 'px'; autel.classList.toggle('survol', pos(m).dedans); }
        };
        const fin = (u: PointerEvent) => {
          removeEventListener('pointermove', bouge); removeEventListener('pointerup', fin);
          autel.classList.remove('survol');
          if (fantome) {
            fantome.remove(); b.classList.remove('dm-tire');
            const p = pos(u);
            if (p.dedans) poser(id, p.x, p.y);
            else if (depuisAutel) { poses = poses.filter(x => x.id !== id); ecrire(poses); fini = false; render(); }
          } else if (depuisAutel) info(ITEMS.find(i => i.id === id)!);
          else { choisi = choisi === id ? null : id; render(); nommer(id); }
        };
        addEventListener('pointermove', bouge); addEventListener('pointerup', fin);
      };
    };
    $$('[data-objet]', el).forEach(b => glisser(b, b.dataset.objet!, false));
    $$('[data-pose]', el).forEach(b => glisser(b, b.dataset.pose!, true));
    autel.onclick = e => {
      if (!choisi || (e.target as HTMLElement).closest('.dm-pose')) return;
      const r = autel.getBoundingClientRect();
      const id = choisi; choisi = null;
      poser(id, ((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100);
    };
    $('#dm-vider', el).onclick = () => { poses = []; ecrire(poses); fini = false; erreurs = 0; render(); };
  };

  render();
  return () => $$('.dm-fantome').forEach(f => f.remove());
}

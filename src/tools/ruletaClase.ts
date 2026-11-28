import type { Tool } from './index';
import type { Classe, Eleve } from '../lib/storage';
import { state, update } from '../lib/state';
import { classeOptions, currentClasseId, rememberClasse } from '../lib/classes';
import { svgAlumno, svgMiniProfe, svgSecretario } from '../lib/illus';
import { applaudissements, beep, clic, debloquerSon, isMuted } from '../lib/sound';
import { $, $$, esc, pick, reducedMotion, timers, toast } from '../lib/ui';

/**
 * La ruleta de la clase : trois roues (secrétaire, mini-prof, élève qui récite la leçon).
 * Personne ne retombe deux fois sur la même roue tant que toute la classe n'est pas passée.
 * Les points bonus s'ajoutent tout seuls (rôles) ou d'un clic (leçon bien récitée).
 */
type Roue = 'secretario' | 'miniprofe' | 'alumno';
const ROUES: { id: Roue; es: string; fr: string; svg: () => string; bonus: number; quoi: string }[] = [
  { id: 'secretario', es: 'El/La secretario/a', fr: 'Secrétaire', svg: svgSecretario, bonus: 1, quoi: 'Note la date et les mots nouveaux au tableau' },
  { id: 'miniprofe', es: 'El/La mini-profe', fr: 'Mini-prof', svg: svgMiniProfe, bonus: 1, quoi: 'Fait la correction ou rappelle la leçon d’hier' },
  { id: 'alumno', es: '¡Recita la lección!', fr: 'Récite la leçon', svg: svgAlumno, bonus: 1, quoi: 'Récite la leçon du jour : +1 si c’est bien su' }
];
const COULEURS = ['#c60b1e', '#ffc400', '#e85d04', '#ffe08a'];
const TEXTE = (i: number) => (i % 4 === 0 || i % 4 === 2 ? '#fff' : '#5a1a00');

/** Roue SVG : un secteur par élève, l'élève du secteur i est centré à (i + ½)·angle depuis le haut. */
function roueSvg(eleves: Eleve[], passes: Set<string>): string {
  const n = eleves.length, a = (2 * Math.PI) / n, R = 100;
  const pt = (t: number, r = R) => `${(110 + r * Math.sin(t)).toFixed(2)} ${(110 - r * Math.cos(t)).toFixed(2)}`;
  const taille = n > 24 ? 7 : n > 16 ? 8.5 : 10;
  return `<svg viewBox="0 0 220 220" class="roue-svg" aria-hidden="true">
    <circle cx="110" cy="110" r="108" fill="#7a1010"/>
    ${eleves.map((e, i) => {
      const t0 = i * a, t1 = (i + 1) * a, mid = (i + 0.5) * a, deg = (mid * 180) / Math.PI;
      const fait = passes.has(e.id);
      const nom = e.prenom.length > 11 ? e.prenom.slice(0, 10) + '…' : e.prenom;
      return `<path d="M110 110 L${pt(t0)} A${R} ${R} 0 ${a > Math.PI ? 1 : 0} 1 ${pt(t1)}Z" fill="${COULEURS[i % 4]}" ${fait ? 'opacity=".35"' : ''} stroke="#7a1010" stroke-width=".6"/>
        ${deg <= 180
          ? `<text transform="rotate(${(deg - 90).toFixed(2)} 110 110)" x="${110 + R - 7}" y="110" dominant-baseline="middle" text-anchor="end"`
          : `<text transform="rotate(${(deg + 90).toFixed(2)} 110 110)" x="${110 - R + 7}" y="110" dominant-baseline="middle" text-anchor="start"`}
          font-size="${taille}" font-weight="700" fill="${TEXTE(i)}" ${fait ? 'opacity=".5"' : ''} font-family="Bricolage Grotesque Variable, sans-serif">${esc(nom)}</text>`;
    }).join('')}
    ${Array.from({ length: 24 }, (_, k) => `<circle cx="${(110 + 104 * Math.sin((k * Math.PI) / 12)).toFixed(1)}" cy="${(110 - 104 * Math.cos((k * Math.PI) / 12)).toFixed(1)}" r="2.2" fill="#ffe08a"/>`).join('')}
  </svg>`;
}

const ruletaClase: Tool = el => {
  const t = timers();
  let src = currentClasseId();
  const angle: Record<Roue, number> = { secretario: 0, miniprofe: 0, alumno: 0 };
  const gagnant: Partial<Record<Roue, Eleve>> = {};
  /** Roues en train de tourner, avec l'élève déjà choisi (pour ne pas tirer le même sur deux roues). */
  const enCours: Partial<Record<Roue, Eleve>> = {};
  let finies: Roue[] = [];
  const tourne = () => Object.keys(enCours).length > 0;

  const classe = () => state.classes.find(c => c.id === src);
  const passes = (c: Classe, r: Roue) => new Set(c.ruleta?.[r] ?? []);

  /** Tire un élève qui n'est pas encore passé sur cette roue (et pas déjà pris sur une autre roue). */
  const tirer = (c: Classe, r: Roue): Eleve => {
    const deja = passes(c, r);
    const pris = new Set([...Object.entries(gagnant), ...Object.entries(enCours)].filter(([k]) => k !== r).map(([, e]) => e!.id));
    let pool = c.eleves.filter(e => !deja.has(e.id) && !pris.has(e.id));
    if (!pool.length) pool = c.eleves.filter(e => !deja.has(e.id));
    if (!pool.length) {
      update(() => { c.ruleta = { ...c.ruleta, [r]: [] }; });
      toast('¡Todos han pasado! La roue repart pour un tour.');
      pool = c.eleves.filter(e => !pris.has(e.id));
      if (!pool.length) pool = c.eleves;
    }
    return pick(pool);
  };

  /** Un « tac » chaque fois qu'une case passe sous la flèche : il ralentit avec la roue. */
  const rafs: Partial<Record<Roue, number>> = {};
  const suivreTacs = (r: Roue, roue: HTMLElement, pas: number) => {
    const lire = () => { const m = new DOMMatrix(getComputedStyle(roue).transform); return (Math.atan2(m.b, m.a) * 180) / Math.PI; };
    let avant = lire(), cumul = 0, dernier = 0;
    const tick = () => {
      const a = lire(); let d = a - avant; if (d < -180) d += 360; if (d > 180) d -= 360;
      avant = a; cumul += d;
      const k = Math.floor(cumul / pas);
      if (k !== dernier) { dernier = k; clic(); }
      if (enCours[r]) rafs[r] = requestAnimationFrame(tick);
    };
    rafs[r] = requestAnimationFrame(tick);
  };

  const lancer = (r: Roue) => {
    const c = classe();
    if (!c || enCours[r]) return;
    debloquerSon();
    const e = tirer(c, r), n = c.eleves.length, i = c.eleves.findIndex(x => x.id === e.id);
    enCours[r] = e;
    delete gagnant[r];
    const centre = ((i + 0.5) * 360) / n;
    const actuel = ((angle[r] % 360) + 360) % 360;
    angle[r] += 360 * 5 + ((360 - centre - actuel) % 360 + 360) % 360;
    const zone = $<HTMLElement>(`[data-roue="${r}"]`, el);
    const svg = $<HTMLElement>('.roue-tourne', zone);
    const duree = reducedMotion() ? 0 : 4200 + Math.random() * 600;
    svg.style.transition = `transform ${duree}ms cubic-bezier(.12,.75,.12,1)`;
    svg.style.transform = `rotate(${angle[r]}deg)`;
    $<HTMLButtonElement>('[data-tirer]', zone).disabled = true;
    $('.rc-gagnant', zone).innerHTML = '<span class="muted">…</span>';
    $('[data-bien]', zone)?.remove();
    if (duree) suivreTacs(r, svg, 360 / n);
    t.after(() => {
      if (rafs[r]) cancelAnimationFrame(rafs[r]!);
      delete enCours[r];
      gagnant[r] = e;
      finies.push(r);
      const roue = ROUES.find(x => x.id === r)!;
      update(() => {
        c.ruleta = { ...c.ruleta, [r]: [...(c.ruleta?.[r] ?? []), e.id] };
        if (r !== 'alumno') c.bonus = { ...c.bonus, [e.id]: (c.bonus?.[e.id] ?? 0) + roue.bonus };
      });
      if (tourne()) {
        // Les autres roues tournent encore : on affiche juste ce prénom, sans tout redessiner.
        $('.rc-gagnant', zone).innerHTML = `<b class="rc-pop">${esc(e.prenom)}</b>`;
        beep(880, 0.15);
        return;
      }
      applaudissements();
      const vient = finies; finies = [];
      render(vient);
    }, duree + 150);
  };

  /** Les trois roues en même temps (chaque élève est différent). */
  const lancerTout = () => { if (!tourne()) ROUES.forEach(r => lancer(r.id)); };

  const ajouterBonus = (id: string, n = 1) => {
    const c = classe(); if (!c) return;
    update(() => { c.bonus = { ...c.bonus, [id]: Math.max(0, (c.bonus?.[id] ?? 0) + n) }; });
    beep(n > 0 ? 880 : 300, 0.15);
    render();
  };

  const render = (vientDe: Roue[] = []) => {
    if (tourne()) return; // ne jamais redessiner pendant qu'une roue tourne
    const c = classe();
    if (!c || c.eleves.length < 2) {
      el.innerHTML = `<div class="ruleta-clase">
        ${state.classes.length ? `<label class="field">Classe <select id="src">${classeOptions(src)}</select></label>` : ''}
        <p class="center big">Ajoute d’abord les prénoms d’une classe (au moins 2 élèves).</p>
        <p class="center"><a class="btn" href="#/profe">Gérer les classes</a></p></div>`;
      $<HTMLSelectElement>('#src', el)?.addEventListener('change', e => { src = (e.target as HTMLSelectElement).value; rememberClasse(src); render(); });
      return;
    }
    const classement = [...c.eleves].map(e => ({ e, pts: c.bonus?.[e.id] ?? 0 })).filter(x => x.pts > 0).sort((a, b) => b.pts - a.pts);
    el.innerHTML = `
      <div class="ruleta-clase">
        <div class="rc-tete">
          <h2 lang="es">🎡 La ruleta de la clase</h2>
          <label class="field">Classe <select id="src">${classeOptions(src)}</select></label>
        </div>
        ${isMuted() ? '<p class="rc-muet">🔇 Le son est coupé : pas de « tac » ni d’applaudissements. <button class="btn sm" id="rc-son">🔊 Activer le son</button></p>' : ''}
        <div class="rc-tout"><button class="btn bigbtn rc-btn rc-btn-tout" id="rc-tout" lang="es">🎡🎡🎡 ¡Girar las tres!</button></div>
        <div class="rc-roues">${ROUES.map(r => {
          const p = passes(c, r.id), g = gagnant[r.id];
          return `<section class="rc-roue ${vientDe.includes(r.id) ? 'rc-vient' : ''}" data-roue="${r.id}">
            <div class="rc-perso">${r.svg()}</div>
            <h3 lang="es">${r.es}</h3>
            <p class="rc-quoi">${r.quoi}</p>
            <div class="roue">
              <div class="roue-fleche" aria-hidden="true"></div>
              <div class="roue-tourne" style="transform:rotate(${angle[r.id]}deg)">${roueSvg(c.eleves, p)}</div>
              <div class="roue-centre" aria-hidden="true">${r.svg()}</div>
            </div>
            <p class="rc-gagnant" aria-live="polite">${g ? `<b>${esc(g.prenom)}</b>${r.id !== 'alumno' ? ` <span class="rc-plus">+${r.bonus} ⭐</span>` : ''}` : '<span class="muted">¿Quién será?</span>'}</p>
            ${g && r.id === 'alumno' ? `<div class="row center-row"><button class="btn ok sm" data-bien="${g.id}">✓ Leçon bien sue +1 ⭐</button></div>` : ''}
            <button class="btn bigbtn rc-btn" data-tirer="${r.id}" lang="es">¡Girar!</button>
            <p class="muted small">${p.size} / ${c.eleves.length} déjà passés</p>
          </section>`;
        }).join('')}</div>
        <section class="rc-points">
          <h3 lang="es">⭐ Puntos extra</h3>
          ${classement.length ? `<ol class="rc-classement">${classement.map(({ e, pts }, i) => `<li><span class="rc-rang">${i < 3 ? ['🥇', '🥈', '🥉'][i] : i + 1}</span><b>${esc(e.prenom)}</b><span class="rc-pts">${pts}</span>
            <button class="btn ghost sm" data-plus="${e.id}" aria-label="+1 pour ${esc(e.prenom)}">+1</button><button class="btn ghost sm" data-moins="${e.id}" aria-label="−1 pour ${esc(e.prenom)}">−1</button></li>`).join('')}</ol>`
            : '<p class="muted">Les points bonus apparaîtront ici : +1 pour le ou la secrétaire et le ou la mini-prof, +1 pour une leçon bien récitée.</p>'}
          <div class="row wrap center-row">
            <button class="btn ghost sm" id="raz-tours">↺ Remettre les roues à zéro</button>
            <button class="btn ghost sm" id="raz-points">🗑 Remettre les points à zéro</button>
          </div>
        </section>
      </div>`;
    $<HTMLSelectElement>('#src', el).onchange = e => { src = (e.target as HTMLSelectElement).value; rememberClasse(src); for (const k in gagnant) delete gagnant[k as Roue]; render(); };
    $$('[data-tirer]', el).forEach(b => b.onclick = () => lancer(b.dataset.tirer as Roue));
    $('#rc-tout', el).onclick = () => { $<HTMLButtonElement>('#rc-tout', el).disabled = true; lancerTout(); };
    $('#rc-son', el)?.addEventListener('click', () => { update(s2 => { s2.reglages.muet = false; }); debloquerSon(); render(); });
    $$('[data-bien]', el).forEach(b => b.onclick = () => { ajouterBonus(b.dataset.bien!); delete gagnant.alumno; render(); });
    $$('[data-plus]', el).forEach(b => b.onclick = () => ajouterBonus(b.dataset.plus!));
    $$('[data-moins]', el).forEach(b => b.onclick = () => ajouterBonus(b.dataset.moins!, -1));
    $('#raz-tours', el).onclick = () => { update(() => { c.ruleta = {}; }); for (const k in gagnant) delete gagnant[k as Roue]; toast('Les trois roues repartent de zéro'); render(); };
    $('#raz-points', el).onclick = () => {
      if (!confirm('Remettre tous les points bonus de cette classe à zéro ?')) return;
      update(() => { c.bonus = {}; }); render();
    };
  };

  render();
  return () => { t.clear(); Object.values(rafs).forEach(id => cancelAnimationFrame(id!)); for (const k in enCours) delete enCours[k as Roue]; };
};

export default ruletaClase;

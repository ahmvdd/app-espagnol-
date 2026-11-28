import { calaveraAzucar } from './dibujos';
import { speak } from '../../lib/speech';
import { applaudissements } from '../../lib/sound';
import { $, $$, esc, toast } from '../../lib/ui';
import { petales, secouer } from './commun';

/**
 * Calaveritas literarias : petits poèmes rimés et moqueurs où la Muerte vient chercher quelqu'un… et repart bredouille.
 * Les trous gardent la rime : seuls des mots qui ne riment pas sont à choisir.
 */
type Trou = { id: string; label: string; idees: string[] };
type Modele = { titre: string; vers: string[]; trous: Trou[] };
const NOMBRE: Trou = { id: 'nombre', label: 'un prénom (toi, un personnage…)', idees: ['Lucía', 'Pablo', 'el profe de mates', 'mi gato Michi', 'Pikachu'] };

const MODELES: Modele[] = [
  {
    titre: 'La Calaca golosa', vers: ['Estaba {nombre} muy tranquilo', 'comiendo {comida} en su casa,', 'llegó la Calaca y le dijo:', '«¡Dame un poco, que la vida pasa!»'],
    trous: [NOMBRE, { id: 'comida', label: 'un plat', idees: ['tacos', 'pizza', 'churros', 'pan de muerto', 'paella'] }]
  },
  {
    titre: 'La Catrina en el colegio', vers: ['La Catrina fue al colegio', 'buscando a {nombre} sin parar,', 'vio el examen de {asignatura}', '¡y se puso a llorar!'],
    trous: [NOMBRE, { id: 'asignatura', label: 'une matière', idees: ['matemáticas', 'español', 'historia', 'física', 'música'] }]
  },
  {
    titre: 'La fiesta del panteón', vers: ['{nombre} bailaba {baile}', 'en la fiesta del panteón;', 'y la Calaca, muy contenta,', '¡se puso a bailar en el salón!'],
    trous: [NOMBRE, { id: 'baile', label: 'une danse', idees: ['salsa', 'flamenco', 'reguetón', 'cumbia', 'hip-hop'] }]
  },
  {
    titre: 'La Muerte deportista', vers: ['La Muerte quiso llevarse', 'a {nombre}, campeón de {deporte};', 'corrió tanto, tanto, tanto…', '¡que la Muerte se quedó en el norte!'],
    trous: [NOMBRE, { id: 'deporte', label: 'un sport', idees: ['fútbol', 'baloncesto', 'tenis', 'natación', 'pádel'] }]
  }
];

type Poema = { titre: string; vers: string[]; auteur: string };
const CLE = 'muertos.muro';
const lire = (): Poema[] => { try { return JSON.parse(localStorage.getItem(CLE) ?? '[]'); } catch { return []; } };
const ecrire = (p: Poema[]) => { try { localStorage.setItem(CLE, JSON.stringify(p)); } catch { /* ignore */ } };

const remplir = (m: Modele, v: Record<string, string>) => m.vers.map(l => l.replace(/\{(\w+)\}/g, (_, k) => v[k] || '____'));
const COUL = ['#e91e63', '#ff9800', '#8e24aa', '#00acc1', '#43a047', '#f4511e'];

export function calaveritas(el: HTMLElement): void {
  let k = 0;
  let valeurs: Record<string, string> = {};

  const render = () => {
    const m = MODELES[k], mur = lire();
    el.innerHTML = `
      <div class="dm-act-tete"><h2 lang="es">📜 El muro de las calaveritas</h2>
        <p>Une <i lang="es">calaverita</i> est un petit poème drôle et rimé : la Mort vient chercher quelqu’un… mais ça tourne mal pour elle ! Remplis les trous, puis affiche ton poème sur le mur.</p></div>
      <div class="dm-cal-atelier">
        <section class="dm-carte-papier">
          <div class="row wrap dm-modeles" role="group" aria-label="Modèle">${MODELES.map((x, i) => `<button class="btn ghost sm" data-m="${i}" aria-pressed="${i === k}">${esc(x.titre)}</button>`).join('')}</div>
          <form id="dm-cal-form" class="dm-cal-form">
            ${m.trous.map(t => `<label class="field">${esc(t.label)}
              <input name="${t.id}" list="dl-${t.id}" maxlength="24" value="${esc(valeurs[t.id] ?? '')}" required autocomplete="off" lang="es">
              <datalist id="dl-${t.id}">${t.idees.map(x => `<option value="${esc(x)}">`).join('')}</datalist></label>`).join('')}
            <label class="field">Écrit par (facultatif) <input name="auteur" maxlength="24" value="${esc(valeurs.auteur ?? '')}"></label>
            <div class="row wrap"><button class="btn dm-btn" type="submit">📌 Afficher sur le mur</button><button class="btn ghost" type="button" id="dm-lire">🔊 Écouter</button></div>
          </form>
        </section>
        <section class="dm-apercu-poeme" aria-live="polite">
          <div class="dm-poeme-deco">${calaveraAzucar()}</div>
          <h3 lang="es">${esc(m.titre)}</h3>
          <p lang="es" id="dm-vers">${remplir(m, valeurs).map(esc).join('<br>')}</p>
        </section>
      </div>
      <h3 class="dm-mur-titre" lang="es">🕯 Nuestro muro <span class="pill">${mur.length}</span> ${mur.length ? '<button class="btn ghost sm" id="dm-mur-vider">Tout enlever</button>' : ''}</h3>
      <div class="dm-mur">${mur.length ? mur.map((p, i) => `
        <article class="dm-post" style="--c:${COUL[i % COUL.length]};--rot:${((i * 7) % 9) - 4}deg">
          <span class="dm-punaise" aria-hidden="true"></span>
          <h4 lang="es">${esc(p.titre)}</h4>
          <p lang="es">${p.vers.map(esc).join('<br>')}</p>
          ${p.auteur ? `<p class="dm-auteur">— ${esc(p.auteur)}</p>` : ''}
          <button class="dm-post-x" data-x="${i}" aria-label="Retirer ce poème">✕</button>
        </article>`).join('') : '<p class="muted">Le mur est vide : écris la première calaverita !</p>'}</div>`;

    $$('[data-m]', el).forEach(b => b.onclick = () => { k = Number(b.dataset.m); render(); });
    const form = $<HTMLFormElement>('#dm-cal-form', el);
    form.oninput = () => {
      new FormData(form).forEach((v, key) => { valeurs[key] = String(v).trim(); });
      $('#dm-vers', el).innerHTML = remplir(m, valeurs).map(esc).join('<br>');
    };
    form.onsubmit = e => {
      e.preventDefault();
      if (m.trous.some(t => !valeurs[t.id])) { secouer(form); return; }
      ecrire([{ titre: m.titre, vers: remplir(m, valeurs), auteur: valeurs.auteur ?? '' }, ...lire()].slice(0, 60));
      valeurs = { auteur: valeurs.auteur ?? '' };
      applaudissements(1.6);
      render();
      petales($('.dm-mur', el), 24);
      toast('¡Calaverita publicada! 📌');
    };
    $('#dm-lire', el).onclick = () => speak(remplir(m, valeurs).join(' '), 'es-MX');
    $$('[data-x]', el).forEach(b => b.onclick = () => { const l = lire(); l.splice(Number(b.dataset.x), 1); ecrire(l); render(); });
    const vider = $('#dm-mur-vider', el);
    if (vider) vider.onclick = () => { if (confirm('Enlever toutes les calaveritas du mur ?')) { ecrire([]); render(); } };
  };
  render();
}

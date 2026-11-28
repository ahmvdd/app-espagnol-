import { state, update, uid } from '../../lib/state';
import { THEMES } from '../../lib/content';
import { currentClasseId, rememberClasse } from '../../lib/classes';
import type { Classe, Evaluation, StatutEval } from '../../lib/storage';
import { $, $$, esc, toast } from '../../lib/ui';

/** Aménagements proposés (cliquables), l'enseignante peut en ajouter d'autres. */
export const AMENAGEMENTS = [
  '⏱ Tiers-temps', '🔠 Police agrandie', '🗣 Consignes lues', '✂️ Sujet allégé',
  '💻 Ordinateur', '📖 Lexique autorisé', '🪑 Place au calme', '✍️ Secrétaire'
];
const TYPES: Record<Evaluation['type'], string> = { ecrit: '✍️ Écrit', oral: '🗣 Oral', comprehension: '🎧 Compréhension', projet: '🎨 Projet / tâche finale' };
const STATUTS: { id: StatutEval; label: string; cls: string }[] = [
  { id: 'present', label: '✓ Présent', cls: 'ev-present' },
  { id: 'absent', label: '⏳ À rattraper', cls: 'ev-absent' },
  { id: 'rattrape', label: '✅ Rattrapé', cls: 'ev-rattrape' },
  { id: 'dispense', label: '➖ Dispensé', cls: 'ev-dispense' }
];
const today = () => new Date().toLocaleDateString('fr-CA');
const dateFr = (d: string) => d ? new Date(d + 'T12:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) : '';

const amenDe = (id: string) => state.amenagements[id] ?? [];
const chipsAmen = (id: string) => amenDe(id).length ? `<span class="ev-amens">${amenDe(id).map(a => `<span class="ev-amen">${esc(a)}</span>`).join('')}</span>` : '';

/** Liste « à rattraper » : toutes les classes, triée par date d'évaluation. */
function aRattraper() {
  return state.evaluations.flatMap(ev => {
    const c = state.classes.find(x => x.id === ev.classeId);
    if (!c) return [];
    return c.eleves.filter(e => ev.eleves[e.id]?.statut === 'absent').map(e => ({ ev, c, e, info: ev.eleves[e.id] }));
  }).sort((a, b) => a.ev.date.localeCompare(b.ev.date));
}

export function renderEvaluations(el: HTMLElement): void {
  let cid = currentClasseId();
  let ouverte: string | null = null;
  let vue: 'evals' | 'amen' = 'evals';

  const classe = () => state.classes.find(x => x.id === cid);

  const formulaire = (c: Classe) => `
    <details class="panel ev-nouvelle">
      <summary class="btn">➕ Nouvelle évaluation</summary>
      <form id="ev-form" class="ev-form">
        <label class="field">Titre <input name="titre" required maxlength="80" placeholder="Ex. : Se présenter à l’oral"></label>
        <label class="field">Date <input name="date" type="date" value="${today()}" required></label>
        <label class="field">Type <select name="type">${Object.entries(TYPES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
        <label class="field">Chapitre <select name="chap"><option value="">—</option>${THEMES[c.niveau].map(t => `<option value="${t.id}">${esc(t.titreFr)}</option>`).join('')}</select></label>
        <label class="field ev-large">Sujet A (le jour J) <input name="sujetA" maxlength="160" placeholder="Ex. : Fiche « Me presento », exercices 1 à 3"></label>
        <label class="field ev-large">Sujet B (rattrapage) <input name="sujetB" maxlength="160" placeholder="Ex. : Même compétence, autre texte"></label>
        <button class="btn" type="submit">Créer l’évaluation</button>
      </form>
    </details>`;

  const detail = (c: Classe, ev: Evaluation) => {
    const nb = (s: StatutEval) => c.eleves.filter(e => (ev.eleves[e.id]?.statut ?? 'present') === s).length;
    return `
      <section class="panel ev-detail">
        <div class="row wrap ev-detail-tete">
          <button class="btn ghost sm" id="ev-fermer">← Toutes les évaluations</button>
          <h3>${TYPES[ev.type].split(' ')[0]} ${esc(ev.titre)} <span class="muted small">· ${dateFr(ev.date)}</span></h3>
          <button class="btn ghost sm danger" id="ev-suppr">🗑 Supprimer</button>
        </div>
        <p class="small">${ev.chapId ? `Chapitre : <a href="#/nivel/${c.niveau}/${ev.chapId}">${esc(THEMES[c.niveau].find(t => t.id === ev.chapId)?.titreFr ?? '')}</a> · ` : ''}
          <b>Sujet A</b> : ${esc(ev.sujetA || '—')} · <b>Sujet B</b> : ${esc(ev.sujetB || '—')}</p>
        <p class="ev-compte">${STATUTS.map(s => `<span class="ev-badge ${s.cls}">${s.label} : ${nb(s.id)}</span>`).join('')}</p>
        <p class="muted small">Clique sur le statut d’un élève pour le changer. Un élève « À rattraper » apparaît dans la liste des rattrapages.</p>
        <div class="ev-table">${c.eleves.map(e => {
          const info = ev.eleves[e.id] ?? { statut: 'present' as StatutEval };
          const s = STATUTS.find(x => x.id === info.statut)!;
          return `<div class="ev-ligne ${s.cls}">
            <b class="ev-nom">${esc(e.prenom)}</b>
            ${chipsAmen(e.id)}
            <button class="btn sm ev-statut" data-statut="${e.id}">${s.label}</button>
            ${info.statut === 'absent' || info.statut === 'rattrape' ? `
              <label class="small">Sujet <select data-sujet="${e.id}"><option ${info.sujet !== 'A' ? 'selected' : ''}>B</option><option ${info.sujet === 'A' ? 'selected' : ''}>A</option></select></label>
              <label class="small">${info.statut === 'rattrape' ? 'Rattrapé le' : 'Prévu le'} <input type="date" data-date="${e.id}" value="${info.date ?? ''}"></label>` : ''}
            <input class="ev-note" data-note="${e.id}" value="${esc(info.note ?? '')}" placeholder="Remarque…" maxlength="120" aria-label="Remarque pour ${esc(e.prenom)}">
          </div>`;
        }).join('')}</div>
      </section>`;
  };

  const listeAmen = (c: Classe) => `
    <section class="panel">
      <h3>♿ Aménagements · ${esc(c.nom)}</h3>
      <p class="muted small">Coche les aménagements de chaque élève : ils s’affichent ensuite dans chaque évaluation et dans les rattrapages.</p>
      <div class="ev-amen-liste">${c.eleves.map(e => `
        <div class="ev-amen-ligne">
          <b>${esc(e.prenom)}</b>
          <div class="chips" role="group" aria-label="Aménagements de ${esc(e.prenom)}">
            ${[...new Set([...AMENAGEMENTS, ...amenDe(e.id)])].map(a => `<button class="chip ev-chip" data-e="${e.id}" data-a="${esc(a)}" aria-pressed="${amenDe(e.id).includes(a)}">${esc(a)}</button>`).join('')}
            <button class="chip ev-chip-plus" data-plus="${e.id}" aria-label="Ajouter un aménagement pour ${esc(e.prenom)}">＋ Autre</button>
          </div>
        </div>`).join('')}</div>
    </section>`;

  const render = () => {
    const c = classe();
    if (!c) { el.innerHTML = '<p class="panel muted">Crée d’abord une classe dans l’onglet « Classes ».</p>'; return; }
    const ev = state.evaluations.find(x => x.id === ouverte && x.classeId === c.id);
    const rat = aRattraper();
    const evs = state.evaluations.filter(x => x.classeId === c.id).sort((a, b) => b.date.localeCompare(a.date));
    el.innerHTML = `
      <div class="row wrap plan-barre">
        <div class="row wrap" role="group" aria-label="Classe">${state.classes.map(x => `<button class="btn ghost sm" data-c="${x.id}" aria-pressed="${x.id === cid}">${esc(x.nom || 'Sans nom')} · ${x.niveau}</button>`).join('')}</div>
        <div class="row" role="group" aria-label="Affichage">
          <button class="btn ghost sm" data-vue="evals" aria-pressed="${vue === 'evals'}">📝 Évaluations</button>
          <button class="btn ghost sm" data-vue="amen" aria-pressed="${vue === 'amen'}">♿ Aménagements</button>
        </div>
      </div>
      <section class="panel ev-rattrapages ${rat.length ? '' : 'vide'}">
        <h3>⏳ À rattraper <span class="pill">${rat.length}</span></h3>
        ${rat.length ? `<ul class="ev-rat-liste">${rat.map(({ ev, c: cl, e, info }) => `
          <li>
            <span class="ev-rat-qui"><b>${esc(e.prenom)}</b> <span class="muted small">${esc(cl.nom)}</span></span>
            <span class="ev-rat-quoi">${esc(ev.titre)} <span class="muted small">du ${dateFr(ev.date)}</span><br><span class="small">Sujet ${info.sujet ?? 'B'} : ${esc((info.sujet === 'A' ? ev.sujetA : ev.sujetB) || '—')}${info.date ? ` · prévu le ${dateFr(info.date)}` : ''}</span></span>
            ${chipsAmen(e.id)}
            <button class="btn ok sm" data-fait="${ev.id}:${e.id}">✓ Rattrapé</button>
          </li>`).join('')}</ul>` : '<p class="muted">Personne à rattraper pour l’instant. 🎉</p>'}
      </section>
      ${vue === 'amen' ? listeAmen(c) : ev ? detail(c, ev) : `
        ${formulaire(c)}
        <div class="ev-cartes">${evs.length ? evs.map(x => {
          const abs = c.eleves.filter(e => x.eleves[e.id]?.statut === 'absent').length;
          const ok = c.eleves.filter(e => x.eleves[e.id]?.statut === 'rattrape').length;
          return `<button class="panel ev-carte" data-ouvrir="${x.id}">
            <span class="ev-carte-type">${TYPES[x.type]}</span>
            <strong>${esc(x.titre)}</strong>
            <span class="muted small">${dateFr(x.date)}${x.chapId ? ' · ' + esc(THEMES[c.niveau].find(t => t.id === x.chapId)?.titreFr ?? '') : ''}</span>
            <span class="ev-compte">${abs ? `<span class="ev-badge ev-absent">⏳ ${abs} à rattraper</span>` : ''}${ok ? `<span class="ev-badge ev-rattrape">✅ ${ok} rattrapé${ok > 1 ? 's' : ''}</span>` : ''}${!abs && !ok ? '<span class="ev-badge ev-present">✓ Tout le monde l’a passée</span>' : ''}</span>
          </button>`;
        }).join('') : '<p class="muted">Aucune évaluation pour cette classe. Crée la première ci-dessus.</p>'}</div>`}`;

    $$('[data-c]', el).forEach(b => b.onclick = () => { cid = b.dataset.c!; rememberClasse(cid); ouverte = null; render(); });
    $$('[data-vue]', el).forEach(b => b.onclick = () => { vue = b.dataset.vue as typeof vue; ouverte = null; render(); });
    $$('[data-fait]', el).forEach(b => b.onclick = () => {
      const [eid, pid] = b.dataset.fait!.split(':');
      const x = state.evaluations.find(v => v.id === eid);
      if (!x) return;
      update(() => { x.eleves[pid] = { ...x.eleves[pid], statut: 'rattrape', date: today() }; });
      toast('Rattrapage enregistré ✓'); render();
    });
    const form = $<HTMLFormElement>('#ev-form', el);
    if (form) form.onsubmit = e => {
      e.preventDefault();
      const f = new FormData(form), g = (k: string) => String(f.get(k) ?? '').trim();
      const nouvelle: Evaluation = {
        id: uid(), classeId: c.id, titre: g('titre') || 'Évaluation', date: g('date') || today(), chapId: g('chap') || undefined,
        type: g('type') as Evaluation['type'], sujetA: g('sujetA'), sujetB: g('sujetB'), eleves: {}
      };
      update(s => { s.evaluations.push(nouvelle); });
      ouverte = nouvelle.id; toast('Évaluation créée : indique maintenant les absents'); render();
    };
    $$('[data-ouvrir]', el).forEach(b => b.onclick = () => { ouverte = b.dataset.ouvrir!; render(); });
    if (ev) {
      $('#ev-fermer', el).onclick = () => { ouverte = null; render(); };
      $('#ev-suppr', el).onclick = () => {
        if (!confirm(`Supprimer l’évaluation « ${ev.titre} » ?`)) return;
        update(s => { s.evaluations = s.evaluations.filter(x => x.id !== ev.id); }); ouverte = null; render();
      };
      const modif = (id: string, fn: (x: NonNullable<Evaluation['eleves'][string]>) => void) =>
        update(() => { const x = ev.eleves[id] ?? { statut: 'present' }; fn(x); ev.eleves[id] = x; });
      $$('[data-statut]', el).forEach(b => b.onclick = () => {
        const id = b.dataset.statut!, i = STATUTS.findIndex(s => s.id === (ev.eleves[id]?.statut ?? 'present'));
        modif(id, x => { x.statut = STATUTS[(i + 1) % STATUTS.length].id; if (x.statut === 'rattrape' && !x.date) x.date = today(); });
        render(); $<HTMLButtonElement>(`[data-statut="${id}"]`, el)?.focus();
      });
      $$<HTMLSelectElement>('[data-sujet]', el).forEach(s => s.onchange = () => modif(s.dataset.sujet!, x => { x.sujet = s.value as 'A' | 'B'; }));
      $$<HTMLInputElement>('[data-date]', el).forEach(i => i.onchange = () => modif(i.dataset.date!, x => { x.date = i.value || undefined; }));
      $$<HTMLInputElement>('[data-note]', el).forEach(i => i.onchange = () => { modif(i.dataset.note!, x => { x.note = i.value.trim() || undefined; }); toast('Enregistré ✓'); });
    }
    $$('[data-a]', el).forEach(b => b.onclick = () => {
      const id = b.dataset.e!, a = b.dataset.a!;
      update(s => { const l = s.amenagements[id] ?? []; s.amenagements[id] = l.includes(a) ? l.filter(x => x !== a) : [...l, a]; });
      b.setAttribute('aria-pressed', String(amenDe(id).includes(a)));
    });
    $$('[data-plus]', el).forEach(b => b.onclick = () => {
      const t = prompt('Nouvel aménagement (ex. : « Calculatrice ») :')?.trim().slice(0, 40);
      if (!t) return;
      update(s => { s.amenagements[b.dataset.plus!] = [...new Set([...(s.amenagements[b.dataset.plus!] ?? []), '📌 ' + t])]; });
      render();
    });
  };
  render();
}

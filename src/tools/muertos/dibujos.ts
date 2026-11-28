/** Dessins SVG du Día de Muertos : éléments de l'ofrenda et décor. Contour commun, couleurs vives. */
const T = '#2b1238';
const S = `stroke="${T}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
const svg = (corps: string, vb = '0 0 100 100', cls = 'dm-svg') => `<svg viewBox="${vb}" class="${cls}" aria-hidden="true">${corps}</svg>`;

/** Fleur de cempasúchil : pétales orange en couronnes superposées. */
export const cempasuchil = () => svg(`
  <path d="M50 96 C50 80 48 70 50 58" stroke="#3f8f3a" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M50 80 c-12-2-18-10-18-16 10 0 16 6 18 16z" fill="#4caf50" ${S} stroke-width="2"/>
  ${Array.from({ length: 12 }, (_, i) => `<ellipse cx="50" cy="22" rx="9" ry="17" fill="#ff8f00" ${S} stroke-width="1.8" transform="rotate(${i * 30} 50 40)"/>`).join('')}
  ${Array.from({ length: 10 }, (_, i) => `<ellipse cx="50" cy="28" rx="7" ry="12" fill="#ffb300" ${S} stroke-width="1.6" transform="rotate(${i * 36 + 18} 50 40)"/>`).join('')}
  ${Array.from({ length: 8 }, (_, i) => `<ellipse cx="50" cy="33" rx="5" ry="8" fill="#ffd54f" ${S} stroke-width="1.4" transform="rotate(${i * 45} 50 40)"/>`).join('')}
  <circle cx="50" cy="40" r="5" fill="#e65100" ${S} stroke-width="1.6"/>`);

/** Bougie avec flamme qui vacille (classe dm-flamme animée en CSS). */
export const vela = () => svg(`
  <ellipse cx="50" cy="92" rx="26" ry="6" fill="#a1887f" ${S}/>
  <rect x="34" y="42" width="32" height="50" rx="4" fill="#fff3e0" ${S}/>
  <path d="M34 50c6 4 10-2 14 3s8 4 18-2" fill="none" stroke="#ffcc80" stroke-width="4"/>
  <path d="M50 42v-8" ${S}/>
  <g class="dm-flamme"><path d="M50 6c10 12 12 20 0 30-12-10-10-18 0-30z" fill="#ffb300" ${S} stroke-width="2"/><path d="M50 16c5 7 6 11 0 17-6-6-5-10 0-17z" fill="#fff59d"/></g>`);

/** Pan de muerto : brioche ronde avec ses « os » croisés et le sucre. */
export const pan = () => svg(`
  <ellipse cx="50" cy="66" rx="40" ry="24" fill="#d9822b" ${S}/>
  <ellipse cx="50" cy="60" rx="34" ry="16" fill="#e89b45"/>
  <path d="M18 62c10-6 54-6 64 0" fill="none" stroke="#b5651d" stroke-width="7" stroke-linecap="round"/>
  <path d="M30 48c8 8 32 8 40 0" fill="none" stroke="#b5651d" stroke-width="7" stroke-linecap="round"/>
  ${[22, 36, 50, 64, 78].map(x => `<circle cx="${x}" cy="${x === 50 ? 56 : 60}" r="4" fill="#c87533" ${S} stroke-width="1.6"/>`).join('')}
  <circle cx="50" cy="42" r="8" fill="#c87533" ${S}/>
  ${Array.from({ length: 22 }, (_, i) => `<circle cx="${18 + ((i * 37) % 64)}" cy="${50 + ((i * 13) % 26)}" r="1.4" fill="#fff8e1"/>`).join('')}`);

/** Papel picado : petit drapeau découpé. */
export const papel = (coul = '#e91e63') => svg(`
  <path d="M8 10 Q50 16 92 10" stroke="${T}" stroke-width="2.2" fill="none"/>
  <path d="M14 12h72v66l-9 10-9-10-9 10-9-10-9 10-9-10-9 10-9-10z" fill="${coul}" ${S}/>
  <circle cx="50" cy="40" r="13" fill="#fff" opacity=".95"/><circle cx="45" cy="37" r="3" fill="${coul}"/><circle cx="55" cy="37" r="3" fill="${coul}"/><path d="M46 45h8" stroke="${coul}" stroke-width="2.4"/>
  ${[26, 74].map(x => `<path d="M${x} 24l5 8-5 8-5-8z" fill="#fff" opacity=".9"/>`).join('')}
  ${[24, 38, 62, 76].map(x => `<circle cx="${x}" cy="62" r="3.4" fill="#fff" opacity=".9"/>`).join('')}`);

/** Photo encadrée d'un être cher. */
export const foto = () => svg(`
  <rect x="16" y="12" width="68" height="80" rx="4" fill="#8d6e63" ${S}/>
  <rect x="24" y="20" width="52" height="64" fill="#ffe0b2" ${S} stroke-width="2"/>
  <circle cx="50" cy="44" r="12" fill="#c98d5c" ${S} stroke-width="2"/>
  <path d="M38 40c0-12 24-12 24 0-4-3-8-4-12-4s-8 1-12 4z" fill="#eceff1" ${S} stroke-width="1.8"/>
  <path d="M30 84c0-14 9-22 20-22s20 8 20 22z" fill="#5c6bc0" ${S} stroke-width="2"/>
  <circle cx="45" cy="45" r="1.6" fill="${T}"/><circle cx="55" cy="45" r="1.6" fill="${T}"/><path d="M46 50q4 3 8 0" fill="none" ${S} stroke-width="1.6"/>
  <path d="M70 20l6 0 0 6" fill="none" stroke="#ffd54f" stroke-width="3"/>`);

/** Calavera de azúcar décorée, avec un prénom sur le front. */
export const calaveraAzucar = (nom = '') => svg(`
  <path d="M50 8c24 0 38 16 38 36 0 12-6 20-12 24v14c0 6-5 10-11 10H35c-6 0-11-4-11-10V68C18 64 12 56 12 44 12 24 26 8 50 8z" fill="#fffdf7" ${S}/>
  <circle cx="34" cy="48" r="11" fill="#29b6f6" ${S} stroke-width="2"/><circle cx="66" cy="48" r="11" fill="#ec407a" ${S} stroke-width="2"/>
  ${[0, 60, 120, 180, 240, 300].map(a => `<circle cx="${34 + 7 * Math.cos(a * Math.PI / 180)}" cy="${48 + 7 * Math.sin(a * Math.PI / 180)}" r="2.2" fill="#fff"/>`).join('')}
  <circle cx="34" cy="48" r="3" fill="#ffeb3b"/><circle cx="66" cy="48" r="3" fill="#ffeb3b"/>
  <path d="M50 58l-5 8h10z" fill="#ab47bc" ${S} stroke-width="1.8"/>
  <path d="M36 76h28M40 72v8M46 72v8M52 72v8M58 72v8" stroke="${T}" stroke-width="2"/>
  <path d="M30 26c6-6 14-6 20 0 6-6 14-6 20 0" fill="none" stroke="#66bb6a" stroke-width="3"/>
  ${nom ? `<text x="50" y="36" font-size="9" font-weight="800" fill="#d81b60" text-anchor="middle" font-family="Bricolage Grotesque Variable, sans-serif">${nom}</text>` : '<path d="M44 34l6-6 6 6-6 6z" fill="#ffca28" stroke="#2b1238" stroke-width="1.6"/>'}`);

/** Vaso de agua. */
export const agua = () => svg(`
  <path d="M28 20h44l-6 70H34z" fill="#e1f5fe" ${S}/>
  <path d="M31 44h38l-4 44H35z" fill="#4fc3f7"/>
  <path d="M28 20h44l-6 70H34z" fill="none" ${S}/>
  <path d="M38 52q4 8 0 16" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
  <ellipse cx="50" cy="44" rx="19" ry="3" fill="#81d4fa"/>`);

/** Sel : petit bol. */
export const sal = () => svg(`
  <path d="M14 52h72c0 22-16 36-36 36S14 74 14 52z" fill="#7e57c2" ${S}/>
  <path d="M20 52c4-14 56-14 60 0z" fill="#fafafa" ${S} stroke-width="2"/>
  ${Array.from({ length: 9 }, (_, i) => `<rect x="${28 + i * 5}" y="${44 + (i % 3) * 2}" width="2.6" height="2.6" fill="#cfd8dc" transform="rotate(20 ${28 + i * 5} 45)"/>`).join('')}
  <path d="M26 66h48" stroke="#ffca28" stroke-width="3" stroke-dasharray="4 4"/>`);

/** Grande calavera pour l'atelier : zones à colorier (data-zone). */
export function calaveraColoriage(c: Record<string, string>): string {
  const z = (id: string) => `data-zone="${id}" fill="${c[id] ?? '#ffffff'}"`;
  return `<svg viewBox="0 0 300 330" class="dm-coloriage" role="img" aria-label="Calavera à colorier">
    <g ${S} stroke-width="3.2">
      ${[-70, -40, -12, 16, 44, 72].map((x, i) => `<g transform="translate(${150 + x} ${46 - Math.abs(x) / 6})"><circle r="17" ${z('corona')}/>${Array.from({ length: 6 }, (_, k) => `<ellipse cx="0" cy="-9" rx="5" ry="9" ${z('corona')} transform="rotate(${k * 60 + i * 10})"/>`).join('')}<circle r="5" ${z('centro')}/></g>`).join('')}
      <path d="M150 50c70 0 112 46 112 104 0 36-18 60-36 72v36c0 18-14 30-32 30h-88c-18 0-32-12-32-30v-36c-18-12-36-36-36-72 0-58 42-104 112-104z" ${z('craneo')}/>
      <path d="M150 74l12 14-12 14-12-14z" ${z('frente')}/>
      <circle cx="102" cy="166" r="34" ${z('ojos')}/><circle cx="198" cy="166" r="34" ${z('ojos')}/>
      ${[0, 1].map(k => `<g transform="translate(${k ? 198 : 102} 166)">${Array.from({ length: 8 }, (_, i) => `<ellipse cx="0" cy="-18" rx="7" ry="12" ${z('petalos')} transform="rotate(${i * 45})"/>`).join('')}<circle r="9" ${z('centro')}/></g>`).join('')}
      <path d="M150 196c-10 0-18 8-18 16 0 12 18 22 18 22s18-10 18-22c0-8-8-16-18-16z" ${z('nariz')}/>
      <path d="M56 214c10-10 22-10 28 0-6 10-18 10-28 0zM244 214c-10-10-22-10-28 0 6 10 18 10 28 0z" ${z('mejillas')}/>
      <rect x="100" y="250" width="100" height="34" rx="8" ${z('dientes')}/>
      <path d="M125 250v34M150 250v34M175 250v34" fill="none"/>
      <path d="M100 118c10-16 30-16 40 0M160 118c10-16 30-16 40 0" fill="none" stroke-width="4"/>
    </g></svg>`;
}

/** Papel picado en guirlande (bandeau) : fanions colorés découpés. */
export function guirnalda(n = 12): string {
  const c = ['#e91e63', '#ff9800', '#8e24aa', '#00acc1', '#ffeb3b', '#43a047'];
  return `<div class="dm-guirnalda" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<span style="--d:${(i % 5) * 0.3}s">${papel(c[i % c.length])}</span>`).join('')}</div>`;
}

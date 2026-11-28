/**
 * Petites illustrations dessinées en SVG (personnages d'élèves, décor espagnol).
 * Aucune image externe : tout est vectoriel, net en projection et à l'impression.
 */

type Perso = { peau: string; cheveux: string; haut: string; coiffure: 'court' | 'long' | 'couettes' | 'boucles' };

const tete = (p: Perso) => {
  const cheveux = {
    court: `<path d="M34 40c0-16 11-24 26-24s26 8 26 24c-6-7-15-10-26-10s-20 3-26 10z" fill="${p.cheveux}"/>`,
    long: `<path d="M32 44c0-18 12-28 28-28s28 10 28 28v26c-4 4-8 4-10 0V44c-5-6-11-9-18-9s-15 3-20 9v26c-2 4-6 4-8 0z" fill="${p.cheveux}"/>`,
    couettes: `<path d="M34 42c0-16 11-26 26-26s26 10 26 26c-6-7-15-10-26-10s-20 3-26 10z" fill="${p.cheveux}"/><circle cx="28" cy="50" r="9" fill="${p.cheveux}"/><circle cx="92" cy="50" r="9" fill="${p.cheveux}"/>`,
    boucles: `<g fill="${p.cheveux}"><circle cx="40" cy="30" r="10"/><circle cx="52" cy="22" r="11"/><circle cx="66" cy="21" r="11"/><circle cx="79" cy="29" r="10"/><circle cx="35" cy="42" r="8"/><circle cx="85" cy="42" r="8"/></g>`
  }[p.coiffure];
  return `${p.coiffure === 'long' ? cheveux : ''}
    <circle cx="60" cy="50" r="24" fill="${p.peau}"/>
    ${p.coiffure !== 'long' ? cheveux : `<path d="M36 44c2-14 12-21 24-21s22 7 24 21c-7-6-15-8-24-8s-17 2-24 8z" fill="${p.cheveux}"/>`}
    <circle cx="51" cy="52" r="3" fill="#1d1d2b"/><circle cx="69" cy="52" r="3" fill="#1d1d2b"/>
    <circle cx="45" cy="60" r="4" fill="#ff8fa3" opacity=".55"/><circle cx="75" cy="60" r="4" fill="#ff8fa3" opacity=".55"/>
    <path d="M52 62q8 7 16 0" stroke="#1d1d2b" stroke-width="3" fill="none" stroke-linecap="round"/>`;
};

const corps = (p: Perso) => `<path d="M30 118c0-22 13-36 30-36s30 14 30 36z" fill="${p.haut}"/>`;

/** Secrétaire : un élève avec son cahier et son crayon. */
export const svgSecretario = () => `<svg viewBox="0 0 120 120" class="illus" aria-hidden="true">
  ${corps({ peau: '#f2c09a', cheveux: '#5a3313', haut: '#2f7de1', coiffure: 'couettes' })}
  ${tete({ peau: '#f2c09a', cheveux: '#5a3313', haut: '#2f7de1', coiffure: 'couettes' })}
  <g transform="rotate(-8 60 100)"><rect x="38" y="86" width="44" height="30" rx="3" fill="#fff" stroke="#1d1d2b" stroke-width="2.5"/>
  <line x1="60" y1="86" x2="60" y2="116" stroke="#1d1d2b" stroke-width="2"/>
  <path d="M43 94h12M43 100h12M43 106h10M65 94h12M65 100h12" stroke="#2f7de1" stroke-width="2" stroke-linecap="round"/></g>
  <g transform="rotate(35 92 88)"><rect x="88" y="66" width="7" height="34" rx="2" fill="#ffc400" stroke="#1d1d2b" stroke-width="2"/><path d="M88 100l3.5 8 3.5-8z" fill="#f2c09a" stroke="#1d1d2b" stroke-width="2"/></g>
</svg>`;

/** Mini-prof : lunettes, baguette et tableau. */
export const svgMiniProfe = () => `<svg viewBox="0 0 120 120" class="illus" aria-hidden="true">
  <rect x="2" y="14" width="34" height="26" rx="3" fill="#2d6a4f" stroke="#7a4a1d" stroke-width="3"/>
  <text x="19" y="32" font-size="11" font-weight="700" fill="#fff" text-anchor="middle" font-family="sans-serif">¡Hola!</text>
  ${corps({ peau: '#c98d5c', cheveux: '#1d1d2b', haut: '#c8326b', coiffure: 'court' })}
  ${tete({ peau: '#c98d5c', cheveux: '#1d1d2b', haut: '#c8326b', coiffure: 'court' })}
  <g fill="none" stroke="#1d1d2b" stroke-width="2.5"><circle cx="51" cy="52" r="7"/><circle cx="69" cy="52" r="7"/><path d="M58 52h4"/></g>
  <line x1="88" y1="98" x2="30" y2="32" stroke="#7a4a1d" stroke-width="4" stroke-linecap="round"/>
  <circle cx="88" cy="98" r="6" fill="#c98d5c"/>
</svg>`;

/** Élève tiré au sort : main levée et point d'interrogation. */
export const svgAlumno = () => `<svg viewBox="0 0 120 120" class="illus" aria-hidden="true">
  <path d="M88 96 C96 70 98 44 96 20" stroke="#ffc400" stroke-width="12" stroke-linecap="round" fill="none"/>
  <circle cx="96" cy="16" r="9" fill="#e8b48c"/>
  ${corps({ peau: '#e8b48c', cheveux: '#c0392b', haut: '#ffc400', coiffure: 'boucles' })}
  ${tete({ peau: '#e8b48c', cheveux: '#c0392b', haut: '#ffc400', coiffure: 'boucles' })}
  <text x="20" y="40" font-size="34" font-weight="800" fill="#c60b1e" font-family="sans-serif">?</text>
</svg>`;

/** Guirlande de papel picado (drapeaux découpés), en bandeau décoratif. */
export function papelPicado(n = 9): string {
  const coul = ['#c60b1e', '#ffc400', '#2f7de1', '#2d9c5a', '#c8326b', '#ff7a1a'];
  const drapeaux = Array.from({ length: n }, (_, i) => {
    const w = 100 / n - 2, q = w / 4;
    return `<g transform="translate(${(i * 100) / n} 0)"><path d="M1 6h${w}v16l-${q} 4-${q}-4-${q} 4-${q}-4z" fill="${coul[i % coul.length]}"/>
      <circle cx="${w / 2 + 1}" cy="14" r="2.2" fill="#fff" opacity=".85"/></g>`;
  }).join('');
  return `<svg class="papel" viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true"><path d="M0 6 Q50 10 100 6" stroke="#7a4a1d" stroke-width=".6" fill="none"/>${drapeaux}</svg>`;
}

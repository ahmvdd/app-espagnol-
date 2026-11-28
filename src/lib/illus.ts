/**
 * Petites illustrations dessinées en SVG (personnages d'élèves, décor espagnol).
 * Aucune image externe : tout est vectoriel, net en projection et à l'impression.
 * Style commun : contour sombre arrondi, couleurs franches, joues roses.
 */
const TRAIT = '#2b2140';
const S = `stroke="${TRAIT}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;

/** Visage commun (yeux brillants, joues, sourire ou bouche qui parle). */
const visage = (cx: number, cy: number, bouche: 'sourire' | 'parle' = 'sourire') => `
  <ellipse cx="${cx - 8}" cy="${cy}" rx="3" ry="3.6" fill="${TRAIT}"/><ellipse cx="${cx + 8}" cy="${cy}" rx="3" ry="3.6" fill="${TRAIT}"/>
  <circle cx="${cx - 7}" cy="${cy - 1.3}" r="1.1" fill="#fff"/><circle cx="${cx + 9}" cy="${cy - 1.3}" r="1.1" fill="#fff"/>
  <ellipse cx="${cx - 14}" cy="${cy + 7}" rx="4.5" ry="3" fill="#ff8fa3" opacity=".7"/><ellipse cx="${cx + 14}" cy="${cy + 7}" rx="4.5" ry="3" fill="#ff8fa3" opacity=".7"/>
  ${bouche === 'parle'
    ? `<path d="M${cx - 5} ${cy + 8} q5 9 10 0 z" fill="#c2185b" ${S} stroke-width="2"/>`
    : `<path d="M${cx - 6} ${cy + 8} q6 6 12 0" fill="none" ${S} stroke-width="2.4"/>`}`;

/** Secrétaire : une élève avec son porte-bloc, la liste cochée et un gros crayon. */
export const svgSecretario = () => `<svg viewBox="0 0 120 120" class="illus" aria-hidden="true">
  <path d="M28 118c0-20 14-32 32-32s32 12 32 32z" fill="#2a9d8f" ${S}/>
  <path d="M50 88l10 10 10-10" fill="#fff" ${S} stroke-width="2"/>
  <path d="M37 50c-6 14-4 28 2 34M83 50c6 14 4 28-2 34" fill="none" stroke="#6b3a1e" stroke-width="9" stroke-linecap="round"/>
  <circle cx="60" cy="50" r="24" fill="#f6c9a0" ${S}/>
  <path d="M35 47c0-16 11-25 25-25s25 9 25 25c-3-2-6-4-9-4l-4 5-4-5-4 5-4-5-4 5-4-5-4 5-4-5c-3 0-6 2-9 4z" fill="#6b3a1e" ${S}/>
  <circle cx="82" cy="30" r="5" fill="#e63946" ${S} stroke-width="2"/>
  ${visage(60, 52)}
  <g transform="rotate(-10 52 98)">
    <rect x="30" y="80" width="40" height="38" rx="4" fill="#c58b4e" ${S}/>
    <rect x="35" y="86" width="30" height="30" rx="2" fill="#fff" ${S} stroke-width="2"/>
    <rect x="43" y="77" width="14" height="7" rx="2" fill="#9aa5b1" ${S} stroke-width="2"/>
    <path d="M39 93l2.5 2.5 4-4.5M39 101l2.5 2.5 4-4.5M39 109l2.5 2.5 4-4.5" fill="none" stroke="#2a9d8f" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M49 94h12M49 102h12M49 110h8" stroke="#9aa5b1" stroke-width="2.4" stroke-linecap="round"/>
  </g>
  <g transform="rotate(28 88 92)">
    <rect x="84" y="66" width="9" height="34" rx="1.5" fill="#ffc93c" ${S}/>
    <rect x="84" y="62" width="9" height="6" rx="1.5" fill="#ff8fa3" ${S} stroke-width="2"/>
    <path d="M84 100l4.5 10 4.5-10z" fill="#f6c9a0" ${S} stroke-width="2"/><path d="M87 106.5l1.5 3.5 1.5-3.5z" fill="${TRAIT}"/>
  </g>
</svg>`;

/** Mini-prof : lunettes, nœud papillon, baguette et petit tableau « ¡Hola! ». */
export const svgMiniProfe = () => `<svg viewBox="0 0 120 120" class="illus" aria-hidden="true">
  <rect x="64" y="8" width="52" height="36" rx="4" fill="#1f6f50" ${S}/>
  <rect x="64" y="8" width="52" height="36" rx="4" fill="none" stroke="#c58b4e" stroke-width="4"/>
  <text x="90" y="26" font-size="12" font-weight="800" fill="#fff" text-anchor="middle" font-family="Bricolage Grotesque Variable, sans-serif">¡Hola!</text>
  <path d="M74 35h12M90 35h16" stroke="#ffffffaa" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M26 118c0-20 15-32 34-32s34 12 34 32z" fill="#3a86ff" ${S}/>
  <path d="M49 88l11 9 11-9" fill="#fff" ${S} stroke-width="2"/>
  <path d="M60 98l-10-6v12zM60 98l10-6v12z" fill="#e63946" ${S} stroke-width="2"/><circle cx="60" cy="98" r="3" fill="#ff5d8f" ${S} stroke-width="1.8"/>
  <circle cx="54" cy="52" r="24" fill="#c98d5c" ${S}/>
  <path d="M30 50c-1-16 9-27 24-27 13 0 23 8 24 22-5-5-10-7-15-6-6-6-16-6-22-1-4 3-8 7-11 12z" fill="#2b2140" ${S}/>
  ${visage(54, 54, 'parle')}
  <g fill="none" ${S} stroke-width="2.4"><circle cx="46" cy="54" r="7.5"/><circle cx="62" cy="54" r="7.5"/><path d="M53.5 54h1"/></g>
  <path d="M86 100 L108 46" stroke="#8d5524" stroke-width="5" stroke-linecap="round"/>
  <circle cx="108" cy="46" r="3.5" fill="#fff" ${S} stroke-width="1.8"/>
  <circle cx="85" cy="101" r="7" fill="#c98d5c" ${S}/>
</svg>`;

/** Récitation : un élève qui récite, livre ouvert à la main, bulle de parole. */
export const svgAlumno = () => `<svg viewBox="0 0 120 120" class="illus" aria-hidden="true">
  <path d="M82 4h30a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6H96l-9 8 2-8h-7a6 6 0 0 1-6-6V10a6 6 0 0 1 6-6z" fill="#fff" ${S}/>
  <text x="97" y="23" font-size="11" font-weight="800" fill="#e63946" text-anchor="middle" font-family="Bricolage Grotesque Variable, sans-serif">¡Lo sé!</text>
  <g transform="translate(-6 0)">
  <path d="M28 118c0-20 14-32 32-32s32 12 32 32z" fill="#ff8c42" ${S}/>
  <circle cx="54" cy="52" r="24" fill="#8d5524" ${S}/>
  <g fill="#2b2140" ${S}><circle cx="36" cy="38" r="9"/><circle cx="47" cy="29" r="10"/><circle cx="61" cy="28" r="10"/><circle cx="72" cy="37" r="9"/><circle cx="32" cy="50" r="7"/><circle cx="76" cy="50" r="7"/></g>
  <circle cx="54" cy="55" r="20" fill="#8d5524"/>
  ${visage(54, 56, 'parle')}
  <path d="M60 116 L60 90 C70 86 82 86 92 90 L92 116 C82 112 70 112 60 116z" fill="#fff" ${S}/>
  <path d="M92 116 L92 90 C102 86 112 86 118 90 L118 116 C110 112 100 112 92 116z" fill="#fff" ${S}/>
  <path d="M66 96c7-3 14-3 20 0M66 102c7-3 14-3 20 0M98 96c6-3 11-3 15 0M98 102c6-3 11-3 15 0" fill="none" stroke="#3a86ff" stroke-width="2" stroke-linecap="round"/>
  <circle cx="64" cy="106" r="6.5" fill="#8d5524" ${S}/>
  </g>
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

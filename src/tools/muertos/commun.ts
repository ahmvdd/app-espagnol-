import { reducedMotion } from '../../lib/ui';

/** Pluie de pétales de cempasúchil (et quelques confettis roses) sur un élément. */
export function petales(zone: HTMLElement | null, n = 30): void {
  if (!zone || reducedMotion()) return;
  const coul = ['#ff8f00', '#ffb300', '#ffd54f', '#e91e63', '#8e24aa'];
  for (let i = 0; i < n; i++) {
    const p = document.createElement('i');
    p.className = 'dm-petale';
    p.style.left = Math.random() * 100 + '%';
    p.style.background = coul[i % coul.length];
    p.style.animationDelay = Math.random() * 0.8 + 's';
    p.style.animationDuration = 2.2 + Math.random() * 1.8 + 's';
    p.style.setProperty('--r', Math.random() * 720 - 360 + 'deg');
    zone.append(p);
    setTimeout(() => p.remove(), 4800);
  }
}

/** Petite secousse sur une mauvaise réponse. */
export function secouer(e: HTMLElement | null): void {
  if (!e) return;
  e.classList.remove('dm-secoue'); void e.offsetWidth; e.classList.add('dm-secoue');
}

/** Normalise une réponse tapée : minuscules, sans accents ni ponctuation. */
export const nettoie = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');

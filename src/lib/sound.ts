let ctx: AudioContext | null = null;
let muted = false;
let volume = 0.6;

export const setMuted = (m: boolean) => { muted = m; if (m) speechSynthesis?.cancel(); };
export const isMuted = () => muted;
export const setVolume = (v: number) => { volume = Math.max(0, Math.min(1, v)); };

/** Son doux (jamais agressif : volume plafonné, attaque progressive). */
function tone(freq: number, dur: number, gain = 0.15, delay = 0): void {
  if (muted) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    const t0 = ctx.currentTime + delay;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = freq; o.connect(g); g.connect(ctx.destination);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain * volume, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.start(t0); o.stop(t0 + dur + 0.05);
  } catch { /* audio indisponible */ }
}

export const beep = (freq = 660, dur = 0.2) => tone(freq, dur);
export const chime = () => [523, 659, 784].forEach((f, i) => tone(f, 0.7, 0.15, i * 0.25));
export const gong = () => [110, 220, 331, 440, 554].forEach((f, i) => tone(f, 3, 0.22 / (i + 1)));

/** Bruit blanc filtré : base des sons de roue et d'applaudissements. */
function bruit(t0: number, dur: number, freq: number, q: number, gain: number): void {
  if (!ctx) return;
  const n = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
  const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  src.buffer = buf; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
  g.gain.value = gain * volume;
  src.connect(f); f.connect(g); g.connect(ctx.destination);
  src.start(t0);
}
const audio = () => {
  if (muted) return null;
  try { ctx ??= new AudioContext(); if (ctx.state === 'suspended') void ctx.resume(); return ctx; } catch { return null; }
};

/**
 * Débloque le son : à appeler pendant un clic (les navigateurs, surtout sur iPad/iPhone,
 * n'autorisent le son qu'après un geste). Sur iPhone/iPad, passe aussi en mode « lecture »
 * pour que le son sorte même quand le bouton silencieux est activé.
 */
export function debloquerSon(): void {
  try {
    const nav = navigator as Navigator & { audioSession?: { type: string } };
    if (nav.audioSession) nav.audioSession.type = 'playback';
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    const b = ctx.createBuffer(1, 1, 22050), src = ctx.createBufferSource();
    src.buffer = b; src.connect(ctx.destination); src.start(0);
  } catch { /* audio indisponible */ }
}

/** « Tac » de la languette de la roue, à chaque case qui passe (jamais plus d'un toutes les 35 ms). */
let dernierClic = 0;
export function clic(): void {
  const c = audio(); if (!c) return;
  const now = performance.now();
  if (now - dernierClic < 35) return;
  dernierClic = now;
  bruit(c.currentTime, 0.035, 2200, 2.5, 1.6);
  tone(1250, 0.05, 0.12);
}

/** Applaudissements de la classe (environ 2,5 s) et petite fanfare. */
export function applaudissements(dur = 2.6): void {
  const c = audio(); if (!c) return;
  const t0 = c.currentTime;
  [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, 0.2, i * 0.11));
  for (let t = 0; t < dur; t += 0.012 + Math.random() * 0.02) {
    const env = Math.min(1, t / 0.35) * Math.min(1, (dur - t) / 0.9);
    bruit(t0 + 0.15 + t, 0.025 + Math.random() * 0.03, 1000 + Math.random() * 2200, 1.2, 1.3 * env * (0.5 + Math.random() * 0.5));
  }
}

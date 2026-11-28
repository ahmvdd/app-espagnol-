/**
 * Stockage local + sauvegardes.
 * 3 niveaux : localStorage (données vivantes), 10 points de retour automatiques,
 * fichier .json exporté/importé par la prof.
 */
export const SCHEMA = 2;
const KEY = 'rincon.v1';
const SNAPS = 'rincon.snapshots';
const LAST_EXPORT = 'rincon.lastExport';
const MAX_SNAPS = 10;
const REMIND_AFTER_DAYS = 7;

export type Eleve = { id: string; prenom: string };
export type Classe = {
  id: string; nom: string; niveau: '5e' | '4e' | '3e'; eleves: Eleve[]; incompatibles: [string, string][];
  /** Rôles tournants : jour de la dernière séance et position dans la rotation. */
  roles?: { jour: string; tour: number };
  /** Ruleta de la clase : élèves déjà passés sur chaque roue (id d'élèves). */
  ruleta?: Record<string, string[]>;
  /** Points bonus par élève (id → points). */
  bonus?: Record<string, number>;
};
export type Plan = { id: string; classeId: string; nom: string; disposition: 'rangees' | 'ilots' | 'u'; places: (string | null)[] };
export type Reglages = { muet: boolean; volume: number; police: 'standard' | 'dyslexie'; prenomProf: string; dedicace?: string; accent?: 'es-ES' | 'es-MX' };
export type Statut = 'pas-vu' | 'en-cours' | 'vu' | 'a-revoir';
/** Suivi d'un chapitre (= thème, identifiant stable) pour une classe. */
export type SuiviChapitre = { statut: Statut; date?: string; note?: string };
/** Une séance du carnet de bord, avec son mini-bilan. */
export type Seance = {
  id: string; date: string; classeId: string; chapId: string; fait: string;
  humeur: 0 | 1 | 2; objectif: 'oui' | 'partie' | 'non'; bien: string; ameliorer: string; revoir: boolean;
};
/** Séquence : plan d'un chapitre séance par séance (modifiable). */
export type Etape = { min: number; texte: string; lien?: string };
export type SeanceSeq = { titre: string; objectif: string; etapes: Etape[]; devoirs: string };
export type Sequence = {
  id: string; creeLe: string; niveau: '5e' | '4e' | '3e'; chapId: string; classeId?: string;
  nbSeances: number; duree: number; titre: string; seances: SeanceSeq[]; notes: string;
};
/** Diapositive modifiable : `corps` = une ligne par puce ; `reponse` = réponse cachée d'une mini-question. */
export type Diapo = { ico?: string; titre: string; corps: string; reponse?: string; note?: string; grand?: boolean };
/** Suivi des évaluations : qui doit rattraper, avec quel sujet, quels aménagements. */
export type StatutEval = 'present' | 'absent' | 'rattrape' | 'dispense';
export type EvalEleve = { statut: StatutEval; sujet?: 'A' | 'B'; date?: string; note?: string };
export type Evaluation = {
  id: string; classeId: string; titre: string; date: string; chapId?: string;
  type: 'ecrit' | 'oral' | 'comprehension' | 'projet';
  sujetA: string; sujetB: string; eleves: Record<string, EvalEleve>;
};
export type Data = {
  /** Évaluations et rattrapages. */
  evaluations: Evaluation[];
  /** Aménagements par élève (id → libellés). */
  amenagements: Record<string, string[]>;
  /** Séquences créées par l'enseignante. */
  sequences: Sequence[];
  /** Diaporamas modifiés, par clé « niveau:chapitre:apercu|synthese » (absent = version d'origine). */
  diapos: Record<string, Diapo[]>;
  classes: Classe[]; plans: Plan[]; reglages: Reglages;
  /** suivi[classeId][chapId] */
  suivi: Record<string, Record<string, SuiviChapitre>>;
  seances: Seance[];
};
export type Snapshot = { date: number; data: string };

export const EMPTY: Data = {
  evaluations: [],
  amenagements: {},
  sequences: [],
  diapos: {},
  classes: [],
  plans: [],
  suivi: {},
  seances: [],
  reglages: { muet: false, volume: 0.6, police: 'standard', prenomProf: '' }
};

export function loadData(): Data {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...structuredClone(EMPTY), ...JSON.parse(raw) };
  } catch { /* stockage indisponible */ }
  return structuredClone(EMPTY);
}

/** Les points de retour concernent les classes, le suivi et le carnet ; pas les plans ni les réglages (muet, accent...). */
const eleveData = (d: Data) => JSON.stringify([d.classes, d.suivi, d.seances, d.evaluations, d.amenagements]);

/** Sauvegarde + point de retour automatique (l'état précédent est conservé). */
export function saveData(data: Data): boolean {
  try {
    const prev = localStorage.getItem(KEY);
    if (prev && eleveData(JSON.parse(prev)) !== eleveData(data)) {
      const snaps = getSnapshots();
      snaps.unshift({ date: Date.now(), data: prev });
      localStorage.setItem(SNAPS, JSON.stringify(snaps.slice(0, MAX_SNAPS)));
    }
    localStorage.setItem(KEY, JSON.stringify(data));
    return true;
  } catch {
    return false; // stockage plein ou bloqué : l'appelant affiche un message
  }
}

export function getSnapshots(): Snapshot[] {
  try { return JSON.parse(localStorage.getItem(SNAPS) || '[]'); } catch { return []; }
}

/** Revient à un point de retour. `pop` : annulation pure, sans garder l'état actuel. */
export function restoreSnapshot(index: number, pop = false): Data | null {
  const snaps = getSnapshots();
  const s = snaps[index];
  if (!s) return null;
  const data = { ...EMPTY, ...JSON.parse(s.data) } as Data;
  if (!pop) { saveData(data); return data; }
  try {
    localStorage.setItem(KEY, s.data);
    localStorage.setItem(SNAPS, JSON.stringify(snaps.slice(index + 1)));
  } catch { return null; }
  return data;
}

/** Télécharge un fichier clase-viva-sauvegarde-AAAA-MM-JJ.json ; « rincon » reste l'identifiant technique interne (données conservées). */
export function exportBackup(data: Data): void {
  const backup = { app: 'rincon', schema: SCHEMA, date: new Date().toISOString(), data };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `clase-viva-sauvegarde-${backup.date.slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  try { localStorage.setItem(LAST_EXPORT, String(Date.now())); } catch { /* ignore */ }
}

export type BackupPreview = { date: string; classes: number; eleves: number; seances: number; data: Data };

/** Lit et vérifie un fichier de sauvegarde, sans rien écraser. */
export async function readBackup(file: File): Promise<BackupPreview> {
  let b: any;
  try { b = JSON.parse(await file.text()); } catch { throw new Error("Ce fichier est illisible."); }
  if (b?.app !== 'rincon') throw new Error("Ce fichier n'est pas une sauvegarde de Clase Viva.");
  if (b.schema > SCHEMA) throw new Error('Cette sauvegarde vient d’une version plus récente du site.');
  const data = migrate(b.data, b.schema);
  return {
    date: new Date(b.date).toLocaleDateString('fr-FR'),
    classes: data.classes.length,
    eleves: data.classes.reduce((n, c) => n + c.eleves.length, 0),
    seances: data.seances.length,
    data
  };
}

/** Fait évoluer les anciennes sauvegardes vers le format actuel. */
function migrate(data: any, from: number): Data {
  let d = data;
  if (from < 2) d = { ...d, suivi: {}, seances: [] };
  return { ...structuredClone(EMPTY), ...d };
}

export function shouldRemindBackup(data: Data): boolean {
  if (!data.classes.length) return false;
  try {
    const last = Number(localStorage.getItem(LAST_EXPORT) || 0);
    return Date.now() - last > REMIND_AFTER_DAYS * 864e5;
  } catch { return false; }
}

/** Demande au navigateur de ne pas effacer les données de lui-même. */
export async function requestPersistence(): Promise<void> {
  try { await navigator.storage?.persist?.(); } catch { /* ignore */ }
}

export function wipeAll(): void {
  try { [KEY, SNAPS, LAST_EXPORT].forEach(k => localStorage.removeItem(k)); } catch { /* ignore */ }
}

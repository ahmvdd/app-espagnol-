/**
 * Une petite image (emoji) pour chaque mot de vocabulaire, trouvée à partir de sa traduction française.
 * D'abord l'expression entière, puis chaque mot (sans article ni accent).
 * Pas d'image trouvée : pastille colorée avec l'initiale du mot espagnol.
 */
const norm = (s: string) => s.toLowerCase().replace(/œ/g, 'oe').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, ' ').replace(/[^a-z0-9 -]/g, ' ').replace(/\s+/g, ' ').trim();

/** Expressions complètes (prioritaires). */
const PHRASES: Record<string, string> = {
  'bonjour': '👋', 'au revoir': '👋', 'dire au revoir': '👋', 'saluer': '👋', 'comment tu t appelles': '🙋', 'je m appelle': '🙋', 'quel age as tu': '🎂', 'j ai douze ans': '🎂',
  'joyeux anniversaire': '🎂', 'avoir un an de plus': '🎂', 'j habite a': '🏠', 'je suis francais': '🇫🇷', 'que c est bon': '😋', 'ole': '💃', 'terre': '🌍',
  'il fait chaud': '🥵', 'jouer au foot': '⚽', 'jouer de la guitare': '🎸', 'aller au cours de dessin': '🎨', 'aller manger des tapas': '🍢', 'aller a pied': '🚶',
  'je me leve': '⏰', 'je me douche': '🚿', 'je m habille': '👕', 'je prends le petit dejeuner': '🥣', 'je dejeune': '🍽', 'je dine': '🍲', 'je me couche': '🛏',
  'je vais au college': '🏫', 'je rentre a la maison': '🏠', 'je fais mes devoirs': '📝', 'a sept heures': '🕖', 'le matin': '🌅', 'l apres midi': '🌤', 'le soir': '🌆',
  'les cheveux boucles': '👩‍🦱', 'les cheveux bruns': '👩‍🦰', 'les cheveux raides': '💇', 'les yeux bleus': '👁', 'le fauteuil roulant': '♿', 'etre aveugle': '🦯',
  'la tete de mort': '💀', 'le jour des morts': '💀', 'le pain des morts': '🍞', 'la fleur d oeillet d inde': '🌼', 'le papillon monarque': '🦋', 'le figuier de barbarie cactus': '🌵',
  'la pomme de terre amerique': '🥔', 'la galette de mais': '🫓', 'le feu d artifice': '🎆', 'la saint sylvestre': '🥂', 'les rois mages': '👑', 'noel': '🎄',
  'le coup de foudre': '⚡', 'tomber amoureux': '😍', 'etre amoureux': '😍', 'la lettre d amour': '💌', 'le petit ami': '💑', 'la petite amie la fiancee': '💑', 'le petit ami le fiance': '💑', 'les amants': '💑', 'se marier': '💍',
  'le telephone portable': '📱', 'les reseaux sociaux': '📲', 'l intelligence artificielle': '🤖', 'l assistant vocal': '🗣', 'le traducteur automatique': '🌐', 'la presse en ligne': '📰',
  'la fausse information': '🚫', 'le journal televise': '📺', 'le gros titre': '📰', 'le dessin de presse': '✏️', 'la bande dessinee': '💬', 'la bulle bd': '💬',
  'le rechauffement climatique': '🌡', 'l air pur': '🌬', 'economiser l eau': '💧', 'le conteneur de tri': '♻️', 'les dechets': '🗑', 'couper des arbres': '🪓', 'la foret tropicale': '🌴',
  'l ocean atlantique': '🌊', 'l amerique du sud': '🌎', 'les etats unis': '🇺🇸', 'l union europeenne': '🇪🇺', 'la sierra nevada': '🏔', 'la costa del sol': '🏖', 'la chaine de montagnes': '🏔',
  'les transports en commun': '🚌', 'le carton rouge': '🟥', 'le match nul': '🤝', 'les jeux paralympiques': '🏅', 'le terrain de padel': '🎾', 'le complexe sportif': '🏟',
  'la danseuse de flamenco': '💃', 'le danseur de flamenco': '🕺', 'la robe de flamenca': '👗', 'les claquements de mains': '👏', 'le chant flamenco': '🎤', 'le cajon percussion': '🥁',
  'la jupe a carreaux': '👗', 'les chaussettes rayees': '🧦', 'le maillot de bain': '🩱', 'la blouse d ecolier': '🥼', 'le sac a dos': '🎒', 'la bombe de peinture': '🎨',
  'la fresque murale': '🖼', 'le peintre de fresques': '🎨', 'l art de rue': '🎨', 'la montre molle': '⌚', 'le carreau de faience': '🔷', 'le village blanc': '🏘',
  'la carte d identite espagne': '🪪', 'la carte postale': '💌', 'le carnet de voyage': '📔', 'le journal de bord': '📓', 'l itineraire touristique': '🗺', 'l hotel historique espagne': '🏨',
  'la piscine en plein air': '🏊', 'la banque alimentaire': '🥫', 'l aide humanitaire': '🤲', 'faire un don': '🎁', 'etre benevole': '🙋', 'le travail d equipe': '🤝', 'la journee de travail': '🕘',
  'chercher du travail': '🔎', 'gagner de l argent': '💶', 'la bourse d etudes': '🎓', 'etudier a l etranger': '✈️', 'la formation professionnelle': '🛠', 'les petits chevaux': '🎲', 'le jeu de l oie': '🦢',
  'la potion magique': '🧪', 'il etait une fois': '📖', 'le super pouvoir': '🦸', 'les espaces verts': '🌳', 'la mosquee cathedrale': '🕌', 'les trois cultures': '☪️', 'la reconquete': '⚔️',
  'les peuples autochtones': '🪶', 'le coup d etat': '⚠️', 'la liberte d expression': '🗯', 'la chanson engagee': '🎤', 'serrer dans ses bras': '🤗', 'retrouver des amis': '👫'
};

/** Mots seuls. */
const MOTS: Record<string, string> = {
  ami: '🧑‍🤝‍🧑', amie: '🧑‍🤝‍🧑', amis: '🧑‍🤝‍🧑', amitie: '🤝', amour: '❤️', anniversaire: '🎂', appartement: '🏢', application: '📱', architecte: '📐', arbitre: '🧑‍⚖️', arrivee: '🏁',
  ascenseur: '🛗', autel: '🕯', automne: '🍂', autoportrait: '🖼', avenir: '🔮', aventure: '🧭', avion: '✈️', avocat: '⚖️', axolotl: '🦎', aztecs: '🛕', azteques: '🛕', aigle: '🦅',
  ballon: '⚽', bagages: '🧳', balai: '🧹', banque: '🏦', baskets: '👟', batiment: '🏢', billet: '🎫', bombardement: '💥', bougie: '🕯', bougies: '🕯', bureau: '🗄',
  cacao: '🍫', cadeau: '🎁', cahier: '📓', campagne: '🌾', camping: '⛺', canoe: '🛶', caravelle: '⛵', caricature: '✏️', cartable: '🎒', casquette: '🧢', cathedrale: '⛪', chanson: '🎵',
  chat: '🐱', chateau: '🏰', chef: '👨‍🍳', chemin: '🛤', chemise: '👔', chevalier: '🛡', chien: '🐶', chocolat: '🍫', chomage: '📉', cimetiere: '🪦', climat: '🌦', coeur: '❤️',
  conte: '📖', continent: '🌍', cote: '🏖', cousin: '👦', cousine: '👧', couleurs: '🎨', danse: '💃', danser: '💃', depart: '🚦', desert: '🏜', dessin: '✏️', dessinateur: '✏️', devoirs: '📝',
  dictature: '⛓', diner: '🍲', drapeau: '🚩', dragon: '🐉', ecole: '🏫', college: '🏫', lycee: '🏫', ecran: '🖥', ecrire: '✍️', eleve: '🧑‍🎓', emotions: '😊', equipe: '👥', ete: '☀️',
  examen: '📝', exil: '🧳', famille: '👨‍👩‍👧', fete: '🎉', foire: '🎡', fille: '👧', fils: '👦', flamenco: '💃', fleuve: '🏞', riviere: '🏞', fontaine: '⛲', foret: '🌲', frere: '👦', frontiere: '🛂',
  gare: '🚉', gateau: '🍰', geant: '🗿', graffiti: '🎨', graine: '🌱', guacamole: '🥑', guerre: '⚔️', guitare: '🎸', haricot: '🫘', heros: '🦸', heroine: '🦸‍♀️', hiver: '❄️', horaires: '🕐',
  hotel: '🏨', huile: '🫒', ile: '🏝', immeuble: '🏢', ingenieur: '👷', invention: '💡', inventeur: '💡', jean: '👖', joueur: '⚽', journal: '📰', journaliste: '🎙', laboratoire: '🔬', lac: '🏞',
  langue: '🗣', langues: '🗣', lire: '📖', livre: '📚', loyer: '🏠', lune: '🌙', magasin: '🏬', maillot: '👕', mairie: '🏛', maire: '🏛', maison: '🏠', mais: '🌽', marche: '🛒', mariage: '💒',
  marin: '⚓', match: '⚽', mate: '🧉', medaille: '🏅', medecin: '🧑‍⚕️', medicament: '💊', mer: '🌊', mere: '👩', message: '💬', metier: '🧑‍🔧', profession: '🧑‍🔧', monde: '🌍', montagne: '⛰',
  monument: '🏛', mot: '🔤', mur: '🧱', musee: '🖼', nature: '🌿', navigateur: '🧭', note: '💯', or: '🥇', ordinateur: '💻', oreiller: '🛏', ouragan: '🌀', ouvrier: '👷', palais: '🏰',
  parc: '🌳', parents: '👨‍👩‍👧', passeport: '🛂', patio: '🌺', pays: '🗺', paysage: '🏞', paysan: '👨‍🌾', peintre: '🎨', peindre: '🎨', pere: '👨', personnage: '🎭', photo: '📷', piece: '🪙',
  pierre: '🪨', piment: '🌶', pinata: '🪅', place: '⛲', plage: '🏖', plante: '🪴', planete: '🪐', pollution: '🏭', port: '⚓', poste: '📮', prince: '🤴', princesse: '👸', printemps: '🌸',
  professeur: '👩‍🏫', projet: '📋', pull: '🧶', pyramide: '🔺', quartier: '🏘', quesadilla: '🌮', radio: '📻', raisins: '🍇', raquette: '🎾', recette: '📜', recolte: '🧺', recreation: '🛝',
  route: '🛣', rue: '🛤', ruines: '🏚', rythme: '🥁', salaire: '💶', salle: '🏫', scientifique: '🧑‍🔬', serpent: '🐍', serres: '🏡', skier: '⛷', soeur: '👧', soleil: '☀️', sorciere: '🧙‍♀️',
  sous: '🚢', sport: '🏅', squelette: '💀', stage: '💼', sucre: '🍬', sucre_: '🍬', supporter: '📣', supporters: '📣', survetement: '👟', tableau: '🖼', taco: '🌮', tamal: '🫔', tante: '👩',
  technologie: '⚙️', temple: '🛕', terrasse: '☕', tomate: '🍅', touriste: '📸', tourisme: '🧳', train: '🚆', travail: '💼', travailler: '💼', trousse: '✏️', uniforme: '👔', universite: '🎓',
  usine: '🏭', valise: '🧳', valises: '🧳', vanille: '🌼', velo: '🚲', ville: '🏙', village: '🏘', visa: '🛂', voix: '🗣', volcan: '🌋', voisins: '🏘', voyage: '✈️', voyager: '✈️',
  grand: '🦒', petit: '🐭', timide: '🙈', drole: '😂', sympathique: '😊', joyeux: '😄', calme: '😌', bruyant: '📢', courageux: '🦁', genereux: '🤲', celebre: '⭐', elegant: '🎩', epice: '🌶',
  sucree: '🍬', sale: '🧼', propre: '✨', etrange: '🤔', mysterieux: '🕵️', colore: '🌈', confortable: '🛋', utile: '🛠', ancien: '🏺', jaloux: '😒', jalousie: '😒', rire: '😂', parler: '🗣',
  chanter: '🎤', marcher: '🚶', courir: '🏃', nager: '🏊', gagner: '🏆', perdre: '😞', champion: '🏆', record: '⏱', defi: '🎯', effort: '💪', entrainer: '🏋️', danseuse: '💃',
  apprendre: '🧠', etudier: '📚', enseigner: '👩‍🏫', aider: '🤝', partager: '🤲', recycler: '♻️', proteger: '🛡', cultiver: '🌱', construire: '🏗', inventer: '💡', creer: '🎨', rever: '💭',
  visiter: '📸', sortir: '🚪', reserver: '📅', gouter: '😋', inviter: '💌', celebrer: '🎉', feter: '🎉', traduire: '🌐', repondre: '💬', raconter: '📖', souvenir: '💭', memoire: '🧠',
  liberte: '🕊', paix: '🕊', egalite: '⚖️', droits: '📜', droit: '📜', solidarite: '🤝', greve: '✊', resistance: '✊', lutter: '✊', injustice: '⚖️', censure: '🤐', pouvoir: '👑', royaume: '👑',
  vikings: '⛵', romains: '🏛', mayas: '🛕', incas: '🏔', europeens: '🇪🇺', taines: '🏝', tainos: '🏝', chretiens: '✝️', musulmans: '☪️', juifs: '✡️', alhambra: '🏰', grenade: '🏰',
  andalousie: '💃', europe: '🇪🇺', afrique: '🌍', catrina: '💀', latin: '📜', arabe: '📜', quechua: '🏔', nahuatl: '🌵', grammaire: '📘', matiere: '📚', regles: '📏', erreur: '❌', faute: '❌',
  temoin: '👀', temoignage: '🎙', entretien: '🤝', entreprise: '🏢', employes: '👔', poison: '☠️', maladies: '🤒', handicap: '♿', handisport: '🏅', quinquina: '🌿', progres: '📈',
  emigrant: '🧳', immigre: '🧳', emigrer: '🧳', etranger: '🌐', pelerin: '🥾', pecheur: '🎣', equipage: '⚓', expedition: '🧭', decouverte: '🔭', decouvrir: '🔭', conquete: '⚔️', conquerir: '⚔️',
  musique: '🎵', paroles: '🎤', humour: '😄', ironie: '😏', imagination: '💭', emouvoir: '🥹', admirer: '😍', aimer: '❤️', adore: '😍', deteste: '😖', prefere: '👍', loin: '↔️', pres: '📍',
  gauche: '⬅️', droite: '➡️', droit_: '⬆️', tard: '🌙', tot: '🌅', maintenant: '⏰', avant: '⏪', parfois: '🔁', siecle: '⏳', moment: '🕰', jour: '📅', patrimoine: '🏛', oeuvre: '🖼',
  style: '👗', mode: '👗', ambiance: '🎶', rencontre: '🤝', echange: '🔄', sejour: '🧳', vacances: '🏖', destination: '📍', ski: '⛷', commune: '🏘', communaute: '👥', citoyens: '👥',
  habitants: '👥', association: '🤝', ong: '🤲', cause: '📣', engagement: '✊', benevolat: '🙋', decret: '📜', regime: '⛓', califat: '🌙', reddition: '🏳️', expulsion: '🚪', spoliation: '💰',
  souffrance: '😢', nostalgie: '🥲', regretter: '🥲', ancetres: '👴', grand_pere: '👴', abuelo: '👴', oncle: '👨', diner_: '🍲', cultures: '🌾', champs: '🌾', serre: '🏡',
  periph: '🏙', peripherie: '🏙', colocation: '🏠', cohabiter: '🏠', vivre: '🏡', integrer: '🤝', dialoguer: '💬', bavarder: '💬', critiquer: '🗯', denoncer: '📢', denonciation: '📢',
  sensibiliser: '📣', informer: '📰', nouvelle: '📰', information: 'ℹ️', verifier: '✅', fiable: '✅', officiel: '📜', bilingue: '🗣', locuteur: '🗣', pion: '♟', echecs: '♟', de: '🎲',
  vanille_: '🌼', legende: '📜', sorciere_: '🧙', choc: '💥', adversaire: '🤺', amateur: '📣', tee: '👕', robe: '👗', costume: '🎭', deguisement: '🎭', piano: '🎹', dessiner: '✏️',
  soeur_: '👧', 'grand-pere': '👴', 'grand-mere': '👵', 'tee-shirt': '👕', 'petit-dejeuner': '🥣', 'apres-midi': '🌤', emploi: '🗓', libre: '🛝', amuser: '🥳', promener: '🚶',
  'super-pouvoir': '🦸', 'etats-unis': '🇺🇸', aqueduc: '🌉', offrande: '🕯', papier: '✂️', 'fair-play': '🤝', auberge: '🏨', environnement: '🌍', 'sous-marin': '🤿', 'balai-serpilliere': '🧹',
  sevillanes: '💃', camarade: '🧑‍🤝‍🧑', artisan: '🧑‍🎨', atelier: '🛠', excursion: '🥾', catholiques: '👑', isabelle: '👸', ferdinand: '🤴', indes: '🧭', evenement: '📅', merveille: '✨',
  sauver: '🛟', exemple: '💡', millions: '💰', source: '💧', interdit: '🚫', interdire: '🚫', encourager: '📣', accueillir: '🤗', resister: '✊', unifier: '🧩', traverser: '🌊', debarquer: '⚓',
  cinema: '🎬', film: '🎬', velo_: '🚲', telephone: '📱', smartphone: '📱', internet: '🌐', nuit: '🌙', neige: '❄️', pluie: '🌧', vent: '💨', chaud: '🥵', froid: '🥶', arbre: '🌳', fleur: '🌸'
};

const PALETTE = ['#e74c3c', '#e67e22', '#f1c40f', '#2ecc71', '#1abc9c', '#3498db', '#9b59b6', '#e84393'];

export function picto(fr: string): string | null {
  const n = norm(fr);
  if (PHRASES[n]) return PHRASES[n];
  for (const part of n.split(/ ?, ?/)) if (PHRASES[part.trim()]) return PHRASES[part.trim()];
  const mots = n.split(' ').filter(m => !['le', 'la', 'les', 'l', 'un', 'une', 'des', 'de', 'du', 'd', 'a', 'au', 'aux', 'je', 'j', 'se', 's', 'etre', 'avoir', 'faire', 'aller', 'en', 'et', 'ma', 'mon', 'mes'].includes(m));
  for (const m of mots) {
    if (MOTS[m]) return MOTS[m];
    const sing = m.replace(/(s|x)$/, '');
    if (MOTS[sing]) return MOTS[sing];
  }
  return null;
}

/** Image du mot, ou pastille colorée avec l'initiale espagnole. */
export function pictoHtml(es: string, fr: string, cls = 'picto'): string {
  const p = picto(fr);
  if (p) return `<span class="${cls}" aria-hidden="true">${p}</span>`;
  const lettre = es.replace(/^(el|la|los|las|un|una)\s+/i, '').replace(/^[¡¿]/, '').charAt(0).toUpperCase();
  const coul = PALETTE[[...es].reduce((h, ch) => h + ch.charCodeAt(0), 0) % PALETTE.length];
  return `<span class="${cls} picto-lettre" style="--pc:${coul}" aria-hidden="true">${lettre}</span>`;
}

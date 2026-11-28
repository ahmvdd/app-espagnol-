/**
 * Calendriers de classe : le calendrier de l'Avent (24 cases, décembre)
 * et un calendrier par mois de l'année scolaire (12 cases), chacun sur les fêtes et la culture du mois.
 * Chaque case = une mini-activité de 5 minutes, à glisser en début ou en fin de séance.
 */
export type Tipo = 'palabra' | 'adivinanza' | 'vf' | 'reto' | 'cultura' | 'cancion' | 'dibuja' | 'mimica' | 'quiz' | 'escribe' | 'receta' | 'numeros';

export const TIPOS: Record<Tipo, { es: string; fr: string; coul: string }> = {
  palabra: { es: 'Palabras', fr: 'Vocabulaire', coul: '#2f7de1' },
  adivinanza: { es: 'Adivinanza', fr: 'Devinette', coul: '#8e44ad' },
  vf: { es: '¿Verdadero o falso?', fr: 'Vrai ou faux', coul: '#16a085' },
  reto: { es: 'Reto oral', fr: 'Défi oral', coul: '#e67e22' },
  cultura: { es: 'Cultura', fr: 'Culture', coul: '#c0392b' },
  cancion: { es: 'Trabalenguas', fr: 'Virelangue', coul: '#d35400' },
  dibuja: { es: '¡Dibuja!', fr: 'Dessin dicté', coul: '#27ae60' },
  mimica: { es: 'Mímica', fr: 'Mime', coul: '#e84393' },
  quiz: { es: 'Quiz', fr: 'Quiz', coul: '#2c3e50' },
  escribe: { es: 'Escribe', fr: 'Écriture', coul: '#6c5ce7' },
  receta: { es: 'Gastronomía', fr: 'Gastronomie', coul: '#b9770e' },
  numeros: { es: 'Números', fr: 'Nombres', coul: '#0984e3' }
};

/** Une case : [icône, type, titre (es), lignes à projeter (es), consigne (fr), réponse cachée ?] */
export type Casilla = { ico: string; tipo: Tipo; titulo: string; lineas: string[]; consigna: string; respuesta?: string };
type Brut = [string, Tipo, string, string[], string, string?];
const c = ([ico, tipo, titulo, lineas, consigna, respuesta]: Brut): Casilla => ({ ico, tipo, titulo, lineas, consigna, respuesta });

export type Mes = {
  id: string; num: number; es: string; fr: string; titulo: string; deco: string[];
  /** Dégradé de fond de la scène et couleurs des portes. */
  fond: string; portes: string[]; casillas: Casilla[];
};

const DICIEMBRE: Brut[] = [
  ['🎄', 'palabra', '¡Feliz Navidad!', ['la Navidad = Noël', '¡Feliz Navidad! = Joyeux Noël !', 'el calendario de Adviento = le calendrier de l’Avent'], 'Toute la classe répète « ¡Feliz Navidad! » trois fois : en chuchotant, normalement, puis très fort. Puis : ¿Cuántos días faltan para Navidad?', 'Faltan veinticuatro días.'],
  ['⭐', 'palabra', 'Los colores de la Navidad', ['rojo · verde · dorado', 'plateado · blanco', '«La estrella es dorada.»'], 'Montrer un objet de la classe ou une décoration : les élèves disent sa couleur en espagnol. Attention à l’accord : la estrella dorada, el árbol verde.'],
  ['🔔', 'cancion', 'Trabalenguas navideño', ['Pepe pone papel de plata', 'en el pino de Paula.'], 'Lire lentement ensemble, puis de plus en plus vite. Qui arrive à le dire 3 fois sans se tromper ?'],
  ['🌲', 'adivinanza', '¿Quién soy?', ['Soy verde y vivo en el bosque,', 'pero en diciembre entro en tu casa', 'y me llenan de bolas y de luces.'], 'Lire la devinette, laisser chercher 1 minute. La réponse en espagnol, avec l’article !', 'el árbol de Navidad'],
  ['🎁', 'palabra', 'Bajo el árbol', ['el regalo · los regalos', 'la estrella · las luces', 'la bola · el belén'], 'La prof dit un mot, les élèves le montrent du doigt (dessin au tableau) ou le miment. Puis à l’envers : la prof montre, la classe dit le mot.'],
  ['🏠', 'cultura', 'El belén', ['En España, muchas familias ponen un belén:', 'la Virgen, San José, el niño, los Reyes Magos…', 'En Cataluña, hay una figurita escondida: el caganer.'], 'Lire ensemble. Question : ¿Qué es un belén en francés ? Et toi, chez toi, tu as un sapin, une crèche, les deux, rien ?', 'une crèche'],
  ['🍬', 'receta', 'Los dulces de Navidad', ['el turrón (amande et miel)', 'los polvorones (sablés qui fondent)', 'el mazapán (pâte d’amande)'], 'Chaque élève choisit : «Prefiero el turrón / los polvorones / el mazapán porque…» (es dulce, es blando, es delicioso…). 4e/3e : «Nunca he probado…»'],
  ['🎭', 'mimica', 'Mímica de Navidad', ['abrir un regalo · decorar el árbol', 'cantar villancicos · comer las uvas', 'escribir una carta · hacer un muñeco de nieve'], 'Un élève mime une action, la classe devine en espagnol : «¡Estás abriendo un regalo!» (5e : «¡Abres un regalo!»).'],
  ['🎅', 'vf', '¿Verdadero o falso?', ['«En España, Papá Noel trae', 'los regalos a todos los niños', 'el 25 de diciembre.»'], 'Vote à main levée : verdadero o falso ? Puis la prof révèle et explique.', 'Falso : en España, los Reyes Magos traen los regalos el 6 de enero. Papá Noel llega a algunas casas, cada vez más.'],
  ['🪅', 'cultura', 'Las posadas en México', ['Del 16 al 24 de diciembre, los vecinos van de casa en casa', 'cantando y pidiendo «posada» (un lugar para dormir).', 'Al final, ¡rompen una piñata con forma de estrella!'], 'Lire puis question : ¿Cuántos picos tiene la piñata tradicional ? Indice : comme les jours de la semaine.', 'Siete picos.'],
  ['💭', 'reto', 'Mi Navidad ideal', ['En Navidad me gusta…', 'En Navidad no me gusta…', 'Mi plato favorito es…'], 'Trois volontaires complètent les trois phrases à l’oral. 4e/3e : ajouter «porque…» et «el año pasado…».'],
  ['👑', 'escribe', 'Carta a los Reyes Magos', ['Queridos Reyes Magos:', 'Este año he sido muy bueno/a.', 'Quiero… y también…', '¡Gracias!'], 'Sur une demi-feuille, chacun écrit sa lettre (3 cadeaux, un pour quelqu’un d’autre). On peut les afficher dans la classe.'],
  ['⛄', 'palabra', '¡Qué frío!', ['hace frío · nieva', 'la nieve · el muñeco de nieve', 'la bufanda · los guantes · el gorro'], 'Jeu du « Jacques a dit » d’hiver : «Simón dice: ¡ponte la bufanda!» Les élèves miment.'],
  ['🐫', 'adivinanza', '¿Quiénes son?', ['Son tres, vienen de Oriente,', 'viajan en camello', 'y traen oro, incienso y mirra.'], 'Deviner, puis retrouver les trois prénoms ensemble.', 'Los Reyes Magos: Melchor, Gaspar y Baltasar.'],
  ['🎤', 'reto', 'La cadena de los regalos', ['A: «Para Navidad quiero una bici.»', 'B: «Para Navidad quiero una bici y un libro.»', 'C: «… una bici, un libro y…»'], 'Jeu de mémoire en chaîne : chaque élève répète la liste et ajoute un cadeau. Qui casse la chaîne ?'],
  ['🌙', 'cultura', 'La Nochebuena', ['El 24 de diciembre por la noche', 'las familias cenan juntas.', 'A medianoche, algunas van a la Misa del Gallo.'], 'Lire puis question : ¿Cómo se llama la noche del 24 de diciembre en español ?', 'la Nochebuena'],
  ['🍇', 'quiz', 'Las doce uvas', ['¿Qué comen los españoles en Nochevieja,', 'con las doce campanadas de medianoche?', 'A) 12 churros  B) 12 uvas  C) 12 turrones'], 'Vote A, B ou C avec les doigts. Puis expliquer la tradition (Puerta del Sol à Madrid).', 'B) 12 uvas: una por cada campanada. ¡Dan buena suerte para el año nuevo!'],
  ['🖍', 'dibuja', 'Dictado de dibujo', ['Dibuja un árbol de Navidad.', 'Arriba hay una estrella amarilla.', 'A la izquierda hay tres regalos rojos.', 'A la derecha hay un gato negro.'], 'La prof lit lentement (sans montrer), les élèves dessinent. On compare avec un dessin au tableau.'],
  ['☀️', 'vf', 'Navidad en verano', ['«En Argentina y en Chile,', 'la Navidad es en verano', 'y hace calor.»'], 'Verdadero o falso ? Pourquoi ? (Indice : regarde le globe.)', 'Verdadero: están en el hemisferio sur. Muchas familias cenan al aire libre.'],
  ['🔢', 'numeros', 'La cuenta atrás', ['20, 19, 18, 17…', '… 3, 2, 1, ¡cero!', '¡Feliz Navidad!'], 'Compter à rebours de 20 à 0 en chaîne, un élève après l’autre. Celui qui se trompe recommence au début. 4e/3e : de 100 à 0, de 10 en 10.'],
  ['🦃', 'palabra', 'El menú de Navidad', ['el pavo · el cordero · el marisco', 'la sopa · el turrón', '«En Navidad comemos…»'], 'Tour de table : «En mi casa, en Navidad comemos…». 4e/3e : «El año pasado comimos…».'],
  ['🍀', 'reto', 'Si gano el Gordo…', ['El 22 de diciembre es la lotería de Navidad: «El Gordo».', 'Los niños del colegio de San Ildefonso cantan los números.', 'Si gano la lotería, compro…'], 'Chacun complète «Si gano la lotería, compro… / voy a…». 3e : au conditionnel, «Si ganara, compraría…».'],
  ['💌', 'escribe', 'Una postal', ['¡Feliz Navidad', 'y próspero Año Nuevo!', 'Un abrazo de…'], 'Chacun écrit une petite carte à un ou une camarade tiré au sort (prénom, vœu, signature). Distribution à la fin !'],
  ['🎉', 'quiz', '¡Felices fiestas!', ['la Nochebuena · la Navidad', 'la Nochevieja · los Reyes', '24/12 · 25/12 · 31/12 · 6/1'], 'Relier chaque fête à sa date. Puis chacun formule un vœu pour la classe : «Os deseo…».', 'Nochebuena 24/12 · Navidad 25/12 · Nochevieja 31/12 · Reyes 6/1']
];

const SEPTIEMBRE: Brut[] = [
  ['🎒', 'palabra', 'La vuelta al cole', ['la mochila · el estuche', 'el cuaderno · el bolígrafo', 'el lápiz · la goma'], 'La prof lève un objet, la classe dit le mot. Puis «¿Qué hay en tu estuche?» : «En mi estuche hay…»'],
  ['👋', 'reto', '¡Hola, ¿qué tal?', ['¡Hola! ¿Qué tal?', 'Muy bien / Bien / Regular / Fatal', '¿Y tú?'], 'Chaque élève se lève, salue son voisin et répond avec un geste (pouce en haut, de côté, en bas).'],
  ['🇲🇽', 'cultura', 'El Grito de Independencia', ['El 15 de septiembre por la noche,', 'los mexicanos gritan «¡Viva México!».', 'El 16 es el Día de la Independencia.'], 'Lire puis question : ¿De qué colores es la bandera de México ?', 'verde, blanco y rojo'],
  ['🌎', 'vf', 'Cinco países el mismo día', ['«Guatemala, Honduras, El Salvador,', 'Nicaragua y Costa Rica celebran', 'su independencia el 15 de septiembre.»'], 'Verdadero o falso ? Puis montrer ces pays sur la carte.', 'Verdadero: se independizaron juntos en 1821.'],
  ['📅', 'palabra', 'Los días de la semana', ['lunes · martes · miércoles', 'jueves · viernes', 'sábado · domingo'], 'Réciter ensemble, puis : «Hoy es…», «Mañana es…», «Mi día favorito es… porque…».'],
  ['🧩', 'adivinanza', '¿Qué es?', ['Tiene hojas, pero no es un árbol.', 'Tiene lomo, pero no es un animal.', 'Si lo abres, aprendes.'], 'Deviner en espagnol avec l’article.', 'el libro'],
  ['🗼', 'cultura', 'La Mercè y los castellers', ['En Barcelona, a finales de septiembre,', 'es la fiesta de la Mercè.', 'Los castellers hacen torres humanas.'], 'Montrer une photo de castells si possible. Question : ¿Cuántos pisos puede tener un castell ? (Réponse ouverte, jusqu’à 10 !)'],
  ['🔢', 'numeros', 'Los números del 0 al 20', ['cero, uno, dos, tres…', '… dieciocho, diecinueve, veinte'], 'Jeu du « Buzz » : on compte en chaîne, mais à chaque multiple de 3 on dit «¡olé!» au lieu du nombre.'],
  ['🍂', 'palabra', 'Llega el otoño', ['el otoño · la hoja', 'el viento · la lluvia', '«En otoño llueve y hace viento.»'], 'Le 22 ou 23 septembre commence l’automne. Décrire la météo du jour : «Hoy hace…».'],
  ['🎭', 'mimica', 'Las asignaturas', ['las matemáticas · la música', 'la educación física · el dibujo', 'la historia · el español'], 'Un élève mime une matière, la classe devine. Puis : «Me gusta… / No me gusta…».'],
  ['✏️', 'escribe', 'Mi objetivo del año', ['Este año, quiero…', 'aprender · hablar · mejorar', '«Este año quiero hablar más en clase.»'], 'Chacun écrit son objectif sur un post-it. On les garde pour les relire en juin !'],
  ['🗣', 'cancion', 'Trabalenguas', ['Tres tristes tigres', 'tragaban trigo en un trigal.'], 'Le virelangue le plus célèbre d’Espagne : qui le dit trois fois de suite sans faute ?']
];

const OCTUBRE: Brut[] = [
  ['🇪🇸', 'cultura', 'El 12 de octubre', ['En España es la Fiesta Nacional.', 'En muchos países de América', 'se llama Día de la Hispanidad o Día del Respeto a la Diversidad Cultural.'], 'Lire puis discuter en français : pourquoi cette date ne se fête pas de la même façon des deux côtés de l’Atlantique ? (1492)'],
  ['🌸', 'cultura', 'Las Fiestas del Pilar', ['En Zaragoza, en octubre, miles de personas', 'llevan flores a la Virgen del Pilar.', '¡Forman una montaña de flores!'], 'Question : ¿En qué región está Zaragoza ? (Montrer la carte.)', 'en Aragón'],
  ['🍁', 'palabra', 'Los colores del otoño', ['naranja · marrón · amarillo', 'rojo · dorado', '«Las hojas son naranjas.»'], 'Décrire une image d’automne (ou la vue par la fenêtre) avec 3 couleurs.'],
  ['🌰', 'receta', 'Las castañas asadas', ['En otoño, en la calle se venden castañas asadas.', 'En Cataluña, el 31 de octubre es la castanyada:', 'castañas, boniatos y panellets.'], '«¿Te gustan las castañas?» Sondage à main levée : «A X alumnos les gustan…».'],
  ['🧩', 'adivinanza', '¿Qué es?', ['Me caigo en otoño,', 'soy amarilla o marrón,', 'y hago «cric, crac» bajo tus pies.'], 'Deviner avec l’article.', 'la hoja'],
  ['🔢', 'numeros', 'Los números hasta 100', ['treinta · cuarenta · cincuenta', 'sesenta · setenta · ochenta', 'noventa · cien'], 'La prof écrit un nombre, le premier qui le dit correctement gagne un point pour son équipe.'],
  ['🎃', 'vf', '¿Halloween en España?', ['«Halloween es una fiesta', 'muy antigua en España.»'], 'Verdadero o falso ?', 'Falso: es una fiesta reciente en España. La tradición española es el 1 de noviembre, Todos los Santos.'],
  ['🦇', 'palabra', 'Palabras de miedo', ['el fantasma · la bruja', 'el murciélago · la calabaza', 'el esqueleto · ¡qué miedo!'], 'Jeu du chuchoteur : un mot passe de bouche à oreille au fond de la classe. Arrive-t-il intact ?'],
  ['🎭', 'mimica', '¿Cómo estás?', ['tengo miedo · estoy contento/a', 'estoy cansado/a · estoy enfadado/a', 'estoy nervioso/a'], 'Un élève mime une émotion, la classe demande «¿Tienes miedo?» et il répond «Sí, tengo miedo / No, estoy…».'],
  ['✏️', 'escribe', 'Mi disfraz', ['Para Halloween / el carnaval,', 'me disfrazo de…', 'porque…'], 'Chacun écrit une phrase sur son déguisement idéal, on devine qui a écrit quoi.'],
  ['🗣', 'reto', 'Me gusta el otoño porque…', ['Me gusta el otoño porque…', 'No me gusta el otoño porque…'], 'Débat express : la moitié de la classe défend l’automne, l’autre moitié l’été. Une phrase chacun.'],
  ['🧡', 'cancion', 'Trabalenguas', ['Como poco coco como,', 'poco coco compro.'], 'Lire lentement puis de plus en plus vite.']
];

const NOVIEMBRE: Brut[] = [
  ['💀', 'cultura', 'El Día de Muertos', ['En México, el 1 y el 2 de noviembre,', 'las familias recuerdan a sus muertos con alegría.', 'Ponen una ofrenda con fotos, flores y comida.'], 'Lire puis question : ¿Es una fiesta triste o alegre ?', 'Alegre: se celebra la memoria con música, colores y comida.'],
  ['🌼', 'palabra', 'La ofrenda', ['la flor de cempasúchil (naranja)', 'el pan de muerto · las velas', 'la calavera de azúcar · las fotos'], 'Dessiner une mini-ofrenda au tableau, les élèves placent les mots.'],
  ['🕯', 'cultura', 'Todos los Santos', ['En España, el 1 de noviembre', 'las familias van al cementerio con flores.', 'Se comen buñuelos y huesos de santo.'], 'Question : ¿Qué fiesta francesa se parece ?', 'la Toussaint'],
  ['🎨', 'dibuja', 'Mi calavera', ['Dibuja una calavera.', 'Los ojos son flores.', 'La nariz es un corazón.', 'Escribe tu nombre en la frente.'], 'Dessin dicté : les élèves décorent une calavera comme au Mexique.'],
  ['💃', 'cultura', 'El Día del Flamenco', ['El 16 de noviembre de 2010,', 'la UNESCO declaró el flamenco', 'Patrimonio Cultural Inmaterial de la Humanidad.'], 'Écouter 30 secondes de flamenco, puis frapper les palmas ensemble.'],
  ['🌧', 'palabra', 'El tiempo en noviembre', ['llueve · hace frío · hay niebla', 'el paraguas · el impermeable', '«Hoy llueve, necesito un paraguas.»'], 'Faire la météo du jour comme à la télé, avec des gestes.'],
  ['🧩', 'adivinanza', '¿Qué es?', ['Cuando llueve, me abres;', 'cuando no llueve, me cierras.'], 'Deviner en espagnol.', 'el paraguas'],
  ['✅', 'vf', '¿Verdadero o falso?', ['«En el Día de Muertos,', 'los niños mexicanos se disfrazan', 'de calaveras y de Catrinas.»'], 'Vote, puis montrer une image de la Catrina.', 'Verdadero: la Catrina es una calavera elegante, muy famosa.'],
  ['🔤', 'reto', 'El abecedario', ['a, be, ce, de, e, efe, ge…', '¿Cómo se escribe tu nombre?'], 'Chaque élève épelle son prénom en espagnol, la classe l’écrit en l’air avec le doigt.'],
  ['🎭', 'mimica', 'Los animales', ['el gato · el perro · el caballo', 'la vaca · el pájaro · la serpiente'], 'Un élève mime ou imite le cri, les autres devinent : «¡Es un gato!»'],
  ['✏️', 'escribe', 'Un recuerdo bonito', ['Me acuerdo de…', 'Era…', '¡Qué bonito!'], 'Comme pour le Día de Muertos, chacun écrit un beau souvenir (une personne, un animal, un lieu). 5e : «Me gusta recordar…».'],
  ['🗣', 'cancion', 'Trabalenguas', ['Pablito clavó un clavito.', '¿Qué clavito clavó Pablito?'], 'À dire de plus en plus vite.']
];

const ENERO: Brut[] = [
  ['🥂', 'palabra', '¡Feliz Año Nuevo!', ['el año nuevo · los propósitos', '«Este año voy a…»', 'estudiar más · hacer deporte · leer'], 'Chacun annonce une bonne résolution : «Este año voy a…».'],
  ['👑', 'cultura', 'Los Reyes Magos', ['El 5 de enero por la tarde: la cabalgata.', 'Los niños dejan los zapatos', 'y por la mañana… ¡regalos!'], 'Question : ¿Qué dejan los niños para los camellos ?', 'Agua, paja o comida para los camellos (y a veces turrón para los Reyes).'],
  ['🍩', 'receta', 'El roscón de Reyes', ['Es un bollo con forma de corona.', 'Dentro hay una figurita y un haba.', 'Si te toca el haba… ¡pagas el roscón!'], 'Comparer avec la galette des rois en France : «En Francia… / En España…».'],
  ['❄️', 'palabra', 'El invierno', ['el invierno · la nieve · el hielo', 'nieva · hace mucho frío', 'esquiar · patinar'], 'Pause active : «Simón dice: ¡esquía! ¡patina! ¡tiembla de frío!»'],
  ['🐶', 'cultura', 'San Antón', ['El 17 de enero, en muchos pueblos de España,', 'la gente lleva a sus animales a la iglesia', 'para bendecirlos: perros, gatos, caballos…'], '«¿Tienes un animal? ¿Cómo se llama?» Trois élèves présentent leur animal (ou leur animal rêvé).'],
  ['🧩', 'adivinanza', '¿Quién soy?', ['Soy blanco, tengo nariz de zanahoria', 'y si sale el sol…', '¡me derrito!'], 'Deviner.', 'el muñeco de nieve'],
  ['📆', 'palabra', 'Los meses del año', ['enero · febrero · marzo · abril…', '¿Cuándo es tu cumpleaños?', 'Mi cumpleaños es en…'], 'Les élèves se rangent dans l’ordre de leur anniversaire, uniquement en se parlant en espagnol.'],
  ['✅', 'vf', '¿Verdadero o falso?', ['«En España, los niños', 'vuelven al colegio', 'el 2 de enero.»'], 'Verdadero o falso ?', 'Falso: normalmente vuelven después de Reyes, el 7 o el 8 de enero.'],
  ['🕊', 'cultura', 'El Día de la Paz', ['El 30 de enero, en los colegios de España,', 'es el Día Escolar de la No Violencia y la Paz.', 'Los alumnos hacen palomas de papel.'], 'Chacun complète : «Para mí, la paz es…».'],
  ['🎭', 'mimica', 'La ropa de invierno', ['el abrigo · la bufanda · el gorro', 'los guantes · las botas'], 'Un élève «s’habille» en mime : «Me pongo el abrigo…» La classe devine dans l’ordre.'],
  ['✏️', 'escribe', 'Mi carta de enero', ['Querido/a yo del futuro:', 'En enero de este año…', 'Espero que…'], 'Écrire 3 lignes à soi-même pour la fin de l’année.'],
  ['🗣', 'cancion', 'Trabalenguas', ['El cielo está enladrillado,', '¿quién lo desenladrillará?'], 'Le défi du mois !']
];

const FEBRERO: Brut[] = [
  ['🎭', 'cultura', 'El Carnaval de Cádiz', ['En Cádiz, en febrero, grupos llamados chirigotas', 'cantan canciones muy divertidas', 'sobre la actualidad, ¡disfrazados!'], 'Question : ¿En qué región está Cádiz ?', 'en Andalucía'],
  ['🪅', 'palabra', 'Los disfraces', ['el disfraz · la máscara', 'el pirata · la princesa · el payaso', '«Me disfrazo de…»'], 'Tour de classe : «Me disfrazo de… porque…».'],
  ['🌴', 'cultura', 'Carnaval en América', ['El Carnaval de Barranquilla (Colombia)', 'y el de Oruro (Bolivia)', 'son Patrimonio de la Humanidad.'], 'Montrer la Colombie et la Bolivie sur la carte. Quel continent ?', 'América del Sur'],
  ['💌', 'cultura', 'San Valentín… y la amistad', ['El 14 de febrero en España es San Valentín.', 'En México y otros países es', 'el Día del Amor y la Amistad.'], 'Chacun écrit un compliment anonyme à un camarade tiré au sort : «Eres muy…».'],
  ['😊', 'palabra', 'Los adjetivos', ['simpático/a · generoso/a', 'divertido/a · valiente', 'amable · inteligente'], 'Décrire un ami (sans le nommer) en 2 adjectifs, la classe devine… si c’est quelqu’un de la classe !'],
  ['🧩', 'adivinanza', '¿Qué es?', ['Me pones en la cara,', 'nadie sabe quién eres,', 'en carnaval soy la reina.'], 'Deviner.', 'la máscara'],
  ['💚', 'cultura', 'El Día de Andalucía', ['El 28 de febrero se celebra el Día de Andalucía.', 'Su bandera es verde y blanca.', 'En los colegios se desayuna pan con aceite.'], 'Nommer des villes d’Andalousie : Sevilla, Granada, Málaga, Córdoba…'],
  ['✅', 'vf', '¿Verdadero o falso?', ['«En Tenerife hay uno', 'de los carnavales más grandes', 'del mundo.»'], 'Verdadero o falso ? Où est Tenerife ?', 'Verdadero: Tenerife está en las islas Canarias.'],
  ['🎭', 'mimica', 'Las emociones', ['estoy feliz · estoy triste', 'estoy sorprendido/a · estoy enamorado/a', 'estoy aburrido/a'], 'Derrière un masque imaginaire, un élève joue une émotion, la classe devine.'],
  ['🔢', 'numeros', 'La hora', ['Es la una. Son las dos.', 'Son las tres y media.', 'Son las cuatro menos cuarto.'], 'La prof dessine une horloge, le premier qui dit l’heure juste gagne.'],
  ['✏️', 'escribe', 'Un mensaje de amistad', ['Querido/a amigo/a:', 'Eres…', 'Me gusta cuando…'], 'Écrire un petit message à un ami (dans la classe ou ailleurs).'],
  ['🗣', 'cancion', 'Trabalenguas', ['Erre con erre, cigarro;', 'erre con erre, barril.', 'Rápido ruedan los carros', 'del ferrocarril.'], 'Le défi des R roulés !']
];

const MARZO: Brut[] = [
  ['🔥', 'cultura', 'Las Fallas de Valencia', ['Del 15 al 19 de marzo, en Valencia,', 'hay enormes figuras de cartón: los ninots.', 'La noche del 19… ¡se queman! Es la cremà.'], 'Question : un seul ninot est sauvé chaque année, par vote du public. Comment s’appelle-t-il ?', 'el ninot indultat'],
  ['💥', 'palabra', 'Ruido y fuego', ['el fuego · los petardos', 'la mascletà (fuegos de día)', '¡Qué ruido! · ¡Qué bonito!'], 'Réagir avec des exclamations : la prof montre une image, la classe répond «¡Qué…!».'],
  ['👨‍👧', 'cultura', 'El Día del Padre', ['En España, el Día del Padre', 'es el 19 de marzo,', 'el día de San José.'], 'Comparer : ¿Cuándo es la Fête des pères en Francia ?', 'En Francia, en junio.'],
  ['💜', 'cultura', 'El 8 de marzo', ['Es el Día Internacional de la Mujer.', 'Una mujer importante: Frida Kahlo, pintora mexicana.', 'Otra: Rosalía de Castro, poeta gallega.'], 'Chacun nomme une femme qu’il admire : «Admiro a… porque…».'],
  ['🌷', 'palabra', '¡Llega la primavera!', ['la primavera · la flor · el sol', 'hace buen tiempo', 'florecer · los pájaros cantan'], 'Le 20 ou 21 mars, c’est le printemps : décrire le temps et la nature.'],
  ['🧩', 'adivinanza', '¿Qué es?', ['Soy de cartón y madera,', 'me miran durante días…', 'y una noche ¡me queman!'], 'Deviner (pense à Valencia).', 'una falla / un ninot'],
  ['✅', 'vf', '¿Verdadero o falso?', ['«Las Fallas son Patrimonio', 'Cultural Inmaterial', 'de la UNESCO.»'], 'Vote.', 'Verdadero: desde 2016.'],
  ['🎨', 'dibuja', 'Mi ninot', ['Dibuja un ninot gigante:', 'es un profesor con gafas enormes,', 'lleva una mochila llena de libros', 'y tiene una nariz muy larga.'], 'Dessin dicté rigolo, puis exposition.'],
  ['🎭', 'mimica', 'Las profesiones', ['el bombero · la médica · el cocinero', 'la policía · el pintor'], 'Mime : «¿Eres bombero?» – «¡Sí, soy bombero!»'],
  ['🔢', 'numeros', 'Las fechas', ['el quince de marzo', 'el diecinueve de marzo', '¿Qué fecha es hoy?'], 'Écrire la date du jour en lettres au tableau, en espagnol.'],
  ['✏️', 'escribe', 'Mi fiesta inventada', ['Mi fiesta se llama…', 'Se celebra el…', 'La gente…'], 'Inventer une fête en 3 phrases, comme les Fallas.'],
  ['🗣', 'cancion', 'Trabalenguas', ['Me han dicho que has dicho un dicho', 'que han dicho que he dicho yo.'], 'Le plus difficile de l’année ?']
];

const ABRIL: Brut[] = [
  ['🌹', 'cultura', 'Sant Jordi', ['El 23 de abril, en Cataluña,', 'la gente regala una rosa y un libro.', 'Las calles se llenan de puestos de libros.'], 'Question : quel animal combat saint Georges dans la légende ?', 'el dragón'],
  ['📚', 'cultura', 'El Día del Libro', ['El 23 de abril es el Día Internacional del Libro.', 'Recuerda a Cervantes, autor del Quijote,', 'que murió en abril de 1616.'], 'Chacun recommande un livre : «Te recomiendo… porque es…».'],
  ['⛪', 'cultura', 'La Semana Santa', ['En primavera, en muchas ciudades de España', 'hay procesiones por las calles,', 'con música de tambores y trompetas.'], 'Question : ¿En qué estación del año es la Semana Santa ?', 'en primavera'],
  ['🍞', 'receta', 'Las torrijas', ['pan · leche · huevo · azúcar · canela', 'Se moja el pan en leche, se fríe…', '¡y se come con azúcar!'], 'Retrouver le dessert français qui ressemble (le pain perdu). Remettre les ingrédients dans l’ordre de la recette.'],
  ['💃', 'cultura', 'La Feria de Abril', ['En Sevilla, después de Semana Santa:', 'casetas, farolillos, trajes de flamenca', 'y bailar sevillanas toda la noche.'], 'Taper le rythme des sevillanas en palmas (1-2-3, 1-2-3).'],
  ['🐉', 'adivinanza', '¿Quién soy?', ['Tengo alas, echo fuego,', 'y Sant Jordi me venció.'], 'Deviner.', 'el dragón'],
  ['✅', 'vf', '¿Verdadero o falso?', ['«En Sant Jordi, tradicionalmente,', 'los chicos regalan una rosa', 'y las chicas un libro.»'], 'Vote, puis discuter : est-ce encore le cas ?', 'Verdadero, era la tradición. ¡Hoy todos regalan rosas y libros!'],
  ['🌺', 'palabra', 'Las flores', ['la rosa · el clavel · la margarita', 'el girasol · el tulipán', '«Mi flor favorita es…»'], 'Sondage de la classe : «¿Cuál es tu flor favorita?»'],
  ['🎭', 'mimica', 'Los verbos de la feria', ['bailar · cantar · comer', 'aplaudir · montar a caballo', 'subir a la noria'], 'Mime en chaîne, la classe conjugue : «¡Bailas!» / «¡Está bailando!».'],
  ['🖍', 'dibuja', 'El marcapáginas', ['Dibuja un marcapáginas.', 'Arriba hay una rosa roja.', 'En el centro, escribe tu frase favorita.'], 'Fabriquer un marque-page pour Sant Jordi.'],
  ['✏️', 'escribe', 'Mi libro favorito', ['Mi libro favorito es…', 'Cuenta la historia de…', 'Me gusta porque…'], 'Trois phrases à afficher dans le coin lecture.'],
  ['🗣', 'cancion', 'Trabalenguas', ['Si Pancha plancha con cuatro planchas,', '¿con cuántas planchas plancha Pancha?'], 'Défi : en moins de 5 secondes !']
];

const MAYO: Brut[] = [
  ['💐', 'cultura', 'El Día de la Madre', ['En España, el Día de la Madre', 'es el primer domingo de mayo.', 'En México, siempre el 10 de mayo.'], 'Question : ¿Y en Francia ?', 'En Francia, normalmente el último domingo de mayo.'],
  ['🇲🇽', 'vf', 'El Cinco de Mayo', ['«El 5 de mayo es', 'el Día de la Independencia', 'de México.»'], 'Vote. Piège classique !', 'Falso: recuerda la batalla de Puebla (1862). La Independencia es el 16 de septiembre.'],
  ['🎩', 'cultura', 'San Isidro en Madrid', ['El 15 de mayo, Madrid celebra a su patrón.', 'Los madrileños se visten de chulapos y chulapas', 'y bailan el chotis.'], 'Question : ¿Cuál es la capital de España ?', 'Madrid'],
  ['🌿', 'cultura', 'Los patios de Córdoba', ['En mayo, en Córdoba, los vecinos abren', 'sus patios llenos de flores', 'y hay un concurso del patio más bonito.'], 'Décrire son jardin ou balcon idéal : «En mi patio hay…».'],
  ['☀️', 'palabra', 'Al aire libre', ['ir a la playa · ir al parque', 'montar en bici · hacer un pícnic', '«El fin de semana voy a…»'], 'Chacun raconte son week-end idéal en 2 phrases.'],
  ['🧩', 'adivinanza', '¿Qué es?', ['Tengo pétalos de colores,', 'vivo en primavera', 'y las abejas me visitan.'], 'Deviner.', 'la flor'],
  ['🍦', 'receta', 'Bebidas de verano', ['la horchata (de chufa)', 'el gazpacho (sopa fría)', 'el helado'], '«¿Qué prefieres: horchata, gazpacho o helado?» Sondage.'],
  ['🎭', 'mimica', 'Los deportes', ['nadar · correr · jugar al fútbol', 'jugar al baloncesto · montar en bici'], 'Mime : «¿Juegas al fútbol?» – «¡Sí! / No, nado.»'],
  ['🔢', 'numeros', 'Los precios', ['un euro · cinco euros', '¿Cuánto cuesta?', 'Cuesta dos euros con cincuenta.'], 'Mini-marché : la prof annonce un objet et un prix, un élève répète en écrivant le prix au tableau.'],
  ['💬', 'reto', 'Te quiero porque…', ['Te quiero porque…', 'Gracias por…'], 'Préparer à l’oral un petit message pour un parent ou une personne chère.'],
  ['✏️', 'escribe', 'Una postal de mayo', ['¡Hola desde…!', 'Hace sol y…', '¡Besos!'], 'Écrire une carte postale imaginaire d’une ville espagnole.'],
  ['🗣', 'cancion', 'Trabalenguas', ['Compré pocas copas,', 'pocas copas compré,', 'como compré pocas copas,', 'pocas copas pagué.'], 'À dire sans s’arrêter.']
];

const JUNIO: Brut[] = [
  ['🔥', 'cultura', 'La noche de San Juan', ['La noche del 23 de junio,', 'en las playas de España se encienden hogueras.', 'Algunas personas saltan sobre el fuego… ¡con cuidado!'], 'Question : ¿Qué noche del año es la más corta ?', 'la noche de San Juan, cerca del solsticio de verano'],
  ['☀️', 'cultura', 'El Inti Raymi', ['El 24 de junio, en Cusco (Perú),', 'se celebra la Fiesta del Sol de los incas.', 'Inti significa «sol» en quechua.'], 'Montrer Cusco sur la carte. Quelle langue parle-t-on encore là-bas, à côté de l’espagnol ?', 'el quechua'],
  ['🏖', 'palabra', '¡Llega el verano!', ['el verano · la playa · el mar', 'la piscina · la crema solar', 'las vacaciones'], 'Préparer sa valise en chaîne : «En mi maleta pongo…».'],
  ['🧳', 'reto', 'En verano voy a…', ['En verano voy a…', 'viajar · descansar · leer', 'ver a mi familia'], 'Chacun annonce son projet de vacances (vrai ou rêvé).'],
  ['🧩', 'adivinanza', '¿Qué es?', ['Soy redondo y amarillo,', 'en verano caliento mucho', 'y en la noche me escondo.'], 'Deviner.', 'el sol'],
  ['✅', 'vf', '¿Verdadero o falso?', ['«En España, las vacaciones', 'de verano empiezan', 'a mediados de junio.»'], 'Vote.', 'Verdadero: en muchas regiones, los alumnos terminan hacia el 20 de junio.'],
  ['🎉', 'palabra', 'El fin de curso', ['el fin de curso · las notas', '¡Por fin! · ¡Qué pena!', 'te voy a echar de menos'], 'Réagir avec des exclamations aux annonces de la prof.'],
  ['📸', 'reto', 'Lo mejor del año', ['Lo mejor del año fue…', 'Lo más difícil fue…', 'Aprendí…'], 'Bilan à l’oral : une phrase par élève.'],
  ['🎭', 'mimica', 'Las vacaciones', ['nadar · tomar el sol', 'hacer castillos de arena · bucear', 'comer un helado'], 'Mime des vacances, la classe devine au futur proche : «¡Vas a nadar!»'],
  ['✏️', 'escribe', 'Mi post-it de septiembre', ['En septiembre quería…', 'Ahora…', '¡Lo he conseguido! / Todavía no…'], 'Relire l’objectif écrit en septembre et y répondre.'],
  ['🏆', 'quiz', 'El gran quiz del año', ['¿Cuándo son las Fallas?', '¿Qué se come en Nochevieja?', '¿Qué se regala en Sant Jordi?'], 'Quiz express par équipes sur les fêtes de l’année.', 'En marzo · 12 uvas · una rosa y un libro'],
  ['👋', 'cancion', '¡Hasta luego!', ['¡Adiós! ¡Hasta luego!', '¡Hasta septiembre!', '¡Felices vacaciones!'], 'Dernier rituel : chacun dit au revoir à la classe avec une formule différente.']
];

export const MESES: Mes[] = [
  { id: 'septiembre', num: 9, es: 'septiembre', fr: 'Septembre', titulo: 'El calendario de septiembre', deco: ['🎒', '🍂', '✏️', '📚'], fond: 'linear-gradient(160deg,#ffe8b8,#ffb35c)', portes: ['#e67e22', '#d35400', '#f39c12', '#c0392b'], casillas: SEPTIEMBRE.map(c) },
  { id: 'octubre', num: 10, es: 'octubre', fr: 'Octobre', titulo: 'El calendario de octubre', deco: ['🍁', '🎃', '🌰', '🦇'], fond: 'linear-gradient(160deg,#ffd29a,#b5541c)', portes: ['#8e3b0f', '#d35400', '#6d2e0b', '#b7950b'], casillas: OCTUBRE.map(c) },
  { id: 'noviembre', num: 11, es: 'noviembre', fr: 'Novembre', titulo: 'El calendario de noviembre', deco: ['💀', '🌼', '🕯', '🌧'], fond: 'linear-gradient(160deg,#ffcf6b,#e8590c 55%,#6a1b9a)', portes: ['#6a1b9a', '#e8590c', '#c2185b', '#00897b'], casillas: NOVIEMBRE.map(c) },
  { id: 'diciembre', num: 12, es: 'diciembre', fr: 'Décembre', titulo: 'El calendario de Adviento', deco: ['❄️', '⭐', '🎄', '🎁', '🔔'], fond: 'linear-gradient(170deg,#0b2a5b,#123f86 60%,#1b5e20)', portes: ['#c0392b', '#1e8449', '#b7950b', '#922b21', '#145a32'], casillas: DICIEMBRE.map(c) },
  { id: 'enero', num: 1, es: 'enero', fr: 'Janvier', titulo: 'El calendario de enero', deco: ['👑', '❄️', '⛄', '🐫'], fond: 'linear-gradient(170deg,#dff3ff,#8ec5ff)', portes: ['#1f5fa8', '#7d3c98', '#b7950b', '#2e86c1'], casillas: ENERO.map(c) },
  { id: 'febrero', num: 2, es: 'febrero', fr: 'Février', titulo: 'El calendario de febrero', deco: ['🎭', '🪅', '💌', '🎊'], fond: 'linear-gradient(160deg,#ffd6ec,#a29bfe)', portes: ['#e84393', '#6c5ce7', '#00b894', '#fd79a8'], casillas: FEBRERO.map(c) },
  { id: 'marzo', num: 3, es: 'marzo', fr: 'Mars', titulo: 'El calendario de marzo', deco: ['🔥', '🌷', '🎆', '🌱'], fond: 'linear-gradient(160deg,#fff3c4,#ff8a65)', portes: ['#d84315', '#ef6c00', '#2e7d32', '#ad1457'], casillas: MARZO.map(c) },
  { id: 'abril', num: 4, es: 'abril', fr: 'Avril', titulo: 'El calendario de abril', deco: ['🌹', '📚', '🐉', '💃'], fond: 'linear-gradient(160deg,#fde2e4,#b8e0d2)', portes: ['#c0392b', '#16a085', '#8e44ad', '#d35400'], casillas: ABRIL.map(c) },
  { id: 'mayo', num: 5, es: 'mayo', fr: 'Mai', titulo: 'El calendario de mayo', deco: ['💐', '🌿', '☀️', '🦋'], fond: 'linear-gradient(160deg,#e8ffd8,#ffe082)', portes: ['#2e7d32', '#f57f17', '#c2185b', '#0277bd'], casillas: MAYO.map(c) },
  { id: 'junio', num: 6, es: 'junio', fr: 'Juin', titulo: 'El calendario de junio', deco: ['☀️', '🏖', '🔥', '🌊'], fond: 'linear-gradient(170deg,#87dcff,#ffe29a)', portes: ['#0288d1', '#f9a825', '#e64a19', '#00897b'], casillas: JUNIO.map(c) }
];

/** Mois à ouvrir par défaut : le mois en cours, ou septembre pendant l'été. */
export function moisCourant(d = new Date()): Mes {
  const m = d.getMonth() + 1;
  return MESES.find(x => x.num === m) ?? MESES[0];
}

/** Case du jour : le jour pour l'Avent (1 à 24), sinon le jour d'école réparti sur 12 cases. */
export function caseDuJour(mes: Mes, d = new Date()): number {
  if (d.getMonth() + 1 !== mes.num) return -1;
  const jour = d.getDate();
  if (mes.id === 'diciembre') return jour <= 24 ? jour - 1 : -1;
  return Math.min(mes.casillas.length - 1, Math.floor(((jour - 1) / 31) * mes.casillas.length));
}

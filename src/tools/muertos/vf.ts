import { speak } from '../../lib/speech';
import { applaudissements, beep } from '../../lib/sound';
import { $, $$, esc, shuffle } from '../../lib/ui';
import { petales, secouer } from './commun';

type Rep = 'muertos' | 'halloween' | 'dos';
const AFFIRMATIONS: [string, Rep, string][] = [
  ['Se celebra el 1 y el 2 de noviembre.', 'muertos', 'Le Día de Muertos dure deux jours : le 1er pour les enfants, le 2 pour les adultes.'],
  ['Se celebra el 31 de octubre.', 'halloween', 'Halloween, c’est la veille de la Toussaint : le 31 octobre.'],
  ['Los niños se disfrazan y dicen «¿truco o trato?» para pedir caramelos.', 'halloween', '« Trick or treat » vient d’Halloween, une tradition des pays anglo-saxons.'],
  ['Las familias ponen una ofrenda con fotos de sus seres queridos.', 'muertos', 'L’ofrenda accueille les âmes des personnes qu’on aime.'],
  ['Viene de una antigua fiesta celta llamada Samhain.', 'halloween', 'Halloween vient d’Irlande et de la fête celte de Samhain.'],
  ['La flor de cempasúchil guía a las almas.', 'muertos', 'Sa couleur orange et son parfum montrent le chemin.'],
  ['La calabaza con cara y una vela dentro es su símbolo.', 'halloween', 'La citrouille sculptée (jack-o’-lantern) est le symbole d’Halloween.'],
  ['Es una fiesta alegre para recordar a los muertos con cariño.', 'muertos', 'Ce n’est pas une fête pour avoir peur : on se souvient avec joie, musique et couleurs.'],
  ['Hay calaveras y esqueletos en la decoración.', 'dos', 'Piège ! Les deux fêtes utilisent des crânes et des squelettes, mais pas pour la même raison.'],
  ['Se come pan de muerto y calaveras de azúcar.', 'muertos', 'Ce sont les douceurs typiques du Día de Muertos.'],
  ['Las familias van al cementerio y decoran las tumbas con flores.', 'muertos', 'Au Mexique, on passe parfois la nuit au cimetière, avec bougies et musique.'],
  ['Está en la lista del Patrimonio Cultural Inmaterial de la UNESCO.', 'muertos', 'Les fêtes indigènes dédiées aux morts au Mexique sont inscrites au patrimoine de l’UNESCO depuis 2008.'],
  ['La gente se disfraza para la fiesta.', 'dos', 'Les deux ! Au Mexique, beaucoup se maquillent en Catrina ; à Halloween, on se déguise en monstres.'],
  ['La Catrina, una calavera elegante con sombrero, es un personaje famoso.', 'muertos', 'La Catrina a été dessinée par le graveur mexicain José Guadalupe Posada, il y a plus de cent ans.']
];
const BOUTONS: { id: Rep; label: string; ico: string }[] = [
  { id: 'muertos', label: 'Día de Muertos', ico: '💀' },
  { id: 'halloween', label: 'Halloween', ico: '🎃' },
  { id: 'dos', label: 'Los dos', ico: '🤝' }
];

export function vraiFaux(el: HTMLElement): void {
  let liste = shuffle(AFFIRMATIONS), i = 0, score = 0, repondu: Rep | null = null;

  const render = () => {
    if (i >= liste.length) {
      el.innerHTML = `<div class="dm-act-tete"><h2 lang="es">🎃 ¿Día de Muertos o Halloween?</h2></div>
        <div class="dm-vf-fin"><p class="dm-score">${score} / ${liste.length}</p>
        <p class="dm-bravo" lang="es">${score >= liste.length - 2 ? '¡Eres un experto del Día de Muertos!' : score >= liste.length / 2 ? '¡Muy bien!' : '¡Otra vez, tú puedes!'}</p>
        <button class="btn dm-btn" id="dm-encore">↺ Rejouer</button></div>`;
      applaudissements(score >= liste.length / 2 ? 2.4 : 1);
      petales($('.dm-vf-fin', el), score * 3);
      $('#dm-encore', el).onclick = () => { liste = shuffle(AFFIRMATIONS); i = 0; score = 0; repondu = null; render(); };
      return;
    }
    const [texte, bonne, expl] = liste[i];
    el.innerHTML = `
      <div class="dm-act-tete"><h2 lang="es">🎃 ¿Día de Muertos o Halloween?</h2><p>Lis la phrase : de quelle fête parle-t-on ? Attention, parfois c’est… les deux !</p></div>
      <div class="dm-vf">
        <div class="dm-vf-barre"><span class="pill">${i + 1} / ${liste.length}</span><span class="pill">⭐ ${score}</span></div>
        <div class="dm-vf-carte ${repondu ? (repondu === bonne ? 'juste' : 'faux') : ''}" id="dm-carte">
          <p lang="es">${esc(texte)}</p>
          <button class="btn ghost sm" id="dm-say">🔊</button>
        </div>
        <div class="dm-vf-choix">${BOUTONS.map(b => `<button class="dm-vf-btn dm-vf-${b.id} ${repondu && b.id === bonne ? 'bonne' : ''} ${repondu === b.id && b.id !== bonne ? 'mauvaise' : ''}" data-rep="${b.id}" ${repondu ? 'disabled' : ''}><span>${b.ico}</span>${b.label}</button>`).join('')}</div>
        ${repondu ? `<p class="dm-expl">${repondu === bonne ? '✓' : '✗'} ${esc(expl)}</p><div class="center"><button class="btn dm-btn" id="dm-suivant">Siguiente →</button></div>` : ''}
      </div>`;
    $('#dm-say', el).onclick = () => speak(texte, 'es-MX');
    $$('[data-rep]', el).forEach(b => b.onclick = () => {
      repondu = b.dataset.rep as Rep;
      if (repondu === bonne) { score++; beep(880, 0.15); } else { beep(220, 0.25); }
      render();
      if (repondu !== bonne) secouer($('#dm-carte', el));
    });
    $('#dm-suivant', el)?.addEventListener('click', () => { i++; repondu = null; render(); });
  };
  render();
}

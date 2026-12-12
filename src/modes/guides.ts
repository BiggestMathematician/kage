import type { Mode } from './modes'

type Guide = { steps: string[]; keys: [string[], string][] }

export const GUIDES: Record<Mode, Guide> = {
  blur: {
    steps: [
      'Ouvre un dossier, puis décoche les images que tu ne veux pas montrer.',
      'Lance. Chaque image arrive floutée à 200 %, impossible à reconnaître.',
      'Enlève du flou avec −25 %, ou au curseur pour régler au pour cent près. +25 % le remet si tu es allé trop vite.',
      'Passe à l’image suivante avec la flèche : le flou repart à 200 %.',
    ],
    keys: [[['←', '→'], 'image précédente / suivante'], [['↓', '↑'], '−25 % / +25 %']],
  },
  mask: {
    steps: [
      'Après la sélection, il faut détourer chaque image avant de lancer. Tant qu’une image n’a pas de zone, Lancer reste grisé.',
      'Lasso : garde le clic enfoncé et fais le tour de ce que tu veux cacher. Polygone : clique point par point, puis reclique sur le premier point, fais un double-clic ou appuie sur Entrée.',
      'Tu peux tracer plusieurs zones sur une même image. Annuler retire la dernière, Effacer les retire toutes.',
      'Sur le côté, choisis Remplir (noir par défaut, ou une autre couleur) ou Gommer pour rendre la zone transparente. Ce réglage vaut pour toutes les images.',
      'Pendant le défilement, Révéler montre l’image entière. Elle se cache de nouveau à l’image suivante.',
    ],
    keys: [[['←', '→'], 'image précédente / suivante'], [['Échap'], 'abandonner le tracé'], [['Ctrl/⌘', 'Z'], 'retirer la dernière zone'], [['R'], 'révéler']],
  },
  caricature: {
    steps: [
      'Ouvre un dossier, puis décoche les images que tu ne veux pas montrer.',
      'Lance. Chaque image arrive à 200 % : couleurs en aplats, contours gribouillés, centre de l’image gonflé.',
      'Baisse l’effet avec −25 % ou au curseur. À 0 %, tu retrouves l’image d’origine.',
      'La déformation part du centre de l’image, pas des visages : un sujet placé sur le bord change moins.',
      'À l’image suivante, l’effet repart à 200 %.',
    ],
    keys: [[['←', '→'], 'image précédente / suivante'], [['↓', '↑'], '−25 % / +25 %']],
  },
  zoom: {
    steps: [
      'Ouvre un dossier, puis décoche les images que tu ne veux pas montrer.',
      'Lance. Chaque image est découpée en 10 morceaux égaux, et un seul, tiré au hasard, remplit l’écran : c’est le zoom à 100 %.',
      'Dézoome avec −25 % ou au curseur. Le cadre s’élargit autour du morceau. À 0 %, tu vois l’image entière.',
      'Autre morceau tire un nouveau morceau sur la même image et repart à 100 %.',
      'Le morceau tiré est gardé : si tu reviens sur l’image, c’est le même.',
    ],
    keys: [[['←', '→'], 'image précédente / suivante'], [['↓', '↑'], '−25 % / +25 %']],
  },
}

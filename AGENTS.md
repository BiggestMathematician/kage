# AGENTS.md — règles communes du dépôt Kage

À lire avant toute modification, par les humains comme par leurs agents (Claude, Codex, Cursor…).

## 1. Le design system d'abord

Avant d'écrire du CSS ou un composant, regarde ce qui existe :

- **Tokens** : `src/styles/tokens.css`. Couleurs, polices, damier, courbe d'animation. Jamais de couleur, de police ou d'ombre en dur ailleurs : si un token manque, ajoute-le là.
- **Composants** : `src/components/`, un fichier `.tsx` + un `.module.css` + un `.stories.tsx` par composant.
- **Storybook** : `npm run storybook` (en ligne sur `/kage/storybook/`). Parcours-le avant de créer quoi que ce soit. Si un composant proche existe, étends-le plutôt que d'en créer un second.
- Tout nouveau composant arrive **avec sa story**, dans le même commit.

### Direction artistique

- Papier (`--paper`), encre (`--ink`), un seul accent vermillon (`--accent`) utilisé avec parcimonie.
- Pas de néon, de lueur, de dégradé décoratif, d'ombre portée ni de coins arrondis.
- Étiquettes en `.cap` (mono, capitales, espacées). Chiffres en `--mono`, interface en `--ui`.
- Un kanji par mode (`--jp`, police réduite aux seuls glyphes utilisés, voir `scripts/kanji.py`).
- Icônes : `lucide-react`, `strokeWidth={1.5}`, taille 16 à 18.

## 2. Le code

- Minimal et propre : aucune ligne superflue, pas de dépendance si quelques lignes suffisent.
- Un commentaire tient sur une ligne, et seulement quand le code ne se suffit pas.
- TypeScript strict, `npx tsc` doit passer.
- Rien ne sort de la machine de l'utilisateur : pas d'appel réseau, pas d'analytics, pas de police distante. Chaque session a son id dans l'adresse (`#id`) et vit dans `localStorage` et IndexedDB (`src/lib/sessions.ts`) ; les dossiers sont gardés à part, une seule fois, et partagés entre sessions (`src/lib/folders.ts`).
- Raccourcis clavier : toujours passer par `busy()` (`src/lib/keys.ts`) pour ne pas réagir pendant une saisie ou une modale.

## 3. Les textes

- Français, tutoiement, phrases courtes et concrètes. On dit ce que fait le bouton, point.
- Pas de langage d'IA ou de marketing : pas de « plonge dans », « découvre », « sans effort », « magique », « fluide », « en un clin d'œil », pas d'emoji, pas de superlatifs.
- Les modes d'emploi sont dans `src/modes/guides.ts` : si tu changes un comportement, mets le guide à jour dans le même commit.

### Ajouter un mode

1. Déclare-le dans `MODES` (`src/modes/modes.ts`) : id, kanji, titre, phrase courte.
2. Écris son rendu dans `src/modes/` et sa story dans `Modes.stories.tsx`.
3. Ajoute son mode d'emploi dans `GUIDES` (`src/modes/guides.ts`).
4. Branche-le dans `Viewer.tsx`. Tout réglage qui doit survivre à un rechargement passe par la session (`src/lib/sessions.ts`).
5. Si son kanji est nouveau, régénère la police : `npm i --no-save @fontsource/zen-kaku-gothic-new && python3 scripts/kanji.py 影霞墨拡<nouveau>`.

## 4. Les commits

- Très petits : un changement = un commit.
- Message court, au présent, en anglais (`Add Modal`, `Fix stage height`).
- Jamais de ligne `Co-Authored-By`.

## 5. Avant de pousser

```bash
npx tsc
npm run build
npm run build-storybook
```

Puis vérifie le changement dans le navigateur (`npm run dev`), pas seulement à la compilation. Chaque push sur `main` redéploie l'app et le Storybook sur GitHub Pages.

## 6. Contributeurs

Quand ton travail arrive sur `main`, ton agent t'ajoute dans `CONTRIBUTORS` (`src/contributors.ts`) : nom et lien GitHub, dans un commit à part (`Add <nom> to contributors`). Le footer de l'accueil les affiche. L'auteur du site reste `AUTHOR`, on n'y touche pas.

## 7. En cas de doute

S'il y a une zone d'ombre dans la demande, on pose la question avant de coder.

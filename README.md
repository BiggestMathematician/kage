# 影 Kage

Fait défiler un dossier local d’images en les cachant, puis les dévoile pas à pas.
Tout se passe dans le navigateur : rien n’est envoyé en ligne. Tu peux avoir plusieurs sessions, une par onglet si tu veux ; elles et les dossiers ouverts restent dans ce navigateur jusqu’à ce que tu les supprimes.

- **Flou** — chaque image part à 200 %, −25 % / +25 % ou slider au pas de 1 %.
- **Zone mystère** — détourage au lasso ou au polygone, intérieur rempli (noir par défaut) ou gommé, puis Révéler.
- **Caricature** — aplats, gribouillis à l’encre et formes déformées, de 200 % jusqu’à l’original.

Contribuer : lire [AGENTS.md](AGENTS.md).

Images lues dans l’ordre chronologique (date de modification), désélectionnables avant le lancement.

```bash
npm i
npm run dev          # app
npm run storybook    # composants
```

En ligne : <https://biggestmathematician.github.io/kage/> · composants : `/kage/storybook/`

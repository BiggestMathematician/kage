# 影 Kage

Fait défiler un dossier local d’images en les cachant, puis les dévoile pas à pas.
Tout se passe dans le navigateur : aucun envoi, aucun stockage.

- **Flou** — chaque image part à 200 %, −25 % / +25 % ou slider au pas de 1 %.
- **Zone mystère** — détourage au lasso ou au polygone, intérieur rempli (noir par défaut) ou gommé, puis Révéler.
- **Caricature** — aplats, gribouillis à l’encre et formes déformées, de 200 % jusqu’à l’original.

Images lues dans l’ordre chronologique (date de modification), désélectionnables avant le lancement.

```bash
npm i
npm run dev          # app
npm run storybook    # composants
```

En ligne : <https://biggestmathematician.github.io/kage/> · composants : `/kage/storybook/`

# 影 Kage

Fait défiler un dossier local d’images en les cachant, puis les dévoile pas à pas.
Tout se passe dans le navigateur : rien n’est envoyé en ligne. La session (dossier, sélection, zones) reste dans ce navigateur jusqu’à ce que tu la fermes.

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

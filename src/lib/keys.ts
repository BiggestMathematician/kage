// Ignore les raccourcis quand on tape dans un champ ou qu'une modale est ouverte
export const busy = (e: KeyboardEvent) => e.target instanceof HTMLInputElement || !!document.querySelector('dialog[open]')

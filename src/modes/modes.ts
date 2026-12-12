export type Mode = 'blur' | 'mask' | 'caricature'

export const MODES: { id: Mode; kanji: string; title: string; text: string }[] = [
  { id: 'blur', kanji: '霞', title: 'Flou', text: 'Chaque image part floutée à 200 % et se dévoile par paliers.' },
  { id: 'mask', kanji: '影', title: 'Zone mystère', text: 'Tu détoures une ou plusieurs zones, noircies ou gommées, puis tu révèles.' },
  { id: 'caricature', kanji: '墨', title: 'Caricature', text: 'Aplats et gribouillis à l’encre, formes déformées — à réduire jusqu’à l’original.' },
]

export type Mode = 'blur' | 'mask' | 'caricature' | 'zoom'

export const MODES: { id: Mode; kanji: string; title: string; text: string }[] = [
  { id: 'blur', kanji: '霞', title: 'Flou', text: 'L’image arrive très floue. Tu enlèves le flou par paliers de 25 % ou au curseur.' },
  { id: 'mask', kanji: '影', title: 'Zone mystère', text: 'Tu caches une ou plusieurs zones sur chaque image, puis tu les révèles quand tu veux.' },
  { id: 'caricature', kanji: '墨', title: 'Caricature', text: 'L’image arrive déformée, en aplats et en traits d’encre. Tu baisses l’effet jusqu’à l’original.' },
  { id: 'zoom', kanji: '拡', title: 'Zoom', text: 'Tu ne vois qu’un morceau de l’image, tiré au hasard. Tu dézoomes jusqu’à l’image entière.' },
]

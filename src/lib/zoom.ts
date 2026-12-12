// À terme : nombre de morceaux choisi au début de chaque session, plus une constante
export const TILES = 40

// Grille 8 × 5 dans le sens de l'image (5 × 8 si elle est en hauteur)
export function grid(w: number, h: number) {
  return w >= h ? { cols: 8, rows: 5 } : { cols: 5, rows: 8 }
}

// Cadrage à t = 1 sur le morceau, t = 0 sur l'image entière ; recul géométrique, morceau toujours dans le cadre
export function crop(w: number, h: number, tile: number, t: number) {
  const { cols, rows } = grid(w, h)
  const tw = w / cols, th = h / rows
  const tx = (tile % cols) * tw, ty = Math.floor(tile / cols) * th
  const cw = w * (tw / w) ** t, ch = h * (th / h) ** t
  return { x: (tx * (w - cw)) / (w - tw), y: (ty * (h - ch)) / (h - th), w: cw, h: ch }
}

export function randomTile(not?: number) {
  let n: number
  do n = Math.floor(Math.random() * TILES)
  while (n === not)
  return n
}

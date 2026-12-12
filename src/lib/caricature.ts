import { canvasSize } from './image'

type Prepared = { w: number; h: number; src: Uint8ClampedArray; flat: Uint8ClampedArray; flatter: Uint8ClampedArray; pts: Float32Array; seed: number }

const MAX = 960
const KEEP = 14000
const cache = new WeakMap<HTMLImageElement, Prepared>()

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function pixels(img: CanvasImageSource, w: number, h: number, down = 1) {
  const c = new OffscreenCanvas(w, h)
  const ctx = c.getContext('2d', { willReadFrequently: true })!
  ctx.imageSmoothingQuality = 'high'
  if (down > 1) {
    const t = new OffscreenCanvas(Math.max(1, Math.round(w / down)), Math.max(1, Math.round(h / down)))
    const tx = t.getContext('2d')!
    tx.imageSmoothingQuality = 'high'
    tx.drawImage(img, 0, 0, t.width, t.height)
    ctx.drawImage(t, 0, 0, w, h)
  } else ctx.drawImage(img, 0, 0, w, h)
  return ctx.getImageData(0, 0, w, h).data
}

export function prepare(img: HTMLImageElement): Prepared {
  const hit = cache.get(img)
  if (hit) return hit
  const { w, h } = canvasSize(img, MAX)
  const src = pixels(img, w, h)
  const flat = pixels(img, w, h, 5)
  const flatter = pixels(img, w, h, 10)
  const soft = pixels(img, w, h, 2)
  const g = new Float32Array(w * h)
  for (let i = 0; i < g.length; i++) g[i] = soft[i * 4] * 0.299 + soft[i * 4 + 1] * 0.587 + soft[i * 4 + 2] * 0.114
  const seed = w * 7919 + h
  const rnd = rng(seed)
  const cand: number[] = []
  for (let y = 1; y < h - 1; y++)
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x
      const gx = g[i - w + 1] + 2 * g[i + 1] + g[i + w + 1] - g[i - w - 1] - 2 * g[i - 1] - g[i + w - 1]
      const gy = g[i + w - 1] + 2 * g[i + w] + g[i + w + 1] - g[i - w - 1] - 2 * g[i - w] - g[i - w + 1]
      const m = Math.hypot(gx, gy)
      if (m > 70 && rnd() < 0.6) cand.push(x, y, Math.atan2(gy, gx) + Math.PI / 2, Math.min(1, m / 600) * (0.7 + 0.6 * rnd()))
    }
  const order = Array.from({ length: cand.length / 4 }, (_, i) => i).sort((a, b) => cand[b * 4 + 3] - cand[a * 4 + 3])
  const pts = new Float32Array(Math.min(KEEP, order.length) * 4)
  for (let k = 0; k < pts.length / 4; k++) pts.set(cand.slice(order[k] * 4, order[k] * 4 + 4), k * 4)
  const p = { w, h, src, flat, flatter, pts, seed }
  cache.set(img, p)
  return p
}

function colors(p: Prepared, s: number) {
  const out = new ImageData(p.w, p.h)
  const d = out.data
  const k = Math.min(1, s * 1.6)
  const f = Math.max(0, Math.min(1, s - 1))
  const L = Math.max(3, Math.round(12 - 8 * s))
  const sat = 1 + 0.5 * s
  const lut = new Uint8ClampedArray(256).map((_, v) => (Math.round((v / 255) * (L - 1)) / (L - 1)) * 255)
  for (let j = 0; j < d.length; j += 4) {
    const r = p.flat[j] * (1 - f) + p.flatter[j] * f
    const g = p.flat[j + 1] * (1 - f) + p.flatter[j + 1] * f
    const b = p.flat[j + 2] * (1 - f) + p.flatter[j + 2] * f
    const y = r * 0.299 + g * 0.587 + b * 0.114
    d[j] = p.src[j] * (1 - k) + lut[Math.max(0, Math.min(255, y + (r - y) * sat)) | 0] * k
    d[j + 1] = p.src[j + 1] * (1 - k) + lut[Math.max(0, Math.min(255, y + (g - y) * sat)) | 0] * k
    d[j + 2] = p.src[j + 2] * (1 - k) + lut[Math.max(0, Math.min(255, y + (b - y) * sat)) | 0] * k
    d[j + 3] = p.src[j + 3]
  }
  return out
}

function scribble(ctx: CanvasRenderingContext2D, p: Prepared, s: number) {
  const n = Math.floor((p.pts.length / 4) * Math.min(1, s * 0.6))
  const sf = Math.max(p.w, p.h) / MAX
  const rnd = rng(p.seed)
  const paths = [new Path2D(), new Path2D(), new Path2D()]
  for (let i = 0; i < n; i++) {
    const [x, y, a] = p.pts.subarray(i * 4, i * 4 + 3)
    const r = [rnd(), rnd(), rnd(), rnd(), rnd(), rnd(), rnd()]
    const len = (5 + 12 * r[0]) * sf * (0.5 + 0.8 * s)
    const j = (0.5 + 2.5 * s) * sf
    const c = Math.cos(a) * len * 0.5, si = Math.sin(a) * len * 0.5
    const path = paths[i % 3]
    path.moveTo(x - c + (r[1] - 0.5) * j, y - si + (r[2] - 0.5) * j)
    path.quadraticCurveTo(x + (r[3] - 0.5) * j * 3, y + (r[4] - 0.5) * j * 3, x + c + (r[5] - 0.5) * j, y + si + (r[6] - 0.5) * j)
  }
  ctx.lineCap = 'round'
  paths.forEach((path, b) => {
    ctx.lineWidth = [0.8, 1.4, 2.2][b] * sf * Math.max(1, 0.8 + 0.2 * s)
    ctx.strokeStyle = `rgba(18,16,14,${[0.5, 0.65, 0.8][b]})`
    ctx.stroke(path)
  })
}

function warp(src: ImageData, s: number) {
  const { width: w, height: h, data: px } = src
  const out = new ImageData(w, h)
  const d = out.data
  const a = Math.min(0.6, 0.35 * s), cx = w / 2, cy = h * 0.45, R = Math.hypot(w, h) / 2
  const wob = 0.012 * s * Math.min(w, h), fq = (Math.PI * 5) / h
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const dx = x - cx, dy = y - cy
      const r = Math.hypot(dx, dy) / R
      const k = r < 1 ? 1 - a * (1 - r) ** 2 : 1
      const sx = Math.min(w - 1, Math.max(0, Math.round(cx + dx * k + Math.sin(y * fq) * wob)))
      const sy = Math.min(h - 1, Math.max(0, Math.round(cy + dy * k + Math.cos(x * fq) * wob)))
      const i = (y * w + x) * 4, j = (sy * w + sx) * 4
      d[i] = px[j]; d[i + 1] = px[j + 1]; d[i + 2] = px[j + 2]; d[i + 3] = px[j + 3]
    }
  return out
}

// s = intensité / 100 : 1 vaut l'ancien maximum, 2 le double
export function render(canvas: HTMLCanvasElement, p: Prepared, s: number) {
  if (canvas.width !== p.w) canvas.width = p.w
  if (canvas.height !== p.h) canvas.height = p.h
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!
  if (s <= 0) return ctx.putImageData(new ImageData(new Uint8ClampedArray(p.src), p.w, p.h), 0, 0)
  ctx.putImageData(colors(p, s), 0, 0)
  scribble(ctx, p, s)
  ctx.putImageData(warp(ctx.getImageData(0, 0, p.w, p.h), s), 0, 0)
}

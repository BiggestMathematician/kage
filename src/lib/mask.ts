export type Point = [number, number]
export type Zone = Point[]
export type Fill = { color: string; erase: boolean }

function trace(ctx: CanvasRenderingContext2D, zones: Zone[]) {
  const { width: w, height: h } = ctx.canvas
  ctx.beginPath()
  for (const z of zones) {
    z.forEach(([x, y], i) => (i ? ctx.lineTo(x * w, y * h) : ctx.moveTo(x * w, y * h)))
    ctx.closePath()
  }
}

export function paintMask(ctx: CanvasRenderingContext2D, img: HTMLImageElement, zones: Zone[], fill: Fill) {
  const { width: w, height: h } = ctx.canvas
  ctx.globalCompositeOperation = 'source-over'
  ctx.clearRect(0, 0, w, h)
  ctx.drawImage(img, 0, 0, w, h)
  if (!zones.length) return
  trace(ctx, zones)
  ctx.globalCompositeOperation = fill.erase ? 'destination-out' : 'source-over'
  ctx.fillStyle = fill.color
  ctx.fill()
  ctx.globalCompositeOperation = 'source-over'
}

export function outline(ctx: CanvasRenderingContext2D, zones: Zone[], color: string, width: number, open = false) {
  if (!zones.length) return
  const { width: w, height: h } = ctx.canvas
  if (open) {
    ctx.beginPath()
    zones[0].forEach(([x, y], i) => (i ? ctx.lineTo(x * w, y * h) : ctx.moveTo(x * w, y * h)))
  } else trace(ctx, zones)
  ctx.strokeStyle = color
  ctx.lineWidth = width
  ctx.lineJoin = 'round'
  ctx.stroke()
}

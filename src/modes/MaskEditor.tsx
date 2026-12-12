import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { Fit } from '../components/Fit'
import { canvasSize } from '../lib/image'
import { outline, paintMask, type Fill, type Point, type Zone } from '../lib/mask'

export type Tool = 'lasso' | 'poly'

type Props = { img: HTMLImageElement; zones: Zone[]; fill: Fill; tool: Tool; onAdd: (z: Zone) => void }

const dist = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1])

export function MaskEditor({ img, zones, fill, tool, onAdd }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const drawing = useRef(false)
  const [draft, setDraft] = useState<Zone>([])
  const [hover, setHover] = useState<Point | null>(null)
  const { w, h } = canvasSize(img, 2000)

  const commit = (z: Zone) => {
    if (z.length >= 3) onAdd(z)
    setDraft([])
  }

  useEffect(() => setDraft([]), [img, tool])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDraft([])
      if (e.key === 'Enter') commit(draft)
      if (e.key === 'Backspace') setDraft((d) => d.slice(0, -1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  useEffect(() => {
    const c = ref.current!
    const ctx = c.getContext('2d')!
    const px = w / (c.clientWidth || w)
    paintMask(ctx, img, zones, fill)
    outline(ctx, zones, '#c8392b', 1.5 * px)
    const live = tool === 'poly' && hover && draft.length ? [...draft, hover] : draft
    outline(ctx, [live], '#c8392b', 2 * px, true)
    ctx.fillStyle = '#c8392b'
    if (tool === 'poly') for (const [x, y] of draft) ctx.fillRect(x * w - 3 * px, y * h - 3 * px, 6 * px, 6 * px)
  }, [img, zones, fill, draft, hover, tool, w, h])

  const pt = (e: PointerEvent): Point => {
    const r = ref.current!.getBoundingClientRect()
    const clamp = (v: number) => Math.max(0, Math.min(1, v))
    return [clamp((e.clientX - r.left) / r.width), clamp((e.clientY - r.top) / r.height)]
  }

  const down = (e: PointerEvent) => {
    const p = pt(e)
    if (tool === 'lasso') {
      e.currentTarget.setPointerCapture(e.pointerId)
      drawing.current = true
      return setDraft([p])
    }
    if (draft.length >= 3 && dist(p, draft[0]) < 0.015) commit(draft)
    else setDraft([...draft, p])
  }

  const move = (e: PointerEvent) => {
    const p = pt(e)
    if (tool === 'poly') return setHover(p)
    if (drawing.current && dist(p, draft[draft.length - 1]) > 0.003) setDraft([...draft, p])
  }

  const up = () => {
    if (tool !== 'lasso' || !drawing.current) return
    drawing.current = false
    commit(draft)
  }

  return (
    <Fit w={w} h={h}>
      {(size) => (
        <canvas
          ref={ref}
          width={w}
          height={h}
          style={{ ...size, cursor: 'crosshair', touchAction: 'none' }}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerLeave={() => setHover(null)}
          onDoubleClick={() => tool === 'poly' && commit(draft)}
        />
      )}
    </Fit>
  )
}

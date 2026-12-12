import { useEffect, useReducer, useRef, useState, type PointerEvent } from 'react'
import { Fit } from '../components/Fit'
import { canvasSize } from '../lib/image'
import { busy } from '../lib/keys'
import { draftKey } from '../lib/sessions'
import { outline, paintMask, type Fill, type Point, type Zone } from '../lib/mask'

export type Tool = 'lasso' | 'poly'

type Props = { id: string; img: HTMLImageElement; zones: Zone[]; fill: Fill; tool: Tool; onAdd: (z: Zone) => void }

const dist = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1])

export function MaskEditor({ id, img, zones, fill, tool, onAdd }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const drawing = useRef(false)
  const draft = useRef<Zone>([])
  const [tick, redraw] = useReducer((x: number) => x + 1, 0)
  const [hover, setHover] = useState<Point | null>(null)
  const { w, h } = canvasSize(img, 2000)

  const setDraft = (z: Zone) => {
    draft.current = z
    if (tool === 'poly') localStorage.setItem(draftKey(), JSON.stringify({ id, z }))
    redraw()
  }

  const commit = () => {
    if (draft.current.length >= 3) onAdd(draft.current)
    setDraft([])
  }

  // Un polygone commencé survit au rechargement
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(draftKey()) ?? 'null')
    setDraft(tool === 'poly' && saved?.id === id ? saved.z : [])
  }, [id, tool])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (busy(e)) return
      if (e.key === 'Escape') setDraft([])
      if (e.key === 'Enter') commit()
      if (e.key === 'Backspace') setDraft(draft.current.slice(0, -1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  useEffect(() => {
    const c = ref.current!
    const ctx = c.getContext('2d')!
    const px = Math.max(1, w / 600)
    paintMask(ctx, img, zones, fill)
    outline(ctx, zones, '#c8392b', 1.5 * px)
    const d = draft.current
    const live = tool === 'poly' && hover && d.length ? [...d, hover] : d
    outline(ctx, [live], '#c8392b', 2 * px, true)
    ctx.fillStyle = '#c8392b'
    if (tool === 'poly') for (const [x, y] of d) ctx.fillRect(x * w - 3 * px, y * h - 3 * px, 6 * px, 6 * px)
  }, [img, zones, fill, tick, hover, tool, w, h])

  const pt = (e: PointerEvent): Point | null => {
    const r = ref.current!.getBoundingClientRect()
    if (!r.width || !r.height) return null
    const clamp = (v: number) => Math.round(Math.max(0, Math.min(1, v)) * 1e4) / 1e4
    return [clamp((e.clientX - r.left) / r.width), clamp((e.clientY - r.top) / r.height)]
  }

  const down = (e: PointerEvent) => {
    const p = pt(e)
    if (!p) return
    if (tool === 'lasso') {
      e.currentTarget.setPointerCapture(e.pointerId)
      drawing.current = true
      return setDraft([p])
    }
    const d = draft.current
    if (d.length >= 3 && dist(p, d[0]) < 0.015) commit()
    else setDraft([...d, p])
  }

  const move = (e: PointerEvent) => {
    const p = pt(e)
    if (!p) return
    if (tool === 'poly') return setHover(p)
    const d = draft.current
    if (drawing.current && dist(p, d[d.length - 1]) > 0.003) setDraft([...d, p])
  }

  const up = () => {
    if (tool !== 'lasso' || !drawing.current) return
    drawing.current = false
    commit()
  }

  return (
    <Fit w={w} h={h}>
      {(size) => (
        <canvas
          ref={ref}
          width={w}
          height={h}
          style={{ ...size, background: 'var(--checker)', cursor: 'crosshair', touchAction: 'none' }}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerLeave={() => setHover(null)}
          onDoubleClick={() => tool === 'poly' && commit()}
        />
      )}
    </Fit>
  )
}

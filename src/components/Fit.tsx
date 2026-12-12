import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

type Size = { width: number; height: number }
type Props = { w: number; h: number; children: (s: Size) => ReactNode }

export function Fit({ w, h, children }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [box, setBox] = useState<Size>({ width: 0, height: 0 })
  useLayoutEffect(() => {
    const ro = new ResizeObserver(([e]) => setBox({ width: e.contentRect.width, height: e.contentRect.height }))
    ro.observe(ref.current!)
    return () => ro.disconnect()
  }, [])
  const k = Math.min(box.width / w, box.height / h) || 0
  return (
    <div ref={ref} style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
      {children({ width: Math.floor(w * k), height: Math.floor(h * k) })}
    </div>
  )
}

import { useEffect, useMemo, useRef } from 'react'
import { Fit } from '../components/Fit'
import { prepare, render } from '../lib/caricature'

export function CaricatureView({ img, amount }: { img: HTMLImageElement; amount: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const p = useMemo(() => prepare(img), [img])
  useEffect(() => {
    const id = requestAnimationFrame(() => render(ref.current!, p, amount / 100))
    return () => cancelAnimationFrame(id)
  }, [p, amount])
  return <Fit w={p.w} h={p.h}>{(size) => <canvas ref={ref} style={size} />}</Fit>
}

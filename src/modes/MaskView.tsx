import { useEffect, useRef } from 'react'
import { Fit } from '../components/Fit'
import { canvasSize } from '../lib/image'
import { paintMask, type Fill, type Zone } from '../lib/mask'

type Props = { img: HTMLImageElement; zones: Zone[]; fill: Fill; reveal?: boolean }

export function MaskView({ img, zones, fill, reveal }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const { w, h } = canvasSize(img, 2000)
  useEffect(() => {
    paintMask(ref.current!.getContext('2d')!, img, reveal ? [] : zones, fill)
  }, [img, zones, fill, reveal])
  return <Fit w={w} h={h}>{(size) => <canvas ref={ref} width={w} height={h} style={{ ...size, background: 'var(--checker)' }} />}</Fit>
}

import { Fit } from '../components/Fit'
import { dims } from '../lib/image'
import { crop } from '../lib/zoom'
import s from './View.module.css'

type Props = { img: HTMLImageElement; amount: number; tile: number }

export function ZoomView({ img, amount, tile }: Props) {
  const { w, h } = dims(img)
  const r = crop(w, h, tile, amount / 100)
  return (
    <Fit w={r.w} h={r.h}>
      {({ width, height }) => {
        if (!width) return null
        const k = width / r.w
        return (
          <div className={`${s.clip} ${s.zoom}`} style={{ width, height }}>
            <img src={img.src} alt="" style={{ left: -r.x * k, top: -r.y * k, width: w * k, height: h * k }} />
          </div>
        )
      }}
    </Fit>
  )
}

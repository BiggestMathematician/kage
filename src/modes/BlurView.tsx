import { Fit } from '../components/Fit'
import { dims } from '../lib/image'
import s from './View.module.css'

export function BlurView({ img, amount }: { img: HTMLImageElement; amount: number }) {
  const { w, h } = dims(img)
  return (
    <Fit w={w} h={h}>
      {({ width, height }) => {
        const m = Math.min(width, height)
        const r = (amount / 100) * 0.04 * m
        return (
          <div className={s.clip} style={{ width, height }}>
            <img src={img.src} alt="" style={{ filter: `blur(${r * 1.5}px)`, transform: `scale(${1 + (6 * r) / m})` }} />
            <img src={img.src} alt="" style={{ filter: `blur(${r}px)` }} />
          </div>
        )
      }}
    </Fit>
  )
}

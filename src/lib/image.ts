import { useEffect, useState } from 'react'

const cache = new Map<string, Promise<HTMLImageElement>>()

export function loadImage(url: string) {
  let p = cache.get(url)
  if (!p) {
    p = new Promise((res, rej) => {
      const img = new Image()
      img.onload = () => res(img)
      img.onerror = rej
      img.src = url
    })
    cache.set(url, p)
  }
  return p
}

export function useImage(url?: string) {
  const [img, setImg] = useState<HTMLImageElement | null>(null)
  useEffect(() => {
    let live = true
    setImg(null)
    if (url) loadImage(url).then((i) => live && setImg(i), () => {})
    return () => { live = false }
  }, [url])
  return img
}

export const dims = (img: HTMLImageElement) => ({ w: img.naturalWidth || 1024, h: img.naturalHeight || 1024 })

export function canvasSize(img: HTMLImageElement, max: number) {
  const { w, h } = dims(img)
  const k = Math.min(1, max / Math.max(w, h))
  return { w: Math.round(w * k), h: Math.round(h * k) }
}

import { useEffect, useState } from 'react'

let exitedAt = 0
document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement) exitedAt = Date.now()
})

// Échap sert d'abord à quitter le plein écran : on ne l'utilise pas pour autre chose juste après
export const leavingFullscreen = () => !!document.fullscreenElement || Date.now() - exitedAt < 500

export const toggleFullscreen = () =>
  (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {})

export function useFullscreen() {
  const [on, setOn] = useState(!!document.fullscreenElement)
  useEffect(() => {
    const sync = () => setOn(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', sync)
    return () => document.removeEventListener('fullscreenchange', sync)
  }, [])
  return on
}

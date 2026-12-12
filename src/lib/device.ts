const KEY = 'kage:device-notice'
let seen = false

// Ni souris ni pavé tactile : téléphone ou tablette
const touchOnly = () => !matchMedia('(any-pointer: fine)').matches

// Une seule fois par visite, sauf si l'utilisateur l'a désactivée
export function takeDeviceNotice() {
  const show = !seen && touchOnly() && localStorage.getItem(KEY) !== 'off'
  seen = true
  return show
}

export const muteDeviceNotice = () => localStorage.setItem(KEY, 'off')

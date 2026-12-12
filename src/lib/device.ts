const KEY = 'kage:device-notice'

// Ni souris ni pavé tactile : téléphone ou tablette, une fois par visite sauf si désactivé
let show = !matchMedia('(any-pointer: fine)').matches && localStorage.getItem(KEY) !== 'off'

export const deviceNotice = () => show

export function closeDeviceNotice(mute: boolean) {
  show = false
  if (mute) localStorage.setItem(KEY, 'off')
}

import type { Item } from './files'
import type { Fill, Zone } from './mask'
import type { Mode } from '../modes/modes'

export type Phase = 'home' | 'select' | 'prep' | 'view'

export type Session = {
  folder: string
  items: Omit<Item, 'url'>[]
  mode: Mode
  off: string[]
  broken: string[]
  zones: Record<string, Zone[]>
  fill: Fill
  phase: Exclude<Phase, 'home'>
  at: number
}

const KEY = 'kage:session'

export function readSession(): Session | null {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? 'null')
  } catch {
    return null
  }
}

export function writeSession(s: Session) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s))
  } catch {
    // quota dépassé : on garde la session en mémoire
  }
}

export const clearSession = () => localStorage.removeItem(KEY)

import type { Tool } from '../modes/MaskEditor'
import type { Mode } from '../modes/modes'
import type { Item } from './files'
import { clearAll, getFiles, getMeta, putMeta } from './idb'
import type { Fill, Zone } from './mask'

export type Phase = 'home' | 'select' | 'prep' | 'view'

export type Session = {
  folder: string
  items: Omit<Item, 'url'>[]
  mode: Mode
  off: string[]
  broken: string[]
  zones: Record<string, Zone[]>
  tiles?: Record<string, number>
  fill: Fill
  screen: Phase
  phase: Exclude<Phase, 'home'>
  at: number
  amount: number
  reveal: boolean
  tool: Tool
  savedAt?: number
}

const KEY = 'kage:session'
export const DRAFT = 'kage:draft'

let pending: Session | null = null
let timer = 0

function local(): Session | null {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? 'null')
  } catch {
    return null
  }
}

// Copie durable dans IndexedDB, regroupée pour ne pas écrire à chaque pixel de curseur
export function flush() {
  clearTimeout(timer)
  if (pending) putMeta('session', pending).catch(() => {})
  pending = null
}

export function saveSession(s: Session) {
  pending = { ...s, savedAt: Date.now() }
  try {
    localStorage.setItem(KEY, JSON.stringify(pending))
  } catch {
    // quota dépassé : IndexedDB prend le relais
  }
  clearTimeout(timer)
  timer = window.setTimeout(flush, 250)
}

export async function clearSession() {
  clearTimeout(timer)
  pending = null
  localStorage.removeItem(KEY)
  localStorage.removeItem(DRAFT)
  await clearAll().catch(() => {})
}

export async function restore(): Promise<{ session: Session; items: Item[] } | null> {
  const a = local()
  const b = await getMeta<Session>('session').catch(() => undefined)
  const session = (b?.savedAt ?? 0) > (a?.savedAt ?? 0) ? b! : a
  if (!session?.items?.length) return null
  const blobs = await getFiles(session.items.map((i) => i.id)).catch(() => [])
  const items = session.items.flatMap((m, k) => (blobs[k] ? [{ ...m, url: URL.createObjectURL(blobs[k]) }] : []))
  return items.length ? { session, items } : null
}

addEventListener('pagehide', flush)
document.addEventListener('visibilitychange', () => document.hidden && flush())

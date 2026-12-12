import type { Tool } from '../modes/MaskEditor'
import type { Mode } from '../modes/modes'
import type { Item } from './files'
import { del, get, getAll, getFiles, put } from './idb'
import type { Fill, Zone } from './mask'

export type Phase = 'select' | 'prep' | 'view'

export type Folder = { id: string; name: string; items: Omit<Item, 'url'>[]; bytes: number; savedAt: number }

export type Session = {
  id: string
  folder: string
  mode: Mode
  off: string[]
  broken: string[]
  zones: Record<string, Zone[]>
  tiles: Record<string, number>
  fill: Fill
  phase: Phase
  at: number
  amount: number
  reveal: boolean
  tool: Tool
  savedAt: number
}

export type Opened = { session: Session; folder: Folder; items: Item[] }

const PREFIX = 'kage:s:'
const NAME = 'kage:n:'
const pending = new Map<string, Session>()
let timer = 0

export const uid = () => crypto.randomUUID().slice(0, 8)
// Brouillon de polygone propre à la session ouverte dans cet onglet
export const draftKey = () => `kage:draft:${location.hash.slice(1)}`

const parse = <T>(raw: string | null): T | null => {
  try {
    return JSON.parse(raw ?? 'null')
  } catch {
    return null
  }
}

const newest = <T extends { savedAt?: number }>(a?: T | null, b?: T | null) => ((b?.savedAt ?? 0) > (a?.savedAt ?? 0) ? b : a)

// Copie durable dans IndexedDB, regroupée pour ne pas écrire à chaque pixel de curseur
export function flush() {
  clearTimeout(timer)
  pending.forEach((s, id) => put('sessions', id, s).catch(() => {}))
  pending.clear()
}

export function saveSession(s: Omit<Session, 'savedAt'>) {
  const next = { ...s, savedAt: Date.now() }
  pending.set(s.id, next)
  try {
    localStorage.setItem(PREFIX + s.id, JSON.stringify(next))
  } catch {
    // quota dépassé : IndexedDB prend le relais
  }
  clearTimeout(timer)
  timer = window.setTimeout(flush, 250)
}

export function newSession(folder: string, mode: Mode) {
  const id = uid()
  saveSession({
    id, folder, mode, off: [], broken: [], zones: {}, tiles: {}, fill: { color: '#151517', erase: false },
    phase: 'select', at: 0, amount: 200, reveal: false, tool: 'lasso',
  })
  flush()
  return id
}

// Sessions de tous les onglets : la copie la plus récente l'emporte
export async function listSessions() {
  const all = new Map((await getAll<Session>('sessions').catch(() => [])).map((s) => [s.id, s]))
  for (const k of Object.keys(localStorage).filter((k) => k.startsWith(PREFIX))) {
    const s = parse<Session>(localStorage.getItem(k))
    if (s) all.set(s.id, newest(all.get(s.id), s)!)
  }
  return [...all.values()].sort((a, b) => b.savedAt - a.savedAt)
}

export async function loadSession(id: string): Promise<Opened | null> {
  const session = newest(await get<Session>('sessions', id).catch(() => undefined), parse<Session>(localStorage.getItem(PREFIX + id)))
  const folder = session && (await get<Folder>('folders', session.folder).catch(() => undefined))
  if (!session || !folder) return null
  const blobs = await getFiles(folder.items.map((i) => i.id)).catch(() => [])
  const items = folder.items.flatMap((m, k) => (blobs[k] ? [{ ...m, url: URL.createObjectURL(blobs[k]) }] : []))
  return { session, folder, items }
}

// Le nom vit à part : un onglet qui sauvegarde sa session ne l'écrase pas
export const sessionName = (id: string) => localStorage.getItem(NAME + id) ?? ''

export function renameSession(id: string, name: string) {
  if (name.trim()) localStorage.setItem(NAME + id, name.trim())
  else localStorage.removeItem(NAME + id)
}

export async function deleteSession(id: string) {
  pending.delete(id)
  localStorage.removeItem(NAME + id)
  localStorage.removeItem(PREFIX + id)
  localStorage.removeItem(`kage:draft:${id}`)
  await del('sessions', [id]).catch(() => {})
}

type Old = Omit<Session, 'id' | 'folder'> & { folder: string; items: Folder['items']; screen?: string }

// Ancien format : une seule session sous kage:session, images dans le même magasin
export async function migrate() {
  const old = newest(await get<Old>('meta', 'session').catch(() => undefined), parse<Old>(localStorage.getItem('kage:session')))
  if (old?.items?.length) {
    const { folder: name, items, screen: _, ...rest } = old
    const blobs = await getFiles(items.map((i) => i.id)).catch(() => [])
    const folder: Folder = { id: uid(), name, items, bytes: blobs.reduce((n, b) => n + (b?.size ?? 0), 0), savedAt: old.savedAt ?? Date.now() }
    await put('folders', folder.id, folder)
    saveSession({ ...rest, tiles: rest.tiles ?? {}, id: uid(), folder: folder.id })
    flush()
  }
  localStorage.removeItem('kage:session')
  localStorage.removeItem('kage:draft')
  await del('meta', ['session']).catch(() => {})
}

addEventListener('pagehide', flush)
document.addEventListener('visibilitychange', () => document.hidden && flush())

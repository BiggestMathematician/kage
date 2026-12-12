import { sortImages, toMeta } from './files'
import { del, getAll, put, putFiles } from './idb'
import { deleteSession, uid, type Folder, type Session } from './sessions'

export const listFolders = () => getAll<Folder>('folders').catch(() => [] as Folder[])

export const weight = (files: File[]) => files.reduce((n, f) => n + f.size, 0)

// Place restante dans ce navigateur, en octets
export async function room() {
  const e = await navigator.storage?.estimate?.().catch(() => undefined)
  return e?.quota ? e.quota - (e.usage ?? 0) : Infinity
}

// Un dossier déjà gardé, même nom et mêmes images, n'est pas recopié
export async function addFolder(files: File[], name: string) {
  const picked = sortImages(files)
  const items = picked.map(toMeta)
  const sig = items.map((i) => i.id).join('\n')
  const same = (await listFolders()).find((f) => f.name === name && f.items.map((i) => i.id).join('\n') === sig)
  if (same) return same
  navigator.storage?.persist?.().catch(() => {})
  await putFiles(picked.map((f, k) => [items[k].id, f]))
  const folder: Folder = { id: uid(), name, items, bytes: weight(picked), savedAt: Date.now() }
  await put('folders', folder.id, folder)
  return folder
}

// Retire le dossier, ses sessions et les images qu'aucun autre dossier n'utilise
export async function deleteFolder(id: string, sessions: Session[]) {
  const all = await listFolders()
  const kept = new Set(all.filter((f) => f.id !== id).flatMap((f) => f.items.map((i) => i.id)))
  const gone = all.find((f) => f.id === id)?.items.map((i) => i.id).filter((i) => !kept.has(i)) ?? []
  await Promise.all(sessions.filter((s) => s.folder === id).map((s) => deleteSession(s.id)))
  await del('files', gone)
  await del('folders', [id])
}

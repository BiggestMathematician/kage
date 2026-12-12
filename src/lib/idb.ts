type Store = 'files' | 'folders' | 'sessions' | 'meta'

let db: Promise<IDBDatabase> | undefined

const open = () =>
  (db ??= new Promise((res, rej) => {
    const r = indexedDB.open('kage', 3)
    r.onupgradeneeded = () => {
      for (const s of ['files', 'folders', 'sessions']) if (!r.result.objectStoreNames.contains(s)) r.result.createObjectStore(s)
    }
    r.onsuccess = () => res(r.result)
    r.onerror = () => rej(r.error)
  }))

// strict : la transaction n'est confirmée qu'une fois écrite sur le disque
const tx = async (store: Store, mode: IDBTransactionMode = 'readonly') =>
  (await open()).transaction(store, mode, { durability: 'strict' })

const done = (t: IDBTransaction) =>
  new Promise<void>((res, rej) => {
    t.oncomplete = () => res()
    t.onerror = t.onabort = () => rej(t.error)
  })

export async function get<T>(store: Store, key: string) {
  const r = (await tx(store)).objectStore(store).get(key)
  await done(r.transaction!)
  return r.result as T | undefined
}

export async function getAll<T>(store: Store) {
  const r = (await tx(store)).objectStore(store).getAll()
  await done(r.transaction!)
  return r.result as T[]
}

export async function put(store: Store, key: string, value: unknown) {
  const t = await tx(store, 'readwrite')
  t.objectStore(store).put(value, key)
  return done(t)
}

export async function del(store: Store, keys: string[]) {
  const t = await tx(store, 'readwrite')
  keys.forEach((k) => t.objectStore(store).delete(k))
  return done(t)
}

export async function putFiles(files: [string, Blob][]) {
  const t = await tx('files', 'readwrite')
  files.forEach(([k, b]) => t.objectStore('files').put(b, k))
  return done(t)
}

export async function getFiles(keys: string[]) {
  const s = (await tx('files')).objectStore('files')
  const reqs = keys.map((k) => s.get(k))
  await done(s.transaction)
  return reqs.map((r) => r.result as Blob | undefined)
}

export const getMeta = <T>(key: string) => get<T>('meta', key)
export const putMeta = (key: string, value: unknown) => put('meta', key, value)
export const clearAll = () => Promise.resolve()

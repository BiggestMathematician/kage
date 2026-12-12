let db: Promise<IDBDatabase> | undefined

const open = () =>
  (db ??= new Promise((res, rej) => {
    const r = indexedDB.open('kage', 1)
    r.onupgradeneeded = () => r.result.createObjectStore('files')
    r.onsuccess = () => res(r.result)
    r.onerror = () => rej(r.error)
  }))

const done = (t: IDBTransaction) =>
  new Promise<void>((res, rej) => {
    t.oncomplete = () => res()
    t.onerror = t.onabort = () => rej(t.error)
  })

export async function putFiles(files: [string, Blob][]) {
  const t = (await open()).transaction('files', 'readwrite')
  const s = t.objectStore('files')
  s.clear()
  files.forEach(([k, b]) => s.put(b, k))
  return done(t)
}

export async function getFiles(keys: string[]) {
  const t = (await open()).transaction('files')
  const s = t.objectStore('files')
  const reqs = keys.map((k) => s.get(k))
  await done(t)
  return reqs.map((r) => r.result as Blob | undefined)
}

export async function clearFiles() {
  const t = (await open()).transaction('files', 'readwrite')
  t.objectStore('files').clear()
  return done(t)
}

import { useEffect, useRef, useState } from 'react'
import { App } from './App'
import { sortImages } from './lib/files'
import { addFolder, deleteFolder, listFolders, room, weight } from './lib/folders'
import { deleteSession, listSessions, loadSession, newSession, renameSession, type Folder, type Opened, type Session } from './lib/sessions'
import type { Mode } from './modes/modes'
import { Home, type Ask } from './screens/Home'

const MODE = 'kage:mode'

// Une session par adresse (#id) : chaque onglet peut en faire tourner une
export function Root({ first }: { first: Opened | null }) {
  const [open, setOpen] = useState(first)
  const current = useRef(first)
  const [mode, setMode] = useState(() => (localStorage.getItem(MODE) as Mode | null) ?? 'blur')
  const [sessions, setSessions] = useState<Session[]>([])
  const [folders, setFolders] = useState<Folder[]>([])
  const [ask, setAsk] = useState<Ask>(null)

  const refresh = async () => {
    const [s, f] = await Promise.all([listSessions(), listFolders()])
    setSessions(s.filter((x) => f.some((d) => d.id === x.folder)))
    setFolders(f.sort((a, b) => b.savedAt - a.savedAt))
  }

  useEffect(() => {
    const onHash = async () => {
      const id = location.hash.slice(1)
      const next = id ? await loadSession(id) : null
      if (id && !next) history.replaceState(null, '', location.pathname)
      current.current?.items.forEach((i) => URL.revokeObjectURL(i.url))
      current.current = next
      setOpen(next)
    }
    addEventListener('hashchange', onHash)
    addEventListener('focus', refresh)
    return () => {
      removeEventListener('hashchange', onHash)
      removeEventListener('focus', refresh)
    }
  }, [])

  useEffect(() => {
    if (!open) refresh()
  }, [open])

  if (open) return <App key={open.session.id} {...open} />

  const start = (folder: Folder, force = false) => {
    const twin = sessions.find((s) => s.mode === mode)
    if (twin && !force) return setAsk({ kind: 'twin', folder, twin })
    location.hash = newSession(folder.id, mode)
  }

  const onFiles = async (files: File[], name: string) => {
    const picked = sortImages(files)
    if (!picked.length) return setAsk({ kind: 'empty' })
    const need = weight(picked)
    const free = await room()
    if (need > free) return setAsk({ kind: 'full', need, free })
    try {
      start(await addFolder(picked, name))
    } catch {
      setAsk({ kind: 'full', need, free: await room() })
    }
  }

  return (
    <Home
      mode={mode}
      onMode={(m) => { setMode(m); localStorage.setItem(MODE, m) }}
      sessions={sessions}
      folders={folders}
      onFiles={onFiles}
      onStart={start}
      ask={ask}
      onAsk={setAsk}
      onRename={(id, name) => { renameSession(id, name); refresh() }}
      onDeleteSession={(id) => deleteSession(id).then(refresh)}
      onDeleteFolder={(id) => deleteFolder(id, sessions).then(refresh)}
    />
  )
}

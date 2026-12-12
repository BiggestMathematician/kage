import { useEffect, useState } from 'react'
import { Button } from './components/Button'
import { Modal } from './components/Modal'
import { sortImages, toItem, type Item } from './lib/files'
import { clearFiles, getFiles, putFiles } from './lib/idb'
import type { Fill, Zone } from './lib/mask'
import { clearSession, readSession, writeSession, type Phase } from './lib/session'
import { MODES, type Mode } from './modes/modes'
import { Home } from './screens/Home'
import { Prep } from './screens/Prep'
import { Select } from './screens/Select'
import { Viewer } from './screens/Viewer'

const saved = readSession()
const INK: Fill = { color: '#151517', erase: false }

type Pending = { files: File[]; name: string } | 'close' | null

export function App() {
  const [phase, setPhase] = useState<Phase>('home')
  const [last, setLast] = useState(saved?.phase ?? 'select')
  const [mode, setMode] = useState<Mode>(saved?.mode ?? 'blur')
  const [folder, setFolder] = useState(saved?.folder ?? '')
  const [items, setItems] = useState<Item[]>([])
  const [off, setOff] = useState(new Set(saved?.off))
  const [broken, setBroken] = useState(new Set(saved?.broken))
  const [zones, setZones] = useState<Record<string, Zone[]>>(saved?.zones ?? {})
  const [fill, setFill] = useState<Fill>(saved?.fill ?? INK)
  const [at, setAt] = useState(saved?.at ?? 0)
  const [pending, setPending] = useState<Pending>(null)
  const chosen = items.filter((i) => !off.has(i.id))
  const pos = Math.min(at, Math.max(0, chosen.length - 1))

  useEffect(() => {
    if (!saved) return
    getFiles(saved.items.map((i) => i.id)).then(
      (blobs) => setItems(saved.items.flatMap((m, k) => (blobs[k] ? [{ ...m, url: URL.createObjectURL(blobs[k]) }] : []))),
      () => {},
    )
  }, [])

  useEffect(() => {
    if (!items.length) return
    writeSession({ folder, items: items.map(({ url: _, ...m }) => m), mode, off: [...off], broken: [...broken], zones, fill, phase: last, at })
  }, [folder, items, mode, off, broken, zones, fill, last, at])

  const go = (p: Phase) => {
    setPhase(p)
    if (p !== 'home') setLast(p)
  }

  const reset = (next: Item[], name: string) => {
    items.forEach((i) => URL.revokeObjectURL(i.url))
    setItems(next)
    setFolder(name)
    setOff(new Set())
    setBroken(new Set())
    setZones({})
    setAt(0)
  }

  const open = (files: File[], name: string) => {
    const picked = sortImages(files)
    const next = picked.map(toItem)
    reset(next, name)
    if (!next.length) clearSession()
    putFiles(picked.map((f, k) => [next[k].id, f])).catch(() => {})
    go('select')
  }

  const close = () => {
    reset([], '')
    setLast('select')
    clearSession()
    clearFiles().catch(() => {})
  }

  const toggle = (ids: string[], on: boolean) =>
    setOff((prev) => {
      const next = new Set(prev)
      ids.forEach((id) => (on ? next.delete(id) : next.add(id)))
      return next
    })

  const ready = chosen.filter((i) => zones[i.id]?.length).length
  const meta = [
    `${chosen.length} image${chosen.length > 1 ? 's' : ''} gardée${chosen.length > 1 ? 's' : ''} sur ${items.length}`,
    MODES.find((m) => m.id === mode)!.title,
    mode === 'mask' && `${ready} détourée${ready > 1 ? 's' : ''}`,
  ].filter(Boolean).join(' · ')

  const confirm = (
    <Modal
      open={!!pending}
      onClose={() => setPending(null)}
      title={pending === 'close' ? 'Fermer la session ?' : 'Ouvrir un autre dossier ?'}
      actions={<>
        <Button variant="ghost" onClick={() => setPending(null)}>Garder</Button>
        <Button
          variant="solid"
          onClick={() => {
            if (pending === 'close') close()
            else if (pending) open(pending.files, pending.name)
            setPending(null)
          }}
        >
          {pending === 'close' ? 'Fermer la session' : 'Remplacer'}
        </Button>
      </>}
    >
      <p>La sélection et les zones détourées de « {folder || 'ce dossier'} » seront effacées de ce navigateur.</p>
    </Modal>
  )

  if (phase === 'home')
    return (
      <>
        <Home
          mode={mode}
          onMode={setMode}
          onFiles={(files, name) => (items.length ? setPending({ files, name }) : open(files, name))}
          session={items.length ? { folder, meta } : undefined}
          onResume={() => go(last)}
          onClose={() => setPending('close')}
        />
        {confirm}
      </>
    )
  if (phase === 'select')
    return (
      <Select
        items={items}
        off={off}
        broken={broken}
        mode={mode}
        onMode={setMode}
        onToggle={toggle}
        onBroken={(id) => { setBroken((b) => new Set(b).add(id)); toggle([id], false) }}
        onBack={() => go('home')}
        onNext={() => go(mode === 'mask' ? 'prep' : 'view')}
      />
    )
  if (phase === 'prep')
    return (
      <Prep
        items={chosen}
        zones={zones}
        fill={fill}
        at={pos}
        onAt={setAt}
        onFill={setFill}
        onZones={(id, z) => setZones((all) => ({ ...all, [id]: z }))}
        onBack={() => go('select')}
        onStart={() => go('view')}
      />
    )
  return <Viewer items={chosen} mode={mode} zones={zones} fill={fill} at={pos} onAt={setAt} onEdit={() => go(mode === 'mask' ? 'prep' : 'select')} onBack={() => go('home')} />
}

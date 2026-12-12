import { useEffect, useState } from 'react'
import { Button } from './components/Button'
import { Modal } from './components/Modal'
import { sortImages, toItem, type Item } from './lib/files'
import { putFiles } from './lib/idb'
import type { Fill, Zone } from './lib/mask'
import { clearSession, saveSession, type Phase, type Session } from './lib/session'
import type { Tool } from './modes/MaskEditor'
import { MODES, type Mode } from './modes/modes'
import { Home } from './screens/Home'
import { Prep } from './screens/Prep'
import { Select } from './screens/Select'
import { Viewer } from './screens/Viewer'

const INK: Fill = { color: '#151517', erase: false }

type Pending = { files: File[]; name: string } | 'close' | null

type Props = { saved: { session: Session; items: Item[] } | null }

export function App({ saved: restored }: Props) {
  const saved = restored?.session
  const [phase, setPhase] = useState<Phase>(saved?.screen ?? 'home')
  const [last, setLast] = useState(saved?.phase ?? 'select')
  const [mode, setMode] = useState<Mode>(saved?.mode ?? 'blur')
  const [folder, setFolder] = useState(saved?.folder ?? '')
  const [items, setItems] = useState<Item[]>(restored?.items ?? [])
  const [off, setOff] = useState(new Set(saved?.off))
  const [broken, setBroken] = useState(new Set(saved?.broken))
  const [zones, setZones] = useState<Record<string, Zone[]>>(saved?.zones ?? {})
  const [tiles, setTiles] = useState<Record<string, number>>(saved?.tiles ?? {})
  const [fill, setFill] = useState<Fill>(saved?.fill ?? INK)
  const [at, setAt] = useState(saved?.at ?? 0)
  const [amount, setAmount] = useState(saved?.amount ?? 200)
  const [reveal, setReveal] = useState(saved?.reveal ?? false)
  const [tool, setTool] = useState<Tool>(saved?.tool ?? 'lasso')
  const [pending, setPending] = useState<Pending>(null)
  const chosen = items.filter((i) => !off.has(i.id))
  const pos = Math.min(at, Math.max(0, chosen.length - 1))

  useEffect(() => {
    if (!items.length) return
    saveSession({
      folder, items: items.map(({ url: _, ...m }) => m), mode, off: [...off], broken: [...broken],
      zones, tiles, fill, screen: phase, phase: last, at, amount, reveal, tool,
    })
  }, [folder, items, mode, off, broken, zones, tiles, fill, phase, last, at, amount, reveal, tool])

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
    setTiles({})
    setAt(0)
    setAmount(200)
    setReveal(false)
  }

  const open = (files: File[], name: string) => {
    const picked = sortImages(files)
    const next = picked.map(toItem)
    reset(next, name)
    if (!next.length) clearSession()
    navigator.storage?.persist?.().catch(() => {})
    putFiles(picked.map((f, k) => [next[k].id, f])).catch(() => {})
    go('select')
  }

  const close = () => {
    reset([], '')
    setLast('select')
    clearSession()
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
  if (phase === 'select' || !chosen.length)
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
        onNext={() => {
          setAmount(200)
          setReveal(false)
          go(mode === 'mask' ? 'prep' : 'view')
        }}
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
        tool={tool}
        onTool={setTool}
        onFill={setFill}
        onZones={(id, z) => setZones((all) => ({ ...all, [id]: z }))}
        onBack={() => go('select')}
        onStart={() => go('view')}
      />
    )
  return (
    <Viewer
      items={chosen} mode={mode} zones={zones} fill={fill} at={pos} onAt={setAt}
      amount={amount} onAmount={setAmount} reveal={reveal} onReveal={setReveal}
      tiles={tiles} onTile={(id, n) => setTiles((all) => ({ ...all, [id]: n }))}
      onEdit={() => go(mode === 'mask' ? 'prep' : 'select')} onBack={() => go('home')}
    />
  )
}

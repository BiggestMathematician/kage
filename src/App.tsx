import { useEffect, useState } from 'react'
import { InlineName } from './components/InlineName'
import type { Fill, Zone } from './lib/mask'
import { renameSession, saveSession, sessionName, type Opened, type Phase } from './lib/sessions'
import type { Tool } from './modes/MaskEditor'
import { MODES, type Mode } from './modes/modes'
import { Prep } from './screens/Prep'
import { Select } from './screens/Select'
import { Viewer } from './screens/Viewer'

const home = () => (location.hash = '')

export function App({ session: saved, folder, items }: Opened) {
  const [phase, setPhase] = useState<Phase>(saved.phase)
  const [mode, setMode] = useState<Mode>(saved.mode)
  const [off, setOff] = useState(new Set(saved.off))
  const [broken, setBroken] = useState(new Set(saved.broken))
  const [zones, setZones] = useState<Record<string, Zone[]>>(saved.zones)
  const [tiles, setTiles] = useState<Record<string, number>>(saved.tiles)
  const [fill, setFill] = useState<Fill>(saved.fill)
  const [at, setAt] = useState(saved.at)
  const [amount, setAmount] = useState(saved.amount)
  const [reveal, setReveal] = useState(saved.reveal)
  const [tool, setTool] = useState<Tool>(saved.tool)
  const [name, setName] = useState(() => sessionName(saved.id))
  const chosen = items.filter((i) => !off.has(i.id))
  const pos = Math.min(at, Math.max(0, chosen.length - 1))

  useEffect(() => {
    saveSession({
      id: saved.id, folder: folder.id, mode, off: [...off], broken: [...broken],
      zones, tiles, fill, phase, at, amount, reveal, tool,
    })
  }, [mode, off, broken, zones, tiles, fill, phase, at, amount, reveal, tool])

  // Renommée depuis un autre onglet : le titre suit
  useEffect(() => {
    const onStorage = (e: StorageEvent) => e.key === `kage:n:${saved.id}` && setName(e.newValue ?? '')
    addEventListener('storage', onStorage)
    return () => removeEventListener('storage', onStorage)
  }, [])

  useEffect(() => {
    document.title = `${name || folder.name || MODES.find((m) => m.id === mode)!.title} · Kage`
    return () => void (document.title = 'Kage')
  }, [name, mode])

  const title = (
    <InlineName
      value={name}
      placeholder={folder.name || 'Dossier sans nom'}
      onChange={(v) => { renameSession(saved.id, v); setName(v.trim()) }}
    />
  )

  const toggle = (ids: string[], on: boolean) =>
    setOff((prev) => {
      const next = new Set(prev)
      ids.forEach((id) => (on ? next.delete(id) : next.add(id)))
      return next
    })

  if (phase === 'select' || !chosen.length)
    return (
      <Select
        title={title}
        items={items}
        off={off}
        broken={broken}
        mode={mode}
        onMode={setMode}
        onToggle={toggle}
        onBroken={(id) => { setBroken((b) => new Set(b).add(id)); toggle([id], false) }}
        onBack={home}
        onNext={() => {
          setAmount(200)
          setReveal(false)
          setPhase(mode === 'mask' ? 'prep' : 'view')
        }}
      />
    )
  if (phase === 'prep')
    return (
      <Prep
        title={title}
        items={chosen}
        zones={zones}
        fill={fill}
        at={pos}
        onAt={setAt}
        tool={tool}
        onTool={setTool}
        onFill={setFill}
        onZones={(id, z) => setZones((all) => ({ ...all, [id]: z }))}
        onBack={() => setPhase('select')}
        onStart={() => setPhase('view')}
      />
    )
  return (
    <Viewer
      title={title} items={chosen} mode={mode} zones={zones} fill={fill} at={pos} onAt={setAt}
      amount={amount} onAmount={setAmount} reveal={reveal} onReveal={setReveal}
      tiles={tiles} onTile={(id, n) => setTiles((all) => ({ ...all, [id]: n }))}
      onEdit={() => setPhase(mode === 'mask' ? 'prep' : 'select')} onBack={home}
    />
  )
}

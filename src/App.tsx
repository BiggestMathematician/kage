import { useState } from 'react'
import { toItems, type Item } from './lib/files'
import type { Fill, Zone } from './lib/mask'
import type { Mode } from './modes/modes'
import { Home } from './screens/Home'
import { Prep } from './screens/Prep'
import { Select } from './screens/Select'
import { Viewer } from './screens/Viewer'

type Phase = 'home' | 'select' | 'prep' | 'view'

export function App() {
  const [phase, setPhase] = useState<Phase>('home')
  const [mode, setMode] = useState<Mode>('blur')
  const [items, setItems] = useState<Item[]>([])
  const [off, setOff] = useState(new Set<string>())
  const [broken, setBroken] = useState(new Set<string>())
  const [zones, setZones] = useState<Record<string, Zone[]>>({})
  const [fill, setFill] = useState<Fill>({ color: '#151517', erase: false })
  const chosen = items.filter((i) => !off.has(i.id))

  const load = (files: File[]) => {
    items.forEach((i) => URL.revokeObjectURL(i.url))
    setItems(toItems(files))
    setOff(new Set())
    setBroken(new Set())
    setZones({})
    setPhase('select')
  }

  const toggle = (ids: string[], on: boolean) =>
    setOff((prev) => {
      const next = new Set(prev)
      ids.forEach((id) => (on ? next.delete(id) : next.add(id)))
      return next
    })

  if (phase === 'home') return <Home mode={mode} onMode={setMode} onFiles={load} />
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
        onBack={() => setPhase('home')}
        onNext={() => setPhase(mode === 'mask' ? 'prep' : 'view')}
      />
    )
  if (phase === 'prep')
    return (
      <Prep
        items={chosen}
        zones={zones}
        fill={fill}
        onFill={setFill}
        onZones={(id, z) => setZones((all) => ({ ...all, [id]: z }))}
        onBack={() => setPhase('select')}
        onStart={() => setPhase('view')}
      />
    )
  return <Viewer items={chosen} mode={mode} zones={zones} fill={fill} onBack={() => setPhase(mode === 'mask' ? 'prep' : 'select')} />
}

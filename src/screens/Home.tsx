import { useState } from 'react'
import { DeviceNotice } from '../components/DeviceNotice'
import { Dropzone } from '../components/Dropzone'
import { Footer } from '../components/Footer'
import { ModeCard } from '../components/ModeCard'
import { SessionCard } from '../components/SessionCard'
import { Topbar } from '../components/Topbar'
import { AUTHOR, CONTRIBUTORS, REPO } from '../contributors'
import { closeDeviceNotice, deviceNotice } from '../lib/device'
import { ModeGuide } from '../modes/ModeGuide'
import { MODES, type Mode } from '../modes/modes'
import s from './Screen.module.css'

type Props = {
  mode: Mode
  onMode: (m: Mode) => void
  onFiles: (f: File[], name: string) => void
  session?: { folder: string; meta: string }
  onResume: () => void
  onClose: () => void
}

export function Home({ mode, onMode, onFiles, session, onResume, onClose }: Props) {
  const [help, setHelp] = useState<Mode | null>(null)
  const [notice, setNotice] = useState(deviceNotice)
  return (
    <div className={s.screen}>
      <Topbar />
      <main className={s.home}>
        <div className={s.hero}>
          <h1>Cache l’image.<br />Dévoile-la petit à petit.</h1>
          <p>
            Ouvre un dossier, garde les images que tu veux montrer, puis fais-les défiler floutées, masquées ou caricaturées.
            Tes images et ta progression restent dans ce navigateur, rien n’est envoyé en ligne.
          </p>
        </div>
        {session && <SessionCard folder={session.folder} meta={session.meta} onResume={onResume} onClose={onClose} />}
        <section className={s.step}>
          <span className="cap">1 — Choisis un mode</span>
          <div className={s.modes}>
            {MODES.map((m, i) => (
              <ModeCard key={m.id} index={i + 1} kanji={m.kanji} title={m.title} text={m.text} selected={m.id === mode} onSelect={() => onMode(m.id)} onHelp={() => setHelp(m.id)} />
            ))}
          </div>
          <p className={s.soon}>D’autres modes arrivent bientôt.</p>
        </section>
        <section className={s.step}>
          <span className="cap">2 — Ouvre un dossier</span>
          <Dropzone onFiles={onFiles} />
        </section>
        <Footer
          author={AUTHOR}
          contributors={CONTRIBUTORS}
          links={[{ label: 'Code source', href: REPO }, { label: 'Composants', href: './storybook/' }]}
        />
      </main>
      <ModeGuide mode={help} onClose={() => setHelp(null)} />
      <DeviceNotice open={notice} onClose={(mute) => { closeDeviceNotice(mute); setNotice(false) }} />
    </div>
  )
}

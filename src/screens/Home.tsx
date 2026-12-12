import { useState, type ReactNode } from 'react'
import { Button, ButtonLink } from '../components/Button'
import { DeviceNotice } from '../components/DeviceNotice'
import { Dropzone } from '../components/Dropzone'
import { FolderRow } from '../components/FolderRow'
import { Footer } from '../components/Footer'
import { Modal } from '../components/Modal'
import { ModeCard } from '../components/ModeCard'
import { SessionCard } from '../components/SessionCard'
import { Topbar } from '../components/Topbar'
import { AUTHOR, CONTRIBUTORS, REPO } from '../contributors'
import { closeDeviceNotice, deviceNotice } from '../lib/device'
import { sessionName, type Folder, type Session } from '../lib/sessions'
import { ModeGuide } from '../modes/ModeGuide'
import { MODES, type Mode } from '../modes/modes'
import s from './Screen.module.css'

export type Ask =
  | { kind: 'twin'; folder: Folder; twin: Session }
  | { kind: 'full'; need: number; free: number }
  | { kind: 'empty' }
  | { kind: 'session'; session: Session }
  | { kind: 'folder'; folder: Folder }
  | null

type Props = {
  mode: Mode
  onMode: (m: Mode) => void
  sessions: Session[]
  folders: Folder[]
  onFiles: (f: File[], name: string) => void
  onStart: (f: Folder, force?: boolean) => void
  ask: Ask
  onAsk: (a: Ask) => void
  onRename: (id: string, name: string) => void
  onDeleteSession: (id: string) => void
  onDeleteFolder: (id: string) => void
}

const when = new Intl.DateTimeFormat('fr', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
const plural = (n: number, word: string) => `${n} ${word}${n > 1 ? 's' : ''}`
const num = new Intl.NumberFormat('fr', { maximumFractionDigits: 1 })
const mb = (b: number) => (b < 1e5 ? 'moins de 0,1 Mo' : `${num.format(b / 1e6)} Mo`)
const title = (m: Mode) => MODES.find((x) => x.id === m)!.title
const label = (name: string) => (name ? `« ${name} »` : 'ce dossier')

function sessionMeta(x: Session, f: Folder) {
  const kept = f.items.length - x.off.length
  const cut = Object.values(x.zones).filter((z) => z.length).length
  return [
    sessionName(x.id) && (f.name || 'Dossier sans nom'),
    `${plural(kept, 'image')} gardée${kept > 1 ? 's' : ''} sur ${f.items.length}`,
    x.mode === 'mask' && `${cut} détourée${cut > 1 ? 's' : ''}`,
    when.format(x.savedAt),
  ].filter(Boolean).join(' · ')
}

export function Home({ mode, onMode, sessions, folders, onFiles, onStart, ask, onAsk, onRename, onDeleteSession, onDeleteFolder }: Props) {
  const [help, setHelp] = useState<Mode | null>(null)
  const [notice, setNotice] = useState(deviceNotice)
  const folder = (id: string) => folders.find((f) => f.id === id)!
  const users = (id: string) => sessions.filter((x) => x.folder === id).length
  const close = () => onAsk(null)
  const keep = <Button variant="ghost" onClick={close}>Garder</Button>

  const dialog = (a: NonNullable<Ask>): [string, ReactNode, ReactNode] => {
    switch (a.kind) {
      case 'twin':
        return [
          `Tu as déjà une session ${title(mode)}`,
          <p>On conseille une session par mode, c’est plus simple pour s’y retrouver. Tu peux quand même en ouvrir une autre tant qu’il reste de la place dans ce navigateur.</p>,
          <>
            <ButtonLink variant="ghost" href={`#${a.twin.id}`} onClick={close}>Reprendre l’autre</ButtonLink>
            <Button variant="solid" onClick={() => { close(); onStart(a.folder, true) }}>En ouvrir une autre</Button>
          </>,
        ]
      case 'full':
        return [
          'Plus assez de place',
          <p>Ce dossier pèse {mb(a.need)}{Number.isFinite(a.free) && `, il reste ${mb(a.free)} dans ce navigateur`}. Retire un dossier gardé pour faire de la place.</p>,
          <Button variant="solid" onClick={close}>Compris</Button>,
        ]
      case 'empty':
        return [
          'Aucune image dans ce dossier',
          <p>Choisis un dossier qui contient des photos ou des images.</p>,
          <Button variant="solid" onClick={close}>Compris</Button>,
        ]
      case 'session':
        return [
          'Supprimer cette session ?',
          <p>La sélection et les réglages de cette session seront effacés de ce navigateur. Le dossier{folder(a.session.folder).name && ` « ${folder(a.session.folder).name} »`} reste gardé.</p>,
          <>{keep}<Button variant="solid" onClick={() => { close(); onDeleteSession(a.session.id) }}>Supprimer</Button></>,
        ]
      case 'folder': {
        const n = users(a.folder.id)
        return [
          'Retirer ce dossier ?',
          <p>
            Les images de {label(a.folder.name)} seront effacées de ce navigateur{n > 0 && `, avec ${plural(n, 'session')} qui l’utilise${n > 1 ? 'nt' : ''}`}.
            Les fichiers de ton ordinateur ne bougent pas.
          </p>,
          <>{keep}<Button variant="solid" onClick={() => { close(); onDeleteFolder(a.folder.id) }}>Retirer</Button></>,
        ]
      }
    }
  }
  const [head, body, actions] = ask ? dialog(ask) : ['', null, null]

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
        {sessions.length > 0 && (
          <section className={s.step}>
            <span className="cap">Tes sessions</span>
            <div className={s.list}>
              {sessions.map((x) => (
                <SessionCard
                  key={x.id}
                  kicker={title(x.mode)}
                  title={sessionName(x.id)}
                  placeholder={folder(x.folder).name || 'Dossier sans nom'}
                  meta={sessionMeta(x, folder(x.folder))}
                  href={`#${x.id}`}
                  onRename={(name) => onRename(x.id, name)}
                  onDelete={() => onAsk({ kind: 'session', session: x })}
                />
              ))}
            </div>
            <p className={s.soon}>Chaque session a sa propre adresse : ouvre-les dans des onglets séparés pour en faire tourner plusieurs en même temps.</p>
          </section>
        )}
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
          <span className="cap">2 — Choisis un dossier</span>
          {folders.length > 0 && (
            <div>
              {folders.map((f) => (
                <FolderRow
                  key={f.id}
                  name={f.name}
                  meta={[plural(f.items.length, 'image'), mb(f.bytes), plural(users(f.id), 'session')].join(' · ')}
                  onStart={() => onStart(f)}
                  onDelete={() => onAsk({ kind: 'folder', folder: f })}
                />
              ))}
            </div>
          )}
          <Dropzone onFiles={onFiles} />
        </section>
        <Footer
          author={AUTHOR}
          contributors={CONTRIBUTORS}
          links={[{ label: 'Code source', href: REPO }, { label: 'Composants', href: './storybook/' }]}
        />
      </main>
      <Modal open={!!ask} onClose={close} title={head} actions={actions}>{body}</Modal>
      <ModeGuide mode={help} onClose={() => setHelp(null)} />
      <DeviceNotice open={notice} onClose={(mute) => { closeDeviceNotice(mute); setNotice(false) }} />
    </div>
  )
}

import type { Person } from '../contributors'
import s from './Footer.module.css'

type Props = { author: Person; contributors: Person[]; links: { label: string; href: string }[] }

const link = (p: Person) => <a key={p.url} href={p.url} target="_blank" rel="noreferrer">{p.name}</a>

export function Footer({ author, contributors, links }: Props) {
  return (
    <footer className={s.foot}>
      <div className={s.credits}>
        <span>Conçu et développé par {link(author)}</span>
        {contributors.length > 0 && (
          <span>Contributions : {contributors.flatMap((p, i) => (i ? [', ', link(p)] : [link(p)]))}</span>
        )}
      </div>
      <nav className={`cap ${s.links}`}>
        {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
      </nav>
    </footer>
  )
}

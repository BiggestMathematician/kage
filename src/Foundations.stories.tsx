import type { Meta, StoryObj } from '@storybook/react'

const colors = ['paper', 'paper-2', 'paper-3', 'ink', 'ink-2', 'ink-3', 'accent']

function Foundations() {
  return (
    <div style={{ display: 'grid', gap: 48, width: 640 }}>
      <section style={{ display: 'grid', gap: 16 }}>
        <span className="cap">Couleurs</span>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8 }}>
          {colors.map((c) => (
            <div key={c} style={{ display: 'grid', gap: 6 }}>
              <div style={{ height: 56, background: `var(--${c})`, border: '1px solid var(--line)' }} />
              <span className="cap">{c}</span>
            </div>
          ))}
        </div>
      </section>
      <section style={{ display: 'grid', gap: 16 }}>
        <span className="cap">Typographie</span>
        <div className="jp" style={{ fontSize: 64, lineHeight: 1 }}>影 霞 墨</div>
        <div style={{ fontSize: 32, fontWeight: 500, letterSpacing: '-0.02em' }}>Space Grotesk — titres et interface</div>
        <div style={{ font: '500 22px var(--mono)' }}>JetBrains Mono — 07 / 42</div>
        <span className="cap">Étiquette — mono 11, capitales</span>
      </section>
    </div>
  )
}

const meta: Meta<typeof Foundations> = { title: 'Fondations/Tokens', component: Foundations }
export default meta
export const Tokens: StoryObj<typeof Foundations> = {}

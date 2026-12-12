import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { loadSession, migrate } from './lib/sessions'
import { Root } from './Root'
import './styles/global.css'

await migrate().catch(() => {})
const id = location.hash.slice(1)
const first = id ? await loadSession(id).catch(() => null) : null
if (id && !first) history.replaceState(null, '', location.pathname)

createRoot(document.getElementById('root')!).render(<StrictMode><Root first={first} /></StrictMode>)

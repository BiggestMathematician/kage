import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { restore } from './lib/session'
import './styles/global.css'

const saved = await restore().catch(() => null)

createRoot(document.getElementById('root')!).render(<StrictMode><App saved={saved} /></StrictMode>)

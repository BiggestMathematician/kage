import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({ base: '/kage/', plugins: [react()], build: { target: 'es2022' } })

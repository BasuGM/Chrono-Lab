import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

function normalizeBase(value: string | undefined): string {
  if (!value || value === '/') return '/'
  const withLead = value.startsWith('/') ? value : `/${value}`
  return withLead.endsWith('/') ? withLead : `${withLead}/`
}

export default defineConfig({
  base: normalizeBase(process.env.BASE_PATH),
  plugins: [react()],
})

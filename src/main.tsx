import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { config } from './config'
import App from './App'
import './index.css'

const root = document.documentElement
for (const [key, value] of Object.entries(config.theme)) {
  root.style.setProperty(`--color-${key}`, value)
}
document.querySelector('meta[name="theme-color"]')?.setAttribute('content', config.theme.night)
document.title = config.cover.kicker

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

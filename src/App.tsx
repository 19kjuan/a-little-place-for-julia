import { AnimatePresence, MotionConfig } from 'motion/react'
import { useCallback, useMemo, useState } from 'react'
import { config } from './config'
import { Cover } from './components/Cover'
import { MusicToggle } from './components/MusicToggle'
import { ACCESS_KEY, PasswordGate } from './components/PasswordGate'
import { SideNav, type NavItem } from './components/SideNav'
import { MusicProvider } from './lib/music'
import { Distance } from './sections/Distance'
import { Finale } from './sections/Finale'
import { Letter } from './sections/Letter'
import { Memories } from './sections/Memories'
import { Playlist } from './sections/Playlist'
import { Story } from './sections/Story'
import { Surprises } from './sections/Surprises'
import { Welcome } from './sections/Welcome'

function isUnlocked() {
  if (!config.access.enabled) return true
  try {
    return sessionStorage.getItem(ACCESS_KEY) === '1'
  } catch {
    return false
  }
}

function Experience({ onRestart }: { onRestart: () => void }) {
  const navItems = useMemo<NavItem[]>(() => Object.entries(config.nav).map(([id, label]) => ({ id, label })), [])
  return (
    <>
      <SideNav items={navItems} />
      <main>
        <Welcome />
        <Story />
        <Memories />
        <Letter />
        <Distance />
        <Playlist />
        <Surprises />
        <Finale onRestart={onRestart} />
      </main>
    </>
  )
}

export default function App() {
  const [unlocked, setUnlocked] = useState(isUnlocked)
  const [started, setStarted] = useState(false)
  const [run, setRun] = useState(0)

  const start = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setStarted(true)
  }, [])

  const restart = useCallback(() => {
    setStarted(false)
    setRun((r) => r + 1)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <MusicProvider>
        <AnimatePresence mode="wait">
          {!unlocked ? (
            <PasswordGate key="gate" onUnlock={() => setUnlocked(true)} />
          ) : (
            <div key="site">
              <AnimatePresence>{!started && <Cover key={`cover-${run}`} onStart={start} />}</AnimatePresence>
              {started && <Experience key={run} onRestart={restart} />}
            </div>
          )}
        </AnimatePresence>
        <MusicToggle />
      </MusicProvider>
    </MotionConfig>
  )
}

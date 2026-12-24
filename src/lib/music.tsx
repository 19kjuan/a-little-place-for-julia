import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { config } from '../config'
import { AmbientEngine } from './ambient'

interface MusicState {
  playing: boolean
  toggle: () => void
}

const MusicContext = createContext<MusicState>({ playing: false, toggle: () => {} })

export function MusicProvider({ children }: { children: ReactNode }) {
  const [playing, setPlaying] = useState(false)
  const engine = useRef<AmbientEngine | null>(null)
  const audio = useRef<HTMLAudioElement | null>(null)

  const toggle = useCallback(() => {
    const next = !playing
    setPlaying(next)
    if (config.music.src) {
      if (!audio.current) {
        audio.current = new Audio(config.music.src)
        audio.current.loop = true
        audio.current.volume = 0.5
      }
      if (next) audio.current.play().catch(() => setPlaying(false))
      else audio.current.pause()
      return
    }
    engine.current ??= new AmbientEngine()
    if (next) engine.current.start().catch(() => setPlaying(false))
    else engine.current.stop()
  }, [playing])

  useEffect(() => () => {
    engine.current?.stop()
    audio.current?.pause()
  }, [])

  return <MusicContext.Provider value={{ playing, toggle }}>{children}</MusicContext.Provider>
}

export const useMusic = () => useContext(MusicContext)

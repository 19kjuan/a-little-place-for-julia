import { Music2, VolumeX } from 'lucide-react'
import { motion } from 'motion/react'
import { config } from '../config'
import { useMusic } from '../lib/music'

export function MusicToggle() {
  const { playing, toggle } = useMusic()
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? `Pausar ${config.music.label.toLowerCase()}` : `Activar ${config.music.label.toLowerCase()}`}
      className="glass fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 z-50 flex items-center gap-2.5 rounded-full py-2 pr-4 pl-2.5 text-xs text-cream/80 transition-colors hover:text-cream md:left-6"
    >
      <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-gold/15 text-gold">
        {playing ? <Music2 size={14} /> : <VolumeX size={14} />}
        {playing && <span className="absolute inset-0 animate-ping rounded-full bg-gold/20" />}
      </span>
      <span className="flex items-end gap-[3px]" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <motion.span
            key={i}
            className="w-[2px] rounded-full bg-gold/80"
            animate={playing ? { height: [4, 12, 6, 10, 4] } : { height: 3 }}
            transition={playing ? { duration: 1.4, repeat: Infinity, delay: i * 0.18, ease: 'easeInOut' } : { duration: 0.4 }}
          />
        ))}
      </span>
      <span className="hidden sm:inline">{config.music.label}</span>
    </button>
  )
}

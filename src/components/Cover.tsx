import { motion } from 'motion/react'
import { config } from '../config'
import { Moon } from './Moon'
import { Starfield } from './Starfield'

const ease = [0.22, 1, 0.36, 1] as const

export function Cover({ onStart }: { onStart: () => void }) {
  const { cover } = config
  return (
    <motion.div
      className="fixed inset-0 z-40 flex items-center justify-center overflow-hidden bg-night"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08, filter: 'blur(8px)' }}
      transition={{ duration: 1.4, ease }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cover-title"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,_#19283d_0%,_#101827_70%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,_rgba(217,168,181,0.08),_transparent)]" />
      <Starfield density={1.6} particles={28} />
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2.4, ease, delay: 0.2 }}
        className="absolute top-[10%] right-[10%] h-16 w-16 md:top-[12%] md:right-[16%] md:h-24 md:w-24"
      >
        <Moon className="inset-0" />
      </motion.div>

      <div className="relative px-6 text-center">
        <motion.p
          className="mb-8 text-[11px] font-medium tracking-[0.4em] text-gold/80 uppercase"
          initial={{ opacity: 0, letterSpacing: '0.6em' }}
          animate={{ opacity: 1, letterSpacing: '0.4em' }}
          transition={{ duration: 2, ease, delay: 0.4 }}
        >
          {cover.kicker}
        </motion.p>
        <motion.h1
          id="cover-title"
          className="font-serif text-6xl text-cream italic sm:text-7xl md:text-8xl"
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.8, ease, delay: 0.9 }}
        >
          {cover.title}
        </motion.h1>
        <motion.p
          className="mx-auto mt-6 max-w-md text-base leading-relaxed text-cream/70 md:text-lg"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease, delay: 1.8 }}
        >
          {cover.subtitle}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease, delay: 2.6 }}
          className="mt-12"
        >
          <button type="button" onClick={onStart} className="btn-primary group">
            <span className="absolute inset-0 -z-10 animate-pulse rounded-full bg-gold/30 blur-xl" />
            {cover.button}
          </button>
        </motion.div>
      </div>
    </motion.div>
  )
}

import { RotateCcw } from 'lucide-react'
import { motion } from 'motion/react'
import { config } from '../config'
import { Starfield } from '../components/Starfield'

const ease = [0.22, 1, 0.36, 1] as const

export function Finale({ onRestart }: { onRestart: () => void }) {
  const { finale } = config
  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: 24, filter: 'blur(8px)' },
    whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 1.6, ease, delay },
  })

  return (
    <section id="finale" aria-label={config.nav.finale} className="relative flex min-h-dvh items-center justify-center overflow-hidden px-6 py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-night via-[#0c1322] to-[#070b14]" />
      <motion.div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(214,183,122,0.18),_rgba(217,168,181,0.06)_45%,_transparent_70%)]"
        animate={{ scale: [1, 1.08, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <Starfield density={1.6} particles={46} />
      <div className="relative mx-auto max-w-3xl text-center">
        <motion.h2 className="font-serif text-4xl leading-tight text-cream sm:text-5xl md:text-7xl" {...reveal(0.2)}>
          {finale.title}
        </motion.h2>
        <motion.p className="mx-auto mt-8 max-w-xl font-serif text-xl leading-relaxed text-cream/75 italic md:text-2xl" {...reveal(1.2)}>
          {finale.subtitle}
        </motion.p>
        <motion.div className="mx-auto mt-12 h-px w-20 bg-gradient-to-r from-transparent via-gold to-transparent" {...reveal(2)} />
        <motion.p className="gold-text mx-auto mt-12 max-w-lg text-lg leading-relaxed md:text-xl" {...reveal(2.6)}>
          {finale.closing}
        </motion.p>
        <motion.div className="mt-16" {...reveal(3.6)}>
          <button type="button" onClick={onRestart} className="btn-ghost group">
            <RotateCcw size={16} className="transition-transform duration-700 group-hover:-rotate-[360deg]" />
            {finale.button}
          </button>
        </motion.div>
      </div>
    </section>
  )
}

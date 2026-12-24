import { ChevronDown } from 'lucide-react'
import { motion } from 'motion/react'
import { config } from '../config'
import { Starfield } from '../components/Starfield'

const ease = [0.22, 1, 0.36, 1] as const

export function Welcome() {
  const { welcome } = config
  const words = welcome.message.split(' ')
  return (
    <section id="welcome" aria-label={config.nav.welcome} className="relative flex min-h-dvh items-center justify-center overflow-hidden px-6 py-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_40%,_rgba(25,40,61,0.9),_transparent)]" />
      <Starfield density={0.7} particles={14} shootingStars={false} />
      <div className="relative mx-auto max-w-3xl text-center">
        <motion.h2
          className="font-serif text-5xl text-cream md:text-7xl"
          initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.6, ease, delay: 0.6 }}
        >
          {welcome.title}
        </motion.h2>
        <p className="mt-10 font-serif text-xl leading-relaxed text-cream/85 italic md:text-3xl md:leading-snug">
          {words.map((word, i) => (
            <motion.span
              key={i}
              className="inline-block whitespace-pre"
              initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, ease, delay: 1.6 + i * 0.07 }}
            >
              {word + (i < words.length - 1 ? ' ' : '')}
            </motion.span>
          ))}
        </p>
        <motion.div
          className="mx-auto mt-16 max-w-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, delay: 1.8 + words.length * 0.07 }}
        >
          <div className="mx-auto mb-6 h-px w-16 bg-gradient-to-r from-transparent via-gold to-transparent" />
          <p className="gold-text font-serif text-lg italic">{welcome.conceptTitle}</p>
          <p className="mt-2 text-sm leading-relaxed text-cream/55">{welcome.conceptSubtitle}</p>
        </motion.div>
      </div>
      <motion.a
        href="#story"
        aria-label="Continuar"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-cream/50 hover:text-gold"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 4, duration: 1 }, y: { repeat: Infinity, duration: 2.4, ease: 'easeInOut' } }}
      >
        <ChevronDown size={26} />
      </motion.a>
    </section>
  )
}

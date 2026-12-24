import { MailOpen } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { config } from '../config'
import { Section } from '../components/Section'
import { SectionHeading } from '../components/SectionHeading'

type Phase = 'closed' | 'opening' | 'open'
const ease = [0.22, 1, 0.36, 1] as const

function Envelope({ phase, onOpen }: { phase: Phase; onOpen: () => void }) {
  const { letter } = config
  const opening = phase === 'opening'
  const [flapBehind, setFlapBehind] = useState(false)

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      disabled={phase !== 'closed'}
      aria-label={`${letter.hint}: ${letter.envelopeLabel}`}
      className="group relative mx-auto block aspect-[3/2] w-full max-w-[440px] cursor-pointer [perspective:1200px] disabled:cursor-default"
      animate={phase === 'closed' ? { y: [0, -8, 0], rotate: [0, -0.6, 0] } : { y: 0, rotate: 0 }}
      transition={phase === 'closed' ? { duration: 5, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.4 }}
      exit={{ opacity: 0, y: 40, scale: 0.95, transition: { duration: 0.6 } }}
    >
      <div className="absolute -inset-10 rounded-full bg-gold/10 opacity-60 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />
      {/* back */}
      <div className="absolute inset-0 rounded-md bg-[#d9cdb8] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]" />
      {/* letter inside */}
      <motion.div
        className="paper absolute inset-x-[6%] top-[6%] bottom-[6%] z-10 rounded-sm p-5 text-left"
        animate={opening ? { y: '-48%' } : { y: 0 }}
        transition={{ duration: 1, delay: 0.6, ease }}
      >
        <p className="font-serif text-lg text-night italic">{letter.greeting}</p>
        <div className="mt-3 space-y-2">
          {[90, 100, 75, 95].map((w, i) => (
            <div key={i} className="h-1.5 rounded-full bg-night/10" style={{ width: `${w}%` }} />
          ))}
        </div>
      </motion.div>
      {/* front pocket */}
      <div
        className="absolute inset-0 z-20 rounded-md bg-gradient-to-b from-[#efe5d3] to-[#e4d7c0]"
        style={{ clipPath: 'polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)' }}
      />
      <div className="absolute inset-x-0 bottom-[14%] z-20 text-center">
        <p className="font-serif text-xl text-night/75 italic md:text-2xl">{letter.envelopeLabel}</p>
      </div>
      {/* flap */}
      <motion.div
        className="absolute inset-x-0 top-0 h-[58%] origin-top"
        style={{ zIndex: flapBehind ? 5 : 30, transformStyle: 'preserve-3d' }}
        animate={opening ? { rotateX: 180 } : { rotateX: 0 }}
        transition={{ duration: 0.8, ease }}
        onAnimationComplete={() => setFlapBehind(opening)}
      >
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#e9dcc6] to-[#d8c9af] drop-shadow-md"
          style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
        />
      </motion.div>
      {/* wax seal */}
      <motion.div
        className="absolute top-[58%] left-1/2 z-40 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-serif text-2xl text-cream italic shadow-lg md:h-16 md:w-16"
        style={{ background: 'radial-gradient(circle at 35% 30%, #e7bcc7, #b97f8f 60%, #93606f)' }}
        animate={opening ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <span className="absolute inset-1.5 rounded-full border border-cream/30" />
        {letter.sealInitial}
      </motion.div>
    </motion.button>
  )
}

export function Letter() {
  const { letter } = config
  const [phase, setPhase] = useState<Phase>('closed')
  const paperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (phase !== 'opening') return
    const id = window.setTimeout(() => setPhase('open'), 1900)
    return () => window.clearTimeout(id)
  }, [phase])

  useEffect(() => {
    if (phase === 'open') paperRef.current?.focus({ preventScroll: true })
  }, [phase])

  return (
    <Section id="letter" label={config.nav.letter}>
      <SectionHeading eyebrow={letter.eyebrow} title={letter.title} intro={letter.intro} />
      <div className="relative mx-auto max-w-2xl">
        <AnimatePresence mode="wait">
          {phase !== 'open' ? (
            <motion.div key="envelope" className="pt-24 md:pt-28" exit={{ opacity: 0, transition: { duration: 0.5 } }}>
              <Envelope phase={phase} onOpen={() => setPhase('opening')} />
              <motion.p
                className="mt-10 flex items-center justify-center gap-2 text-sm text-cream/55"
                animate={{ opacity: phase === 'closed' ? [0.4, 1, 0.4] : 0 }}
                transition={{ duration: 2.6, repeat: phase === 'closed' ? Infinity : 0 }}
              >
                <MailOpen size={16} className="text-gold" /> {letter.hint}
              </motion.p>
            </motion.div>
          ) : (
            <motion.div
              key="paper"
              ref={paperRef}
              tabIndex={-1}
              className="paper grain relative overflow-hidden rounded-md px-7 py-10 text-night shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)] focus:outline-none sm:px-12 md:px-16 md:py-16"
              initial={{ opacity: 0, y: 60, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.1, ease }}
            >
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold/0 via-gold/70 to-gold/0" />
              <motion.p
                className="font-serif text-2xl italic md:text-3xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
              >
                {letter.greeting}
              </motion.p>
              <div className="mt-6 space-y-5">
                {letter.paragraphs.map((p, i) => (
                  <motion.p
                    key={i}
                    className="font-serif text-[1.07rem] leading-relaxed text-night/85 md:text-lg"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 + i * 0.35, duration: 0.9, ease }}
                  >
                    {p}
                  </motion.p>
                ))}
              </div>
              <motion.div
                className="mt-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 + letter.paragraphs.length * 0.35, duration: 1.2 }}
              >
                <p className="font-serif text-lg text-night/80">{letter.closing}</p>
                <p className="mt-2 font-serif text-xl text-[#9b6a78] italic md:text-2xl">{letter.signature}</p>
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setPhase('closed')}
                    className="rounded-full border border-night/15 px-5 py-2.5 text-sm text-night/70 transition-colors hover:border-night/40 hover:text-night"
                  >
                    {letter.closeButton}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  )
}

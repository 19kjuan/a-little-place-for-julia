import { RotateCcw, Sparkles } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { config } from '../config'
import type { SurpriseCard } from '../config.types'
import { Section } from '../components/Section'
import { SectionHeading } from '../components/SectionHeading'

function FlipCard({ card, index, flipped, onFlip }: { card: SurpriseCard; index: number; flipped: boolean; onFlip: () => void }) {
  return (
    <motion.li
      className="h-72 list-none [perspective:1400px] sm:h-80"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.button
        type="button"
        onClick={onFlip}
        aria-pressed={flipped}
        aria-label={flipped ? `${card.prompt} ${card.message}` : `${card.prompt} — ${config.surprises.tapHint}`}
        className="preserve-3d relative h-full w-full cursor-pointer text-left"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -6 }}
      >
        <div className="backface-hidden glass absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl p-7">
          <div aria-hidden="true" className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gold/10 blur-2xl" />
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 text-gold">
            <Sparkles size={18} />
          </span>
          <p className="font-serif text-2xl leading-snug text-cream italic md:text-[1.7rem]">{card.prompt}</p>
          <p className="text-[11px] tracking-[0.25em] text-gold/70 uppercase">{config.surprises.tapHint}</p>
        </div>
        <div className="backface-hidden paper absolute inset-0 flex flex-col overflow-hidden rounded-2xl p-7 [transform:rotateY(180deg)]">
          <p className="text-[11px] tracking-[0.2em] text-[#9b6a78] uppercase">{card.prompt}</p>
          <div className="my-4 flex flex-1 items-center overflow-y-auto">
            <p className="font-serif text-lg leading-relaxed text-night md:text-xl">{card.message}</p>
          </div>
          <span className="flex items-center gap-1.5 text-[11px] text-night/40">
            <RotateCcw size={12} /> Pulsa para volver
          </span>
        </div>
      </motion.button>
    </motion.li>
  )
}

export function Surprises() {
  const { surprises } = config
  const [flipped, setFlipped] = useState<boolean[]>(() => surprises.cards.map(() => false))
  const count = flipped.filter(Boolean).length

  return (
    <Section id="surprises" label={config.nav.surprises}>
      <SectionHeading eyebrow={surprises.eyebrow} title={surprises.title} intro={surprises.intro} />
      <ul className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2 md:gap-7">
        {surprises.cards.map((card, i) => (
          <FlipCard key={i} card={card} index={i} flipped={flipped[i]} onFlip={() => setFlipped((f) => f.map((v, j) => (j === i ? !v : v)))} />
        ))}
      </ul>
      <p className="mt-10 text-center text-sm text-cream/45" aria-live="polite">
        {count} / {surprises.cards.length} descubiertos
      </p>
    </Section>
  )
}

import { Camera, Heart, Laugh, MessageCircle, Music, Plane, Sparkles, Star, Plus, Minus, type LucideIcon } from 'lucide-react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { useRef, useState } from 'react'
import { config } from '../config'
import type { TimelineItem } from '../config.types'
import { Section } from '../components/Section'
import { SectionHeading } from '../components/SectionHeading'

const ICONS: Record<TimelineItem['icon'], LucideIcon> = {
  sparkles: Sparkles,
  camera: Camera,
  laugh: Laugh,
  message: MessageCircle,
  heart: Heart,
  star: Star,
  plane: Plane,
  music: Music,
}

function TimelineCard({ item, index }: { item: TimelineItem; index: number }) {
  const [open, setOpen] = useState(false)
  const Icon = ICONS[item.icon] ?? Sparkles
  const left = index % 2 === 0
  return (
    <li className="relative grid grid-cols-[2.5rem_1fr] gap-5 md:grid-cols-[1fr_3rem_1fr] md:gap-8">
      <motion.div
        className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-night text-gold shadow-[0_0_24px_rgba(214,183,122,0.25)] md:col-start-2 md:row-start-1 md:mx-auto md:h-12 md:w-12"
        initial={{ scale: 0.4, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ type: 'spring', stiffness: 200, damping: 18 }}
      >
        <Icon size={18} />
      </motion.div>
      <motion.article
        className={`glass group rounded-2xl p-6 transition-colors duration-500 hover:border-gold/30 md:row-start-1 md:p-7 ${
          left ? 'md:col-start-1 md:text-right' : 'md:col-start-3'
        }`}
        initial={{ opacity: 0, x: left ? -30 : 30, y: 10 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-xs font-medium tracking-[0.2em] text-gold uppercase">{item.date}</p>
        <h3 className="mt-2 font-serif text-2xl text-cream">{item.title}</h3>
        <p className="mt-3 leading-relaxed text-cream/70">{item.description}</p>
        {item.details && (
          <>
            <AnimatePresence initial={false}>
              {open && (
                <motion.p
                  key="details"
                  className="overflow-hidden leading-relaxed text-cream/60 italic"
                  initial={{ height: 0, opacity: 0, marginTop: 0 }}
                  animate={{ height: 'auto', opacity: 1, marginTop: 12 }}
                  exit={{ height: 0, opacity: 0, marginTop: 0 }}
                  transition={{ duration: 0.45 }}
                >
                  {item.details}
                </motion.p>
              )}
            </AnimatePresence>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className="mt-4 inline-flex items-center gap-1.5 text-xs tracking-wider text-gold/80 uppercase hover:text-gold"
            >
              {open ? <Minus size={14} /> : <Plus size={14} />}
              {open ? 'Leer menos' : 'Leer más'}
            </button>
          </>
        )}
      </motion.article>
    </li>
  )
}

export function Story() {
  const { story } = config
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 25 })

  return (
    <Section id="story" label={config.nav.story}>
      <SectionHeading eyebrow={story.eyebrow} title={story.title} intro={story.intro} />
      <div className="relative mx-auto max-w-5xl">
        <div aria-hidden="true" className="absolute top-0 bottom-0 left-5 w-px bg-cream/10 md:left-1/2 md:-translate-x-1/2">
          <motion.div className="h-full w-full origin-top bg-gradient-to-b from-gold via-gold to-rose" style={{ scaleY: progress }} />
        </div>
        <ol ref={listRef} className="relative space-y-12 md:space-y-16">
          {story.items.map((item, i) => (
            <TimelineCard key={i} item={item} index={i} />
          ))}
        </ol>
      </div>
    </Section>
  )
}

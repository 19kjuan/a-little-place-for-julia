import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { config } from '../config'
import type { Photo } from '../config.types'
import { Section } from '../components/Section'
import { SectionHeading } from '../components/SectionHeading'

const TILTS = [-4, 3, -2, 4, -3, 2, -1, 3]

function Polaroid({ photo, index, onOpen }: { photo: Photo; index: number; onOpen: () => void }) {
  const tilt = TILTS[index % TILTS.length]
  return (
    <motion.li
      initial={{ opacity: 0, y: 40, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay: (index % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ rotate: 0, y: -10, scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className="list-none"
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Ver recuerdo: ${photo.caption}`}
        className="paper block w-full rounded-[4px] p-3 pb-5 text-left shadow-[0_20px_50px_-15px_rgba(0,0,0,0.7)] transition-shadow duration-500 hover:shadow-[0_30px_60px_-15px_rgba(214,183,122,0.35)]"
      >
        <div className="relative aspect-square overflow-hidden bg-navy">
          <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent mix-blend-multiply" />
        </div>
        <div className="px-1 pt-4">
          <p className="font-serif text-lg leading-snug text-night italic">{photo.caption}</p>
          {photo.date && <p className="mt-1 text-[11px] tracking-widest text-night/50 uppercase">{photo.date}</p>}
        </div>
      </button>
    </motion.li>
  )
}

export function Memories() {
  const { memories } = config
  const [selected, setSelected] = useState<number | null>(null)
  const photo = selected !== null ? memories.photos[selected] : null

  useEffect(() => {
    if (selected === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
      if (e.key === 'ArrowRight') setSelected((s) => (s === null ? s : (s + 1) % memories.photos.length))
      if (e.key === 'ArrowLeft') setSelected((s) => (s === null ? s : (s - 1 + memories.photos.length) % memories.photos.length))
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [selected, memories.photos.length])

  return (
    <Section id="memories" label={config.nav.memories} className="overflow-hidden">
      <div aria-hidden="true" className="absolute top-1/3 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-rose/5 blur-3xl" />
      <SectionHeading eyebrow={memories.eyebrow} title={memories.title} intro={memories.intro} />
      <ul className="relative mx-auto grid max-w-5xl grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-8 md:grid-cols-3 md:gap-x-12 md:gap-y-14">
        {memories.photos.map((p, i) => (
          <Polaroid key={i} photo={p} index={i} onOpen={() => setSelected(i)} />
        ))}
      </ul>

      <AnimatePresence>
        {photo && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-night/85 p-5 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={photo.caption}
          >
            <motion.figure
              key={selected}
              className="paper relative w-full max-w-md rounded-[4px] p-4 pb-6 shadow-2xl"
              initial={{ scale: 0.9, rotate: -3, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={photo.src} alt={photo.alt} className="aspect-square w-full bg-navy object-cover" />
              <figcaption className="px-1 pt-5">
                <p className="font-serif text-xl text-night italic">{photo.caption}</p>
                {photo.date && <p className="mt-1 text-xs tracking-widest text-night/50 uppercase">{photo.date}</p>}
              </figcaption>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Cerrar"
                autoFocus
                className="absolute -top-3 -right-3 flex h-10 w-10 items-center justify-center rounded-full bg-night text-cream shadow-lg hover:text-gold"
              >
                <X size={18} />
              </button>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  )
}

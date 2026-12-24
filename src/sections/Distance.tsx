import { animate, motion, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { config } from '../config'
import { Section } from '../components/Section'
import { SectionHeading } from '../components/SectionHeading'
import { Globe, distanceKm } from './Globe'

const formatKm = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [display, setDisplay] = useState(0)
  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, { duration: 2.4, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setDisplay(v) })
    return () => controls.stop()
  }, [inView, value])
  return <span ref={ref}>{formatKm(Math.round(display))}</span>
}

export function Distance() {
  const { distance } = config
  const km = Math.round(distanceKm(distance.from, distance.to) / 10) * 10
  return (
    <Section id="distance" label={config.nav.distance} className="overflow-hidden">
      <SectionHeading eyebrow={distance.eyebrow} title={distance.title} />
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.1fr_1fr] md:gap-16">
        <motion.div
          className="relative mx-auto aspect-square w-full max-w-[520px]"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <Globe from={distance.from} to={distance.to} />
        </motion.div>
        <motion.div
          className="text-center md:text-left"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <p className="font-serif text-2xl leading-snug text-cream italic md:text-4xl md:leading-tight">“{distance.message}”</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-lg text-cream md:justify-start md:text-xl">
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-gold" />
              {distance.from.name} <span aria-hidden="true">{distance.from.flag}</span>
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-gold to-rose" />
            <span className="sr-only">—</span>
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-rose" />
              {distance.to.name} <span aria-hidden="true">{distance.to.flag}</span>
            </span>
          </div>
          {distance.showKilometers && (
            <div className="mt-10">
              <p className="gold-text font-serif text-5xl md:text-6xl">
                ≈ <Counter value={km} />
              </p>
              <p className="mt-2 text-sm tracking-wide text-cream/55">{distance.kilometersLabel}</p>
            </div>
          )}
        </motion.div>
      </div>
    </Section>
  )
}

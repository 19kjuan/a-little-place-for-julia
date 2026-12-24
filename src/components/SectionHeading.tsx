import { motion } from 'motion/react'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  intro?: string
}

export function SectionHeading({ eyebrow, title, intro }: SectionHeadingProps) {
  return (
    <motion.header
      className="mx-auto mb-14 max-w-2xl text-center md:mb-20"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="mb-4 flex items-center justify-center gap-3 text-[11px] font-medium tracking-[0.35em] text-gold uppercase">
        <span className="h-px w-8 bg-gold/50" />
        {eyebrow}
        <span className="h-px w-8 bg-gold/50" />
      </p>
      <h2 className="font-serif text-4xl leading-tight text-cream md:text-6xl">{title}</h2>
      {intro && <p className="mt-5 text-base leading-relaxed text-cream/65 md:text-lg">{intro}</p>}
    </motion.header>
  )
}

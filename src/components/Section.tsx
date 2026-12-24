import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  children: ReactNode
  className?: string
  label: string
}

export function Section({ id, children, className = '', label }: SectionProps) {
  return (
    <section id={id} aria-label={label} className={`relative scroll-mt-0 px-5 py-24 sm:px-8 md:py-36 ${className}`}>
      {children}
    </section>
  )
}

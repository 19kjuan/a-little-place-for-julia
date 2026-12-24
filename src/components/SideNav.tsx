import { motion, useScroll, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'

export interface NavItem {
  id: string
  label: string
}

export function SideNav({ items }: { items: NavItem[] }) {
  const [active, setActive] = useState(items[0]?.id)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    items.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [items])

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-gold via-[#f3e3bd] to-rose"
        style={{ scaleX }}
      />
      <nav aria-label="Secciones" className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 lg:block">
        <ul className="flex flex-col gap-4">
          {items.map((item) => {
            const isActive = item.id === active
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-label={item.label}
                  aria-current={isActive ? 'true' : undefined}
                  className="group flex items-center justify-end gap-3"
                >
                  <span
                    className={`text-[11px] tracking-wider transition-all duration-300 ${
                      isActive ? 'text-gold opacity-100' : 'translate-x-1 text-cream/60 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                    }`}
                  >
                    {item.label}
                  </span>
                  <span
                    className={`block rounded-full transition-all duration-500 ${
                      isActive ? 'h-2.5 w-2.5 bg-gold shadow-[0_0_12px_rgba(214,183,122,0.8)]' : 'h-1.5 w-1.5 bg-cream/30 group-hover:bg-cream/70'
                    }`}
                  />
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}

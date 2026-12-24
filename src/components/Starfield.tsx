import { useEffect, useRef } from 'react'

interface StarfieldProps {
  /** Stars per 10,000 px² of screen. */
  density?: number
  /** Floating golden particles that drift upwards. */
  particles?: number
  shootingStars?: boolean
  className?: string
}

interface Star {
  x: number
  y: number
  r: number
  base: number
  speed: number
  phase: number
  warm: boolean
}

interface Particle {
  x: number
  y: number
  r: number
  vy: number
  vx: number
  alpha: number
  hue: 'gold' | 'rose'
}

const GOLD = '214, 183, 122'
const ROSE = '217, 168, 181'

export function Starfield({ density = 1.2, particles = 24, shootingStars = true, className = '' }: StarfieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let stars: Star[] = []
    let motes: Particle[] = []
    let shooting: { x: number; y: number; vx: number; vy: number; life: number } | null = null
    let raf = 0
    let visible = true
    let last = performance.now()

    const makeParticle = (anyY: boolean): Particle => ({
      x: Math.random() * width,
      y: anyY ? Math.random() * height : height + 10,
      r: Math.random() * 1.6 + 0.6,
      vy: -(Math.random() * 0.25 + 0.08),
      vx: (Math.random() - 0.5) * 0.12,
      alpha: Math.random() * 0.5 + 0.25,
      hue: Math.random() < 0.7 ? 'gold' : 'rose',
    })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(420, Math.round(((width * height) / 10000) * density))
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() < 0.08 ? Math.random() * 1.1 + 0.9 : Math.random() * 0.8 + 0.2,
        base: Math.random() * 0.6 + 0.25,
        speed: Math.random() * 0.0015 + 0.0004,
        phase: Math.random() * Math.PI * 2,
        warm: Math.random() < 0.15,
      }))
      const pCount = width < 640 ? Math.round(particles * 0.6) : particles
      motes = Array.from({ length: pCount }, () => makeParticle(true))
    }

    const draw = (now: number) => {
      const dt = Math.min(now - last, 50)
      last = now
      ctx.clearRect(0, 0, width, height)

      for (const s of stars) {
        const a = reduced ? s.base : s.base * (0.55 + 0.45 * Math.sin(now * s.speed + s.phase))
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = s.warm ? `rgba(${GOLD}, ${a})` : `rgba(247, 243, 237, ${a})`
        ctx.fill()
      }

      for (const p of motes) {
        if (!reduced) {
          p.y += p.vy * dt * 0.06
          p.x += p.vx * dt * 0.06
          if (p.y < -10) Object.assign(p, makeParticle(false))
        }
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4)
        const c = p.hue === 'gold' ? GOLD : ROSE
        g.addColorStop(0, `rgba(${c}, ${p.alpha})`)
        g.addColorStop(1, `rgba(${c}, 0)`)
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2)
        ctx.fill()
      }

      if (shootingStars && !reduced) {
        if (!shooting && Math.random() < 0.0025) {
          shooting = { x: Math.random() * width * 0.7 + width * 0.2, y: Math.random() * height * 0.35, vx: -7, vy: 3.2, life: 1 }
        }
        if (shooting) {
          const s = shooting
          const tail = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 14, s.y - s.vy * 14)
          tail.addColorStop(0, `rgba(247, 243, 237, ${0.8 * s.life})`)
          tail.addColorStop(1, 'rgba(247, 243, 237, 0)')
          ctx.strokeStyle = tail
          ctx.lineWidth = 1.2
          ctx.beginPath()
          ctx.moveTo(s.x, s.y)
          ctx.lineTo(s.x - s.vx * 14, s.y - s.vy * 14)
          ctx.stroke()
          s.x += s.vx * dt * 0.06
          s.y += s.vy * dt * 0.06
          s.life -= 0.012 * dt * 0.06
          if (s.life <= 0) shooting = null
        }
      }

      if (!reduced && visible) raf = requestAnimationFrame(draw)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      last = performance.now()
      raf = requestAnimationFrame(draw)
    }

    resize()
    start()

    const ro = new ResizeObserver(() => {
      resize()
      if (reduced) draw(performance.now())
    })
    ro.observe(canvas)

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden
      if (visible && !reduced) start()
    })
    io.observe(canvas)

    const onVisibility = () => {
      visible = !document.hidden
      if (visible && !reduced) start()
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [density, particles, shootingStars])

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
}

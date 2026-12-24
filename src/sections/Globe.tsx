import { geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from 'd3-geo'
import type { Feature, FeatureCollection } from 'geojson'
import { useEffect, useRef, useState } from 'react'
import type { GeometryCollection, Topology } from 'topojson-specification'
import type { Place } from '../config.types'

const SIZE = 520
const R = 230
const C = SIZE / 2

export function distanceKm(a: Place, b: Place) {
  return geoDistance(a.coordinates, b.coordinates) * 6371
}

export function Globe({ from, to }: { from: Place; to: Place }) {
  const [countries, setCountries] = useState<FeatureCollection | null>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const refs = {
    graticule: useRef<SVGPathElement>(null),
    land: useRef<SVGPathElement>(null),
    from: useRef<SVGPathElement>(null),
    to: useRef<SVGPathElement>(null),
    arc: useRef<SVGPathElement>(null),
    arcGlow: useRef<SVGPathElement>(null),
    pinFrom: useRef<SVGGElement>(null),
    pinTo: useRef<SVGGElement>(null),
    comet: useRef<SVGGElement>(null),
  }

  useEffect(() => {
    let alive = true
    Promise.all([import('world-atlas/countries-110m.json'), import('topojson-client')]).then(([world, topojson]) => {
      if (!alive) return
      const topology = world.default as unknown as Topology<{ countries: GeometryCollection }>
      setCountries(topojson.feature(topology, topology.objects.countries) as FeatureCollection)
    })
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    if (!countries || !svgRef.current) return
    const fromFeature = countries.features.find((f) => String(f.id) === from.isoNumeric)
    const toFeature = countries.features.find((f) => String(f.id) === to.isoNumeric)
    const interpolate = geoInterpolate(from.coordinates, to.coordinates)
    const mid = interpolate(0.5)
    const projection = geoOrthographic().scale(R).translate([C, C]).clipAngle(90).precision(0.6)
    const path = geoPath(projection)
    const graticule = geoGraticule10()
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const STEPS = 64

    const lifted = (t: number): [number, number] | null => {
      const p = projection(interpolate(t))
      if (!p) return null
      const lift = 1 + 0.16 * Math.sin(Math.PI * t)
      return [C + (p[0] - C) * lift, C + (p[1] - C) * lift]
    }

    const setD = (el: SVGPathElement | null, d: string | null) => el?.setAttribute('d', d ?? '')
    const placePin = (el: SVGGElement | null, coords: [number, number]) => {
      const p = projection(coords)
      if (el && p) el.setAttribute('transform', `translate(${p[0]} ${p[1]})`)
    }

    const render = (time: number) => {
      const sway = reduced ? 0 : Math.sin(time / 5200) * 9
      projection.rotate([-mid[0] + sway, -mid[1] * 0.55, 0])
      setD(refs.graticule.current, path(graticule))
      setD(refs.land.current, path(countries))
      setD(refs.from.current, fromFeature ? path(fromFeature as Feature) : null)
      setD(refs.to.current, toFeature ? path(toFeature as Feature) : null)
      const pts: string[] = []
      for (let i = 0; i <= STEPS; i++) {
        const p = lifted(i / STEPS)
        if (p) pts.push(`${p[0].toFixed(1)},${p[1].toFixed(1)}`)
      }
      const d = pts.length ? `M${pts.join('L')}` : ''
      setD(refs.arc.current, d)
      setD(refs.arcGlow.current, d)
      placePin(refs.pinFrom.current, from.coordinates)
      placePin(refs.pinTo.current, to.coordinates)
      const t = reduced ? 0.5 : ((time / 3800) % 1.25) / 1.25
      const c = lifted(Math.min(t * 1.25, 1))
      if (refs.comet.current && c) {
        refs.comet.current.setAttribute('transform', `translate(${c[0]} ${c[1]})`)
        refs.comet.current.style.opacity = reduced ? '1' : String(Math.sin(Math.min(t * 1.25, 1) * Math.PI))
      }
    }

    let raf = 0
    let visible = false
    const loop = (time: number) => {
      render(time)
      if (visible && !reduced) raf = requestAnimationFrame(loop)
    }
    render(0)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && !reduced) raf = requestAnimationFrame(loop)
    })
    io.observe(svgRef.current)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [countries, from, to])

  return (
    <svg ref={svgRef} viewBox={`0 0 ${SIZE} ${SIZE}`} className="h-full w-full overflow-visible" role="img" aria-label={`Mapa: ${from.name} y ${to.name} conectados por una línea de luz`}>
      <defs>
        <radialGradient id="ocean" cx="40%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#223552" />
          <stop offset="60%" stopColor="#152238" />
          <stop offset="100%" stopColor="#0b1220" />
        </radialGradient>
        <radialGradient id="atmo" cx="50%" cy="50%" r="50%">
          <stop offset="85%" stopColor="#D6B77A" stopOpacity="0" />
          <stop offset="93%" stopColor="#D6B77A" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#D6B77A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="arcGradient" x1="0" x2="1">
          <stop offset="0%" stopColor="var(--color-gold)" />
          <stop offset="100%" stopColor="var(--color-rose)" />
        </linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      <circle cx={C} cy={C} r={R + 26} fill="url(#atmo)" />
      <circle cx={C} cy={C} r={R} fill="url(#ocean)" stroke="rgba(247,243,237,0.12)" />
      <path ref={refs.graticule} fill="none" stroke="rgba(247,243,237,0.05)" strokeWidth={0.6} />
      <path ref={refs.land} fill="rgba(247,243,237,0.09)" stroke="rgba(247,243,237,0.16)" strokeWidth={0.4} />
      <path ref={refs.from} fill="rgba(214,183,122,0.45)" stroke="var(--color-gold)" strokeWidth={0.8} />
      <path ref={refs.to} fill="rgba(217,168,181,0.45)" stroke="var(--color-rose)" strokeWidth={0.8} />
      <path ref={refs.arcGlow} fill="none" stroke="url(#arcGradient)" strokeWidth={6} opacity={0.5} filter="url(#glow)" />
      <path ref={refs.arc} fill="none" stroke="url(#arcGradient)" strokeWidth={1.8} strokeLinecap="round" strokeDasharray="3 5" className="globe-arc" />
      {[
        { ref: refs.pinFrom, color: 'var(--color-gold)' },
        { ref: refs.pinTo, color: 'var(--color-rose)' },
      ].map(({ ref, color }, i) => (
        <g key={i} ref={ref}>
          <circle r={12} fill={color} opacity={0.25} className="globe-pulse" />
          <circle r={4} fill={color} />
          <circle r={1.6} fill="#fff" />
        </g>
      ))}
      <g ref={refs.comet}>
        <circle r={9} fill="#fff" opacity={0.35} filter="url(#glow)" />
        <circle r={2.6} fill="#fff" />
      </g>
    </svg>
  )
}

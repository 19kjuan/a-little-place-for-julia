export function Moon({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <div className="absolute -inset-16 rounded-full bg-cream/5 blur-3xl" />
      <div
        className="relative h-full w-full rounded-full"
        style={{
          background: 'radial-gradient(circle at 35% 35%, #fffaf0 0%, #efe6d6 45%, #cfc3ad 100%)',
          boxShadow: '0 0 60px 10px rgba(247,243,237,0.18), inset -10px -8px 30px rgba(16,24,39,0.35)',
          maskImage: 'radial-gradient(circle at 78% 30%, transparent 46%, #000 47%)',
          WebkitMaskImage: 'radial-gradient(circle at 78% 30%, transparent 46%, #000 47%)',
        }}
      />
    </div>
  )
}

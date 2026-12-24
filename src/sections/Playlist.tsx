import { ExternalLink, Headphones, Music2, Play, CirclePlay } from 'lucide-react'
import { motion } from 'motion/react'
import { config } from '../config'
import { Section } from '../components/Section'
import { SectionHeading } from '../components/SectionHeading'
import { spotifySearchUrl, youtubeSearchUrl } from '../lib/text'

function Cover() {
  const { playlist } = config
  if (playlist.coverImage) {
    return <img src={playlist.coverImage} alt={`Portada de ${playlist.name}`} className="aspect-square w-full rounded-xl object-cover shadow-2xl" />
  }
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]" role="img" aria-label={`Portada de ${playlist.name}`}>
      <div className="absolute inset-0 bg-[linear-gradient(160deg,_#19283d_0%,_#2b3550_45%,_#8a6a78_85%,_#d9a8b5_100%)]" />
      <div className="absolute top-[14%] right-[16%] h-[18%] w-[18%] rounded-full bg-cream/90 shadow-[0_0_40px_rgba(247,243,237,0.6)]" />
      {[...Array(14)].map((_, i) => (
        <span
          key={i}
          className="absolute h-[2px] w-[2px] rounded-full bg-cream/80"
          style={{ top: `${(i * 37) % 60 + 6}%`, left: `${(i * 53) % 90 + 4}%`, opacity: 0.4 + ((i * 7) % 6) / 10 }}
        />
      ))}
      <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[30%] w-full">
        <path d="M0 18 Q 25 8 50 16 T 100 12 V30 H0Z" fill="rgba(16,24,39,0.55)" />
        <path d="M0 24 Q 30 16 60 22 T 100 20 V30 H0Z" fill="rgba(16,24,39,0.85)" />
      </svg>
      <div className="absolute inset-x-0 bottom-[8%] px-5">
        <p className="text-[9px] tracking-[0.3em] text-cream/70 uppercase">A Little Place</p>
        <p className="font-serif text-3xl leading-none text-cream italic">{playlist.name}</p>
      </div>
    </div>
  )
}

export function Playlist() {
  const { playlist } = config
  return (
    <Section id="playlist" label={config.nav.playlist}>
      <SectionHeading eyebrow={playlist.eyebrow} title={playlist.title} intro={playlist.intro} />
      <motion.div
        className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-cream/10 bg-gradient-to-b from-navy to-night shadow-2xl"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex flex-col items-center gap-6 bg-gradient-to-b from-rose/15 to-transparent p-6 sm:flex-row sm:items-end sm:p-8">
          <div className="w-48 shrink-0 sm:w-52">
            <Cover />
          </div>
          <div className="text-center sm:text-left">
            <p className="text-[11px] font-semibold tracking-[0.25em] text-cream/60 uppercase">Playlist</p>
            <h3 className="mt-1 font-serif text-4xl text-cream md:text-5xl">{playlist.name}</h3>
            <p className="mt-3 text-sm text-cream/60">{playlist.description}</p>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-cream/45 sm:justify-start">
              <Headphones size={13} /> {playlist.songs.length} canciones · hecha con cariño
            </p>
            {(playlist.spotifyPlaylistUrl || playlist.youtubePlaylistUrl) && (
              <div className="mt-5 flex flex-wrap justify-center gap-3 sm:justify-start">
                {playlist.spotifyPlaylistUrl && (
                  <a href={playlist.spotifyPlaylistUrl} target="_blank" rel="noopener noreferrer" className="btn-primary !px-5 !py-2.5">
                    <Play size={15} fill="currentColor" /> Escuchar en Spotify
                  </a>
                )}
                {playlist.youtubePlaylistUrl && (
                  <a href={playlist.youtubePlaylistUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    <CirclePlay size={16} /> Ver en YouTube
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <ol className="px-2 pb-4 sm:px-4">
          <li className="hidden grid-cols-[2rem_1fr_auto] gap-4 border-b border-cream/10 px-4 pb-2 text-[11px] tracking-widest text-cream/40 uppercase sm:grid">
            <span>#</span>
            <span>Título</span>
            <span>Escuchar</span>
          </li>
          {playlist.songs.map((song, i) => {
            const query = `${song.title} ${song.artist}`
            return (
              <motion.li
                key={i}
                className="group grid grid-cols-[1.5rem_1fr_auto] items-center gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-cream/5 sm:grid-cols-[2rem_1fr_auto] sm:gap-4 sm:px-4"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <span className="text-center text-sm text-cream/45 tabular-nums">
                  <span className="group-hover:hidden">{i + 1}</span>
                  <Music2 size={14} className="mx-auto hidden text-gold group-hover:block" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[15px] font-medium text-cream">{song.title}</p>
                  <p className="truncate text-sm text-cream/55">
                    {song.artist}
                    {song.duration && <span className="text-cream/35"> · {song.duration}</span>}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <a
                    href={song.spotifyUrl || spotifySearchUrl(query)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Escuchar ${song.title} en Spotify`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#1DB954]/30 px-3 py-1.5 text-xs text-[#7fd8a0] transition-colors hover:bg-[#1DB954]/15"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#1DB954]" />
                    <span className="hidden sm:inline">Spotify</span>
                    <ExternalLink size={12} className="sm:hidden" />
                  </a>
                  <a
                    href={song.youtubeUrl || youtubeSearchUrl(query)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ver ${song.title} en YouTube`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-rose/30 px-3 py-1.5 text-xs text-rose transition-colors hover:bg-rose/15"
                  >
                    <CirclePlay size={13} />
                    <span className="hidden sm:inline">YouTube</span>
                  </a>
                </div>
              </motion.li>
            )
          })}
        </ol>
      </motion.div>
    </Section>
  )
}

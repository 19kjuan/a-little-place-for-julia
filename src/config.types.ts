export interface ThemeColors {
  night: string
  navy: string
  cream: string
  gold: string
  rose: string
}

export interface TimelineItem {
  /** Texto libre: "14 de marzo de 2023", "Verano 2023"… */
  date: string
  title: string
  description: string
  /** Detalle opcional que aparece al pulsar "Leer más". */
  details?: string
  icon: 'sparkles' | 'camera' | 'laugh' | 'message' | 'heart' | 'star' | 'plane' | 'music'
}

export interface Photo {
  /** Ruta dentro de /public (p. ej. "/photos/mi-foto.jpg") o URL completa. */
  src: string
  alt: string
  caption: string
  /** Opcional. Déjalo vacío ("") para ocultarlo. */
  date?: string
}

export interface Song {
  title: string
  artist: string
  /** Opcional: enlace directo. Si se deja vacío se genera una búsqueda automática. */
  spotifyUrl?: string
  youtubeUrl?: string
  /** Opcional, solo informativo (p. ej. "3:45"). */
  duration?: string
}

export interface SurpriseCard {
  prompt: string
  message: string
}

export interface Place {
  name: string
  flag: string
  /** [longitud, latitud] */
  coordinates: [number, number]
  /** Código numérico ISO 3166-1 del país, para resaltarlo en el mapa. */
  isoNumeric: string
}

export interface SiteConfig {
  name: string
  theme: ThemeColors
  access: {
    enabled: boolean
    password: string
    title: string
    message: string
    hint: string
    placeholder: string
    button: string
    error: string
  }
  music: {
    src: string
    label: string
  }
  cover: {
    kicker: string
    title: string
    subtitle: string
    button: string
  }
  welcome: {
    title: string
    message: string
    conceptTitle: string
    conceptSubtitle: string
  }
  story: {
    eyebrow: string
    title: string
    intro: string
    items: TimelineItem[]
  }
  memories: {
    eyebrow: string
    title: string
    intro: string
    photos: Photo[]
  }
  letter: {
    eyebrow: string
    title: string
    intro: string
    envelopeLabel: string
    sealInitial: string
    hint: string
    greeting: string
    paragraphs: string[]
    closing: string
    signature: string
    closeButton: string
  }
  distance: {
    eyebrow: string
    title: string
    message: string
    from: Place
    to: Place
    showKilometers: boolean
    kilometersLabel: string
  }
  playlist: {
    eyebrow: string
    title: string
    intro: string
    name: string
    description: string
    coverImage: string
    spotifyPlaylistUrl: string
    youtubePlaylistUrl: string
    songs: Song[]
  }
  surprises: {
    eyebrow: string
    title: string
    intro: string
    tapHint: string
    cards: SurpriseCard[]
  }
  finale: {
    title: string
    subtitle: string
    closing: string
    button: string
  }
  nav: Record<'welcome' | 'story' | 'memories' | 'letter' | 'distance' | 'playlist' | 'surprises' | 'finale', string>
}

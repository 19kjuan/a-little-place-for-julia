/**
 * ─────────────────────────────────────────────────────────────
 *  A LITTLE PLACE FOR JULIA — ARCHIVO DE PERSONALIZACIÓN
 * ─────────────────────────────────────────────────────────────
 *  Todo el contenido de la página vive aquí: nombre, textos,
 *  fechas, recuerdos, fotos, carta, mensajes, canciones y colores.
 *  No hace falta tocar ningún otro archivo.
 *
 *  Los textos entre [corchetes] son marcadores para que escribas
 *  tus propios recuerdos. ¡Recuerda reemplazarlos todos!
 * ─────────────────────────────────────────────────────────────
 */
import type { SiteConfig } from './config.types'

const NAME = 'Julia'

export const config: SiteConfig = {
  name: NAME,

  /* ───────────── Colores ───────────── */
  theme: {
    night: '#101827', // Azul noche profundo (fondo)
    navy: '#19283D', // Azul oscuro (tarjetas)
    cream: '#F7F3ED', // Blanco crema (texto)
    gold: '#D6B77A', // Dorado suave (acentos)
    rose: '#D9A8B5', // Rosa empolvado (detalles)
  },

  /* ───────────── Contraseña de acceso ─────────────
   * Protección sencilla para que no entre cualquiera con el enlace.
   * NO es seguridad real: la contraseña queda dentro del código de la web.
   * Pon enabled: false para desactivarla. No distingue mayúsculas ni tildes. */
  access: {
    enabled: true,
    password: 'julia',
    title: 'Un pequeño lugar te espera',
    message: 'Este rincón fue creado solo para una persona.',
    hint: 'Pista: tu nombre, en minúsculas.',
    placeholder: 'Escribe la contraseña',
    button: 'Entrar',
    error: 'Mmm… esa no es. Inténtalo otra vez.',
  },

  /* ───────────── Música ambiental ─────────────
   * Nunca se reproduce sola: Julia decide si activarla.
   * Deja src vacío ('') para usar una melodía ambiental generada en el navegador,
   * o pon tu propio archivo (libre de derechos) en /public/music y escribe
   * su ruta, p. ej. '/music/ambiente.mp3'. */
  music: {
    src: '',
    label: 'Música ambiental',
  },

  /* ───────────── 1. Portada ───────────── */
  cover: {
    kicker: `A Little Place for ${NAME}`,
    title: `Para ${NAME}...`,
    subtitle: 'Hay personas que hacen que la vida sea un poquito más bonita.',
    button: 'Descubre tu regalo ♡',
  },

  /* ───────────── 2. Bienvenida ───────────── */
  welcome: {
    title: `Hola, ${NAME}. ❤️`,
    message:
      'Quizás no pueda entregarte este pequeño regalo en persona, pero quería encontrar una manera diferente de recordarte lo especial que eres para mí.',
    conceptTitle: `A Little Place for ${NAME}`,
    conceptSubtitle: 'Porque hay personas que, sin importar la distancia, siempre tienen un lugar especial.',
  },

  /* ───────────── 3. Nuestra historia (línea de tiempo) ─────────────
   * Añade, quita o reordena hitos libremente. Iconos disponibles:
   * sparkles, camera, laugh, message, heart, star, plane, music */
  story: {
    eyebrow: 'Capítulo I',
    title: 'Nuestra historia',
    intro: 'Dos años de amistad caben en muchos momentos. Estos son algunos de los que guardo con más cariño.',
    items: [
      {
        date: '21 de noviembre de 2025',
        title: 'El día que comenzó nuestra amistad',
        description:
          'Nos conocimos en Roblox, en un juego de voleibol. Te dije que estabas muy fuerte porque hacías muchos aces con tu saque, te reíste… y ahí empezamos a hablar. Terminamos pasándonos nuestros Instagram y desde entonces no paramos.',
        details: 'Quién iba a decir que un simple partido de voleibol en Roblox sería el comienzo de todo esto.',
        icon: 'sparkles',
      },
      {
        date: 'Los días siguientes',
        title: 'Nuestros primeros recuerdos',
        description:
          'Empezamos a jugar más seguido, casi siempre en Roblox y sobre todo a Murder Mystery. Siempre me ganabas, jajaja, y aun así yo volvía por más. Esos primeros días fueron los que hicieron que todo empezara a ser especial.',
        icon: 'camera',
      },
      {
        date: 'Cualquier día jugando',
        title: 'Momentos divertidos',
        description:
          'Aquella vez te pregunté si sabías qué era la salchipapa y me respondiste "patatas y salchichas, bomboclat". Me reí muchísimo y tú también te reíste. Y otra que no olvido: cuando jugábamos Murder Mystery y me ganabas una y otra vez.',
        icon: 'laugh',
      },
      {
        date: 'Entre partida y partida',
        title: 'Conversaciones inolvidables',
        description:
          'Esas charlas que empezaban hablando del juego y terminaban hablando de todo: de nuestras cosas, de lo mucho que nos reíamos y de lo bien que la pasábamos. Son de esas conversaciones que no olvidas aunque no recuerdes de qué hablabas.',
        icon: 'message',
      },
      {
        date: 'Hoy',
        title: 'Lo que ha significado nuestra amistad',
        description:
          'Lo que empezó con un partido de voleibol se convirtió en una de las amistades que más quiero. Jugábamos Roblox, sí, pero con el tiempo te volviste alguien muy importante para mí. Gracias por cada risa, cada partida y cada momento compartido.',
        icon: 'heart',
      },
    ],
  },

  /* ───────────── 4. Pequeños recuerdos (galería Polaroid) ─────────────
   * Sube tus fotos a /public/photos y cambia `src`, p. ej. '/photos/playa.jpg'.
   * Formatos recomendados: .jpg o .webp, idealmente de menos de 500 KB. */
  memories: {
    eyebrow: 'Capítulo II',
    title: 'Pequeños recuerdos',
    intro: 'Algunas imágenes que guardan pedacitos de estos dos años.',
    photos: [
      { src: '/photos/demo-1.svg', alt: 'Foto de demostración 1', caption: '[Descripción de este recuerdo]', date: '[Fecha opcional]' },
      { src: '/photos/demo-2.svg', alt: 'Foto de demostración 2', caption: '[Descripción de este recuerdo]', date: '' },
      { src: '/photos/demo-3.svg', alt: 'Foto de demostración 3', caption: '[Descripción de este recuerdo]', date: '[Fecha opcional]' },
      { src: '/photos/demo-4.svg', alt: 'Foto de demostración 4', caption: '[Descripción de este recuerdo]', date: '' },
      { src: '/photos/demo-5.svg', alt: 'Foto de demostración 5', caption: '[Descripción de este recuerdo]', date: '[Fecha opcional]' },
      { src: '/photos/demo-6.svg', alt: 'Foto de demostración 6', caption: '[Descripción de este recuerdo]', date: '' },
    ],
  },

  /* ───────────── 5. Una carta para Julia ─────────────
   * Cada elemento de `paragraphs` es un párrafo. */
  letter: {
    eyebrow: 'Capítulo III',
    title: `Una carta para ${NAME}`,
    intro: 'Hay cosas que merecen escribirse con calma.',
    envelopeLabel: `Para ${NAME}`,
    sealInitial: NAME.charAt(0),
    hint: 'Pulsa el sobre para abrirlo',
    greeting: `${NAME}:`,
    paragraphs: [
      'Dos años... y parece increíble pensar en todo lo que puede significar una amistad cuando llega una persona especial a tu vida.',
      'Quería hacer algo diferente para ti, algo que no fuera simplemente un mensaje más.',
      'A veces la distancia hace que no podamos compartir tantos momentos como quisiéramos, pero eso no significa que las personas dejen de ser importantes.',
      'Quiero que sepas que valoro muchísimo tu amistad, tu forma de ser y todos esos pequeños momentos que hemos compartido.',
      'Gracias por formar parte de mi vida y por estos dos años de amistad.',
      'Espero que todavía nos queden muchísimas historias por vivir, risas por compartir y recuerdos por crear.',
    ],
    closing: 'Con muchísimo cariño,',
    signature: 'Alguien que te quiere y te aprecia mucho. ❤️',
    closeButton: 'Guardar la carta',
  },

  /* ───────────── 6. Nuestra distancia ─────────────
   * Coordenadas [longitud, latitud]. Puedes poner las de vuestras ciudades. */
  distance: {
    eyebrow: 'Capítulo IV',
    title: 'Nuestra distancia',
    message: 'Un océano y miles de kilómetros pueden separarnos, pero no hacen menos especial una amistad.',
    from: { name: 'Colombia', flag: '🇨🇴', coordinates: [-74.08, 4.6], isoNumeric: '170' },
    to: { name: 'España', flag: '🇪🇸', coordinates: [-3.7, 40.42], isoNumeric: '724' },
    showKilometers: true,
    kilometersLabel: 'kilómetros (aprox.) que nunca han sido demasiados',
  },

  /* ───────────── 7. Una playlist para ti ─────────────
   * Las canciones de abajo son EJEMPLOS: cámbialas por las vuestras.
   * Si dejas spotifyUrl / youtubeUrl vacíos, se crea un enlace de búsqueda automático.
   * coverImage: deja '' para usar la portada generada, o pon '/photos/portada.jpg'. */
  playlist: {
    eyebrow: 'Capítulo V',
    title: 'Una playlist para ti',
    intro: 'Canciones que, de alguna forma, me recuerdan a ti.',
    name: `Para ${NAME}`,
    description: 'Una banda sonora para los kilómetros que nos separan.',
    coverImage: '',
    spotifyPlaylistUrl: '',
    youtubePlaylistUrl: '',
    songs: [
      { title: 'Count on Me', artist: 'Bruno Mars' },
      { title: 'Lean on Me', artist: 'Bill Withers' },
      { title: 'Here Comes the Sun', artist: 'The Beatles' },
      { title: 'Coincidir', artist: 'Macaco' },
      { title: 'Photograph', artist: 'Ed Sheeran' },
    ],
  },

  /* ───────────── 8. Mensajes sorpresa ───────────── */
  surprises: {
    eyebrow: 'Capítulo VI',
    title: 'Mensajes sorpresa',
    intro: 'Cuatro pequeños secretos. Pulsa cada tarjeta para descubrirlos.',
    tapHint: 'Pulsa para descubrir',
    cards: [
      {
        prompt: 'Algo que quiero que nunca olvides...',
        message:
          'Te quiero un montón y jamás dejaré que te pase nada malo. Me tienes a mí y puedes confiar plenamente en mí; siempre estaré ahí para ti, mi reina.',
      },
      {
        prompt: 'Una de las cosas que más aprecio de ti...',
        message:
          'Son todas las cosas, pero lo que más aprecio es tu ser; simplemente tú como eres, lo linda que eres, esa personita tan especial como te muestras tú misma siempre. Eso me encanta.',
      },
      {
        prompt: 'Un deseo que tengo para nuestra amistad...',
        message:
          'Poder conocerte en persona y compartir momentos inolvidables, y que nuestra gran y linda amistad no se quede detrás de una pantalla. Y sé que va a ser así: nos conoceremos y seremos muy buenos amigos… inolvidables.',
      },
      {
        prompt: 'Algo que quizás nunca te he dicho...',
        message:
          'Creo que ya te he dicho todo, jaja, pero me alegras los días: cada mañana al levantar veo tu mensajito y me sacas una sonrisa. De verdad eres muy especial para mí. Te quiero un montón, mi Julia.',
      },
    ],
  },

  /* ───────────── 9. Final ───────────── */
  finale: {
    title: `Gracias por estos dos años, ${NAME}.`,
    subtitle: 'Que la distancia nunca nos quite las ganas de seguir creando recuerdos.',
    closing: 'Esto es solo un pequeño recordatorio de lo especial que eres. ❤️',
    button: 'Volver a vivir este recuerdo',
  },

  /* ───────────── Navegación lateral ───────────── */
  nav: {
    welcome: 'Bienvenida',
    story: 'Nuestra historia',
    memories: 'Recuerdos',
    letter: 'La carta',
    distance: 'Distancia',
    playlist: 'Playlist',
    surprises: 'Sorpresas',
    finale: 'Final',
  },
}

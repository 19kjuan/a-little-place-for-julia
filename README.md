# A Little Place for Julia ❤️

> Porque hay personas que, sin importar la distancia, siempre tienen un lugar especial.

Experiencia web interactiva hecha con React, Vite, TypeScript, Tailwind CSS y Motion.

## Qué incluye

| # | Sección | Interacción |
|---|---------|-------------|
| 1 | Portada cinematográfica | Cielo estrellado, partículas, luna y botón «Descubre tu regalo ♡» |
| 2 | Bienvenida | Texto que aparece palabra a palabra |
| 3 | Nuestra historia | Línea de tiempo que se ilumina al hacer scroll, con «Leer más» opcional |
| 4 | Pequeños recuerdos | Polaroids con animación al pasar el cursor o tocar; se amplían al pulsarlas |
| 5 | Una carta para Julia | Sobre con sello de cera que se abre y revela la carta |
| 6 | Nuestra distancia | Globo terráqueo con una línea de luz Colombia — España |
| 7 | Una playlist para ti | Diseño tipo Spotify con enlaces a Spotify y YouTube |
| 8 | Mensajes sorpresa | Tarjetas que se giran para revelar mensajes |
| 9 | Final sorpresa | Escena con partículas y botón «Volver a vivir este recuerdo» |

Extras: música ambiental opcional (nunca se reproduce sola), contraseña sencilla, navegación lateral, barra de progreso, vista previa bonita al compartir por WhatsApp y soporte para «reducir movimiento».

## Requisitos

- [Node.js](https://nodejs.org) 20 o superior (incluye `npm`).

## Ejecutar en tu ordenador

```bash
npm install      # instala las dependencias (solo la primera vez)
npm run dev      # abre http://localhost:5173
```

Para probarlo en tu móvil (misma red Wi‑Fi): `npm run dev -- --host` y abre la dirección «Network» que aparece en la terminal.

Otros comandos:

```bash
npm run build    # comprueba tipos y genera la versión final en /dist
npm run preview  # sirve la versión final en http://localhost:4173
```

## Personalizar (todo en un solo archivo)

Abre **`src/config.ts`**. Ahí están el nombre, los colores, la contraseña, todos los textos, la línea de tiempo, las fotos, la carta, la distancia, las canciones y los mensajes sorpresa. No hace falta tocar ningún otro archivo.

> Los textos entre `[corchetes]` son marcadores para tus propios recuerdos. Búscalos con Ctrl+F `[` y reemplázalos todos antes de enviar el enlace.

### Nombre
Cambia `const NAME = 'Julia'` y se actualiza en toda la página.

### Fotos
1. Copia tus fotos en `public/photos/` (p. ej. `public/photos/playa.jpg`). Mejor `.jpg` o `.webp` de menos de 500 KB; las cuadradas quedan mejor.
2. En `memories.photos` cambia `src: '/photos/playa.jpg'`, la `caption` y, si quieres, la `date` (deja `''` para ocultarla).
3. Puedes añadir o quitar fotos libremente. Después borra los `demo-*.svg` si ya no los usas.

### Línea de tiempo
Edita `story.items`. Cada hito tiene `date`, `title`, `description`, `details` (opcional, aparece con «Leer más») e `icon` (`sparkles`, `camera`, `laugh`, `message`, `heart`, `star`, `plane`, `music`).

### Carta
Edita `letter.paragraphs` (un elemento por párrafo), `letter.closing` y `letter.signature`.

### Mensajes sorpresa
Edita `surprises.cards`: cada tarjeta tiene `prompt` (frente) y `message` (reverso).

### Canciones
Las canciones incluidas son **ejemplos**. En `playlist.songs` pon `title` y `artist`. Si dejas `spotifyUrl` / `youtubeUrl` vacíos se crea un enlace de búsqueda automático; para enlazar la canción exacta, copia el enlace desde Spotify («Compartir → Copiar enlace») o YouTube. Opcionalmente añade `spotifyPlaylistUrl` / `youtubePlaylistUrl` para un botón de la playlist completa y `coverImage` para una portada propia.

### Distancia
`distance.from` / `distance.to` usan coordenadas `[longitud, latitud]`. Por defecto son Bogotá y Madrid; puedes poner las de vuestras ciudades. Los kilómetros se calculan solos.

### Colores
Cambia los valores de `theme`. Se aplican a toda la página.

### Música ambiental
Por defecto suena una melodía suave generada en el navegador (sin archivos ni derechos de autor). Para usar tu propia música libre de derechos, copia el archivo a `public/music/` y pon `music.src: '/music/tu-archivo.mp3'`. En iPhone, si el interruptor de silencio está activado, la música no sonará.

### Contraseña
En `access`: `enabled` (true/false), `password` y `hint`. No distingue mayúsculas ni tildes. Se pide una vez por sesión del navegador.

> ⚠️ Es una protección **sencilla** para que no entre cualquiera con el enlace. **No es seguridad real**: la contraseña viaja dentro del código de la web y alguien con conocimientos técnicos podría verla. No pongas información privada sensible.

## Publicar gratis en Vercel

### Opción A — con GitHub (recomendada)
1. Crea un repositorio en [GitHub](https://github.com/new) y sube el proyecto:
   ```bash
   git add -A && git commit -m "A Little Place for Julia"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/a-little-place-for-julia.git
   git push -u origin main
   ```
2. Entra en [vercel.com](https://vercel.com), inicia sesión con GitHub y pulsa **Add New → Project**.
3. Importa el repositorio. Vercel detecta Vite automáticamente (la configuración está en `vercel.json`): **Build command** `npm run build`, **Output directory** `dist`.
4. Pulsa **Deploy**. En ~1 minuto tendrás un enlace como `https://a-little-place-for-julia.vercel.app`.

Cada vez que hagas `git push`, Vercel publicará los cambios automáticamente.

### Opción B — desde la terminal
```bash
npm i -g vercel
vercel          # primera vez: responde a las preguntas (los valores por defecto sirven)
vercel --prod   # publica la versión final
```

### Nombre del enlace
En Vercel: **Project → Settings → Domains** puedes cambiar el subdominio (p. ej. `para-julia.vercel.app`).

### Vista previa en WhatsApp
La imagen de vista previa es `public/og-image.png` (1200×630). En Vercel la URL absoluta se detecta sola. Si publicas en otro sitio, define la variable de entorno `VITE_SITE_URL=https://tu-dominio.com` antes de `npm run build`. Los textos de la vista previa están en `index.html` (`og:title`, `og:description`).

Consejo: envía el enlace primero a ti mismo para comprobar la vista previa y la contraseña desde el móvil.

## Estructura

```
src/
├── config.ts          ← TODO el contenido editable
├── config.types.ts    tipos del archivo de configuración
├── App.tsx            flujo: contraseña → portada → experiencia
├── components/        Starfield, Cover, PasswordGate, MusicToggle, SideNav…
├── sections/          Welcome, Story, Memories, Letter, Distance, Globe, Playlist, Surprises, Finale
└── lib/               música ambiental y utilidades
public/
├── photos/            tus fotos (y las de demostración)
├── music/             música propia opcional
└── og-image.png       imagen de vista previa para WhatsApp
```

# Para Paula — experiencia web (v1, local)

React 19 + TypeScript + Vite. Sin backend, sin cuentas, sin publicar nada en internet.

## Cómo ejecutarla

```powershell
cd "C:\Users\G4BO\Desktop\Claude\My Wife and Me\paula-web"
npm run dev
```

Abre <http://localhost:5173>. Para detener el servidor: `Ctrl + C` en la terminal.

Otros comandos:

| Comando | Para qué |
|---|---|
| `npm run fotos` | Optimiza las fotos de `fotos-originales/` a WebP en `src/assets/gallery/` (`npm run fotos -- 04` para una sola) |
| `npm run build` | Comprueba que todo compila y genera la versión final en `dist/` |
| `npm run preview` | Sirve la versión de `dist/` en local |

## Dónde están los contenidos (todo lo reemplazable)

| Archivo | Contenido |
|---|---|
| `src/data/site.ts` | Nombres de capítulos, portada, textos de introducción, **fecha de la cuenta regresiva**, footer |
| `src/data/gallery.ts` | Lista de fotos de la galería (alt, fecha y nota opcionales) |
| `src/data/interludes.ts` | Interludios fotográficos entre capítulos (qué fotos y qué composición). Las fotos usadas ahí no se repiten en la galería final |
| `src/data/timeline.ts` | Etapas y recuerdos de "Nuestra historia" |
| `src/data/songs.ts` | Las 8 canciones, la canción especial y la playlist |
| `src/data/gifts.ts` | Los 8 regalos y sus significados |
| `src/data/media.ts` | Enlace del video (YouTube o archivo propio) y subtítulos |
| `src/data/letter.ts` | Carta final |

Busca `TODO:` en esos archivos para ver todo lo provisional.

## Fotos

- **Galería:** los originales están en `fotos-originales/` (01.jpg … 26.png; `ORDEN.txt` dice de qué archivo vino cada uno). Para cambiar el orden o añadir fotos, renombra o añade archivos ahí y ejecuta `npm run fotos`.
- **Interludios:** pantallas propias entre capítulos, numeradas 1.1, 2.1, 3.1 y 5.1 (no cuentan como capítulos; la barra de progreso solo muestra los 8). En `src/data/interludes.ts` eliges qué fotos lleva cada uno y a qué capítulo sigue (`after`); la galería final (capítulo 07, antes de la cuenta regresiva) muestra automáticamente las fotos restantes.
- **Actualizar una sola foto:** `npm run fotos -- 04` regenera solo la foto 04 (las demás no se tocan).
- **Regalos:** coloca `regalo-01.webp` … `regalo-08.webp` en `src/assets/gifts/`.
- **Recuerdos:** coloca las fotos en `src/assets/timeline/` y escribe su ruta en `photo` dentro de `timeline.ts` (p. ej. `'timeline/2019-07-10.webp'`).

Si un archivo no existe, se muestra un placeholder marcado como "Fotografía pendiente".

## Video

En `src/data/media.ts`: cambia `youtubeUrl`, o pon un MP4 en `public/video/` y escribe su ruta en `localFile` (p. ej. `'/video/mensaje.mp4'`). Para subtítulos de un MP4, añade un `.vtt` en `public/video/` y escribe su ruta en `subtitles`.

## Carta final

Reemplaza los párrafos en `src/data/letter.ts` y cambia `isPlaceholder` a `false` para quitar la etiqueta "Texto de demostración".

## Cuenta regresiva

La fecha vive solo en `countdown` dentro de `src/data/site.ts` (hora de Bogotá). No se muestra en pantalla. Al llegar a cero el contador se queda en ceros y no revela nada.

## Sonido

- **Música ambiental:** empieza con un fundido lento al dejar la portada (nunca al cargar ni al abrir la carta). Si existe `src/assets/audio/ambiente.mp3` (o `.ogg`, `.m4a`, `.webm`, `.wav`) se usa ese archivo en bucle; si no, la web genera una ambientación instrumental suave. Para poner otra música, copia el archivo con ese nombre y vuelve a publicar.
- Tiene su propio botón (altavoz, arriba a la derecha); recuerda el silencio durante la sesión y no afecta a las canciones ni al video.
- Cuando suena una canción de Spotify o el video, la ambientación se apaga sola y vuelve al pausar o terminar (si no se silenció a mano).
- **Efectos:** botón aparte (icono de destello). Solo quedan: pasar de capítulo, abrir una foto, abrir un regalo y la carta final. La portada no tiene sonido.

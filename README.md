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
| `npm run fotos` | Optimiza las fotos de `fotos-originales/` a WebP en `src/assets/gallery/` |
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
- **Interludios:** cuatro pausas fotográficas dentro de los capítulos (inicio y final de Nuestra historia, final de Ocho canciones y final del Video). Cambia los números de foto en `src/data/interludes.ts`; la galería final (capítulo 07, antes de la cuenta regresiva) muestra automáticamente las fotos restantes.
- **Regalos:** coloca `regalo-01.webp` … `regalo-08.webp` en `src/assets/gifts/`.
- **Recuerdos:** coloca las fotos en `src/assets/timeline/` y escribe su ruta en `photo` dentro de `timeline.ts` (p. ej. `'timeline/2019-07-10.webp'`).

Si un archivo no existe, se muestra un placeholder marcado como "Fotografía pendiente".

## Video

En `src/data/media.ts`: cambia `youtubeUrl`, o pon un MP4 en `public/video/` y escribe su ruta en `localFile` (p. ej. `'/video/mensaje.mp4'`). Para subtítulos de un MP4, añade un `.vtt` en `public/video/` y escribe su ruta en `subtitles`.

## Carta final

Reemplaza los párrafos en `src/data/letter.ts` y cambia `isPlaceholder` a `false` para quitar la etiqueta "Texto de demostración".

## Cuenta regresiva

La fecha vive solo en `countdown` dentro de `src/data/site.ts` (hora de Bogotá). No se muestra en pantalla. Al llegar a cero el contador se queda en ceros y no revela nada.

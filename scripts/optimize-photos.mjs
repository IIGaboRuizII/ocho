/**
 * Genera versiones WebP optimizadas de las fotos de la galería.
 *
 *   Originales (no se modifican):  fotos-originales/01.jpg ... NN.jpg
 *   Resultado:                     src/assets/gallery/foto-01.webp (1800 px)
 *                                  src/assets/gallery/foto-01-thumb.webp (900 px)
 *
 * Solo cambia tamaño y formato; respeta la orientación de la cámara.
 * Uso:  npm run fotos            (todas)
 *       npm run fotos -- 04      (solo las indicadas; las demás no se tocan)
 */
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const srcDir = path.join(root, 'fotos-originales')
const outDir = path.join(root, 'src', 'assets', 'gallery')
const exts = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.tif', '.tiff'])

await mkdir(outDir, { recursive: true })
const only = process.argv.slice(2).map((a) => String(Number(a)).padStart(2, '0'))
const numOf = (f) => {
  const m = path.parse(f).name.match(/\d+/)
  return m ? String(Number(m[0])).padStart(2, '0') : null
}
const files = (await readdir(srcDir))
  .filter((f) => exts.has(path.extname(f).toLowerCase()))
  .filter((f) => !only.length || only.includes(numOf(f)))
  .sort()

let index = 0
const sizesPath = path.join(root, 'src', 'data', 'photo-sizes.json')
// Al procesar solo algunas fotos se conservan las medidas de las demás.
const sizes = only.length ? JSON.parse(await readFile(sizesPath, 'utf8')) : {}
for (const file of files) {
  index += 1
  const match = path.parse(file).name.match(/\d+/)
  const n = String(match ? Number(match[0]) : index).padStart(2, '0')
  const input = path.join(srcDir, file)
  await sharp(input).rotate().resize({ width: 1800, height: 1800, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(outDir, `foto-${n}.webp`))
  await sharp(input).rotate().resize({ width: 900, height: 900, fit: 'inside', withoutEnlargement: true }).webp({ quality: 76 }).toFile(path.join(outDir, `foto-${n}-thumb.webp`))
  const meta = await sharp(path.join(outDir, `foto-${n}.webp`)).metadata()
  sizes[`gallery/foto-${n}.webp`] = [meta.width, meta.height]
  console.log(`✓ ${file} → foto-${n}.webp (${meta.width}×${meta.height})`)
}
// Proporciones reales de cada foto: la galería las usa para no recortar ni deformar.
await writeFile(path.join(root, 'src', 'data', 'photo-sizes.json'), JSON.stringify(sizes, null, 2) + '\n')
console.log(`\n${files.length} fotos optimizadas en src/assets/gallery/`)

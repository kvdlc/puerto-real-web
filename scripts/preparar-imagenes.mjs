/**
 * Prepara las imágenes de Puerto Real para la web.
 *
 * Origen: /workspace/puerto-real (logos, fotos y planos entregados por diseño).
 * Destino: public/img/puerto-real y public/documentos.
 *
 * Reglas:
 * - Las fotos nativas son de 876 × 502 px: no se agrandan por encima de 1800 px.
 * - Los logos se reducen para web conservando la transparencia.
 * - El plano interactivo se publica a 2400 px de ancho; el PNG completo queda
 *   como descarga en alta.
 */
import { mkdir, copyFile, stat } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const origen = '/workspace/puerto-real'
const destino = join(raiz, 'public/img/puerto-real')
const documentos = join(raiz, 'public/documentos')

const TEAL = '#0B7F92'
const AMBAR = '#FAB216'

async function existe(ruta) {
  try {
    await stat(ruta)
    return true
  } catch {
    return false
  }
}

async function png(entrada, salida, ancho) {
  await sharp(entrada).resize({ width: ancho, withoutEnlargement: true }).png({ compressionLevel: 9 }).toFile(salida)
  console.log('png', salida)
}

async function jpg(entrada, salida, ancho, calidad = 82) {
  await sharp(entrada)
    .resize({ width: ancho, withoutEnlargement: true })
    .jpeg({ quality: calidad, progressive: true, mozjpeg: true })
    .toFile(salida)
  console.log('jpg', salida)
}

async function main() {
  await mkdir(destino, { recursive: true })
  await mkdir(documentos, { recursive: true })

  // --- Logos -------------------------------------------------------------
  await png(join(origen, 'logos/logo-puerto-real-color-2400dpi.png'), join(destino, 'logo-color.png'), 900)
  await png(join(origen, 'logos/logo-puerto-real-blanco-2400dpi.png'), join(destino, 'logo-blanco.png'), 1000)
  await png(join(origen, 'logos/logo-puerto-real-emblem-color.png'), join(destino, 'emblema.png'), 480)
  await png(join(origen, 'logos/logo-puerto-real-wordmark-color.png'), join(destino, 'wordmark.png'), 900)
  await png(join(origen, 'logos/logo-blis-corporation-blanco-600dpi.png'), join(destino, 'blis-corporation.png'), 360)
  await png(join(origen, 'logos/logo-mi-primer-hogar-blanco-600dpi.png'), join(destino, 'mi-primer-hogar.png'), 1200)

  // --- Fotos -------------------------------------------------------------
  const fotos = [
    ['01-aerea-entorno-puerto-real.jpg', 'foto-01-aerea-entorno.jpg', 1400],
    ['02-pimentel-chiclayo.jpg', 'foto-02-pimentel.jpg', 1600],
    ['03-urb-puerto-real-aerea.jpg', 'foto-03-urb-aerea.jpg', 1600],
    ['04-viviendas-render.jpg', 'foto-04-viviendas.jpg', 1600],
    ['05-areas-verdes.jpg', 'foto-05-areas-verdes.jpg', 1600],
  ]
  for (const [entrada, salida, ancho] of fotos) {
    await jpg(join(origen, 'fotos', entrada), join(destino, salida), ancho, 84)
  }
  // Hero: mismo aéreo de la urbanización, un poco más ancho para pantallas grandes.
  await jpg(join(origen, 'fotos/03-urb-puerto-real-aerea.jpg'), join(destino, 'hero.jpg'), 1800, 86)

  // --- Plano -------------------------------------------------------------
  await jpg(join(origen, 'planos/PLANO-PUERTO-REAL-1RA-ETAPA-2948px.png'), join(destino, 'plano-1ra-etapa.jpg'), 2400, 90)
  await copyFile(
    join(origen, 'planos/PLANO-PUERTO-REAL-1RA-ETAPA-2948px.png'),
    join(destino, 'plano-1ra-etapa-full.png'),
  )
  await jpg(join(origen, 'planos/FLYER-VINILO-PUERTO-REAL-web3000.jpg'), join(destino, 'flyer.jpg'), 2000, 86)
  await jpg(join(origen, 'planos/TARJETA-PRESENTACION-PUERTO-REAL-P1-2008px.png'), join(destino, 'tarjeta-frente.jpg'), 1500, 88)
  await jpg(join(origen, 'planos/TARJETA-PRESENTACION-PUERTO-REAL-P2-2008px.png'), join(destino, 'tarjeta-dorso.jpg'), 1500, 88)

  // --- Open Graph 1200 × 630 ---------------------------------------------
  const ogBase = await sharp(join(destino, 'hero.jpg'))
    .resize(1200, 630, { fit: 'cover', position: 'attention' })
    .modulate({ brightness: 0.62, saturation: 0.9 })
    .toBuffer()

  const capaOg = Buffer.from(`
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="${TEAL}" stop-opacity="0.97"/>
          <stop offset="0.62" stop-color="${TEAL}" stop-opacity="0.72"/>
          <stop offset="1" stop-color="#063C46" stop-opacity="0.35"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#g)"/>
      <rect x="72" y="404" width="248" height="50" fill="${AMBAR}"/>
      <text x="94" y="439" font-family="DejaVu Sans, Arial, sans-serif" font-weight="bold" font-size="28" letter-spacing="6" fill="#1E2A2D">PREVENTA</text>
      <text x="72" y="508" font-family="DejaVu Sans, Arial, sans-serif" font-weight="bold" font-size="40" fill="#ffffff">75 lotes en Pimentel</text>
      <text x="72" y="552" font-family="DejaVu Sans, Arial, sans-serif" font-size="26" fill="#ffffff" opacity="0.82">Chiclayo · Perú · Casas desde 60 m²</text>
      <text x="72" y="596" font-family="DejaVu Sans, Arial, sans-serif" font-size="21" fill="#FAB216" letter-spacing="1">4 manzanas · 4.932 m² · cochera incluida</text>
    </svg>`)

  const logoOg = await sharp(join(destino, 'logo-blanco.png')).resize({ width: 296 }).png().toBuffer()
  const logoMeta = await sharp(logoOg).metadata()
  await sharp(ogBase)
    .composite([
      { input: capaOg, top: 0, left: 0 },
      { input: logoOg, top: 52, left: 72 },
    ])
    .jpeg({ quality: 88, progressive: true })
    .toFile(join(destino, 'og.jpg'))
  console.log('og 1200x630', logoMeta.width, logoMeta.height)

  // --- Iconos e favicon --------------------------------------------------
  const icono = async (tamano, salida) => {
    const emblema = await sharp(join(destino, 'emblema.png'))
      .resize({ width: Math.round(tamano * 0.66) })
      .png()
      .toBuffer()
    const emblemaMeta = await sharp(emblema).metadata()
    await sharp({
      create: { width: tamano, height: tamano, channels: 4, background: TEAL },
    })
      .composite([
        {
          input: emblema,
          top: Math.round((tamano - emblemaMeta.height) / 2),
          left: Math.round((tamano - emblemaMeta.width) / 2),
        },
      ])
      .png({ compressionLevel: 9 })
      .toFile(join(destino, salida))
    console.log('icono', salida, tamano)
  }
  await icono(512, 'icon-512.png')
  await icono(192, 'icon-192.png')
  await icono(512, 'icon-maskable-512.png')
  await icono(180, 'apple-touch-icon.png')
  await icono(64, 'favicon.png')

  // --- Documentos --------------------------------------------------------
  const docs = [
    ['PLANO-PUERTO-REAL-1RA-ETAPA.pdf', 'PLANO-PUERTO-REAL-1RA-ETAPA.pdf'],
    ['FLYER-VINILO-PUERTO-REAL.pdf', 'FLYER-VINILO-PUERTO-REAL.pdf'],
    ['TARJETA-PRESENTACION-PUERTO-REAL.pdf', 'TARJETA-PRESENTACION-PUERTO-REAL.pdf'],
    ['LINEA-DE-TIEMPO-PUERTO-REAL.pdf', 'LINEA-DE-TIEMPO-PUERTO-REAL.pdf'],
  ]
  for (const [entrada, salida] of docs) {
    if (await existe(join(origen, 'planos', entrada))) {
      await copyFile(join(origen, 'planos', entrada), join(documentos, salida))
      console.log('pdf', salida)
    }
  }
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})

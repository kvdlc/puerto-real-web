/**
 * Capturas y verificación de Puerto Real · Urbanización.
 *
 * Uso: node scripts/capturar.mjs [url]
 *
 * Deja las capturas en `capturas/`, imprime un resumen JSON y cierra el
 * navegador al terminar. No envía el formulario para no crear leads de prueba.
 */
import { createRequire } from 'node:module'
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'

const require = createRequire('/workspace/.tools/package.json')
const { chromium } = require('playwright')

const URL = process.argv[2] ?? 'http://127.0.0.1:3111/'
const SALIDA = '/workspace/puerto-real-web/capturas'

await mkdir(SALIDA, { recursive: true })

const navegador = await chromium.launch({
  executablePath: '/usr/bin/chromium',
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
})

const resumen = {}

async function nuevaPagina(ancho, alto, url = URL) {
  const contexto = await navegador.newContext({
    viewport: { width: ancho, height: alto },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
    locale: 'es-PE',
    serviceWorkers: 'block',
  })
  const pagina = await contexto.newPage()
  const errores = []
  pagina.on('console', (mensaje) => {
    if (mensaje.type() === 'error') errores.push(mensaje.text())
  })
  pagina.on('pageerror', (error) => errores.push(String(error)))
  await pagina.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 })
  await pagina.evaluate(() => document.fonts.ready)
  await pagina.waitForTimeout(900)
  return { contexto, pagina, errores }
}

async function cargarLazy(pagina) {
  const alto = await pagina.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < alto; y += 650) {
    await pagina.evaluate((posicion) => window.scrollTo(0, posicion), y)
    await pagina.waitForTimeout(55)
  }
  await pagina.evaluate(() => window.scrollTo(0, 0))
  await pagina.waitForTimeout(500)
}

async function desborde(pagina) {
  return pagina.evaluate(() => {
    const doc = document.documentElement
    const culpables = []
    if (doc.scrollWidth > doc.clientWidth + 1) {
      for (const el of document.querySelectorAll('body *')) {
        const r = el.getBoundingClientRect()
        if (r.right > doc.clientWidth + 1 || r.left < -1) {
          culpables.push({
            tag: el.tagName,
            clase: (el.getAttribute('class') ?? '').slice(0, 120),
            derecha: Math.round(r.right),
            izquierda: Math.round(r.left),
          })
        }
      }
    }
    return {
      scrollWidth: doc.scrollWidth,
      clientWidth: doc.clientWidth,
      culpables: culpables.slice(0, 10),
    }
  })
}

async function imagenesRotas(pagina) {
  return pagina.evaluate(() =>
    [...document.images]
      .filter((img) => img.complete && img.naturalWidth === 0)
      .map((img) => img.getAttribute('src')),
  )
}

async function ocultarFijos(pagina) {
  await pagina.addStyleTag({
    content:
      'header,.wa-flotante,button[aria-label="Volver arriba"],a[aria-label^="Escribir al equipo"],a[aria-label*="WhatsApp"]{display:none!important}',
  })
}

async function irA(pagina, id) {
  const existe = await pagina.evaluate((seccion) => Boolean(document.getElementById(seccion)), id)
  if (!existe) return false
  await pagina.evaluate((seccion) => {
    const el = document.getElementById(seccion)
    if (!el) return
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 92,
      behavior: 'instant',
    })
  }, id)
  await pagina.waitForTimeout(350)
  return true
}

try {
  // ---------- Desktop 1440 ----------
  {
    const { contexto, pagina, errores } = await nuevaPagina(1440, 900)
    await cargarLazy(pagina)
    await pagina.screenshot({ path: join(SALIDA, 'hero-desktop.png') })

    const hotspots = await pagina.locator('#plano button[data-lote]').count()
    const filas = await pagina.locator('#lotes tbody tr').count()
    const opcionesLote = await pagina.locator('#contacto select#pr-lote option').count()

    await irA(pagina, 'proyecto')
    await pagina.screenshot({ path: join(SALIDA, 'proyecto-desktop.png') })

    await irA(pagina, 'plano')
    await pagina.locator('#plano button[data-lote="B-03"]').click()
    await pagina.waitForTimeout(400)
    const panel = (await pagina.locator('[data-testid="lote-seleccionado"]').textContent())?.trim()
    const panelTexto = await pagina.locator('#plano').innerText()
    await pagina.screenshot({ path: join(SALIDA, 'plano-desktop.png') })

    await irA(pagina, 'lotes')
    const botonB = pagina.locator('#lotes button', { hasText: 'Manzana B' }).first()
    if (await botonB.count()) {
      await botonB.click()
      await pagina.waitForTimeout(250)
    }
    const filasB = await pagina.locator('#lotes tbody tr').count()
    await pagina.screenshot({ path: join(SALIDA, 'lotes-desktop.png') })
    const botonTodas = pagina.locator('#lotes button', { hasText: 'Todas' }).first()
    if (await botonTodas.count()) await botonTodas.click()

    await irA(pagina, 'producto')
    await pagina.screenshot({ path: join(SALIDA, 'producto-desktop.png') })

    await irA(pagina, 'mivivienda')
    await pagina.screenshot({ path: join(SALIDA, 'mivivienda-desktop.png') })
    const pasosMivivienda = await pagina.locator('#mivivienda ol li').count()
    const fuentesMivivienda = await pagina.locator('#mivivienda a[href^="https://www.gob.pe/"]').count()
    const formularioMivivienda = await pagina.locator('#mivivienda input#pr-mv-nombre').count()
    const textoMivivienda = await pagina.locator('#mivivienda').innerText()

    await irA(pagina, 'servicios')
    await pagina.screenshot({ path: join(SALIDA, 'servicios-desktop.png') })

    await irA(pagina, 'galeria')
    await pagina.screenshot({ path: join(SALIDA, 'galeria-desktop.png') })

    await irA(pagina, 'ubicacion')
    await pagina.screenshot({ path: join(SALIDA, 'ubicacion-desktop.png') })

    await irA(pagina, 'desarrolladores')
    await pagina.screenshot({ path: join(SALIDA, 'desarrolladores-desktop.png') })

    await irA(pagina, 'contacto')
    await pagina.screenshot({ path: join(SALIDA, 'contacto-desktop.png') })

    await pagina.evaluate(() => window.scrollTo(0, 0))
    await pagina.waitForTimeout(300)
    await pagina.screenshot({ path: join(SALIDA, 'home-desktop-full.png'), fullPage: true })

    await ocultarFijos(pagina)
    for (const [id, archivo] of [
      ['proyecto', 'sec-proyecto.png'],
      ['plano', 'sec-plano.png'],
      ['lotes', 'sec-lotes.png'],
      ['producto', 'sec-producto.png'],
      ['mivivienda', 'sec-mivivienda.png'],
      ['servicios', 'sec-servicios.png'],
      ['galeria', 'sec-galeria.png'],
      ['ubicacion', 'sec-ubicacion.png'],
      ['desarrolladores', 'sec-desarrolladores.png'],
      ['contacto', 'sec-contacto.png'],
    ]) {
      const el = pagina.locator(`#${id}`)
      if (await el.count()) {
        await el.scrollIntoViewIfNeeded()
        await pagina.waitForTimeout(250)
        await el.screenshot({ path: join(SALIDA, archivo) }).catch(() => {})
      }
    }

    const datos = await desborde(pagina)
    const rotas = await imagenesRotas(pagina)
    const titulo = await pagina.title()
    const canonical = await pagina.getAttribute('link[rel="canonical"]', 'href')
    const og = await pagina.getAttribute('meta[property="og:image"]', 'content')
    const jsonLd = await pagina.locator('script[type="application/ld+json"]').first().textContent()

    resumen.desktop = {
      ...datos,
      rotas,
      errores,
      titulo,
      canonical,
      og,
      jsonLdValido: (() => {
        try {
          JSON.parse(jsonLd ?? '')
          return true
        } catch {
          return false
        }
      })(),
      hotspots,
      filas,
      filasB,
      opcionesLote,
      pasosMivivienda,
      fuentesMivivienda,
      formularioMivivienda,
      miviviendaMuestraAviso: textoMivivienda.includes('La postulación y el otorgamiento dependen del Fondo Mivivienda'),
      loteSeleccionado: panel,
      panelMuestra6620: panelTexto.includes('66,20 m²'),
    }
    await contexto.close()
  }

  // ---------- Tablet 1024 ----------
  {
    const { contexto, pagina, errores } = await nuevaPagina(1024, 768)
    await cargarLazy(pagina)
    await pagina.screenshot({ path: join(SALIDA, 'hero-tablet.png') })
    await ocultarFijos(pagina)
    await irA(pagina, 'plano')
    await pagina.screenshot({ path: join(SALIDA, 'plano-tablet.png') })
    await irA(pagina, 'lotes')
    await pagina.screenshot({ path: join(SALIDA, 'lotes-tablet.png') })
    await irA(pagina, 'mivivienda')
    await pagina.screenshot({ path: join(SALIDA, 'mivivienda-tablet.png') })
    await irA(pagina, 'contacto')
    await pagina.screenshot({ path: join(SALIDA, 'contacto-tablet.png') })
    const datos = await desborde(pagina)
    const rotas = await imagenesRotas(pagina)
    resumen.tablet = { ...datos, rotas, errores }
    await contexto.close()
  }

  // ---------- Móvil 390 ----------
  {
    const { contexto, pagina, errores } = await nuevaPagina(390, 844)
    await cargarLazy(pagina)
    await pagina.screenshot({ path: join(SALIDA, 'hero-movil.png') })

    const abrir = pagina.getByRole('button', { name: 'Abrir menú' })
    if (await abrir.count()) {
      await abrir.click()
      await pagina.waitForTimeout(500)
      await pagina.screenshot({ path: join(SALIDA, 'menu-movil.png') })
      const cerrar = pagina.getByRole('button', { name: 'Cerrar menú' })
      if (await cerrar.count()) await cerrar.click()
      await pagina.waitForTimeout(400)
    }

    await ocultarFijos(pagina)

    for (const [id, archivo] of [
      ['proyecto', 'proyecto-movil.png'],
      ['plano', 'plano-movil.png'],
      ['lotes', 'lotes-movil.png'],
      ['producto', 'producto-movil.png'],
      ['mivivienda', 'mivivienda-movil.png'],
      ['servicios', 'servicios-movil.png'],
      ['galeria', 'galeria-movil.png'],
      ['ubicacion', 'ubicacion-movil.png'],
      ['desarrolladores', 'desarrolladores-movil.png'],
      ['contacto', 'contacto-movil.png'],
    ]) {
      if (await irA(pagina, id)) {
        await pagina.screenshot({ path: join(SALIDA, archivo) })
        if (id === 'mivivienda') {
          await pagina
            .locator('#mivivienda')
            .screenshot({ path: join(SALIDA, 'sec-mivivienda-movil.png') })
            .catch(() => {})
        }
        if (id === 'plano') {
          await pagina.evaluate(() => {
            const contenedor = document.querySelector('#plano .scroll-fino')
            if (!contenedor) return
            const arriba = contenedor.getBoundingClientRect().top + window.scrollY
            window.scrollTo({ top: arriba - 20, behavior: 'instant' })
          })
          await pagina.waitForTimeout(300)
          await pagina.screenshot({ path: join(SALIDA, 'plano-detalle-movil.png') })
        }
      }
    }

    await irA(pagina, 'galeria')
    const foto = pagina.locator('#galeria button:has(img)').first()
    if (await foto.count()) {
      await foto.click()
      await pagina.waitForTimeout(500)
      await pagina.screenshot({ path: join(SALIDA, 'galeria-visor.png') })
      const cerrarVisor = pagina.getByRole('button', { name: 'Cerrar imagen' })
      if (await cerrarVisor.count()) {
        await cerrarVisor.click()
        await pagina.waitForTimeout(300)
      }
    }

    const datos = await desborde(pagina)
    const rotas = await imagenesRotas(pagina)
    resumen.movil = { ...datos, rotas, errores }
    await contexto.close()
  }

  // ---------- Política de privacidad ----------
  for (const [ancho, alto, archivo] of [
    [1440, 900, 'politica-desktop.png'],
    [390, 844, 'politica-movil.png'],
  ]) {
    const { contexto, pagina, errores } = await nuevaPagina(
      ancho,
      alto,
      `${URL.replace(/\/$/, '')}/politica-de-privacidad`,
    )
    await pagina.screenshot({ path: join(SALIDA, archivo) })
    const datos = await desborde(pagina)
    resumen[archivo.includes('movil') ? 'privacidadMovil' : 'privacidadDesktop'] = {
      ...datos,
      errores,
    }
    await contexto.close()
  }
} finally {
  await navegador.close()
}

console.log(JSON.stringify(resumen, null, 2))

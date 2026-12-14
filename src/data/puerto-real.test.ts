import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  AREA_MAXIMA,
  AREA_MINIMA,
  AREA_TOTAL,
  GALERIA,
  LOTES,
  LOTES_ORDENADOS,
  MANZANAS,
  PLANO,
  PRECIO_MAXIMO,
  PRECIO_MINIMO,
  PRECIO_TOTAL,
  RESUMEN_MANZANAS,
  TOTAL_LOTES,
  ZONAS,
} from './puerto-real'
import { formatoM2, formatoMoneda } from '~/lib/format'

describe('lotes de Puerto Real', () => {
  it('publica exactamente 75 lotes', () => {
    expect(TOTAL_LOTES).toBe(75)
    expect(LOTES).toHaveLength(75)
  })

  it('reparte los lotes en 4 manzanas con los conteos del plano', () => {
    expect(MANZANAS).toEqual(['A', 'B', 'C', 'D'])
    expect(RESUMEN_MANZANAS.map((resumen) => [resumen.manzana, resumen.lotes])).toEqual([
      ['A', 15],
      ['B', 16],
      ['C', 18],
      ['D', 26],
    ])
  })

  it('suma 4.932,00 m² y 932.774 de precio', () => {
    expect(AREA_TOTAL).toBe(4932)
    expect(PRECIO_TOTAL).toBe(932774)
    expect(AREA_MINIMA).toBe(60)
    expect(AREA_MAXIMA).toBe(118.7)
    expect(PRECIO_MINIMO).toBe(9900)
    expect(PRECIO_MAXIMO).toBe(19585)
  })

  it('suma por manzana las superficies y precios del archivo', () => {
    expect(RESUMEN_MANZANAS.map((resumen) => resumen.area)).toEqual([
      1008.8, 1080.3, 1150.6, 1692.3,
    ])
    expect(RESUMEN_MANZANAS.map((resumen) => resumen.precioTotal)).toEqual([
      176451, 226245, 227849, 302229,
    ])
  })

  it('usa la numeración corregida 01–16 en la manzana B', () => {
    const manzanaB = LOTES.filter((lote) => lote.manzana === 'B')
    expect(new Set(manzanaB.map((lote) => lote.numero)).size).toBe(16)
    expect(manzanaB.map((lote) => lote.numero)).toEqual(
      Array.from({ length: 16 }, (_, indice) => String(indice + 1).padStart(2, '0')),
    )
    // El plano impreso repite "02"; el dato original se conserva.
    expect(manzanaB.filter((lote) => lote.rotulo === '02').length).toBe(8)
  })

  it('mantiene códigos únicos y coherentes con la manzana', () => {
    const codigos = LOTES.map((lote) => lote.codigo)
    expect(new Set(codigos).size).toBe(75)
    for (const lote of LOTES) {
      expect(lote.codigo).toBe(`${lote.manzana}-${lote.numero}`)
    }
    expect(LOTES_ORDENADOS.map((lote) => lote.codigo)).toEqual(codigos)
  })

  it('ubica cada hotspot dentro del plano', () => {
    for (const lote of LOTES) {
      expect(lote.x).toBeGreaterThan(0)
      expect(lote.x).toBeLessThan(100)
      expect(lote.y).toBeGreaterThan(0)
      expect(lote.y).toBeLessThan(100)
    }
  })

  it('publica las dos zonas con su superficie exacta', () => {
    expect(ZONAS.map((zona) => [zona.nombre, zona.area])).toEqual([
      ['Educación 01', 800.6],
      ['Recreación 3', 966.6],
    ])
  })

  it('usa el plano de 2948 × 2160 px', () => {
    expect(PLANO.ancho).toBe(2948)
    expect(PLANO.alto).toBe(2160)
    expect(PLANO.src).toContain('plano-1ra-etapa')
  })

  it('incluye las 5 fotos y las piezas del plano y del flyer en la galería', () => {
    expect(GALERIA).toHaveLength(9)
    expect(GALERIA.filter((pieza) => pieza.categoria === 'planos')).toHaveLength(1)
    expect(GALERIA.filter((pieza) => pieza.categoria === 'piezas')).toHaveLength(3)
    expect(GALERIA.filter((pieza) => pieza.categoria !== 'planos' && pieza.categoria !== 'piezas')).toHaveLength(5)
  })
})

describe('formatos de la moneda', () => {
  it('formatea los precios en US$ sin decimales', () => {
    expect(formatoMoneda(9900)).toBe('US$ 9.900')
    expect(formatoMoneda(19585)).toBe('US$ 19.585')
    expect(formatoMoneda(932774)).toBe('US$ 932.774')
  })

  it('formatea superficies con dos decimales y m²', () => {
    expect(formatoM2(4932)).toBe('4.932,00 m²')
    expect(formatoM2(118.7)).toBe('118,70 m²')
  })
})

/**
 * Términos de los proyectos anteriores que no deben aparecer en la web.
 * Se arman por fragmentos para que el propio test no sea una mención.
 */
const PROHIBIDAS = [
  'mon' + 'tana',
  'cum' + 'bres',
  'vic' + 'toria',
  'arka' + 'dia',
  'ven' + 'tura',
  'monte' + 'bello',
]

function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

function archivosDeTexto(directorio: string, acumulado: string[] = []): string[] {
  for (const entrada of readdirSync(directorio)) {
    const ruta = join(directorio, entrada)
    if (statSync(ruta).isDirectory()) {
      archivosDeTexto(ruta, acumulado)
      continue
    }
    if (/\.(ts|tsx|css|json|txt|xml|webmanifest|md|html)$/.test(entrada)) {
      acumulado.push(ruta)
    }
  }
  return acumulado
}

describe('limpieza de marca', () => {
  it('no menciona proyectos anteriores en el código ni en los metadatos públicos', () => {
    const raiz = process.cwd()
    const archivos = [
      ...archivosDeTexto(join(raiz, 'src')),
      ...archivosDeTexto(join(raiz, 'public')),
    ].filter((ruta) => !ruta.endsWith('puerto-real.test.ts'))

    const hallazgos: string[] = []
    for (const archivo of archivos) {
      const contenido = normalizar(readFileSync(archivo, 'utf8'))
      for (const palabra of PROHIBIDAS) {
        if (contenido.includes(palabra)) {
          hallazgos.push(`${archivo.replace(`${raiz}/`, '')}: ${palabra}`)
        }
      }
    }

    expect(hallazgos).toEqual([])
  })
})

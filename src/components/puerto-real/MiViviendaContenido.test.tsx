import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { MiViviendaContenido } from './MiViviendaContenido'
import {
  AVISO_MIVIVIENDA,
  CTA_MIVIVIENDA,
  FUENTES_MIVIVIENDA,
  NOTA_BONO,
} from '~/data/mivivienda'

function renderizar(): string {
  return renderToStaticMarkup(
    <MiViviendaContenido
      formulario={<div data-testid="formulario-mivivienda">Formulario de asesoría</div>}
    />,
  )
}

function ancla(html: string, url: string): string {
  const escapada = url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return html.match(new RegExp(`<a[^>]*href="${escapada}"[^>]*>`))?.[0] ?? ''
}

describe('sección MiVivienda', () => {
  const html = renderizar()

  it('se monta como sección anclable con el título pedido', () => {
    expect(html).toContain('id="mivivienda"')
    expect(html).toContain('Cómo comprar con el Fondo MiVivienda')
    expect(html).toContain('Fondo MiVivienda')
  })

  it('muestra las dos tarjetas con sus requisitos y beneficios', () => {
    expect(html).toContain('Techo Propio (AVN)')
    expect(html).toContain('Nuevo Crédito Mivivienda')
    expect(html).toContain('Recomendado para Puerto Real')
    expect(html).toContain('Ingreso familiar mensual no mayor a S/ 3.715')
    expect(html).toContain('S/ 2.071')
    expect(html).toContain('S/ 64.200 a S/ 464.200')
    expect(html).toContain('Mínima 7,5 %')
    expect(html).toContain('Bono del Buen Pagador (BBP)')
    expect(html.match(/Requisitos/g)?.length).toBe(2)
    expect(html.match(/Beneficios/g)?.length).toBe(2)
  })

  it('numera y describe los 3 pasos de la postulación', () => {
    expect(html).toContain('Techo Propio en 3 pasos')
    for (const paso of ['01', '02', '03']) expect(html).toContain(`Paso ${paso}`)
    expect(html).toContain('Inscribe tu grupo familiar')
    expect(html).toContain('Presenta tus documentos')
    expect(html).toContain('Revisa la publicación de elegibles')
    expect(html.match(/Paso 0[1-3]/g)).toHaveLength(3)
  })

  it('incluye el aviso, la nota del bono y el CTA', () => {
    expect(html).toContain(AVISO_MIVIVIENDA)
    expect(html).toContain(NOTA_BONO)
    expect(html).toContain(CTA_MIVIVIENDA)
    expect(html).toContain('data-testid="formulario-mivivienda"')
  })

  it('enlaza las fuentes oficiales en pestaña nueva y sin opener', () => {
    for (const fuente of FUENTES_MIVIVIENDA) {
      const etiqueta = ancla(html, fuente.url)
      expect(etiqueta, `falta el enlace a ${fuente.url}`).not.toBe('')
      expect(etiqueta).toContain('target="_blank"')
      expect(etiqueta).toContain('rel="noopener noreferrer"')
      expect(html).toContain(fuente.url)
    }
  })

  it('publica los precios en soles, no en dólares', () => {
    expect(html).toContain('S/ 9.900')
    expect(html).not.toContain('US$')
    expect(html).not.toContain('USD')
  })
})

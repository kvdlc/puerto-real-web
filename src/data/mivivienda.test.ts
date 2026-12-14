import { describe, expect, it } from 'vitest'
import {
  AVISO_MIVIVIENDA,
  CTA_MIVIVIENDA,
  esInteresMivivienda,
  FUENTES_MIVIVIENDA,
  INTERES_MIVIVIENDA,
  INTRO_MIVIVIENDA,
  NOTA_BONO,
  PASOS_POSTULACION,
  PROGRAMAS,
} from './mivivienda'

describe('programas del Fondo MiVivienda', () => {
  it('publica los dos programas, con Techo Propio como recomendado', () => {
    expect(PROGRAMAS.map((programa) => programa.nombre)).toEqual([
      'Techo Propio (AVN)',
      'Nuevo Crédito Mivivienda',
    ])
    expect(PROGRAMAS.filter((programa) => programa.destacado)).toHaveLength(1)
    expect(PROGRAMAS[0]!.destacado).toBe(true)
  })

  it('mantiene las cifras verificadas de Techo Propio', () => {
    const techoPropio = PROGRAMAS[0]!
    const requisitos = techoPropio.requisitos.join(' ')

    expect(requisitos).toContain('S/ 3.715')
    expect(requisitos).toContain('S/ 2.071')
    expect(requisitos).toContain('VIS priorizada')
    expect(requisitos).toContain('grupo familiar')
    expect(requisitos).toContain('cónyuge o conviviente')
    expect(requisitos).toContain('menores de 25 años')
    expect(requisitos).toContain('No tener otra vivienda ni terreno a nivel nacional')
    expect(requisitos).toContain('No haber recibido apoyo habitacional del Estado')
    expect(requisitos).toContain('DNI y formularios')
    expect(techoPropio.bono).toContain('cuota inicial')
    expect(techoPropio.bono).toContain('hasta S/ 27.600')
    expect(techoPropio.bono).toContain('según evaluación')
  })

  it('mantiene las cifras verificadas del Nuevo Crédito Mivivienda', () => {
    const credito = PROGRAMAS[1]!
    const datos = credito.datos.map((dato) => dato.valor).join(' · ')
    const requisitos = credito.requisitos.join(' ')

    expect(datos).toContain('S/ 64.200 a S/ 464.200')
    expect(datos).toContain('5 a 25 años')
    expect(datos).toContain('Hasta 90 % del valor')
    expect(datos).toContain('Mínima 7,5 %')
    expect(datos).toContain('Fija')
    expect(datos).toContain('Sin penalidad')
    expect(requisitos).toContain('mayor de edad')
    expect(requisitos).toContain('calificado por la entidad financiera')
    expect(requisitos).toContain('No ser propietario de otra vivienda')
    expect(requisitos).toContain('No tener un crédito pendiente con el Fondo Mivivienda')
    expect(requisitos).toContain('hasta 5 % del valor')
    expect(credito.beneficios.join(' ')).toContain('Bono del Buen Pagador (BBP)')
    expect(credito.beneficios.join(' ')).toContain('Premio al Buen Pagador')
  })

  it('no promete un bono exacto ni lo descuenta del precio', () => {
    expect(NOTA_BONO).toContain('no se descuenta del precio')
    expect(NOTA_BONO).toContain('cuota inicial')
    expect(PROGRAMAS[0]!.bono).not.toMatch(/bono de S\//i)
  })
})

describe('postulación en 3 pasos', () => {
  it('publica exactamente tres pasos numerados 01, 02 y 03', () => {
    expect(PASOS_POSTULACION).toHaveLength(3)
    expect(PASOS_POSTULACION.map((paso) => paso.numero)).toEqual(['01', '02', '03'])
    expect(PASOS_POSTULACION.map((paso) => paso.titulo)).toEqual([
      'Inscribe tu grupo familiar',
      'Presenta tus documentos',
      'Revisa la publicación de elegibles',
    ])
  })

  it('describe la inscripción, los documentos y el seguimiento', () => {
    const textos = PASOS_POSTULACION.map((paso) => paso.texto).join(' ')
    expect(textos).toContain('oficina o centro autorizado del Fondo Mivivienda')
    expect(textos).toContain('DNI del postulante y del cónyuge')
    expect(textos).toContain('grupos familiares elegibles')
    expect(textos).toContain('estado de tu postulación')
  })
})

describe('aviso, CTA y fuentes', () => {
  it('incluye el aviso de responsabilidad del Fondo Mivivienda', () => {
    expect(AVISO_MIVIVIENDA).toBe(
      'La postulación y el otorgamiento dependen del Fondo Mivivienda y de la entidad financiera; el bono se aplica según evaluación. Puerto Real te acompaña en el trámite.',
    )
  })

  it('usa el CTA pedido por el negocio', () => {
    expect(CTA_MIVIVIENDA).toBe('Quiero que me asesoren con MiVivienda')
    expect(INTRO_MIVIVIENDA).toContain('Techo Propio')
    expect(INTRO_MIVIVIENDA).toContain('soles')
  })

  it('enlaza las dos páginas oficiales de gob.pe', () => {
    expect(FUENTES_MIVIVIENDA).toHaveLength(2)
    expect(FUENTES_MIVIVIENDA.map((fuente) => fuente.url)).toEqual([
      'https://www.gob.pe/institucion/fondomivivienda/pages/36922-postular-al-programa-techo-propio',
      'https://www.gob.pe/33425-1-que-es-el-programa-nuevo-credito-mivivienda',
    ])
    for (const fuente of FUENTES_MIVIVIENDA) {
      expect(fuente.url.startsWith('https://www.gob.pe/')).toBe(true)
      expect(fuente.organismo).toContain('gob.pe')
    }
  })

  it('reconoce el flag de MiVivienda en el presupuesto del lead', () => {
    expect(INTERES_MIVIVIENDA).toBe('mivivienda')
    expect(esInteresMivivienda('mivivienda')).toBe(true)
    expect(esInteresMivivienda('MiVivienda · Lote B-07')).toBe(true)
    expect(esInteresMivivienda('Lote B-07')).toBe(false)
    expect(esInteresMivivienda('No definido')).toBe(false)
    expect(esInteresMivivienda(undefined)).toBe(false)
  })
})

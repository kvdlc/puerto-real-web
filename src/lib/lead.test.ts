import { describe, expect, it } from 'vitest'
import {
  componerMensajeLead,
  componerMensajeLote,
  componerMensajeMiVivienda,
  MENSAJE_MAX,
  normalizarPresupuesto,
  normalizarTelefonoPe,
  PREFIJO_MIVIVIENDA,
} from './lead'

describe('payload del lead', () => {
  it('envía "No definido" cuando no hay presupuesto', () => {
    expect(normalizarPresupuesto()).toBe('No definido')
    expect(normalizarPresupuesto('   ')).toBe('No definido')
    expect(normalizarPresupuesto('Lote B-07')).toBe('Lote B-07')
  })

  it('normaliza los teléfonos de Perú a E.164 (+51)', () => {
    expect(normalizarTelefonoPe('930 176 459')).toBe('51930176459')
    expect(normalizarTelefonoPe('930176459')).toBe('51930176459')
    expect(normalizarTelefonoPe('0930176459')).toBe('51930176459')
    expect(normalizarTelefonoPe('+51 930 176 459')).toBe('51930176459')
    expect(normalizarTelefonoPe('(51) 930-176-459')).toBe('51930176459')
  })

  it('compone el mensaje con el lote elegido', () => {
    expect(componerMensajeLote('B-07')).toContain('Lote de interés: B-07')
    expect(componerMensajeLote('B-07', 'Quiero cuotas')).toContain('Quiero cuotas')
    expect(componerMensajeLote(null)).toContain('preventa')
  })

  it('recorta el mensaje al máximo que acepta la API', () => {
    expect(componerMensajeLead('  hola  ')).toBe('hola')
    expect(componerMensajeLead('x'.repeat(1200)).length).toBe(MENSAJE_MAX)
    expect(componerMensajeLead(undefined)).toBe('')
  })

  it('marca el lead de MiVivienda sin perder el prefijo al recortar', () => {
    expect(PREFIJO_MIVIVIENDA).toContain('MiVivienda')
    expect(componerMensajeMiVivienda()).toContain(PREFIJO_MIVIVIENDA)
    expect(componerMensajeMiVivienda(null, 'Ya tengo grupo familiar')).toContain(
      'Ya tengo grupo familiar',
    )
    expect(componerMensajeMiVivienda('B-07')).toContain('Lote de interés: B-07')

    const largo = componerMensajeMiVivienda(null, 'x'.repeat(1200))
    expect(largo).toHaveLength(MENSAJE_MAX)
    expect(largo.startsWith(PREFIJO_MIVIVIENDA)).toBe(true)
  })
})

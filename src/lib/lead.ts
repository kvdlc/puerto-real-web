/**
 * Utilidades puras del formulario de leads.
 *
 * Viven fuera de `src/server/lead.ts` para probarlas con Vitest sin levantar
 * la server function de TanStack Start.
 */

/** Largo máximo del campo `mensaje` que acepta la API de Blis Corp. */
export const MENSAJE_MAX = 1000

/**
 * El endpoint de Blis Corp exige `presupuesto`. Si la persona no lo escribe,
 * se envía un valor neutro para no bloquear el lead.
 */
export function normalizarPresupuesto(valor?: string | null): string {
  const limpio = (valor ?? '').trim()
  return limpio || 'No definido'
}

/**
 * Normaliza el teléfono a E.164 con código de Perú (+51).
 * Acepta `930 176 459`, `930176459`, `0930176459` y `+51 930 176 459`.
 */
export function normalizarTelefonoPe(raw: string): string {
  const digits = raw.replace(/\D/g, '')
  if (digits.startsWith('51') && digits.length === 11) return digits
  if (/^0\d{9}$/.test(digits)) return `51${digits.slice(1)}`
  if (/^\d{9}$/.test(digits)) return `51${digits}`
  return digits
}

/** Compone el mensaje que viaja al CRM, recortado al máximo permitido. */
export function componerMensajeLead(mensaje?: string | null): string {
  return (mensaje ?? '').trim().slice(0, MENSAJE_MAX)
}

/** Mensaje del formulario con el lote elegido en el plano, si lo hay. */
export function componerMensajeLote(lote?: string | null, mensaje?: string | null): string {
  const texto = (mensaje ?? '').trim()
  if (lote) {
    return componerMensajeLead(
      `Lote de interés: ${lote}.${texto ? ` ${texto}` : ' Consulta disponibilidad y cuotas.'}`,
    )
  }
  return componerMensajeLead(texto || 'Consulta por los lotes en preventa de Puerto Real.')
}

/** Marca visible en el CRM: el lead pidió asesoría de MiVivienda. */
export const PREFIJO_MIVIVIENDA = 'Interés: MiVivienda (Techo Propio / Nuevo Crédito).'

/**
 * Mensaje del formulario de MiVivienda. El prefijo va primero para que
 * sobreviva al recorte de `MENSAJE_MAX`; si hay lote, se conserva.
 */
export function componerMensajeMiVivienda(
  lote?: string | null,
  mensaje?: string | null,
): string {
  const texto = (mensaje ?? '').trim()
  const partes = [PREFIJO_MIVIVIENDA]
  if (lote) partes.push(`Lote de interés: ${lote}.`)
  if (texto) partes.push(texto)
  else if (!lote) partes.push('Solicita asesoría para postular al Fondo MiVivienda.')
  return componerMensajeLead(partes.join(' '))
}

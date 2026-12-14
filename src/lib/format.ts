import { MONEDA } from '~/config/proyectos'

/**
 * Formatos de la web. La moneda sale de `MONEDA` en `src/config/proyectos.ts`:
 * si el proyecto cambia de dólares a soles, se cambia ahí y nada más.
 *
 * Se usa la convención del arte original (punto de miles y coma decimal):
 * US$ 9.900, 4.932,00 m².
 */
function agrupar(valor: number, decimales: number): string {
  const [entero = '0', decimalesTexto] = Math.abs(valor).toFixed(decimales).split('.')
  const conPuntos = entero.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  const signo = valor < 0 ? '-' : ''
  return decimales > 0 ? `${signo}${conPuntos},${decimalesTexto ?? ''}` : `${signo}${conPuntos}`
}

export function formatoMoneda(valor: number): string {
  return `${MONEDA.simbolo} ${agrupar(valor, 0)}`
}

export function formatoM2(valor: number): string {
  return `${agrupar(valor, 2)} m²`
}

export function formatoNumero2(valor: number): string {
  return agrupar(valor, 2)
}

export function formatoEntero(valor: number): string {
  return agrupar(valor, 0)
}

/** "Desde US$ 9.900" — el gancho de precio que usa el hero. */
export function precioDesde(precio: number): string {
  return `Desde ${formatoMoneda(precio)}`
}

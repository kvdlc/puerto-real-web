/**
 * Canal de selección de lote entre el plano y el formulario de contacto.
 * El plano emite `puerto-real:lote` y el formulario escucha para preseleccionar
 * el lote y armar el mensaje que viaja al CRM.
 */
export const EVENTO_LOTE = 'puerto-real:lote'

export function seleccionarLote(codigo: string) {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent<string>(EVENTO_LOTE, { detail: codigo }))
}

export function alSeleccionarLote(callback: (codigo: string) => void): () => void {
  if (typeof window === 'undefined') return () => {}
  const manejador = (evento: Event) => {
    const codigo = (evento as CustomEvent<string>).detail
    if (codigo) callback(codigo)
  }
  window.addEventListener(EVENTO_LOTE, manejador)
  return () => window.removeEventListener(EVENTO_LOTE, manejador)
}

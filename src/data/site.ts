import { PROYECTO_ACTIVO } from '~/config/proyectos'

const proyecto = PROYECTO_ACTIVO

/**
 * Datos de contacto y marca que consumen todos los componentes.
 *
 * Es un objeto plano: la instancia es de un solo proyecto (Puerto Real ·
 * Urbanización) y no hay override remoto.
 */
export const sitio = {
  slug: proyecto.slug,
  nombre: proyecto.nombre,
  subtitulo: proyecto.subtitulo,
  nombreCompleto: proyecto.nombreCompleto,
  eslogan: proyecto.eslogan,
  host: proyecto.dominio,
  dominio: proyecto.web,
  titulo: proyecto.titulo,
  descripcion: proyecto.descripcion,
  ubicacion: proyecto.ubicacion,
  ubicacionCorta: proyecto.ubicacionCorta,
  distrito: proyecto.distrito,
  provincia: proyecto.provincia,
  region: proyecto.region,
  pais: proyecto.pais,
  oficina: proyecto.oficina,
  oficinaLink: proyecto.oficinaLink,
  whatsapp: proyecto.whatsapp,
  whatsappMostrar: proyecto.whatsappMostrar,
  telefonos: proyecto.telefonos,
  telefonoMostrar: proyecto.telefonos[0]!.mostrar,
  email: proyecto.email,
  estatus: proyecto.estatus,
  colores: proyecto.colores,
  mapaQuery: proyecto.mapaQuery,
} as const

export function urlWhatsapp(mensaje: string, numero: string = sitio.whatsapp): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`
}

export function urlEmail(asunto: string, cuerpo?: string): string {
  const parametros = new URLSearchParams({ subject: asunto })
  if (cuerpo) parametros.set('body', cuerpo)
  return `mailto:${sitio.email}?${parametros.toString()}`
}

export function mensajeInfo(): string {
  return 'Hola 👋, quiero información sobre los lotes en preventa de Puerto Real · Urbanización (Pimentel, Chiclayo).'
}

export function mensajeLote(codigo: string): string {
  return `Hola 👋, me interesa el lote ${codigo} de Puerto Real · Urbanización. ¿Me comparten disponibilidad, precio y cuotas?`
}

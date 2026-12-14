/**
 * Configuración de la instancia Puerto Real · Urbanización.
 *
 * Esta web VENDE: el proyecto está en preventa y el objetivo es captar
 * interesados para los 75 lotes de la 1.ª etapa en Pimentel, Chiclayo.
 *
 * La moneda de los precios es el sol peruano (S/), según la información
 * comercial vigente del proyecto. Queda aislada en `MONEDA` para poder
 * cambiarla en un solo lugar.
 */

export const MONEDA = {
  codigo: 'PEN',
  simbolo: 'S/',
  locale: 'es-PE',
} as const

export interface ColoresProyecto {
  /** Teal principal de marca. */
  primario: string
  /** Ámbar del sol y del sello PREVENTA. */
  acento: string
  /** Crema de las celdas de lote en el plano. */
  crema: string
  /** Verde de la zona de recreación. */
  verde: string
  /** Gris de vías y rótulos del plano. */
  vial: string
}

export interface Telefono {
  /** Número para `tel:` y `wa.me`, con código de país y sin espacios. */
  llamada: string
  /** Número tal como se muestra. */
  mostrar: string
  etiqueta: string
}

export interface SeoProyecto {
  titulo: string
  descripcion: string
  keywords: string
  imagen: string
}

export interface Proyecto {
  slug: string
  nombre: string
  subtitulo: string
  nombreCompleto: string
  eslogan: string
  dominio: string
  web: string
  titulo: string
  descripcion: string
  ubicacion: string
  ubicacionCorta: string
  distrito: string
  provincia: string
  region: string
  pais: string
  oficina: string
  oficinaLink: string
  whatsapp: string
  whatsappMostrar: string
  telefonos: Telefono[]
  email: string
  estatus: string
  colores: ColoresProyecto
  seo: SeoProyecto
  mapaQuery: string
}

const IMG = '/img/puerto-real'

export const PROYECTOS: Record<string, Proyecto> = {
  'puerto-real': {
    slug: 'puerto-real',
    nombre: 'Puerto Real',
    subtitulo: 'Urbanización',
    nombreCompleto: 'Puerto Real · Urbanización',
    eslogan: '75 lotes en preventa · Pimentel, Chiclayo',
    dominio: 'puertoreal.blis-corp.com',
    web: 'https://puertoreal.blis-corp.com',
    titulo: 'Puerto Real · Urbanización en preventa · 75 lotes con Techo Propio y Fondo MiVivienda en Pimentel, Chiclayo',
    descripcion:
      'Puerto Real · Urbanización: 75 lotes en 4 manzanas (4.932,00 m²) en preventa en Pimentel, Chiclayo. Casas desde 60 m² y cochera incluida. Proyecto Techo Propio: revisa los requisitos y la postulación al Fondo MiVivienda, con bono a la cuota inicial según evaluación. Precios desde S/ 9.900.',
    ubicacion: 'Pimentel, Chiclayo, Perú',
    ubicacionCorta: 'Pimentel, Chiclayo',
    distrito: 'Pimentel',
    provincia: 'Chiclayo',
    region: 'Lambayeque',
    pais: 'Perú',
    oficina: 'Av. Sáenz Peña #426, Chiclayo',
    oficinaLink:
      'https://www.google.com/maps/search/?api=1&query=Av.+S%C3%A1enz+Pe%C3%B1a+426%2C+Chiclayo%2C+Per%C3%BA',
    whatsapp: '51930176459',
    whatsappMostrar: '930 176 459',
    telefonos: [
      {
        llamada: '51930176459',
        mostrar: '930 176 459',
        etiqueta: 'Kevin Valdez · Socio',
      },
    ],
    email: 'ventas@puertoreal.com',
    estatus: 'Preventa',
    colores: {
      primario: '#0B7F92',
      acento: '#FAB216',
      crema: '#FEEFD0',
      verde: '#659B30',
      vial: '#373636',
    },
    seo: {
      titulo:
        'Puerto Real · Urbanización en preventa · 75 lotes con Techo Propio y Fondo MiVivienda en Pimentel, Chiclayo',
      descripcion:
        '75 lotes en 4 manzanas (4.932,00 m²) en preventa: Pimentel, Chiclayo. Casas desde 60 m², cochera incluida y Proyecto Techo Propio con bono del Fondo MiVivienda. Precios desde S/ 9.900. Requisitos, postulación en 3 pasos y Nuevo Crédito Mivivienda.',
      keywords:
        'puerto real, urbanización puerto real, lotes pimentel, lotes chiclayo, preventa pimentel, terrenos chiclayo, techo propio, fondo mivivienda, bono familiar habitacional, nuevo crédito mivivienda, bono del buen pagador, casas desde 60 m2, cochera incluida, blis corporation, mi primer hogar inmobiliaria, lotes lambayeque',
      imagen: `${IMG}/og.jpg`,
    },
    mapaQuery: 'Pimentel, Chiclayo, Perú',
  },
}

export const SLUG_POR_DEFECTO = 'puerto-real'

/** Normaliza un hostname o URL: minúsculas, sin protocolo, ruta, "www." ni puerto. */
export function normalizarHost(host: string | undefined | null): string {
  return (host ?? '')
    .toLowerCase()
    .trim()
    .replace(/^https?:\/\//, '')
    .replace(/\/.*$/, '')
    .replace(/:\d+$/, '')
    .replace(/^www\./, '')
}

/** Devuelve el slug del proyecto para un hostname. */
export function resolverSlug(hostname?: string | null): string {
  const host = normalizarHost(hostname)
  if (!host) return SLUG_POR_DEFECTO
  const proyecto = Object.values(PROYECTOS).find(
    (p) => normalizarHost(p.dominio) === host || normalizarHost(p.web) === host,
  )
  return proyecto?.slug ?? SLUG_POR_DEFECTO
}

export function obtenerProyecto(slug?: string | null): Proyecto {
  if (slug && PROYECTOS[slug]) return PROYECTOS[slug]
  return PROYECTOS[SLUG_POR_DEFECTO]!
}

/**
 * Slug activo al iniciar la app. Prioriza `VITE_PROYECTO` (fijado en el build)
 * y, si no existe, resuelve por hostname.
 */
export function resolverSlugActivo(): string {
  const desdeEnv = import.meta.env.VITE_PROYECTO as string | undefined
  if (desdeEnv && PROYECTOS[desdeEnv]) return desdeEnv
  if (typeof window !== 'undefined' && window.location?.hostname) {
    return resolverSlug(window.location.hostname)
  }
  return SLUG_POR_DEFECTO
}

export const PROYECTO_ACTIVO = PROYECTOS[SLUG_POR_DEFECTO]!

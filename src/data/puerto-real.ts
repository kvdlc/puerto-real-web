/**
 * Datos verificados de Puerto Real · Urbanización.
 *
 * Fuente: plano de la 1.ª etapa, flyer y tarjeta del proyecto (Canva), más el
 * archivo `lotes.csv` con los 75 lotes. No se inventan datos: la forma de pago
 * y la fecha de entrega no existen en el arte y por eso no se publican.
 *
 * La moneda vive en `src/config/proyectos.ts` (`MONEDA`) para poder cambiarla
 * en un solo lugar.
 */

export const MANZANAS = ['A', 'B', 'C', 'D'] as const
export type Manzana = (typeof MANZANAS)[number]

export interface Lote {
  /** Código público del lote, por ejemplo `B-07`. */
  codigo: string
  manzana: Manzana
  /** Numeración corregida (01–15 / 01–16 / 01–18 / 01–26). */
  numero: string
  /** Rótulo que trae el plano original (la manzana B repite "02"). */
  rotulo: string
  area: number
  precio: number
  /** Posición del hotspot sobre el plano, en porcentaje del ancho. */
  x: number
  /** Posición del hotspot sobre el plano, en porcentaje del alto. */
  y: number
}

/**
 * Los 75 lotes de la 1.ª etapa. La manzana B usa la numeración corregida
 * 01–16 del CSV: en el plano impreso ocho celdas dicen "02" por error de arte.
 */
export const LOTES: readonly Lote[] = [
  { codigo: 'A-01', manzana: 'A', numero: '01', rotulo: '01', area: 70.00, precio: 16550, x: 23.70, y: 73.46 },
  { codigo: 'A-02', manzana: 'A', numero: '02', rotulo: '02', area: 60.00, precio: 9900, x: 23.70, y: 66.91 },
  { codigo: 'A-03', manzana: 'A', numero: '03', rotulo: '03', area: 60.00, precio: 9900, x: 23.70, y: 60.86 },
  { codigo: 'A-04', manzana: 'A', numero: '04', rotulo: '04', area: 60.00, precio: 9900, x: 23.70, y: 54.69 },
  { codigo: 'A-05', manzana: 'A', numero: '05', rotulo: '05', area: 60.00, precio: 9900, x: 23.70, y: 48.64 },
  { codigo: 'A-06', manzana: 'A', numero: '06', rotulo: '06', area: 60.00, precio: 9900, x: 23.70, y: 42.47 },
  { codigo: 'A-07', manzana: 'A', numero: '07', rotulo: '07', area: 118.70, precio: 19585, x: 23.70, y: 33.33 },
  { codigo: 'A-08', manzana: 'A', numero: '08', rotulo: '08', area: 70.00, precio: 16550, x: 31.30, y: 73.46 },
  { codigo: 'A-09', manzana: 'A', numero: '09', rotulo: '09', area: 60.00, precio: 9900, x: 31.30, y: 66.91 },
  { codigo: 'A-10', manzana: 'A', numero: '10', rotulo: '10', area: 60.00, precio: 9900, x: 31.30, y: 60.86 },
  { codigo: 'A-11', manzana: 'A', numero: '11', rotulo: '11', area: 60.00, precio: 9900, x: 31.30, y: 54.81 },
  { codigo: 'A-12', manzana: 'A', numero: '12', rotulo: '12', area: 60.00, precio: 9900, x: 31.30, y: 48.64 },
  { codigo: 'A-13', manzana: 'A', numero: '13', rotulo: '13', area: 60.00, precio: 9900, x: 31.30, y: 42.47 },
  { codigo: 'A-14', manzana: 'A', numero: '14', rotulo: '14', area: 60.00, precio: 9900, x: 31.30, y: 36.42 },
  { codigo: 'A-15', manzana: 'A', numero: '15', rotulo: '15', area: 90.10, precio: 14866, x: 31.30, y: 29.14 },
  { codigo: 'B-01', manzana: 'B', numero: '01', rotulo: '01', area: 77.40, precio: 17771, x: 22.89, y: 93.58 },
  { codigo: 'B-02', manzana: 'B', numero: '02', rotulo: '02', area: 66.30, precio: 10939, x: 27.50, y: 93.70 },
  { codigo: 'B-03', manzana: 'B', numero: '03', rotulo: '02', area: 66.20, precio: 10923, x: 32.02, y: 93.58 },
  { codigo: 'B-04', manzana: 'B', numero: '04', rotulo: '02', area: 66.20, precio: 10923, x: 36.45, y: 93.58 },
  { codigo: 'B-05', manzana: 'B', numero: '05', rotulo: '02', area: 66.10, precio: 10906, x: 40.98, y: 93.58 },
  { codigo: 'B-06', manzana: 'B', numero: '06', rotulo: '02', area: 66.00, precio: 10890, x: 45.32, y: 93.58 },
  { codigo: 'B-07', manzana: 'B', numero: '07', rotulo: '02', area: 66.00, precio: 10890, x: 49.84, y: 93.58 },
  { codigo: 'B-08', manzana: 'B', numero: '08', rotulo: '02', area: 65.90, precio: 13873, x: 54.36, y: 93.70 },
  { codigo: 'B-09', manzana: 'B', numero: '09', rotulo: '02', area: 65.90, precio: 15873, x: 58.71, y: 93.58 },
  { codigo: 'B-10', manzana: 'B', numero: '10', rotulo: '10', area: 65.80, precio: 15857, x: 63.23, y: 93.58 },
  { codigo: 'B-11', manzana: 'B', numero: '11', rotulo: '11', area: 65.70, precio: 15840, x: 67.75, y: 93.58 },
  { codigo: 'B-12', manzana: 'B', numero: '12', rotulo: '12', area: 65.70, precio: 15840, x: 72.18, y: 93.58 },
  { codigo: 'B-13', manzana: 'B', numero: '13', rotulo: '13', area: 65.70, precio: 15840, x: 76.62, y: 93.70 },
  { codigo: 'B-14', manzana: 'B', numero: '14', rotulo: '14', area: 66.00, precio: 15890, x: 81.14, y: 93.58 },
  { codigo: 'B-15', manzana: 'B', numero: '15', rotulo: '15', area: 66.70, precio: 16005, x: 85.57, y: 93.58 },
  { codigo: 'B-16', manzana: 'B', numero: '16', rotulo: '16', area: 78.70, precio: 17985, x: 90.46, y: 93.70 },
  { codigo: 'C-01', manzana: 'C', numero: '01', rotulo: '01', area: 60.00, precio: 14900, x: 43.15, y: 73.83 },
  { codigo: 'C-02', manzana: 'C', numero: '02', rotulo: '02', area: 60.00, precio: 9900, x: 43.15, y: 67.90 },
  { codigo: 'C-03', manzana: 'C', numero: '03', rotulo: '03', area: 60.00, precio: 9900, x: 43.15, y: 61.60 },
  { codigo: 'C-04', manzana: 'C', numero: '04', rotulo: '04', area: 60.00, precio: 9900, x: 43.15, y: 55.68 },
  { codigo: 'C-05', manzana: 'C', numero: '05', rotulo: '05', area: 60.00, precio: 9900, x: 43.15, y: 49.63 },
  { codigo: 'C-06', manzana: 'C', numero: '06', rotulo: '06', area: 60.00, precio: 9900, x: 43.15, y: 43.46 },
  { codigo: 'C-07', manzana: 'C', numero: '07', rotulo: '07', area: 60.00, precio: 9900, x: 43.15, y: 37.41 },
  { codigo: 'C-08', manzana: 'C', numero: '08', rotulo: '08', area: 60.00, precio: 12900, x: 43.15, y: 31.23 },
  { codigo: 'C-09', manzana: 'C', numero: '09', rotulo: '09', area: 81.40, precio: 13431, x: 43.15, y: 23.95 },
  { codigo: 'C-10', manzana: 'C', numero: '10', rotulo: '10', area: 60.00, precio: 14900, x: 50.66, y: 73.83 },
  { codigo: 'C-11', manzana: 'C', numero: '11', rotulo: '11', area: 60.00, precio: 14900, x: 50.66, y: 67.90 },
  { codigo: 'C-12', manzana: 'C', numero: '12', rotulo: '12', area: 60.00, precio: 14900, x: 50.66, y: 61.60 },
  { codigo: 'C-13', manzana: 'C', numero: '13', rotulo: '13', area: 60.00, precio: 14900, x: 50.66, y: 55.68 },
  { codigo: 'C-14', manzana: 'C', numero: '14', rotulo: '14', area: 60.00, precio: 14900, x: 50.66, y: 49.63 },
  { codigo: 'C-15', manzana: 'C', numero: '15', rotulo: '15', area: 60.00, precio: 14900, x: 50.66, y: 43.46 },
  { codigo: 'C-16', manzana: 'C', numero: '16', rotulo: '16', area: 60.00, precio: 9900, x: 50.66, y: 37.41 },
  { codigo: 'C-17', manzana: 'C', numero: '17', rotulo: '17', area: 60.00, precio: 9900, x: 50.66, y: 31.23 },
  { codigo: 'C-18', manzana: 'C', numero: '18', rotulo: '18', area: 109.20, precio: 18018, x: 50.66, y: 22.59 },
  { codigo: 'D-01', manzana: 'D', numero: '01', rotulo: '01', area: 60.00, precio: 14900, x: 62.51, y: 46.91 },
  { codigo: 'D-02', manzana: 'D', numero: '02', rotulo: '02', area: 60.00, precio: 9900, x: 62.51, y: 40.74 },
  { codigo: 'D-03', manzana: 'D', numero: '03', rotulo: '03', area: 60.00, precio: 9900, x: 62.51, y: 34.57 },
  { codigo: 'D-04', manzana: 'D', numero: '04', rotulo: '04', area: 60.00, precio: 9900, x: 62.51, y: 28.40 },
  { codigo: 'D-05', manzana: 'D', numero: '05', rotulo: '05', area: 60.00, precio: 9900, x: 62.51, y: 22.47 },
  { codigo: 'D-06', manzana: 'D', numero: '06', rotulo: '06', area: 79.00, precio: 13035, x: 62.51, y: 15.19 },
  { codigo: 'D-07', manzana: 'D', numero: '07', rotulo: '07', area: 60.00, precio: 14900, x: 69.92, y: 46.91 },
  { codigo: 'D-08', manzana: 'D', numero: '08', rotulo: '08', area: 60.00, precio: 12900, x: 69.92, y: 40.74 },
  { codigo: 'D-09', manzana: 'D', numero: '09', rotulo: '09', area: 60.00, precio: 9900, x: 69.92, y: 34.57 },
  { codigo: 'D-10', manzana: 'D', numero: '10', rotulo: '10', area: 60.00, precio: 9900, x: 69.92, y: 28.40 },
  { codigo: 'D-11', manzana: 'D', numero: '11', rotulo: '11', area: 60.00, precio: 9900, x: 69.92, y: 22.47 },
  { codigo: 'D-12', manzana: 'D', numero: '12', rotulo: '12', area: 104.00, precio: 17160, x: 69.92, y: 13.83 },
  { codigo: 'D-13', manzana: 'D', numero: '13', rotulo: '13', area: 60.00, precio: 14900, x: 81.86, y: 46.91 },
  { codigo: 'D-14', manzana: 'D', numero: '14', rotulo: '14', area: 60.00, precio: 9900, x: 81.86, y: 40.74 },
  { codigo: 'D-15', manzana: 'D', numero: '15', rotulo: '15', area: 60.00, precio: 9900, x: 81.86, y: 34.57 },
  { codigo: 'D-16', manzana: 'D', numero: '16', rotulo: '16', area: 60.00, precio: 9900, x: 81.86, y: 28.40 },
  { codigo: 'D-17', manzana: 'D', numero: '17', rotulo: '17', area: 60.00, precio: 9900, x: 81.86, y: 22.47 },
  { codigo: 'D-18', manzana: 'D', numero: '18', rotulo: '18', area: 60.00, precio: 9900, x: 81.86, y: 16.30 },
  { codigo: 'D-19', manzana: 'D', numero: '19', rotulo: '19', area: 81.30, precio: 13414, x: 81.86, y: 8.89 },
  { codigo: 'D-20', manzana: 'D', numero: '20', rotulo: '20', area: 60.00, precio: 14900, x: 89.28, y: 46.91 },
  { codigo: 'D-21', manzana: 'D', numero: '21', rotulo: '21', area: 60.00, precio: 9900, x: 89.28, y: 40.74 },
  { codigo: 'D-22', manzana: 'D', numero: '22', rotulo: '22', area: 60.00, precio: 9900, x: 89.28, y: 34.57 },
  { codigo: 'D-23', manzana: 'D', numero: '23', rotulo: '23', area: 60.00, precio: 9900, x: 89.28, y: 28.40 },
  { codigo: 'D-24', manzana: 'D', numero: '24', rotulo: '24', area: 60.00, precio: 9900, x: 89.28, y: 22.47 },
  { codigo: 'D-25', manzana: 'D', numero: '25', rotulo: '25', area: 60.00, precio: 9900, x: 89.28, y: 16.30 },
  { codigo: 'D-26', manzana: 'D', numero: '26', rotulo: '26', area: 108.00, precio: 17820, x: 89.28, y: 7.78 },
]

const redondear2 = (valor: number) => Math.round(valor * 100) / 100
const suma = (valores: number[]) => redondear2(valores.reduce((total, valor) => total + valor, 0))

export const TOTAL_LOTES = LOTES.length

export const AREA_TOTAL = suma(LOTES.map((lote) => lote.area))

export const PRECIO_TOTAL = LOTES.reduce((total, lote) => total + lote.precio, 0)

export const AREA_MINIMA = Math.min(...LOTES.map((lote) => lote.area))

export const AREA_MAXIMA = Math.max(...LOTES.map((lote) => lote.area))

export const PRECIO_MINIMO = Math.min(...LOTES.map((lote) => lote.precio))

export const PRECIO_MAXIMO = Math.max(...LOTES.map((lote) => lote.precio))

export interface ResumenManzana {
  manzana: Manzana
  lotes: number
  area: number
  precioMin: number
  precioMax: number
  precioTotal: number
}

export const RESUMEN_MANZANAS: ResumenManzana[] = MANZANAS.map((manzana) => {
  const propios = LOTES.filter((lote) => lote.manzana === manzana)
  return {
    manzana,
    lotes: propios.length,
    area: suma(propios.map((lote) => lote.area)),
    precioMin: Math.min(...propios.map((lote) => lote.precio)),
    precioMax: Math.max(...propios.map((lote) => lote.precio)),
    precioTotal: propios.reduce((total, lote) => total + lote.precio, 0),
  }
})

/** Zonas complementarias que el plano de la 1.ª etapa reserva. */
export const ZONAS = [
  {
    id: 'educacion',
    nombre: 'Educación 01',
    area: 800.6,
    descripcion: 'Zona reservada para equipamiento educativo dentro de la 1.ª etapa.',
  },
  {
    id: 'recreacion',
    nombre: 'Recreación 3',
    area: 966.6,
    descripcion: 'Área verde y de recreación para las cuatro manzanas del proyecto.',
  },
] as const

/** Imagen del plano y sus medidas reales, para ubicar los hotspots. */
export const PLANO = {
  src: '/img/puerto-real/plano-1ra-etapa.jpg',
  srcAlta: '/img/puerto-real/plano-1ra-etapa-full.png',
  pdf: '/documentos/PLANO-PUERTO-REAL-1RA-ETAPA.pdf',
  ancho: 2948,
  alto: 2160,
  alt: 'Plano de la primera etapa de Puerto Real con las manzanas A, B, C y D, la zona de educación y la zona de recreación',
} as const

export function lotesDeManzana(manzana: Manzana): Lote[] {
  return LOTES.filter((lote) => lote.manzana === manzana)
}

export function lotePorCodigo(codigo: string): Lote | undefined {
  return LOTES.find((lote) => lote.codigo === codigo)
}

/** Lotes en el orden en que se muestran en la tabla: A, B, C y D. */
export const LOTES_ORDENADOS: Lote[] = MANZANAS.flatMap((manzana) => lotesDeManzana(manzana))

export const PRODUCTO = [
  {
    id: 'casa',
    titulo: 'Casas desde 60 m²',
    texto:
      'La casa parte de 60 m². La ficha de la vivienda y las plantas se entregan en la asesoría comercial.',
  },
  {
    id: 'cochera',
    titulo: 'Cochera incluida',
    texto:
      'Cochera incluida en la vivienda, dentro del lote.',
  },
  {
    id: 'techo-propio',
    titulo: 'Proyecto Techo Propio',
    texto:
      'Puerto Real se desarrolla como proyecto del programa Techo Propio. Consulta los requisitos y el bono aplicable según tu caso.',
  },
] as const

export const SERVICIOS = [
  {
    id: 'agua',
    titulo: 'Agua',
    texto: 'Servicio de agua potable considerado en el proyecto.',
  },
  {
    id: 'luz',
    titulo: 'Luz',
    texto: 'Servicio de energía eléctrica considerado en el proyecto.',
  },
  {
    id: 'desague',
    titulo: 'Desagüe',
    texto: 'Servicio de desagüe considerado en el proyecto.',
  },
] as const

export type CategoriaGaleria = 'aereo' | 'vivienda' | 'entorno' | 'planos' | 'piezas'

export interface PiezaGaleria {
  id: string
  titulo: string
  descripcion: string
  src: string
  categoria: CategoriaGaleria
  ancho: number
  alto: number
}

export const GALERIA: PiezaGaleria[] = [
  {
    id: 'aerea-urbanizacion',
    titulo: 'Aérea de la urbanización',
    descripcion: 'Vista aérea de la trama de lotes de la primera etapa.',
    src: '/img/puerto-real/foto-03-urb-aerea.jpg',
    categoria: 'aereo',
    ancho: 1800,
    alto: 1027,
  },
  {
    id: 'aerea-entorno',
    titulo: 'Entorno del proyecto',
    descripcion: 'Área verde y entorno del terreno en Pimentel.',
    src: '/img/puerto-real/foto-01-aerea-entorno.jpg',
    categoria: 'entorno',
    ancho: 1600,
    alto: 1148,
  },
  {
    id: 'viviendas',
    titulo: 'Render de viviendas',
    descripcion: 'Propuesta de viviendas y paseo interior del conjunto.',
    src: '/img/puerto-real/foto-04-viviendas.jpg',
    categoria: 'vivienda',
    ancho: 1800,
    alto: 1014,
  },
  {
    id: 'areas-verdes',
    titulo: 'Áreas verdes',
    descripcion: 'Parque y áreas verdes previstas en el proyecto.',
    src: '/img/puerto-real/foto-05-areas-verdes.jpg',
    categoria: 'entorno',
    ancho: 1800,
    alto: 1029,
  },
  {
    id: 'pimentel',
    titulo: 'Pimentel, Chiclayo',
    descripcion: 'Ingreso a Pimentel, distrito costero de la provincia de Chiclayo.',
    src: '/img/puerto-real/foto-02-pimentel.jpg',
    categoria: 'entorno',
    ancho: 1800,
    alto: 1032,
  },
  {
    id: 'plano',
    titulo: 'Plano de la 1.ª etapa',
    descripcion: 'Las 4 manzanas, la zona de educación y la zona de recreación.',
    src: '/img/puerto-real/plano-1ra-etapa.jpg',
    categoria: 'planos',
    ancho: 2948,
    alto: 2160,
  },
  {
    id: 'flyer',
    titulo: 'Flyer del proyecto',
    descripcion: 'Pieza comercial con los datos de la preventa.',
    src: '/img/puerto-real/flyer.jpg',
    categoria: 'piezas',
    ancho: 3000,
    alto: 1818,
  },
  {
    id: 'tarjeta-frente',
    titulo: 'Tarjeta de presentación · frente',
    descripcion: 'Datos de contacto comercial de Puerto Real.',
    src: '/img/puerto-real/tarjeta-frente.jpg',
    categoria: 'piezas',
    ancho: 2008,
    alto: 1150,
  },
  {
    id: 'tarjeta-dorso',
    titulo: 'Tarjeta de presentación · dorso',
    descripcion: 'Marca y lockup de Puerto Real · Urbanización.',
    src: '/img/puerto-real/tarjeta-dorso.jpg',
    categoria: 'piezas',
    ancho: 2008,
    alto: 1150,
  },
]

export const CATEGORIAS_GALERIA: Array<{ id: CategoriaGaleria | 'todas'; nombre: string }> = [
  { id: 'todas', nombre: 'Todas' },
  { id: 'aereo', nombre: 'Aérea' },
  { id: 'vivienda', nombre: 'Vivienda' },
  { id: 'entorno', nombre: 'Entorno' },
  { id: 'planos', nombre: 'Plano' },
  { id: 'piezas', nombre: 'Piezas' },
]

export const DOCUMENTOS = [
  {
    titulo: 'Plano 1.ª etapa',
    descripcion: 'Plano vectorial con las manzanas, superficies y precios.',
    archivo: '/documentos/PLANO-PUERTO-REAL-1RA-ETAPA.pdf',
    meta: 'PDF · 1 página',
  },
  {
    titulo: 'Flyer del proyecto',
    descripcion: 'Pieza comercial con los beneficios de la preventa.',
    archivo: '/documentos/FLYER-VINILO-PUERTO-REAL.pdf',
    meta: 'PDF · vinilo',
  },
  {
    titulo: 'Tarjeta de presentación',
    descripcion: 'Frente y dorso con los datos de contacto.',
    archivo: '/documentos/TARJETA-PRESENTACION-PUERTO-REAL.pdf',
    meta: 'PDF · 2 páginas',
  },
  {
    titulo: 'Línea de tiempo',
    descripcion: 'Hitos del proyecto. No incluye fecha de entrega comprometida.',
    archivo: '/documentos/LINEA-DE-TIEMPO-PUERTO-REAL.pdf',
    meta: 'PDF · 1 página',
  },
] as const

/**
 * Centro del distrito de Pimentel según OpenStreetMap/Nominatim.
 * Es una referencia distrital, no la ubicación exacta del terreno: el pin del
 * lote se comparte en la asesoría comercial.
 */
export const MAPA_PIMENTEL = {
  lat: -6.8208,
  lng: -79.9187,
  bbox: '-79.965,-6.895,-79.870,-6.750',
  etiqueta: 'Pimentel · referencia distrital',
} as const

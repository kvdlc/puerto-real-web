/**
 * Beneficio del Fondo MiVivienda y proceso de postulación.
 *
 * Contenido verificado en las páginas oficiales de gob.pe del Fondo
 * Mivivienda (diciembre de 2026). No se prometen montos de bono ni cuotas:
 * el otorgamiento depende del Fondo y de la entidad financiera, y el bono se
 * aplica a la cuota inicial según evaluación.
 *
 * Fuentes al pie de la sección, en `FUENTES_MIVIVIENDA`.
 */

/** Valor que viaja al CRM en `presupuesto` y en el mensaje del lead. */
export const INTERES_MIVIVIENDA = 'mivivienda' as const

export type InteresLead = 'general' | typeof INTERES_MIVIVIENDA

export interface DatoCredito {
  etiqueta: string
  valor: string
}

export interface Programa {
  id: 'techo-propio' | 'nuevo-credito'
  nombre: string
  etiqueta: string
  descripcion: string
  /** Texto del bono o apoyo del Estado, si el programa lo tiene. */
  bono?: string
  /** Cifras duras del crédito. Techo Propio no publica monto: va en requisitos. */
  datos: DatoCredito[]
  requisitos: string[]
  beneficios: string[]
  /** Tarjeta destacada: el proyecto Puerto Real es Techo Propio. */
  destacado: boolean
}

export const INTRO_MIVIVIENDA =
  'Puerto Real es un proyecto Techo Propio. Por eso los precios en soles son accesibles y puedes postular al bono del Estado, que se aplica a tu cuota inicial según evaluación. Aquí tienes los requisitos y el proceso completo.'

export const PROGRAMAS: readonly Programa[] = [
  {
    id: 'techo-propio',
    nombre: 'Techo Propio (AVN)',
    etiqueta: 'Recomendado para Puerto Real',
    descripcion:
      'Programa del Estado para comprar tu primera vivienda nueva. El Bono Familiar Habitacional (BFH) se aplica a tu cuota inicial, según evaluación.',
    bono: 'Bono del Estado que se aplica a la cuota inicial, según evaluación. Puede llegar hasta S/ 27.600 según el programa y la evaluación.',
    datos: [],
    requisitos: [
      'Ingreso familiar mensual no mayor a S/ 3.715 (S/ 2.071 si la vivienda es VIS priorizada).',
      'Conformar un grupo familiar: jefe de familia y dependientes (cónyuge o conviviente, hijos, hermanos o nietos menores de 25 años, padres o abuelos).',
      'No tener otra vivienda ni terreno a nivel nacional.',
      'No haber recibido apoyo habitacional del Estado.',
      'DNI y formularios de postulación.',
    ],
    beneficios: [
      'Bono Familiar Habitacional (BFH) aplicado a la cuota inicial.',
      'Inscripción del grupo familiar en una oficina o centro autorizado del Fondo Mivivienda.',
    ],
    destacado: true,
  },
  {
    id: 'nuevo-credito',
    nombre: 'Nuevo Crédito Mivivienda',
    etiqueta: 'Si no calificas a Techo Propio',
    descripcion:
      'Crédito hipotecario para comprar una vivienda nueva con el respaldo del Fondo Mivivienda. Tiene bono y premio para quienes califican.',
    datos: [
      { etiqueta: 'Financia viviendas', valor: 'S/ 64.200 a S/ 464.200' },
      { etiqueta: 'Plazo', valor: '5 a 25 años' },
      { etiqueta: 'Financiamiento', valor: 'Hasta 90 % del valor' },
      { etiqueta: 'Cuota inicial', valor: 'Mínima 7,5 %' },
      { etiqueta: 'Cuota', valor: 'Fija' },
      { etiqueta: 'Prepagos', valor: 'Sin penalidad' },
    ],
    requisitos: [
      'Ser mayor de edad.',
      'Ser calificado por la entidad financiera.',
      'Cuota inicial mínima del 7,5 % del valor de la vivienda.',
      'No ser propietario de otra vivienda.',
      'No tener un crédito pendiente con el Fondo Mivivienda.',
      'Considerar gastos de cierre de hasta 5 % del valor: tasación, títulos, notaría, registros y alcabala.',
    ],
    beneficios: [
      'Bono del Buen Pagador (BBP) y Premio al Buen Pagador para quienes califican.',
      'Cuota fija, prepagos sin penalidad y hasta el 90 % del valor financiado.',
    ],
    destacado: false,
  },
] as const

export interface PasoPostulacion {
  numero: string
  id: 'inscripcion' | 'documentos' | 'elegibles'
  titulo: string
  texto: string
}

/** El proceso oficial de Techo Propio, resumido en tres pasos. */
export const PASOS_POSTULACION: readonly PasoPostulacion[] = [
  {
    numero: '01',
    id: 'inscripcion',
    titulo: 'Inscribe tu grupo familiar',
    texto:
      'Acércate a una oficina o centro autorizado del Fondo Mivivienda y registra a tu grupo familiar.',
  },
  {
    numero: '02',
    id: 'documentos',
    titulo: 'Presenta tus documentos',
    texto:
      'Entrega los formularios de postulación y el DNI del postulante y del cónyuge.',
  },
  {
    numero: '03',
    id: 'elegibles',
    titulo: 'Revisa la publicación de elegibles',
    texto:
      'El Fondo Mivivienda publica los grupos familiares elegibles. Sigue el estado de tu postulación.',
  },
] as const

export const AVISO_MIVIVIENDA =
  'La postulación y el otorgamiento dependen del Fondo Mivivienda y de la entidad financiera; el bono se aplica según evaluación. Puerto Real te acompaña en el trámite.'

export const NOTA_BONO =
  'El bono no se descuenta del precio publicado del lote: se aplica a la cuota inicial, según evaluación.'

export const CTA_MIVIVIENDA = 'Quiero que me asesoren con MiVivienda'

/** Lo que incluye la asesoría de Puerto Real, sin prometer resultados. */
export const BENEFICIOS_ASESORIA = [
  'Revisamos contigo si calificas a Techo Propio o al Nuevo Crédito Mivivienda.',
  'Te orientamos para inscribir a tu grupo familiar y preparar los documentos.',
  'Te acompañamos en el seguimiento de tu postulación ante el Fondo Mivivienda.',
] as const

export interface FuenteOficial {
  id: 'techo-propio' | 'nuevo-credito'
  nombre: string
  organismo: string
  url: string
}

export const FUENTES_MIVIVIENDA: readonly FuenteOficial[] = [
  {
    id: 'techo-propio',
    nombre: 'Techo Propio · Postular al programa',
    organismo: 'Fondo Mivivienda · gob.pe',
    url: 'https://www.gob.pe/institucion/fondomivivienda/pages/36922-postular-al-programa-techo-propio',
  },
  {
    id: 'nuevo-credito',
    nombre: 'Nuevo Crédito Mivivienda · ¿Qué es?',
    organismo: 'Fondo Mivivienda · gob.pe',
    url: 'https://www.gob.pe/33425-1-que-es-el-programa-nuevo-credito-mivivienda',
  },
] as const

/** `true` si el valor de `presupuesto` del lead corresponde a MiVivienda. */
export function esInteresMivivienda(presupuesto?: string | null): boolean {
  return (presupuesto ?? '').trim().toLowerCase().startsWith(INTERES_MIVIVIENDA)
}

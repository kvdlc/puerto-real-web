import type { ReactNode, SVGProps } from 'react'

/**
 * Iconos propios de la sección MiVivienda.
 *
 * Trazos de 24 × 24 con `currentColor`, esquinas redondeadas y sin relleno,
 * para que hereden el color de la tarjeta. Son dibujos originales del
 * proyecto: no se reutilizan iconos de librería en los pasos ni en los
 * requisitos.
 */

type Props = Omit<SVGProps<SVGSVGElement>, 'children'> & { tamano?: number }

function Base({
  tamano = 24,
  className,
  children,
  ...props
}: Props & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={tamano}
      height={tamano}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...props}
    >
      {children}
    </svg>
  )
}

/** Casa con check: programa Techo Propio. */
export function IconoTechoPropio(props: Props) {
  return (
    <Base {...props}>
      <path d="M3.5 10.7 12 3.6l8.5 7.1v8.8a1.2 1.2 0 0 1-1.2 1.2H4.7a1.2 1.2 0 0 1-1.2-1.2z" />
      <path d="m8.6 14 2.3 2.3 4.5-4.6" />
    </Base>
  )
}

/** Banco con columnas: Nuevo Crédito Mivivienda. */
export function IconoCredito(props: Props) {
  return (
    <Base {...props}>
      <path d="M3.4 9.1 12 3.8l8.6 5.3" />
      <path d="M5 9.6v8.1M9.7 9.6v8.1M14.3 9.6v8.1M19 9.6v8.1" />
      <path d="M3.4 17.7h17.2M3 20.4h18" />
    </Base>
  )
}

/** Billete con moneda: Bono Familiar Habitacional. */
export function IconoBono(props: Props) {
  return (
    <Base {...props}>
      <rect x="2.8" y="6.2" width="18.4" height="11.6" rx="2.2" />
      <circle cx="12" cy="12" r="2.7" />
      <path d="M6.2 9.4h.01M17.8 14.6h.01" />
    </Base>
  )
}

/** Grupo familiar: jefe, cónyuge y dependientes. */
export function IconoGrupoFamiliar(props: Props) {
  return (
    <Base {...props}>
      <circle cx="12" cy="6.6" r="2.6" />
      <circle cx="5.6" cy="9.2" r="2" />
      <circle cx="18.4" cy="9.2" r="2" />
      <path d="M7.7 20.4v-2a4.3 4.3 0 0 1 8.6 0v2" />
      <path d="M2.4 20.4v-1.6a3.2 3.2 0 0 1 3.2-3.2" />
      <path d="M21.6 20.4v-1.6a3.2 3.2 0 0 0-3.2-3.2" />
    </Base>
  )
}

/** Ficha con datos y sello: presentar documentos. */
export function IconoDocumentos(props: Props) {
  return (
    <Base {...props}>
      <path d="M9.2 3.6h6.2l4.4 4.5v9.7a1.6 1.6 0 0 1-1.6 1.6H9.2a1.6 1.6 0 0 1-1.6-1.6V5.2a1.6 1.6 0 0 1 1.6-1.6Z" />
      <path d="M15.2 3.6v4.7h4.6" />
      <path d="M10.9 13.1h5M10.9 16.2h3.2" />
      <path d="M4.9 7.2v12.3a1.9 1.9 0 0 0 1.9 1.9h7.6" />
    </Base>
  )
}

/** Lista publicada con checks: grupos familiares elegibles. */
export function IconoElegibles(props: Props) {
  return (
    <Base {...props}>
      <path d="M6.6 5.6h10.8A1.6 1.6 0 0 1 19 7.2v13a1.6 1.6 0 0 1-1.6 1.6H6.6A1.6 1.6 0 0 1 5 20.2v-13a1.6 1.6 0 0 1 1.6-1.6Z" />
      <path d="M9.1 5.6V4.2a1.6 1.6 0 0 1 1.6-1.6h2.6a1.6 1.6 0 0 1 1.6 1.6v1.4" />
      <path d="m8.2 11 1.4 1.4 2.4-2.5" />
      <path d="M14.1 11.2h1.7M8.2 16.1l1.4 1.4 2.4-2.5M14.1 16.3h1.7" />
    </Base>
  )
}

/** Check suelto para las listas de requisitos. */
export function IconoCheck(props: Props) {
  return (
    <Base {...props} strokeWidth={2.6}>
      <path d="m4.5 12.4 4.8 4.8L19.5 7" />
    </Base>
  )
}

/** Escudo con check para el aviso legal. */
export function IconoEscudo(props: Props) {
  return (
    <Base {...props}>
      <path d="M12 3.2 19 5.8v6.1c0 4.3-2.9 7.6-7 9-4.1-1.4-7-4.7-7-9V5.8L12 3.2Z" />
      <path d="m8.8 12 2.2 2.3 4.3-4.5" />
    </Base>
  )
}

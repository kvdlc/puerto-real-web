import type { ReactNode } from 'react'
import { BadgeCheck, Check } from 'lucide-react'
import { cn } from '~/lib/utils'

/**
 * Sello de estado del proyecto. Se repite en hero, plano, contacto y footer
 * para que "Preventa" sea el mensaje comercial dominante.
 */
export function SelloPreventa({
  className,
  tono = 'claro',
}: {
  className?: string
  tono?: 'claro' | 'oscuro'
}) {
  return (
    <span
      className={cn(
        'sello',
        tono === 'oscuro' && 'sello--oscuro',
        'rotate-[-1.5deg]',
        className,
      )}
    >
      <BadgeCheck className="size-4 shrink-0" strokeWidth={2.2} />
      Preventa · 75 lotes disponibles
    </span>
  )
}

/** Encabezado editorial de sección: número, antetítulo, título y bajada. */
export function EncabezadoSeccion({
  numero,
  antetitulo,
  titulo,
  texto,
  alineacion = 'izquierda',
  tono = 'claro',
  className,
}: {
  numero?: string
  antetitulo: string
  titulo: ReactNode
  texto?: ReactNode
  alineacion?: 'izquierda' | 'centro'
  tono?: 'claro' | 'oscuro'
  className?: string
}) {
  return (
    <div className={cn('max-w-2xl', alineacion === 'centro' && 'mx-auto text-center', className)}>
      <div className={cn('flex items-center gap-3', alineacion === 'centro' && 'justify-center')}>
        {numero ? (
          <span
            className={cn(
              'font-display text-[13px] tracking-[0.2em]',
              tono === 'claro' ? 'text-pr-teal/60' : 'text-pr-ambar/75',
            )}
          >
            {numero}
          </span>
        ) : null}
        <p
          className={cn(
            'etiqueta',
            tono === 'claro' ? 'text-pr-teal' : 'text-pr-ambar',
          )}
        >
          {antetitulo}
        </p>
      </div>
      <h2
        className={cn(
          'titulo-seccion texto-balanceado mt-3',
          tono === 'claro' ? 'text-pr-tinta' : 'text-white',
        )}
      >
        {titulo}
      </h2>
      {texto ? (
        <p
          className={cn(
            'mt-4 text-sm leading-relaxed sm:text-base',
            tono === 'claro' ? 'text-pr-texto' : 'text-white/70',
          )}
        >
          {texto}
        </p>
      ) : null}
    </div>
  )
}

/** Dato suelto con número grande en Bebas Neue. */
export function DatoGrande({
  valor,
  etiqueta,
  tono = 'claro',
  className,
}: {
  valor: ReactNode
  etiqueta: string
  tono?: 'claro' | 'oscuro'
  className?: string
}) {
  return (
    <div className={cn('min-w-0', className)}>
      <p
        className={cn(
          'font-display text-[clamp(1.55rem,4vw,3.4rem)] leading-[0.9] tracking-[0.01em]',
          tono === 'claro' ? 'text-pr-teal' : 'text-white',
        )}
      >
        {valor}
      </p>
      <p
        className={cn(
          'mt-1.5 text-[10px] font-bold uppercase leading-snug tracking-[0.14em]',
          tono === 'claro' ? 'text-pr-texto/65' : 'text-white/50',
        )}
      >
        {etiqueta}
      </p>
    </div>
  )
}

/** Lista de checks con el ámbar de marca. */
export function ListaChecks({
  items,
  tono = 'claro',
  className,
}: {
  items: ReactNode[]
  tono?: 'claro' | 'oscuro'
  className?: string
}) {
  return (
    <ul className={cn('space-y-2.5', className)}>
      {items.map((item, indice) => (
        <li
          key={indice}
          className={cn(
            'flex items-start gap-2.5 text-sm leading-relaxed',
            tono === 'claro' ? 'text-pr-texto' : 'text-white/75',
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              'mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full',
              tono === 'claro'
                ? 'bg-pr-ambar/25 text-pr-ambar-texto'
                : 'bg-white/15 text-pr-ambar',
            )}
          >
            <Check className="size-2.5" strokeWidth={3} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

/**
 * Olas decorativas: el motivo costero de la marca. Puramente ornamental.
 */
export function OlasDecorativas({
  tono = 'claro',
  className,
}: {
  tono?: 'claro' | 'oscuro'
  className?: string
}) {
  const trazo = tono === 'claro' ? '#0B7F92' : '#FAB216'
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 620"
      preserveAspectRatio="none"
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
    >
      <g fill="none" stroke={trazo} strokeWidth="1.1" opacity={tono === 'claro' ? 0.12 : 0.16}>
        <path d="M-40 470c140-90 260-118 380-92 128 28 214 116 352 118 138 2 246-96 392-112 84-10 150 4 216 30" />
        <path d="M-40 510c142-86 264-112 386-86 130 28 218 118 358 120 140 2 250-98 398-114 86-10 152 6 220 32" />
        <path d="M-40 430c138-94 256-124 374-98 126 28 210 114 346 116 136 2 242-94 386-110 82-10 146 2 210 28" />
        <path d="M-40 390c136-98 252-130 368-104 124 28 206 112 340 114 134 2 238-92 380-108 80-10 142 0 204 26" />
        <path d="M-40 350c134-102 248-136 362-110 122 28 202 110 334 112 132 2 234-90 374-106 78-10 138-2 198 24" />
        <path d="M-40 310c132-106 244-142 356-116 120 28 198 108 328 110 130 2 230-88 368-104 76-10 134-4 192 22" />
      </g>
    </svg>
  )
}

/** Etiqueta circular con la letra de la manzana. */
export function LetraManzana({
  manzana,
  tamano = 'md',
  activa = true,
}: {
  manzana: string
  tamano?: 'sm' | 'md' | 'lg'
  activa?: boolean
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex items-center justify-center rounded-full font-display leading-none',
        tamano === 'sm' && 'size-7 text-lg',
        tamano === 'md' && 'size-10 text-2xl',
        tamano === 'lg' && 'size-14 text-4xl',
        activa ? 'bg-pr-teal text-white' : 'bg-pr-teal/10 text-pr-teal',
      )}
    >
      {manzana}
    </span>
  )
}

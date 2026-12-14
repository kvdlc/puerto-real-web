import { useMemo, useState } from 'react'
import { ArrowRight, Check, Info, Search, X } from 'lucide-react'
import {
  AREA_TOTAL,
  LOTES_ORDENADOS,
  MANZANAS,
  PRECIO_MINIMO,
  PRECIO_TOTAL,
  RESUMEN_MANZANAS,
  TOTAL_LOTES,
  type Lote,
  type Manzana,
} from '~/data/puerto-real'
import { formatoM2, formatoMoneda } from '~/lib/format'
import { cn } from '~/lib/utils'
import { seleccionarLote } from '~/lib/lote-seleccionado'
import { Button } from '~/components/ui/button'
import { DatoGrande, EncabezadoSeccion } from '~/components/puerto-real/comunes'

type Filtro = Manzana | 'todas'

const redondear2 = (valor: number) => Math.round(valor * 100) / 100

function coincide(lote: Lote, busqueda: string): boolean {
  const texto = busqueda.trim().toLowerCase()
  if (!texto) return true
  return (
    lote.codigo.toLowerCase().includes(texto) ||
    `${lote.manzana}${lote.numero}`.toLowerCase().includes(texto) ||
    lote.numero.includes(texto)
  )
}

/**
 * Tabla completa de los 75 lotes con filtro por manzana, búsqueda por código y
 * precio. Todos figuran disponibles: el proyecto está en preventa.
 */
export function LotesPuertoReal() {
  const [filtro, setFiltro] = useState<Filtro>('todas')
  const [busqueda, setBusqueda] = useState('')

  const visibles = useMemo(() => {
    return LOTES_ORDENADOS.filter(
      (lote) => (filtro === 'todas' || lote.manzana === filtro) && coincide(lote, busqueda),
    )
  }, [filtro, busqueda])

  const areaVisible = redondear2(visibles.reduce((total, lote) => total + lote.area, 0))
  const precioVisible = visibles.reduce((total, lote) => total + lote.precio, 0)

  return (
    <section id="lotes" className="relative scroll-mt-24 bg-pr-hueso py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EncabezadoSeccion
            numero="03"
            antetitulo="Lotes y precios"
            titulo="Los 75 lotes, uno por uno"
            texto="Filtra por manzana o busca el código de tu lote. Cada registro muestra la superficie exacta, el precio de preventa y su estado: los 75 lotes están disponibles."
          />
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-pr-verde/30 bg-pr-verde-suave px-3 py-2 font-body text-[10px] font-bold uppercase tracking-[0.1em] text-pr-verde-oscuro">
              <span aria-hidden="true" className="size-2 rounded-full bg-pr-verde" />
              {TOTAL_LOTES} disponibles
            </span>
            <span className="rounded-full border border-pr-linea bg-white px-3 py-2 font-body text-[10px] font-bold uppercase tracking-[0.1em] text-pr-texto/55">
              Desde {formatoMoneda(PRECIO_MINIMO)}
            </span>
          </div>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-pr-linea bg-white p-4">
            <DatoGrande valor={String(TOTAL_LOTES)} etiqueta="lotes" />
          </div>
          <div className="rounded-xl border border-pr-linea bg-white p-4">
            <DatoGrande valor={formatoM2(AREA_TOTAL)} etiqueta="superficie total" />
          </div>
          <div className="rounded-xl border border-pr-linea bg-white p-4">
            <DatoGrande valor={formatoMoneda(PRECIO_TOTAL)} etiqueta="suma de precios" />
          </div>
          <div className="rounded-xl border border-pr-linea bg-white p-4">
            <DatoGrande valor={`${MANZANAS.length}`} etiqueta="manzanas" />
          </div>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-pr-linea bg-white shadow-[0_20px_60px_-45px_rgba(4,42,50,0.4)]">
          <div className="flex flex-col gap-3 border-b border-pr-linea px-4 py-4 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="scroll-fino -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1">
              <FiltroBoton
                activo={filtro === 'todas'}
                onClick={() => setFiltro('todas')}
                etiqueta="Todas"
                cantidad={TOTAL_LOTES}
              />
              {RESUMEN_MANZANAS.map((resumen) => (
                <FiltroBoton
                  key={resumen.manzana}
                  activo={filtro === resumen.manzana}
                  onClick={() => setFiltro(resumen.manzana)}
                  etiqueta={`Manzana ${resumen.manzana}`}
                  cantidad={resumen.lotes}
                />
              ))}
            </div>

            <div className="relative w-full shrink-0 sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-pr-texto/35" />
              <input
                type="search"
                value={busqueda}
                onChange={(evento) => setBusqueda(evento.target.value)}
                placeholder="Buscar lote: A-07, B-16…"
                aria-label="Buscar lote por código"
                className="h-10 w-full rounded-full border border-pr-linea bg-pr-papel/60 pl-10 pr-9 text-xs text-pr-tinta placeholder:text-pr-texto/40 focus:border-pr-teal focus:bg-white focus:outline-none focus:ring-4 focus:ring-pr-teal/15"
              />
              {busqueda ? (
                <button
                  type="button"
                  onClick={() => setBusqueda('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-3 top-1/2 flex size-5 -translate-y-1/2 items-center justify-center rounded-full bg-pr-linea/70 text-pr-texto transition-colors hover:bg-pr-teal hover:text-white"
                >
                  <X className="size-3" />
                </button>
              ) : null}
            </div>
          </div>

          <div className="scroll-fino overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-left text-xs sm:text-sm">
              <caption className="sr-only">
                Lista de los 75 lotes de Puerto Real con manzana, superficie, precio y estado de
                disponibilidad
              </caption>
              <thead className="bg-pr-teal-profundo text-white">
                <tr>
                  <th scope="col" className="px-3 py-3 font-body text-[9px] font-bold uppercase tracking-[0.12em] sm:px-5 sm:text-[10px]">
                    Lote
                  </th>
                  <th scope="col" className="px-2 py-3 font-body text-[9px] font-bold uppercase tracking-[0.12em] sm:px-3 sm:text-[10px]">
                    Manzana
                  </th>
                  <th scope="col" className="px-2 py-3 text-right font-body text-[9px] font-bold uppercase tracking-[0.12em] sm:px-3 sm:text-[10px]">
                    Superficie
                  </th>
                  <th scope="col" className="px-2 py-3 text-right font-body text-[9px] font-bold uppercase tracking-[0.12em] sm:px-3 sm:text-[10px]">
                    Precio
                  </th>
                  <th scope="col" className="px-2 py-3 text-right font-body text-[9px] font-bold uppercase tracking-[0.12em] sm:px-3 sm:text-[10px]">
                    Estado
                  </th>
                  <th scope="col" className="px-3 py-3 text-right font-body text-[9px] font-bold uppercase tracking-[0.12em] sm:px-5 sm:text-[10px]">
                    <span className="sr-only">Reservar</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-pr-linea/80">
                {visibles.map((lote, indice) => (
                  <tr
                    key={lote.codigo}
                    className={cn(
                      'fila-tabla transition-colors duration-200',
                      indice % 2 === 1 ? 'bg-pr-papel/50' : 'bg-white',
                    )}
                  >
                    <th scope="row" className="px-3 py-2.5 font-normal sm:px-5">
                      <span className="inline-flex items-center gap-2">
                        <span className="flex size-8 min-w-8 items-center justify-center rounded-full bg-pr-crema font-display text-[12px] leading-none text-pr-teal">
                          {lote.manzana}
                        </span>
                        <span className="font-display text-base leading-none tracking-[0.04em] text-pr-tinta">
                          {lote.numero}
                        </span>
                        <span className="sr-only">{lote.codigo}</span>
                      </span>
                    </th>
                    <td className="px-2 py-2.5 text-pr-texto/70 sm:px-3">Manzana {lote.manzana}</td>
                    <td className="whitespace-nowrap px-2 py-2.5 text-right tabular-nums text-pr-texto sm:px-3">
                      {formatoM2(lote.area)}
                    </td>
                    <td className="whitespace-nowrap px-2 py-2.5 text-right font-bold tabular-nums text-pr-teal sm:px-3">
                      {formatoMoneda(lote.precio)}
                    </td>
                    <td className="px-2 py-2.5 text-right sm:px-3">
                      <span className="inline-flex items-center gap-1 rounded-full bg-pr-verde-suave px-2.5 py-1 font-body text-[9px] font-bold uppercase tracking-[0.06em] text-pr-verde-oscuro">
                        <Check className="size-2.5" strokeWidth={3} />
                        Disponible
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-right sm:px-5">
                      <a
                        href="#contacto"
                        onClick={() => seleccionarLote(lote.codigo)}
                        className="inline-flex items-center gap-1 rounded-full border border-pr-teal/30 bg-white px-2.5 py-1.5 font-body text-[9px] font-bold uppercase tracking-[0.06em] text-pr-teal transition-colors hover:border-pr-teal hover:bg-pr-teal hover:text-white"
                        aria-label={`Reservar el lote ${lote.codigo}`}
                      >
                        Reservar
                        <ArrowRight className="size-3" />
                      </a>
                    </td>
                  </tr>
                ))}
                {visibles.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-10 text-center text-sm text-pr-texto/60">
                      No encontramos lotes con «{busqueda}». Prueba con un código como B-07 o
                      limpia la búsqueda.
                    </td>
                  </tr>
                ) : null}
              </tbody>
              <tfoot className="bg-pr-papel">
                <tr>
                  <th scope="row" className="px-3 py-3 font-body text-[10px] font-bold uppercase tracking-[0.08em] text-pr-tinta sm:px-5">
                    {visibles.length} de {TOTAL_LOTES} lotes
                  </th>
                  <td className="px-2 py-3 text-[10px] uppercase text-pr-texto/50 sm:px-3" />
                  <td className="px-2 py-3 text-right font-bold tabular-nums text-pr-tinta sm:px-3">
                    {formatoM2(areaVisible)}
                  </td>
                  <td className="px-2 py-3 text-right font-bold tabular-nums text-pr-tinta sm:px-3">
                    {formatoMoneda(precioVisible)}
                  </td>
                  <td colSpan={2} className="px-3 py-3 text-right sm:px-5">
                    <span className="font-body text-[9px] font-bold uppercase tracking-[0.06em] text-pr-verde-oscuro">
                      Todos disponibles
                    </span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-start gap-3 rounded-xl border border-pr-ambar/35 bg-pr-ambar-suave p-4">
            <Info className="mt-0.5 size-4 shrink-0 text-pr-ambar-texto" />
            <p className="text-xs leading-relaxed text-pr-texto/80">
              <span className="font-bold text-pr-tinta">Precios de preventa en soles (S/).</span> La forma
              de pago no está publicada: entrada, cuotas y plazo se coordinan con el equipo
              comercial. Los precios están sujetos a variación y disponibilidad.
            </p>
          </div>
          <Button asChild variant="teal" className="shrink-0">
            <a href="#contacto">
              Consulta las cuotas
              <ArrowRight className="size-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}

function FiltroBoton({
  activo,
  onClick,
  etiqueta,
  cantidad,
}: {
  activo: boolean
  onClick: () => void
  etiqueta: string
  cantidad: number
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={activo}
      className={cn(
        'inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 font-body text-[10px] font-bold uppercase tracking-[0.06em] transition-colors duration-200',
        activo
          ? 'border-pr-teal bg-pr-teal text-white'
          : 'border-pr-linea bg-white text-pr-texto/65 hover:border-pr-teal/50 hover:text-pr-teal',
      )}
    >
      {etiqueta}
      <span
        className={cn(
          'rounded-full px-1.5 py-0.5 text-[9px] tabular-nums',
          activo ? 'bg-white/20 text-white' : 'bg-pr-papel text-pr-texto/45',
        )}
      >
        {cantidad}
      </span>
    </button>
  )
}

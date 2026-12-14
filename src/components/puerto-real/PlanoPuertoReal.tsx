import { useState } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  Info,
  Maximize2,
  MousePointerClick,
  Ruler,
} from 'lucide-react'
import {
  AREA_MAXIMA,
  AREA_MINIMA,
  AREA_TOTAL,
  LOTES,
  LOTES_ORDENADOS,
  MANZANAS,
  PLANO,
  PRECIO_MAXIMO,
  PRECIO_MINIMO,
  RESUMEN_MANZANAS,
  TOTAL_LOTES,
  lotesDeManzana,
  lotePorCodigo,
  type Manzana,
} from '~/data/puerto-real'
import { formatoM2, formatoMoneda } from '~/lib/format'
import { cn } from '~/lib/utils'
import { seleccionarLote } from '~/lib/lote-seleccionado'
import { EncabezadoSeccion, OlasDecorativas } from '~/components/puerto-real/comunes'

type Filtro = Manzana | 'todas'

const FILTROS: Array<{ id: Filtro; nombre: string; cantidad: number }> = [
  { id: 'todas', nombre: 'Todas', cantidad: TOTAL_LOTES },
  ...RESUMEN_MANZANAS.map((resumen) => ({
    id: resumen.manzana as Filtro,
    nombre: `Manzana ${resumen.manzana}`,
    cantidad: resumen.lotes,
  })),
]

/**
 * Plano de la 1.ª etapa con un hotspot por lote.
 *
 * Los 75 puntos usan la numeración corregida del CSV (la manzana B del plano
 * impreso repite "02" en ocho celdas). Al elegir un lote se actualiza el panel
 * y el CTA "Reservar" preselecciona ese lote en el formulario de contacto.
 */
export function PlanoPuertoReal() {
  const [filtro, setFiltro] = useState<Filtro>('todas')
  const [seleccionado, setSeleccionado] = useState('A-01')
  const [resaltado, setResaltado] = useState<string | null>(null)

  const visibles = filtro === 'todas' ? LOTES_ORDENADOS : lotesDeManzana(filtro)
  const activo = resaltado ?? seleccionado
  const lote = lotePorCodigo(activo) ?? LOTES[0]!

  const cambiarFiltro = (siguiente: Filtro) => {
    setFiltro(siguiente)
    setResaltado(null)
    if (siguiente !== 'todas') {
      const primero = lotesDeManzana(siguiente)[0]
      if (primero) setSeleccionado(primero.codigo)
    }
  }

  const mover = (delta: number) => {
    const actual = visibles.findIndex((item) => item.codigo === seleccionado)
    const siguiente = (actual + delta + visibles.length) % visibles.length
    const destino = visibles[siguiente]
    if (destino) {
      setSeleccionado(destino.codigo)
      setResaltado(null)
    }
  }

  return (
    <section
      id="plano"
      className="relative scroll-mt-24 overflow-hidden bg-pr-teal-profundo py-20 text-white sm:py-28"
    >
      <div aria-hidden="true" className="fondo-grilla-oscura absolute inset-0 opacity-60" />
      <OlasDecorativas tono="oscuro" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_460px_at_85%_0%,rgba(250,178,22,0.14),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EncabezadoSeccion
            tono="oscuro"
            numero="02"
            antetitulo="Plano interactivo"
            titulo="Toca un lote y mira su precio"
            texto="Las 4 manzanas de la 1.ª etapa con sus 75 lotes. Cada punto del plano muestra el número, la superficie y el precio del lote. Filtra por manzana o recorre el plano completo."
          />
          <div className="flex flex-wrap items-center gap-2 font-body text-[10px] font-bold uppercase tracking-[0.1em] text-white/65">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1.5">
              <span aria-hidden="true" className="size-2 rounded-full bg-pr-ambar" />
              {TOTAL_LOTES} lotes disponibles
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1.5">
              <MousePointerClick className="size-3.5 text-pr-ambar" />
              Hotspots por lote
            </span>
          </div>
        </div>

        <div className="scroll-fino -mx-4 mt-8 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {FILTROS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => cambiarFiltro(item.id)}
              aria-pressed={filtro === item.id}
              className={cn(
                'inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 font-body text-[10px] font-bold uppercase tracking-[0.08em] transition-colors duration-200',
                filtro === item.id
                  ? 'border-pr-ambar bg-pr-ambar text-pr-tinta'
                  : 'border-white/20 bg-white/5 text-white/70 hover:border-pr-ambar/60 hover:text-white',
              )}
            >
              {item.nombre}
              <span
                className={cn(
                  'rounded-full px-1.5 py-0.5 text-[9px] tabular-nums',
                  filtro === item.id ? 'bg-pr-tinta/15' : 'bg-white/10 text-white/55',
                )}
              >
                {item.cantidad}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px] xl:items-start">
          <div className="min-w-0">
            <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-2 shadow-2xl shadow-black/25 sm:p-3">
              <div className="flex flex-col gap-2 border-b border-white/10 px-1 pb-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex size-8 items-center justify-center rounded-full bg-pr-ambar/15 text-pr-ambar">
                    <Ruler className="size-4" />
                  </span>
                  <div>
                    <p className="font-body text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                      Plano de la 1.ª etapa · {TOTAL_LOTES} lotes
                    </p>
                    <p className="font-body text-[9px] uppercase tracking-[0.1em] text-white/40">
                      Manzanas A · B · C · D · superficies exactas
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={PLANO.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 px-3 py-2 font-body text-[9px] font-bold uppercase tracking-[0.08em] text-white/70 transition-colors hover:border-pr-ambar/60 hover:text-pr-ambar"
                  >
                    <FileText className="size-3" />
                    PDF
                  </a>
                  <a
                    href={PLANO.srcAlta}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 px-3 py-2 font-body text-[9px] font-bold uppercase tracking-[0.08em] text-white/70 transition-colors hover:border-pr-ambar/60 hover:text-pr-ambar"
                  >
                    <Maximize2 className="size-3" />
                    Tamaño completo
                  </a>
                </div>
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1">
                <p className="text-[10px] leading-relaxed text-white/45">
                  Toca un punto para ver número, superficie y precio.
                </p>
                <span
                  aria-live="polite"
                  className="shrink-0 rounded-full border border-pr-ambar/50 bg-pr-ambar/10 px-3 py-1.5 font-body text-[10px] font-bold uppercase tracking-[0.08em] text-pr-ambar"
                >
                  {lote.codigo} · {formatoM2(lote.area)} · {formatoMoneda(lote.precio)}
                </span>
              </div>

              <div className="scroll-fino mt-2 overflow-x-auto rounded-xl">
                <div className="relative min-w-[720px] overflow-hidden rounded-xl bg-pr-papel xl:min-w-0">
                  <img
                    src={PLANO.src}
                    alt={PLANO.alt}
                    width={PLANO.ancho}
                    height={PLANO.alto}
                    loading="lazy"
                    className="block h-auto w-full"
                  />

                  {LOTES.map((item) => {
                    const esActivo = item.codigo === activo
                    const atenuado = filtro !== 'todas' && item.manzana !== filtro
                    return (
                      <button
                        key={item.codigo}
                        type="button"
                        data-lote={item.codigo}
                        onClick={() => setSeleccionado(item.codigo)}
                        onMouseEnter={() => setResaltado(item.codigo)}
                        onMouseLeave={() => setResaltado(null)}
                        onFocus={() => setResaltado(item.codigo)}
                        onBlur={() => setResaltado(null)}
                        aria-label={`Lote ${item.codigo}: ${formatoM2(item.area)} m², ${formatoMoneda(
                          item.precio,
                        )}, disponible`}
                        aria-pressed={item.codigo === seleccionado}
                        title={`Lote ${item.codigo} · ${formatoM2(item.area)} · ${formatoMoneda(
                          item.precio,
                        )}`}
                        style={{ left: `${item.x}%`, top: `${item.y}%` }}
                        className={cn(
                          'hotspot-lote absolute z-10 flex size-[22px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-[8px] font-extrabold tabular-nums shadow-[0_2px_8px_rgba(0,0,0,0.45)] transition-all duration-200 sm:size-6 sm:text-[9px]',
                          atenuado && 'pointer-events-none opacity-25',
                          esActivo
                            ? 'z-20 scale-125 border-white bg-pr-ambar text-pr-tinta ring-2 ring-white'
                            : 'border-pr-teal/70 bg-pr-crema text-pr-teal hover:scale-125 hover:border-white hover:bg-pr-ambar hover:text-pr-tinta',
                        )}
                      >
                        {item.numero}
                      </button>
                    )
                  })}

                  <span className="pointer-events-none absolute right-3 top-3 rounded-full border border-white/40 bg-pr-teal-noche/85 px-3 py-1.5 font-body text-[9px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur">
                    Puerto Real · 1.ª etapa
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-3">
                <p className="text-[10px] leading-relaxed text-white/45">
                  {filtro === 'todas'
                    ? 'Los 75 lotes visibles. Arrastra el plano si estás en el celular.'
                    : `Mostrando la manzana ${filtro}: ${visibles.length} lotes.`}
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-2.5 py-1 font-body text-[9px] font-bold uppercase tracking-[0.1em] text-white/60 sm:hidden">
                  Desliza para recorrer
                  <ArrowDown className="size-3" />
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-body text-[10px] font-semibold uppercase tracking-[0.1em] text-white/45">
              <span className="inline-flex items-center gap-2">
                <span className="size-4 rounded-full border border-pr-teal/70 bg-pr-crema" />
                Lote disponible
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="size-4 rounded-full border border-white bg-pr-ambar" />
                Lote seleccionado
              </span>
              <span className="hidden sm:inline">Numeración corregida de la manzana B</span>
            </div>
          </div>

          <div className="xl:sticky xl:top-24">
            <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-body text-[9px] font-bold uppercase tracking-[0.18em] text-pr-ambar">
                    Lote seleccionado
                  </p>
                  <p
                    data-testid="lote-seleccionado"
                    className="mt-1 font-display text-[3.6rem] leading-[0.85] tracking-[0.02em] text-white"
                  >
                    {lote.codigo}
                  </p>
                </div>
                <span className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-pr-ambar/40 bg-pr-ambar/15 px-2.5 py-1.5 font-body text-[9px] font-bold uppercase tracking-[0.1em] text-pr-ambar">
                  <Check className="size-3" strokeWidth={3} />
                  Disponible
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-white/10">
                <div className="bg-pr-teal-noche/80 px-3 py-3">
                  <p className="font-body text-[9px] font-bold uppercase tracking-[0.12em] text-white/45">
                    Superficie
                  </p>
                  <p className="mt-1 font-display text-xl leading-none text-white">
                    {formatoM2(lote.area)}
                  </p>
                </div>
                <div className="bg-pr-teal-noche/80 px-3 py-3">
                  <p className="font-body text-[9px] font-bold uppercase tracking-[0.12em] text-white/45">
                    Precio
                  </p>
                  <p className="mt-1 font-display text-xl leading-none text-pr-ambar">
                    {formatoMoneda(lote.precio)}
                  </p>
                </div>
              </div>

              <dl className="mt-4 space-y-2.5 border-t border-white/10 pt-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-white/50">Manzana</dt>
                  <dd className="font-semibold text-white">{lote.manzana}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-white/50">Número</dt>
                  <dd className="font-semibold text-white">{lote.numero}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-white/50">Estado</dt>
                  <dd className="font-semibold text-pr-ambar">Disponible en preventa</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-white/50">Forma de pago</dt>
                  <dd className="text-right text-xs font-semibold text-white/70">
                    Consulta las cuotas
                  </dd>
                </div>
              </dl>

              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => mover(-1)}
                  aria-label="Lote anterior"
                  className="flex size-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-pr-ambar hover:text-pr-ambar"
                >
                  <ArrowLeft className="size-4" />
                </button>
                <div className="flex-1 text-center font-body text-[10px] font-bold uppercase tracking-[0.12em] text-white/35">
                  {Math.max(1, visibles.findIndex((item) => item.codigo === seleccionado) + 1)} /{' '}
                  {visibles.length}
                </div>
                <button
                  type="button"
                  onClick={() => mover(1)}
                  aria-label="Lote siguiente"
                  className="flex size-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-pr-ambar hover:text-pr-ambar"
                >
                  <ArrowRight className="size-4" />
                </button>
              </div>

              <a
                href="#contacto"
                onClick={() => seleccionarLote(lote.codigo)}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-pr-ambar px-4 py-3 text-[13px] font-extrabold text-pr-tinta transition-colors duration-300 hover:bg-pr-ambar-claro"
              >
                Reservar el lote {lote.codigo}
                <ArrowRight className="size-4" />
              </a>
              <a
                href="#lotes"
                className="mt-2 flex w-full items-center justify-center gap-1.5 py-1 font-body text-[10px] font-bold uppercase tracking-[0.1em] text-white/45 transition-colors hover:text-white"
              >
                Ver precio en la tabla
                <ArrowDown className="size-3" />
              </a>

              <div className="mt-4 rounded-lg border border-white/10 bg-white/[0.04] p-3.5">
                <p className="font-body text-[9px] font-bold uppercase tracking-[0.14em] text-white/40">
                  Resumen del plano
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-white/60">
                  {TOTAL_LOTES} lotes · {formatoM2(AREA_TOTAL)} · precios de{' '}
                  {formatoMoneda(PRECIO_MINIMO)} a {formatoMoneda(PRECIO_MAXIMO)} · superficies de{' '}
                  {formatoM2(AREA_MINIMA)} a {formatoM2(AREA_MAXIMA)}.
                </p>
              </div>

              <div className="mt-3 flex items-start gap-2 rounded-lg border border-pr-ambar/25 bg-pr-ambar/10 p-3.5">
                <Info className="mt-0.5 size-3.5 shrink-0 text-pr-ambar" />
                <p className="text-[10px] leading-relaxed text-white/60">
                  La forma de pago (entrada, cuotas y plazo) no está publicada: consúltala con el
                  equipo comercial al reservar.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {MANZANAS.map((manzana) => {
            const resumen = RESUMEN_MANZANAS.find((item) => item.manzana === manzana)!
            return (
              <button
                key={manzana}
                type="button"
                onClick={() => cambiarFiltro(manzana)}
                className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-left transition-colors hover:border-pr-ambar/40 hover:bg-white/[0.08]"
              >
                <span>
                  <span className="block font-body text-[9px] font-bold uppercase tracking-[0.14em] text-white/40">
                    Manzana {manzana}
                  </span>
                  <span className="mt-0.5 block font-display text-lg leading-none text-white">
                    {resumen.lotes} lotes · {formatoM2(resumen.area)}
                  </span>
                </span>
                <ArrowRight className="size-4 shrink-0 text-pr-ambar" />
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

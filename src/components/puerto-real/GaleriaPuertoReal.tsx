import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  FileText,
  ImageIcon,
  X,
} from 'lucide-react'
import {
  CATEGORIAS_GALERIA,
  DOCUMENTOS,
  GALERIA,
  type CategoriaGaleria,
} from '~/data/puerto-real'
import { cn } from '~/lib/utils'
import { EncabezadoSeccion } from '~/components/puerto-real/comunes'

const ETIQUETA_CATEGORIA: Record<CategoriaGaleria, string> = {
  aereo: 'Aérea',
  vivienda: 'Vivienda',
  entorno: 'Entorno',
  planos: 'Plano',
  piezas: 'Pieza',
}

/**
 * Galería del proyecto: las 5 fotos, los planos y las piezas comerciales.
 * Para sumar una imagen alcanza con agregarla a `GALERIA` en
 * `src/data/puerto-real.ts`.
 */
export function GaleriaPuertoReal() {
  const [categoria, setCategoria] = useState<CategoriaGaleria | 'todas'>('todas')
  const [indice, setIndice] = useState<number | null>(null)

  const visibles = useMemo(
    () => (categoria === 'todas' ? GALERIA : GALERIA.filter((foto) => foto.categoria === categoria)),
    [categoria],
  )
  const abierto = indice !== null
  const foto = indice !== null ? visibles[indice] : undefined

  const cerrar = useCallback(() => setIndice(null), [])
  const anterior = useCallback(
    () =>
      setIndice((actual) =>
        actual === null ? null : (actual - 1 + visibles.length) % visibles.length,
      ),
    [visibles.length],
  )
  const siguiente = useCallback(
    () => setIndice((actual) => (actual === null ? null : (actual + 1) % visibles.length)),
    [visibles.length],
  )

  useEffect(() => {
    if (!abierto) return
    const alTeclear = (evento: KeyboardEvent) => {
      if (evento.key === 'ArrowLeft') anterior()
      if (evento.key === 'ArrowRight') siguiente()
      if (evento.key === 'Escape') cerrar()
    }
    window.addEventListener('keydown', alTeclear)
    const overflowPrevio = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', alTeclear)
      document.body.style.overflow = overflowPrevio
    }
  }, [abierto, anterior, siguiente, cerrar])

  return (
    <section id="galeria" className="relative scroll-mt-24 bg-pr-papel py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EncabezadoSeccion
            numero="06"
            antetitulo="Galería"
            titulo="El proyecto en imágenes"
            texto="El aéreo de la urbanización, el entorno de Pimentel, el render de viviendas y las piezas del plano y del flyer. Toca una imagen para verla completa."
          />
          <p className="flex shrink-0 items-center gap-2 font-body text-[10px] font-bold uppercase tracking-[0.14em] text-pr-texto/55">
            <ImageIcon className="size-3.5 text-pr-teal" />
            {GALERIA.length} piezas
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          {CATEGORIAS_GALERIA.map((item) => {
            const cantidad =
              item.id === 'todas'
                ? GALERIA.length
                : GALERIA.filter((pieza) => pieza.categoria === item.id).length
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setCategoria(item.id)
                  setIndice(null)
                }}
                aria-pressed={categoria === item.id}
                className={cn(
                  'inline-flex items-center gap-2 rounded-full border px-4 py-2 font-body text-[10px] font-bold uppercase tracking-[0.1em] transition-colors duration-200',
                  categoria === item.id
                    ? 'border-pr-teal bg-pr-teal text-white'
                    : 'border-pr-linea bg-white text-pr-texto/65 hover:border-pr-teal/50 hover:text-pr-teal',
                )}
              >
                {item.nombre}
                <span
                  className={cn(
                    'text-[9px] tabular-nums',
                    categoria === item.id ? 'text-pr-ambar' : 'text-pr-texto/35',
                  )}
                >
                  {String(cantidad).padStart(2, '0')}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-6 grid auto-rows-[190px] grid-flow-row-dense gap-3 sm:auto-rows-[220px] sm:grid-cols-2 lg:grid-cols-3">
          {visibles.map((pieza, posicion) => {
            const destacada = posicion === 0 && categoria === 'todas'
            return (
              <button
                key={pieza.id}
                type="button"
                onClick={() => setIndice(posicion)}
                className={cn(
                  'group relative overflow-hidden rounded-2xl border border-pr-linea bg-pr-crema text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-pr-teal/50 hover:shadow-xl hover:shadow-pr-teal/10',
                  destacada && 'sm:col-span-2 sm:row-span-2',
                  pieza.categoria === 'planos' && !destacada && 'sm:col-span-2 sm:row-span-2',
                )}
              >
                <div className="relative h-full overflow-hidden">
                  <img
                    src={pieza.src}
                    alt={pieza.titulo}
                    width={pieza.ancho}
                    height={pieza.alto}
                    loading="lazy"
                    className={cn(
                      'h-full w-full transition-transform duration-700 group-hover:scale-[1.03]',
                      pieza.categoria === 'piezas' || pieza.categoria === 'planos'
                        ? 'bg-pr-crema object-contain'
                        : 'object-cover',
                    )}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-pr-teal-noche/75 via-pr-teal-noche/5 to-transparent"
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-white/25 bg-pr-teal-noche/70 px-2.5 py-1 font-body text-[9px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur">
                    {ETIQUETA_CATEGORIA[pieza.categoria]}
                  </span>
                  <span className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full border border-white/25 bg-pr-teal-noche/70 text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="size-3.5" />
                  </span>
                  <div className="absolute inset-x-3 bottom-3">
                    <p className="font-display text-xl uppercase leading-none tracking-[0.02em] text-white">
                      {pieza.titulo}
                    </p>
                    <p className="mt-1 line-clamp-2 text-[10px] leading-relaxed text-white/70">
                      {pieza.descripcion}
                    </p>
                  </div>
                </div>
              </button>
            )
          })}

          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-pr-teal-profundo p-5 text-white sm:col-span-2 lg:col-span-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(360px_200px_at_90%_0%,rgba(250,178,22,0.22),transparent_70%)]"
            />
            <div className="relative">
              <p className="font-body text-[9px] font-bold uppercase tracking-[0.18em] text-pr-ambar">
                Preventa abierta
              </p>
              <p className="mt-2 font-display text-2xl uppercase leading-[0.95] text-white">
                75 lotes disponibles en Pimentel
              </p>
              <p className="mt-1.5 max-w-sm text-[11px] leading-relaxed text-white/60">
                Elige tu lote en el plano, revisa su precio y coordina la reserva con el equipo
                comercial.
              </p>
            </div>
            <a
              href="#contacto"
              className="relative mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-pr-ambar px-4 py-2.5 font-body text-[10px] font-extrabold uppercase tracking-[0.1em] text-pr-tinta transition-colors hover:bg-pr-ambar-claro"
            >
              Reserva tu lote
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-pr-linea pt-7">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-body text-[9px] font-bold uppercase tracking-[0.18em] text-pr-teal">
                Documentos
              </p>
              <h3 className="mt-1 font-display text-2xl uppercase leading-none text-pr-tinta">
                Plano, flyer y tarjeta
              </h3>
            </div>
            <p className="flex items-center gap-2 text-[11px] text-pr-texto/55">
              <FileText className="size-3.5 text-pr-teal" />
              PDFs originales del proyecto
            </p>
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {DOCUMENTOS.map((documento) => (
              <a
                key={documento.archivo}
                href={documento.archivo}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-xl border border-pr-linea bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-pr-teal/50 hover:shadow-lg hover:shadow-pr-teal/5"
              >
                <span className="flex size-9 items-center justify-center rounded-lg bg-pr-teal/10 text-pr-teal transition-colors group-hover:bg-pr-teal group-hover:text-white">
                  <FileText className="size-4" />
                </span>
                <span className="mt-3 font-body text-[13px] font-extrabold leading-snug text-pr-tinta">
                  {documento.titulo}
                </span>
                <span className="mt-1 flex-1 text-[11px] leading-relaxed text-pr-texto/65">
                  {documento.descripcion}
                </span>
                <span className="mt-3 flex items-center justify-between font-body text-[9px] font-bold uppercase tracking-[0.08em] text-pr-texto/40">
                  {documento.meta}
                  <ArrowUpRight className="size-3 text-pr-teal" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {abierto && foto ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Vista ampliada: ${foto.titulo}`}
          className="fixed inset-0 z-50 flex flex-col bg-pr-teal-noche/95 backdrop-blur"
        >
          <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6">
            <div className="min-w-0">
              <p className="truncate font-display text-xl uppercase leading-none text-white">
                {foto.titulo}
              </p>
              <p className="mt-1 truncate text-[11px] text-white/55">{foto.descripcion}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="font-body text-[10px] font-bold uppercase tracking-[0.12em] text-white/50">
                {(indice ?? 0) + 1} / {visibles.length}
              </span>
              <button
                type="button"
                onClick={cerrar}
                aria-label="Cerrar imagen"
                className="flex size-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-3 pb-2 sm:px-16">
            <button
              type="button"
              onClick={anterior}
              aria-label="Imagen anterior"
              className="absolute left-2 z-10 flex size-11 items-center justify-center rounded-full border border-white/25 bg-pr-teal-noche/70 text-white transition-colors hover:bg-pr-ambar hover:text-pr-tinta sm:left-5"
            >
              <ChevronLeft className="size-5" />
            </button>
            <img
              src={foto.src}
              alt={foto.titulo}
              width={foto.ancho}
              height={foto.alto}
              className="max-h-[78vh] max-w-full rounded-lg object-contain shadow-2xl"
            />
            <button
              type="button"
              onClick={siguiente}
              aria-label="Imagen siguiente"
              className="absolute right-2 z-10 flex size-11 items-center justify-center rounded-full border border-white/25 bg-pr-teal-noche/70 text-white transition-colors hover:bg-pr-ambar hover:text-pr-tinta sm:right-5"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

          <div className="scroll-fino flex gap-2 overflow-x-auto px-4 py-4 sm:justify-center">
            {visibles.map((miniatura, posicion) => (
              <button
                key={miniatura.id}
                type="button"
                onClick={() => setIndice(posicion)}
                aria-label={`Ver ${miniatura.titulo}`}
                aria-current={posicion === indice}
                className={cn(
                  'h-14 w-20 shrink-0 overflow-hidden rounded-md border-2 transition-all',
                  posicion === indice
                    ? 'border-pr-ambar opacity-100'
                    : 'border-transparent opacity-45 hover:opacity-80',
                )}
              >
                <img
                  src={miniatura.src}
                  alt=""
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  )
}

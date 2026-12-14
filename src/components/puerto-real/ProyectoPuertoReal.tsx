import { ArrowRight, Landmark, Ruler, Trees } from 'lucide-react'
import {
  AREA_MAXIMA,
  AREA_MINIMA,
  AREA_TOTAL,
  MANZANAS,
  PRECIO_MINIMO,
  RESUMEN_MANZANAS,
  TOTAL_LOTES,
  ZONAS,
} from '~/data/puerto-real'
import { formatoM2, formatoMoneda, formatoNumero2 } from '~/lib/format'
import { Button } from '~/components/ui/button'
import { Reveal } from '~/components/ui/reveal'
import { DatoGrande, EncabezadoSeccion, OlasDecorativas } from '~/components/puerto-real/comunes'
import { cn } from '~/lib/utils'

/**
 * El proyecto en una sola mirada: 75 lotes repartidos en 4 manzanas, la
 * superficie exacta y las dos zonas que reserva el plano de la 1.ª etapa.
 */
export function ProyectoPuertoReal() {
  return (
    <section id="proyecto" className="relative scroll-mt-24 overflow-hidden bg-pr-papel py-20 sm:py-28">
      <div aria-hidden="true" className="fondo-grilla absolute inset-0 opacity-70" />
      <OlasDecorativas className="opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EncabezadoSeccion
            numero="01"
            antetitulo="El proyecto"
            titulo={
              <>
                {TOTAL_LOTES} lotes,
                <br className="hidden sm:block" /> 4 manzanas
              </>
            }
            texto={`Puerto Real · Urbanización se desarrolla en Pimentel, Chiclayo, sobre ${formatoM2(
              AREA_TOTAL,
            )} de lotes. Las manzanas A, B, C y D suman ${TOTAL_LOTES} lotes de ${formatoNumero2(
              AREA_MINIMA,
            )} a ${formatoNumero2(AREA_MAXIMA)} m², con precios desde ${formatoMoneda(
              PRECIO_MINIMO,
            )}.`}
          />
          <div className="shrink-0 rounded-2xl border border-pr-teal/20 bg-white/80 p-4 backdrop-blur sm:max-w-xs">
            <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-pr-teal">
              Primera etapa · preventa
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-pr-texto/75">
              Este plano corresponde a la 1.ª etapa. Las zonas de educación y recreación no forman
              parte de la superficie de los {TOTAL_LOTES} lotes.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { valor: String(TOTAL_LOTES), etiqueta: 'lotes', detalle: 'en 4 manzanas' },
            { valor: String(MANZANAS.length), etiqueta: 'manzanas', detalle: 'A · B · C · D' },
            { valor: formatoM2(AREA_TOTAL), etiqueta: 'de lotes', detalle: 'superficie total' },
            { valor: formatoMoneda(PRECIO_MINIMO), etiqueta: 'desde', detalle: 'precio de preventa' },
          ].map((dato) => (
            <div key={dato.etiqueta} className="rounded-xl border border-pr-linea bg-white p-4 sm:p-5">
              <DatoGrande valor={dato.valor} etiqueta={dato.etiqueta} />
              <p className="mt-1 text-[10px] uppercase tracking-[0.1em] text-pr-texto/40">
                {dato.detalle}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="grid h-full gap-3 sm:grid-cols-2">
              {RESUMEN_MANZANAS.map((resumen) => (
                <article
                  key={resumen.manzana}
                  className="group relative overflow-hidden rounded-2xl border border-pr-linea bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-pr-teal/45 hover:shadow-lg hover:shadow-pr-teal/5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-pr-texto/45">
                        Manzana
                      </p>
                      <p className="font-display text-5xl leading-none text-pr-teal">
                        {resumen.manzana}
                      </p>
                    </div>
                    <span className="rounded-full bg-pr-ambar/20 px-2.5 py-1 font-body text-[10px] font-bold uppercase tracking-[0.08em] text-pr-ambar-texto">
                      {resumen.lotes} lotes
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1" aria-hidden="true">
                    {Array.from({ length: resumen.lotes }).map((_, indice) => (
                      <span
                        key={indice}
                        className="size-3 rounded-[2px] border border-pr-crema-oscura bg-pr-crema transition-colors duration-300 group-hover:border-pr-ambar/60 group-hover:bg-pr-ambar/40"
                      />
                    ))}
                  </div>

                  <dl className="mt-4 space-y-1.5 border-t border-pr-linea pt-3 text-[11px]">
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-pr-texto/55">Superficie</dt>
                      <dd className="font-bold tabular-nums text-pr-tinta">
                        {formatoM2(resumen.area)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-pr-texto/55">Precio</dt>
                      <dd className="font-bold tabular-nums text-pr-teal">
                        {formatoMoneda(resumen.precioMin)} – {formatoMoneda(resumen.precioMax)}
                      </dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </Reveal>

          <Reveal variante="derecha" delay={0.1}>
            <div className="flex h-full flex-col gap-3">
              <div className="relative overflow-hidden rounded-2xl bg-pr-teal-profundo p-6 text-white">
                <OlasDecorativas tono="oscuro" className="opacity-70" />
                <div className="relative">
                  <p className="font-body text-[10px] font-bold uppercase tracking-[0.18em] text-pr-ambar">
                    Superficie total de lotes
                  </p>
                  <p className="mt-2 font-display text-[clamp(2.8rem,6vw,4rem)] leading-[0.85] tracking-[0.01em]">
                    {formatoM2(AREA_TOTAL)}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-white/60">
                    Suma exacta de los {TOTAL_LOTES} lotes del plano de la 1.ª etapa.
                  </p>

                  <dl className="mt-4 divide-y divide-white/10 border-y border-white/10">
                    {RESUMEN_MANZANAS.map((resumen) => (
                      <div
                        key={resumen.manzana}
                        className="flex items-center justify-between gap-3 py-2 text-xs"
                      >
                        <dt className="flex items-center gap-2 text-white/60">
                          <span className="flex size-5 items-center justify-center rounded-full bg-white/10 font-display text-[11px] text-pr-ambar">
                            {resumen.manzana}
                          </span>
                          {resumen.lotes} lotes
                        </dt>
                        <dd className="font-bold tabular-nums text-white">
                          {formatoM2(resumen.area)}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <Button asChild variant="ambar" className="mt-4 w-full">
                    <a href="#lotes">
                      Ver los {TOTAL_LOTES} lotes
                      <ArrowRight className="size-4" />
                    </a>
                  </Button>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {ZONAS.map((zona) => {
                  const Icono = zona.id === 'educacion' ? Landmark : Trees
                  return (
                    <div
                      key={zona.id}
                      className={cn(
                        'flex h-full flex-col rounded-2xl p-5 text-white',
                        zona.id === 'educacion' ? 'bg-pr-teal' : 'bg-pr-verde',
                      )}
                    >
                      <span className="flex size-9 items-center justify-center rounded-lg bg-white/15">
                        <Icono className="size-4" />
                      </span>
                      <p className="mt-3 font-display text-xl uppercase leading-none tracking-[0.02em]">
                        {zona.nombre}
                      </p>
                      <p className="mt-1 font-display text-2xl leading-none text-white/90">
                        {formatoM2(zona.area)}
                      </p>
                      <p className="mt-2 text-[11px] leading-relaxed text-white/70">
                        {zona.descripcion}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          </Reveal>
        </div>

        <p className="mt-6 flex items-start gap-2 text-[11px] leading-relaxed text-pr-texto/50">
          <Ruler className="mt-0.5 size-3.5 shrink-0 text-pr-teal" />
          Superficies y precios del plano oficial de la 1.ª etapa. La manzana B se publica con la
          numeración corregida 01–16 (el plano impreso repite el rótulo «02» en ocho celdas).
        </p>
      </div>
    </section>
  )
}

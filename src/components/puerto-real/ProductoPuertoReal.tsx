import { ArrowRight, Car, FileCheck2, Home } from 'lucide-react'
import { PRODUCTO } from '~/data/puerto-real'
import { assets } from '~/data/assets'
import { Button } from '~/components/ui/button'
import { EncabezadoSeccion } from '~/components/puerto-real/comunes'

const ICONOS = { casa: Home, cochera: Car, 'techo-propio': FileCheck2 } as const

/**
 * El producto tal como lo comunica el flyer: casas desde 60 m², cochera
 * incluida y Proyecto Techo Propio. No se inventan metrajes, plantas ni
 * acabados que el arte no trae.
 */
export function ProductoPuertoReal() {
  return (
    <section id="producto" className="relative scroll-mt-24 overflow-hidden bg-pr-crema py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(700px_420px_at_90%_0%,rgba(11,127,146,0.12),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
          <div className="relative min-w-0">
            <div className="overflow-hidden rounded-2xl border border-pr-tinta/10 bg-pr-tinta shadow-[0_30px_80px_-50px_rgba(28,43,46,0.7)]">
              <img
                src={assets.fotos.viviendas}
                alt="Render de las viviendas de Puerto Real con cochera y paseo interior"
                width={1800}
                height={1014}
                loading="lazy"
                className="block h-auto w-full"
              />
            </div>
            <div className="absolute -bottom-5 left-4 right-4 flex items-center justify-between gap-3 rounded-xl border border-pr-tinta/10 bg-white px-4 py-3 shadow-lg sm:left-6 sm:right-auto sm:max-w-[320px]">
              <div>
                <p className="font-body text-[9px] font-bold uppercase tracking-[0.16em] text-pr-teal">
                  Tipología base
                </p>
                <p className="font-display text-2xl leading-none text-pr-tinta">Casas desde 60 m²</p>
              </div>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-pr-ambar text-pr-tinta">
                <Home className="size-5" />
              </span>
            </div>
          </div>

          <div>
            <EncabezadoSeccion
              numero="04"
              antetitulo="El producto"
              titulo="Tu casa, con cochera incluida"
              texto="Puerto Real combina el lote con una vivienda desde 60 m². La cochera está incluida y el proyecto se desarrolla dentro del programa Techo Propio, con beneficio del Fondo MiVivienda para los compradores."
            />

            <div className="mt-8 space-y-2.5">
              {PRODUCTO.map((item) => {
                const Icono = ICONOS[item.id as keyof typeof ICONOS] ?? Home
                return (
                  <article
                    key={item.id}
                    className="flex items-start gap-4 rounded-xl border border-pr-tinta/10 bg-white/80 p-4 backdrop-blur transition-colors duration-300 hover:border-pr-teal/40 hover:bg-white"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-pr-teal/10 text-pr-teal">
                      <Icono className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-body text-sm font-extrabold text-pr-tinta">
                        {item.titulo}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-pr-texto/75">{item.texto}</p>
                    </div>
                  </article>
                )
              })}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild variant="teal">
                <a href="#contacto">
                  Consulta las cuotas
                  <ArrowRight className="size-4" />
                </a>
              </Button>
              <a
                href="#plano"
                className="inline-flex items-center justify-center gap-1.5 rounded-full px-2 py-2 font-body text-[11px] font-bold uppercase tracking-[0.1em] text-pr-teal transition-colors hover:text-pr-teal-oscuro"
              >
                Elegir mi lote en el plano
                <ArrowRight className="size-3.5" />
              </a>
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-pr-texto/55">
              La ficha de la vivienda se entrega durante la asesoría comercial. No publicamos una
              fecha de entrega que el proyecto todavía no haya definido.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

import { Droplets, Waves, Zap } from 'lucide-react'
import { SERVICIOS } from '~/data/puerto-real'
import { EncabezadoSeccion, OlasDecorativas } from '~/components/puerto-real/comunes'

const ICONOS = { agua: Droplets, luz: Zap, desague: Waves } as const

/** Los tres servicios considerados en el proyecto: agua, luz y desagüe. */
export function ServiciosPuertoReal() {
  return (
    <section
      id="servicios"
      className="relative scroll-mt-24 overflow-hidden bg-pr-teal-profundo py-16 text-white sm:py-20"
    >
      <OlasDecorativas tono="oscuro" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <EncabezadoSeccion
            tono="oscuro"
            numero="05"
            antetitulo="Servicios"
            titulo="Agua, luz y desagüe"
            texto="Los tres servicios básicos que el proyecto considera para las cuatro manzanas de la primera etapa."
          />

          <div className="grid gap-3 sm:grid-cols-3">
            {SERVICIOS.map((servicio) => {
              const Icono = ICONOS[servicio.id as keyof typeof ICONOS] ?? Droplets
              return (
                <article
                  key={servicio.id}
                  className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur transition-colors duration-300 hover:border-pr-ambar/40 hover:bg-white/[0.1]"
                >
                  <span className="flex size-11 items-center justify-center rounded-xl bg-pr-ambar text-pr-tinta">
                    <Icono className="size-5" />
                  </span>
                  <h3 className="mt-4 font-display text-2xl uppercase leading-none tracking-[0.02em] text-white">
                    {servicio.titulo}
                  </h3>
                  <p className="mt-2 text-[11px] leading-relaxed text-white/65">{servicio.texto}</p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

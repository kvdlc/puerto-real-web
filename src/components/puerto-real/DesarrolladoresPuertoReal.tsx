import { Building2, Handshake } from 'lucide-react'
import { assets } from '~/data/assets'
import { TOTAL_LOTES } from '~/data/puerto-real'
import { EncabezadoSeccion } from '~/components/puerto-real/comunes'

const MARCAS = [
  {
    id: 'blis',
    nombre: 'Blis Corporation',
    rol: 'Desarrollador',
    logo: assets.logos.blis,
    texto:
      'Blis Corporation firma el desarrollo de Puerto Real · Urbanización junto a Mi Primer Hogar Inmobiliaria.',
    ancho: 360,
    alto: 497,
  },
  {
    id: 'mi-primer-hogar',
    nombre: 'Mi Primer Hogar Inmobiliaria',
    rol: 'Inmobiliaria',
    logo: assets.logos.miPrimerHogar,
    texto:
      'Mi Primer Hogar Inmobiliaria acompaña la marca del proyecto en la preventa de los lotes en Pimentel.',
    ancho: 1200,
    alto: 228,
  },
]

/** Créditos del proyecto: las dos marcas que firman Puerto Real. */
export function DesarrolladoresPuertoReal() {
  return (
    <section
      id="desarrolladores"
      className="relative scroll-mt-24 overflow-hidden bg-pr-papel py-20 sm:py-24"
    >
      <div aria-hidden="true" className="fondo-grilla absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EncabezadoSeccion
            numero="09"
            antetitulo="Desarrolladores"
            titulo="Las marcas detrás del proyecto"
            texto="Puerto Real · Urbanización es un proyecto de Blis Corporation y Mi Primer Hogar Inmobiliaria. Los logos se publican en su versión blanca, tal como aparecen en el flyer del proyecto."
          />
          <p className="shrink-0 rounded-full border border-pr-linea bg-white px-3 py-2 font-body text-[9px] font-bold uppercase tracking-[0.12em] text-pr-texto/45">
            {TOTAL_LOTES} lotes · Pimentel, Chiclayo
          </p>
        </div>

        <div className="mt-9 grid gap-4 lg:grid-cols-2">
          {MARCAS.map((marca) => (
            <article
              key={marca.id}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-pr-linea bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-pr-teal/40 hover:shadow-xl hover:shadow-pr-teal/5"
            >
              <div className="relative flex min-h-[190px] items-center justify-center overflow-hidden bg-pr-teal-profundo p-8">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(500px_260px_at_80%_0%,rgba(250,178,22,0.18),transparent_70%)]"
                />
                <img
                  src={marca.logo}
                  alt={`Logo de ${marca.nombre}`}
                  width={marca.ancho}
                  height={marca.alto}
                  loading="lazy"
                  className={
                    marca.id === 'blis'
                      ? 'relative h-28 w-auto object-contain transition-transform duration-500 group-hover:scale-[1.03]'
                      : 'relative h-14 w-full max-w-[420px] object-contain transition-transform duration-500 group-hover:scale-[1.03]'
                  }
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-pr-teal/10 px-2.5 py-1 font-body text-[9px] font-bold uppercase tracking-[0.1em] text-pr-teal">
                    <Building2 className="size-3" />
                    {marca.rol}
                  </span>
                  <span className="font-display text-sm tracking-[0.16em] text-pr-ambar/70">
                    {marca.id === 'blis' ? '01' : '02'}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-2xl uppercase leading-none text-pr-tinta">
                  {marca.nombre}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-pr-texto/75">{marca.texto}</p>
                <div className="mt-5 flex items-center gap-2 border-t border-pr-linea pt-4">
                  <Handshake className="size-3.5 text-pr-teal" />
                  <span className="font-body text-[9px] font-bold uppercase tracking-[0.12em] text-pr-texto/45">
                    Proyecto Puerto Real · Urbanización
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

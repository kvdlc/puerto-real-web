import { Building2, Compass, MapPin, Navigation, Route, Satellite, Signpost } from 'lucide-react'
import { sitio } from '~/data/site'
import { assets } from '~/data/assets'
import { MAPA_PIMENTEL } from '~/data/puerto-real'
import { MapaPimentel } from '~/components/puerto-real/MapaPimentel'
import { Button } from '~/components/ui/button'
import { Reveal } from '~/components/ui/reveal'
import { EncabezadoSeccion } from '~/components/puerto-real/comunes'

const FILAS = [
  { etiqueta: 'Distrito', valor: 'Pimentel' },
  { etiqueta: 'Provincia', valor: 'Chiclayo' },
  { etiqueta: 'Región', valor: 'Lambayeque' },
  { etiqueta: 'País', valor: 'Perú' },
]

/**
 * Ubicación del proyecto en Pimentel, Chiclayo, con mapa real y la oficina de
 * ventas en Av. Sáenz Peña #426, Chiclayo. No se publican coordenadas exactas
 * del terreno porque el arte no las trae.
 */
export function UbicacionPuertoReal() {
  const consulta = encodeURIComponent(sitio.mapaQuery)
  const mapaDirecciones = `https://www.google.com/maps/dir/?api=1&destination=${consulta}`
  const mapaAbierto = `https://www.openstreetmap.org/?mlat=${MAPA_PIMENTEL.lat}&mlon=${MAPA_PIMENTEL.lng}#map=13/${MAPA_PIMENTEL.lat}/${MAPA_PIMENTEL.lng}`

  return (
    <section id="ubicacion" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <EncabezadoSeccion
            numero="07"
            antetitulo="Ubicación"
            titulo="Pimentel, Chiclayo"
            texto="Puerto Real se ubica en el distrito de Pimentel, provincia de Chiclayo, región Lambayeque. La oficina de ventas atiende en Av. Sáenz Peña #426, Chiclayo."
          />
          <p className="flex shrink-0 items-center gap-2 rounded-full border border-pr-linea bg-pr-papel px-3 py-2 font-body text-[10px] font-bold uppercase tracking-[0.1em] text-pr-texto/60">
            <Satellite className="size-3.5 text-pr-teal" />
            Pimentel · Chiclayo · Perú
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-pr-linea bg-white p-2 shadow-[0_24px_70px_-50px_rgba(4,42,50,0.5)]">
              <MapaPimentel className="h-[340px] w-full rounded-xl sm:h-[470px]" />
            </div>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="teal" className="group">
                <a href={mapaDirecciones} target="_blank" rel="noopener noreferrer">
                  <Navigation className="size-4" />
                  Cómo llegar a Pimentel
                </a>
              </Button>
              <Button asChild variant="contorno">
                <a href={mapaAbierto} target="_blank" rel="noopener noreferrer">
                  <MapPin className="size-4 text-pr-teal" />
                  Abrir en OpenStreetMap
                </a>
              </Button>
            </div>
            <p className="mt-2 text-[11px] text-pr-texto/50">
              Mapa real de Pimentel, Chiclayo. El pin exacto del terreno se comparte en la
              asesoría comercial.
            </p>
          </Reveal>

          <Reveal variante="derecha" delay={0.1}>
            <div className="flex h-full flex-col gap-4">
              <div className="rounded-2xl border border-pr-linea bg-pr-papel/70 p-6">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-pr-teal/10 text-pr-teal">
                  <MapPin className="size-5" />
                </span>
                <p className="mt-4 font-body text-[10px] font-bold uppercase tracking-[0.18em] text-pr-teal">
                  Ubicación del proyecto
                </p>
                <p className="mt-1.5 font-display text-2xl uppercase leading-tight text-pr-tinta">
                  Pimentel
                  <span className="block text-pr-teal">Chiclayo · Lambayeque</span>
                </p>

                <dl className="mt-5 divide-y divide-pr-linea border-y border-pr-linea">
                  {FILAS.map((fila) => (
                    <div key={fila.etiqueta} className="flex items-center justify-between gap-4 py-2.5">
                      <dt className="font-body text-[10px] font-bold uppercase tracking-[0.12em] text-pr-texto/50">
                        {fila.etiqueta}
                      </dt>
                      <dd className="text-right text-sm font-semibold text-pr-tinta">
                        {fila.valor}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-2xl bg-pr-teal-profundo p-6 text-white">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-white/10 text-pr-ambar">
                    <Building2 className="size-4" />
                  </span>
                  <p className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-pr-ambar">
                    Oficina de ventas
                  </p>
                </div>
                <p className="mt-3 font-display text-xl uppercase leading-tight text-white">
                  {sitio.oficina}
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-white/60">
                  Atiende {sitio.telefonos[0]!.etiqueta.split(' · ')[0]}, {sitio.telefonos[0]!.etiqueta.split(' · ')[1]}.
                  Coordina tu visita antes de llegar.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={sitio.oficinaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-pr-ambar px-3.5 py-2 font-body text-[10px] font-extrabold uppercase tracking-[0.08em] text-pr-tinta transition-colors hover:bg-pr-ambar-claro"
                  >
                    Ver la oficina
                    <Navigation className="size-3" />
                  </a>
                  <a
                    href={`tel:+${sitio.telefonos[0]!.llamada}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3.5 py-2 font-body text-[10px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:border-pr-ambar hover:text-pr-ambar"
                  >
                    {sitio.telefonoMostrar}
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-pr-linea bg-white">
                <img
                  src={assets.fotos.pimentel}
                  alt="Ingreso a Pimentel, Chiclayo"
                  width={1800}
                  height={1032}
                  loading="lazy"
                  className="h-32 w-full object-cover"
                />
                <p className="flex items-center gap-2 px-4 py-3 text-[11px] text-pr-texto/65">
                  <Signpost className="size-3.5 shrink-0 text-pr-teal" />
                  Pimentel, distrito costero de Chiclayo.
                </p>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-pr-linea bg-white p-4">
                <Compass className="mt-0.5 size-4 shrink-0 text-pr-teal" />
                <p className="text-[11px] leading-relaxed text-pr-texto/65">
                  Si vienes de Chiclayo, la referencia es el distrito de Pimentel. Escríbenos y
                  coordinamos el punto de encuentro en la oficina de ventas.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="flex items-start gap-3 rounded-lg border border-pr-linea bg-pr-papel/60 p-4">
            <MapPin className="mt-0.5 size-4 shrink-0 text-pr-teal" />
            <div>
              <p className="font-body text-[9px] font-bold uppercase tracking-[0.12em] text-pr-texto/45">
                Proyecto
              </p>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-pr-tinta">
                Pimentel, Chiclayo, Lambayeque
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-lg border border-pr-linea bg-pr-papel/60 p-4">
            <Building2 className="mt-0.5 size-4 shrink-0 text-pr-teal" />
            <div>
              <p className="font-body text-[9px] font-bold uppercase tracking-[0.12em] text-pr-texto/45">
                Oficina
              </p>
              <p className="mt-1 text-xs font-semibold text-pr-tinta">{sitio.oficina}</p>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-lg border border-pr-linea bg-pr-papel/60 p-4">
            <Route className="mt-0.5 size-4 shrink-0 text-pr-teal" />
            <div>
              <p className="font-body text-[9px] font-bold uppercase tracking-[0.12em] text-pr-texto/45">
                Contacto
              </p>
              <p className="mt-1 text-xs font-semibold text-pr-tinta">
                {sitio.whatsappMostrar} · {sitio.email}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

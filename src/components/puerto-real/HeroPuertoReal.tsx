import { ArrowDown, ArrowRight, MapPin, Ruler, Sparkles } from 'lucide-react'
import { assets } from '~/data/assets'
import { mensajeInfo, sitio, urlWhatsapp } from '~/data/site'
import {
  AREA_MAXIMA,
  AREA_MINIMA,
  AREA_TOTAL,
  MANZANAS,
  PRECIO_MAXIMO,
  PRECIO_MINIMO,
  TOTAL_LOTES,
  ZONAS,
} from '~/data/puerto-real'
import { formatoM2, formatoMoneda, formatoNumero2 } from '~/lib/format'
import { Button } from '~/components/ui/button'
import { Reveal } from '~/components/ui/reveal'
import { SelloPreventa } from '~/components/puerto-real/comunes'
import { WhatsAppIcon } from '~/components/WhatsAppIcon'

const DATOS_HERO = [
  { valor: String(TOTAL_LOTES), etiqueta: 'lotes en preventa' },
  { valor: String(MANZANAS.length), etiqueta: 'manzanas A · B · C · D' },
  { valor: formatoM2(AREA_TOTAL), etiqueta: 'superficie de lotes' },
  { valor: formatoMoneda(PRECIO_MINIMO), etiqueta: 'precio de entrada' },
]

/**
 * Hero de preventa: el aéreo de la urbanización, el logo blanco, la ubicación
 * y el sello PREVENTA. La conversión principal es "Reserva tu lote".
 */
export function HeroPuertoReal() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-pr-teal-noche pt-20 text-white"
    >
      <img
        src={assets.hero}
        alt="Vista aérea de la urbanización Puerto Real en Pimentel, Chiclayo"
        width={1800}
        height={1027}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-[55%_45%] opacity-75"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(100deg,rgba(4,42,50,0.98)_0%,rgba(4,42,50,0.94)_36%,rgba(6,65,76,0.62)_68%,rgba(11,127,146,0.35)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(760px_460px_at_10%_16%,rgba(250,178,22,0.2),transparent_66%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 fondo-grilla-oscura opacity-40" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-pr-teal-noche via-pr-teal-noche/60 to-transparent"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-12 pt-8 sm:px-6 lg:px-8 lg:pt-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <Reveal>
            <img
              src={assets.logos.blanco}
              alt="Puerto Real · Urbanización"
              width={1000}
              height={962}
              className="h-auto w-[190px] drop-shadow-[0_18px_40px_rgba(0,0,0,0.35)] sm:w-[230px]"
            />

            <p className="mt-7 flex items-center gap-2 font-body text-[10px] font-bold uppercase tracking-[0.24em] text-pr-ambar">
              <MapPin className="size-3.5" />
              Pimentel · Chiclayo · Perú
            </p>

            <h1 className="mt-3 font-display text-[clamp(3.4rem,8vw,7rem)] uppercase leading-[0.84] tracking-[0.005em] text-white">
              <span className="sr-only">Puerto Real · Urbanización — </span>
              Puerto Real
              <span className="mt-1 block text-pr-ambar">Urbanización</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
              {TOTAL_LOTES} lotes en {MANZANAS.length} manzanas y {formatoM2(AREA_TOTAL)} de
              superficie, en Pimentel, Chiclayo. Casas desde 60 m², cochera incluida y Proyecto
              Techo Propio. Precios de preventa desde {formatoMoneda(PRECIO_MINIMO)}.
            </p>

            <div className="mt-6">
              <SelloPreventa tono="oscuro" />
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="ambar" size="lg" className="group">
                <a href="#contacto">
                  Reserva tu lote en preventa
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </Button>
              <Button asChild variant="outlineBlanco" size="lg">
                <a href="#plano">
                  <Ruler className="size-4 text-pr-ambar" />
                  Ver plano interactivo
                </a>
              </Button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-white/55">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="size-4 text-pr-ambar" />
                {ZONAS.length} zonas: educación y recreación
              </span>
              <a
                href={urlWhatsapp(mensajeInfo())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <WhatsAppIcon className="size-4 text-wa" />
                {sitio.whatsappMostrar} · Kevin Valdez
              </a>
            </div>
          </Reveal>

          <Reveal variante="derecha" delay={0.12}>
            <div className="relative mx-auto w-full max-w-[440px]">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-pr-ambar/25 via-transparent to-pr-ambar/5 blur-2xl"
              />
              <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-pr-teal-noche/85 shadow-[0_30px_90px_-30px_rgba(0,0,0,0.7)] backdrop-blur-xl">
                <div className="relative">
                  <img
                    src={assets.plano}
                    alt="Plano de la primera etapa de Puerto Real"
                    loading="lazy"
                    className="block h-auto w-full"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-pr-teal-noche/80 via-transparent to-transparent"
                  />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-pr-teal-noche/75 px-2.5 py-1 font-body text-[9px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-pr-ambar" />
                    Plano 1.ª etapa
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="grid grid-cols-3 gap-px overflow-hidden rounded-lg bg-white/15">
                    <div className="bg-pr-teal-noche/90 px-3 py-3">
                      <p className="font-body text-[9px] font-bold uppercase tracking-[0.12em] text-white/45">
                        Desde
                      </p>
                      <p className="mt-1 whitespace-nowrap font-display text-lg leading-none text-pr-ambar">
                        {formatoMoneda(PRECIO_MINIMO)}
                      </p>
                    </div>
                    <div className="bg-pr-teal-noche/90 px-3 py-3">
                      <p className="font-body text-[9px] font-bold uppercase tracking-[0.12em] text-white/45">
                        Hasta
                      </p>
                      <p className="mt-1 whitespace-nowrap font-display text-lg leading-none text-white">
                        {formatoMoneda(PRECIO_MAXIMO)}
                      </p>
                    </div>
                    <div className="bg-pr-teal-noche/90 px-3 py-3">
                      <p className="font-body text-[9px] font-bold uppercase tracking-[0.12em] text-white/45">
                        Superficie
                      </p>
                      <p className="mt-1 whitespace-nowrap font-display text-[17px] leading-none text-white">
                        {formatoNumero2(AREA_MINIMA)}–{formatoNumero2(AREA_MAXIMA)}
                      </p>
                    </div>
                  </div>

                  <a
                    href="#plano"
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-pr-ambar px-4 py-3 text-[13px] font-extrabold text-pr-tinta transition-colors duration-300 hover:bg-pr-ambar-claro"
                  >
                    Explorar los {TOTAL_LOTES} lotes
                    <ArrowRight className="size-4" />
                  </a>
                  <p className="mt-3 text-center text-[10px] leading-relaxed text-white/45">
                    Toca un lote del plano y revisa superficie y precio.
                  </p>
                </div>
              </div>

              <p className="mx-auto mt-3 w-fit rounded-full bg-pr-teal-noche/70 px-4 py-1.5 text-center text-[10px] leading-relaxed text-white/60 backdrop-blur">
                Precios de preventa · Pimentel, Chiclayo
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-pr-teal-noche/60 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-white/10 md:grid-cols-4">
            {DATOS_HERO.map((dato) => (
              <div key={dato.etiqueta} className="bg-pr-teal-noche/85 px-4 py-3">
                <p className="font-display text-xl leading-none tracking-[0.02em] text-white sm:text-2xl">
                  {dato.valor}
                </p>
                <p className="mt-1.5 font-body text-[9px] font-bold uppercase tracking-[0.12em] text-white/45">
                  {dato.etiqueta}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between gap-4 font-body text-[9px] font-bold uppercase tracking-[0.16em] text-white/35">
            <span>Pimentel · Chiclayo · Lambayeque</span>
            <a
              href="#proyecto"
              className="hidden items-center gap-2 text-white/55 transition-colors hover:text-pr-ambar sm:inline-flex"
            >
              Desliza para conocer el proyecto
              <ArrowDown className="size-3.5 animate-bounce" />
            </a>
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-pr-ambar" />
              Preventa abierta
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

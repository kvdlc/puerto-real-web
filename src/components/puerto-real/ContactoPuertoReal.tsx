import {
  ArrowUpRight,
  Check,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { mensajeInfo, sitio, urlEmail, urlWhatsapp } from '~/data/site'
import { AREA_TOTAL, PRECIO_MINIMO, TOTAL_LOTES } from '~/data/puerto-real'
import { formatoM2, formatoMoneda } from '~/lib/format'
import { Button } from '~/components/ui/button'
import { WhatsAppIcon } from '~/components/WhatsAppIcon'
import { FormularioPuertoReal } from '~/components/puerto-real/FormularioPuertoReal'
import { OlasDecorativas, SelloPreventa } from '~/components/puerto-real/comunes'

const PASOS = [
  {
    numero: '01',
    titulo: 'Elige tu lote',
    texto: 'Filtra por manzana y revisa superficie y precio en el plano interactivo.',
  },
  {
    numero: '02',
    titulo: 'Déjanos tus datos',
    texto: 'Completa el formulario o escríbenos por WhatsApp con el lote que te interesa.',
  },
  {
    numero: '03',
    titulo: 'Coordina la reserva',
    texto: 'El equipo comercial te explica las cuotas, la forma de pago y los requisitos.',
  },
]

/** Cierre comercial: contacto directo, formulario al CRM y CTA de reserva. */
export function ContactoPuertoReal() {
  return (
    <section
      id="contacto"
      className="relative scroll-mt-24 overflow-hidden bg-pr-teal-noche py-20 text-white sm:py-28"
    >
      <OlasDecorativas tono="oscuro" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_540px_at_8%_0%,rgba(250,178,22,0.18),transparent_65%),radial-gradient(700px_420px_at_96%_100%,rgba(250,178,22,0.08),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <SelloPreventa tono="oscuro" />
              <span className="font-body text-[10px] font-bold uppercase tracking-[0.16em] text-white/35">
                09 · Contacto
              </span>
            </div>

            <h2 className="mt-5 max-w-xl font-display text-[clamp(2.8rem,5.6vw,4.6rem)] uppercase leading-[0.9] tracking-[0.008em] text-white">
              Reserva tu lote en preventa
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/70 sm:text-base">
              {TOTAL_LOTES} lotes de {formatoM2(AREA_TOTAL)} en Pimentel, Chiclayo, desde{' '}
              {formatoMoneda(PRECIO_MINIMO)}. Escríbenos y coordinamos la visita a la oficina de
              ventas en Av. Sáenz Peña #426, Chiclayo.
            </p>

            <div className="mt-8 rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-pr-ambar font-display text-lg leading-none text-pr-tinta shadow-lg shadow-black/20">
                    KV
                  </span>
                  <div>
                    <p className="font-body text-base font-extrabold text-white">Kevin Valdez</p>
                    <p className="font-body text-[10px] font-bold uppercase tracking-[0.14em] text-pr-ambar">
                      Socio · Puerto Real
                    </p>
                  </div>
                </div>
                <span className="hidden items-center gap-1.5 rounded-full border border-pr-verde/30 bg-pr-verde/15 px-2.5 py-1 font-body text-[9px] font-bold uppercase tracking-[0.1em] text-white sm:inline-flex">
                  <Check className="size-3" strokeWidth={3} />
                  Preventa abierta
                </span>
              </div>

              <div className="mt-5 space-y-2.5 text-sm">
                <a
                  href={urlWhatsapp(mensajeInfo())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors duration-300 hover:border-pr-ambar/50 hover:bg-white/[0.09]"
                >
                  <span className="flex items-center gap-3">
                    <WhatsAppIcon className="size-4 text-wa" />
                    <span>
                      <span className="block font-body text-[9px] font-bold uppercase tracking-[0.12em] text-white/40">
                        WhatsApp
                      </span>
                      <span className="font-semibold text-white">{sitio.whatsappMostrar}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 text-white/35" />
                </a>

                <a
                  href={`tel:+${sitio.telefonos[0]!.llamada}`}
                  className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors duration-300 hover:border-pr-ambar/50 hover:bg-white/[0.09]"
                >
                  <span className="flex items-center gap-3">
                    <Phone className="size-4 text-pr-ambar" />
                    <span>
                      <span className="block font-body text-[9px] font-bold uppercase tracking-[0.12em] text-white/40">
                        Teléfono
                      </span>
                      <span className="font-semibold text-white">{sitio.telefonoMostrar}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 text-white/35" />
                </a>

                <a
                  href={urlEmail('Consulta por los lotes de Puerto Real · Urbanización')}
                  className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors duration-300 hover:border-pr-ambar/50 hover:bg-white/[0.09]"
                >
                  <span className="flex items-center gap-3">
                    <Mail className="size-4 text-pr-ambar" />
                    <span>
                      <span className="block font-body text-[9px] font-bold uppercase tracking-[0.12em] text-white/40">
                        Correo
                      </span>
                      <span className="font-semibold text-white">{sitio.email}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 text-white/35" />
                </a>

                <div className="flex items-start justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                  <span className="flex items-start gap-3">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-pr-ambar" />
                    <span>
                      <span className="block font-body text-[9px] font-bold uppercase tracking-[0.12em] text-white/40">
                        Oficina de ventas
                      </span>
                      <span className="text-xs font-semibold leading-relaxed text-white/80">
                        {sitio.oficina}
                      </span>
                    </span>
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                  <span className="flex items-center gap-3">
                    <Globe className="size-4 text-pr-ambar" />
                    <span>
                      <span className="block font-body text-[9px] font-bold uppercase tracking-[0.12em] text-white/40">
                        Web
                      </span>
                      <span className="font-semibold text-white">www.puertoreal.pe</span>
                    </span>
                  </span>
                  <a
                    href="https://www.puertoreal.pe"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Abrir www.puertoreal.pe"
                    className="text-white/35 transition-colors hover:text-pr-ambar"
                  >
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>

              <Button asChild variant="wa" className="mt-4 w-full">
                <a href={urlWhatsapp(mensajeInfo())} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="size-4" />
                  Hablar por WhatsApp ahora
                </a>
              </Button>
            </div>

            <p className="mt-5 flex items-start gap-2 text-[11px] leading-relaxed text-white/40">
              <MapPin className="mt-0.5 size-4 shrink-0 text-pr-ambar" />
              Proyecto en Pimentel, Chiclayo, Lambayeque · Oficina en Av. Sáenz Peña #426, Chiclayo.
            </p>
          </div>

          <div className="lg:pt-10">
            <FormularioPuertoReal />

            <div className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-xl bg-white/10">
              <div className="bg-pr-teal-noche/80 px-3 py-3">
                <p className="font-display text-xl leading-none text-white">{TOTAL_LOTES}</p>
                <p className="mt-1 font-body text-[9px] font-bold uppercase tracking-[0.1em] text-white/40">
                  lotes
                </p>
              </div>
              <div className="bg-pr-teal-noche/80 px-3 py-3">
                <p className="font-display text-xl leading-none text-white">{formatoM2(AREA_TOTAL)}</p>
                <p className="mt-1 font-body text-[9px] font-bold uppercase tracking-[0.1em] text-white/40">
                  superficie
                </p>
              </div>
              <div className="bg-pr-teal-noche/80 px-3 py-3">
                <p className="font-display text-xl leading-none text-pr-ambar">
                  {formatoMoneda(PRECIO_MINIMO)}
                </p>
                <p className="mt-1 font-body text-[9px] font-bold uppercase tracking-[0.1em] text-white/40">
                  desde
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <p className="font-body text-[9px] font-bold uppercase tracking-[0.18em] text-pr-ambar">
                Cómo sigue
              </p>
              <ol className="mt-4 space-y-3">
                {PASOS.map((paso) => (
                  <li key={paso.numero} className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-pr-ambar/40 bg-pr-ambar/10 font-display text-[10px] text-pr-ambar">
                      {paso.numero}
                    </span>
                    <span>
                      <span className="block font-body text-[13px] font-bold text-white">
                        {paso.titulo}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-relaxed text-white/50">
                        {paso.texto}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 border-t border-white/10 pt-3 text-[10px] leading-relaxed text-white/35">
                Sin compromiso. La forma de pago y la fecha de entrega se confirman en la asesoría
                comercial; no se publican montos ni plazos que el proyecto no haya definido.
              </p>
            </div>

            <a
              href="#plano"
              className="mt-4 flex items-center justify-center gap-2 rounded-full border border-white/20 px-4 py-2.5 font-body text-[10px] font-bold uppercase tracking-[0.1em] text-white/60 transition-colors hover:border-pr-ambar/50 hover:text-pr-ambar"
            >
              <Send className="size-3.5" />
              Volver al plano interactivo
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

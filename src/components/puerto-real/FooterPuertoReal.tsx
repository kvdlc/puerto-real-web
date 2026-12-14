import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { assets } from '~/data/assets'
import { mensajeInfo, sitio, urlWhatsapp } from '~/data/site'
import { AREA_TOTAL, PRECIO_MINIMO, TOTAL_LOTES } from '~/data/puerto-real'
import { formatoM2, formatoMoneda } from '~/lib/format'
import { WhatsAppIcon } from '~/components/WhatsAppIcon'

const ENLACES = [
  { href: '#proyecto', label: 'El proyecto' },
  { href: '#plano', label: 'Plano interactivo' },
  { href: '#lotes', label: 'Lotes y precios' },
  { href: '#producto', label: 'La casa' },
  { href: '#mivivienda', label: 'MiVivienda' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#galeria', label: 'Galería' },
  { href: '#ubicacion', label: 'Ubicación' },
  { href: '#contacto', label: 'Contacto' },
]

export function FooterPuertoReal() {
  const anio = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-pr-teal-noche text-white/70">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-pr-teal via-pr-ambar to-pr-teal"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_400px_at_88%_0%,rgba(250,178,22,0.12),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.6fr_1fr]">
          <div>
            <img
              src={assets.logos.blanco}
              alt={`Logo de ${sitio.nombreCompleto}`}
              width={1000}
              height={962}
              className="h-auto w-[150px]"
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              {TOTAL_LOTES} lotes en 4 manzanas sobre {formatoM2(AREA_TOTAL)} en Pimentel,
              Chiclayo. Casas desde 60 m², cochera incluida y Proyecto Techo Propio. Precios de
              preventa desde {formatoMoneda(PRECIO_MINIMO)}.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 border border-pr-ambar/30 bg-pr-ambar/10 px-3 py-1.5 font-body text-[9px] font-bold uppercase tracking-[0.14em] text-pr-ambar">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-pr-ambar" />
              {sitio.estatus} · 75 lotes disponibles
            </p>
            <p className="mt-2 font-body text-[9px] font-bold uppercase tracking-[0.12em] text-white/30">
              Pimentel · Chiclayo · Lambayeque · Perú
            </p>
          </div>

          <nav aria-label="Enlaces del sitio">
            <p className="font-body text-[9px] font-bold uppercase tracking-[0.18em] text-pr-ambar">
              Secciones
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
              {ENLACES.map((enlace) => (
                <li key={enlace.href}>
                  <a
                    href={enlace.href}
                    className="text-[12px] font-medium text-white/55 transition-colors hover:text-white"
                  >
                    {enlace.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-body text-[9px] font-bold uppercase tracking-[0.18em] text-pr-ambar">
              Contacto
            </p>
            <div className="mt-4 space-y-2.5 text-[12px]">
              <a
                href={urlWhatsapp(mensajeInfo())}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-white/70 transition-colors hover:text-white"
              >
                <WhatsAppIcon className="size-3.5 text-wa" />
                {sitio.whatsappMostrar} · {sitio.telefonos[0]!.etiqueta}
              </a>
              <a
                href={`tel:+${sitio.telefonos[0]!.llamada}`}
                className="flex items-center gap-2.5 text-white/70 transition-colors hover:text-white"
              >
                <Phone className="size-3.5 text-pr-ambar" />
                {sitio.telefonoMostrar}
              </a>
              <a
                href={`mailto:${sitio.email}`}
                className="flex items-center gap-2.5 text-white/70 transition-colors hover:text-white"
              >
                <Mail className="size-3.5 text-pr-ambar" />
                {sitio.email}
              </a>
              <p className="flex items-start gap-2.5 text-white/60">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-pr-ambar" />
                {sitio.oficina}
              </p>
              <a
                href="https://www.puertoreal.pe"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white/60 transition-colors hover:text-pr-ambar"
              >
                www.puertoreal.pe
                <ArrowUpRight className="size-3" />
              </a>
            </div>

            <div className="mt-5 flex items-center gap-4 border-t border-white/10 pt-4">
              <span className="font-body text-[8px] font-bold uppercase tracking-[0.12em] text-white/30">
                Desarrollan
              </span>
              <img
                src={assets.logos.blis}
                alt="Blis Corporation"
                loading="lazy"
                className="h-10 w-auto object-contain opacity-80"
              />
              <img
                src={assets.logos.miPrimerHogar}
                alt="Mi Primer Hogar Inmobiliaria"
                loading="lazy"
                className="h-6 w-auto max-w-[150px] object-contain opacity-80"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-5 text-[10px] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {anio} {sitio.nombreCompleto}. Proyecto en preventa en Pimentel, Chiclayo.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a href="/politica-de-privacidad" className="transition-colors hover:text-white">
              Política de privacidad
            </a>
            <span>Precios en S/ sujetos a variación y disponibilidad.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

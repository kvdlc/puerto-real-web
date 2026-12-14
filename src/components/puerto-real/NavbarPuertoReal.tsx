import { useEffect, useState } from 'react'
import { useRouterState } from '@tanstack/react-router'
import { ChevronRight, Menu, Phone, X } from 'lucide-react'
import { mensajeInfo, sitio, urlWhatsapp } from '~/data/site'
import { assets } from '~/data/assets'
import { cn } from '~/lib/utils'
import { WhatsAppIcon } from '~/components/WhatsAppIcon'

const ENLACES = [
  { href: '#proyecto', label: 'El proyecto', numero: '01' },
  { href: '#plano', label: 'Plano', numero: '02' },
  { href: '#lotes', label: 'Lotes y precios', numero: '03' },
  { href: '#producto', label: 'La casa', numero: '04' },
  { href: '#mivivienda', label: 'MiVivienda', numero: '05' },
  { href: '#galeria', label: 'Galería', numero: '06' },
  { href: '#ubicacion', label: 'Ubicación', numero: '07' },
  { href: '#contacto', label: 'Contacto', numero: '08' },
]

/**
 * Navegación de Puerto Real. Sobre el hero la barra es transparente; al
 * scrollear pasa a hueso con el texto en tinta y conserva el CTA de preventa.
 */
export function NavbarPuertoReal() {
  const [abierto, setAbierto] = useState(false)
  const [conFondo, setConFondo] = useState(false)
  const [progreso, setProgreso] = useState(0)
  const [activo, setActivo] = useState('')
  const enInicio = useRouterState({ select: (estado) => estado.location.pathname === '/' })
  const prefijo = enInicio ? '' : '/'
  const sobreHero = enInicio && !conFondo

  useEffect(() => {
    const alScrollear = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      setConFondo(window.scrollY > 24)
      setProgreso(max > 0 ? (window.scrollY / max) * 100 : 0)
      if (window.scrollY < 180) setActivo('')
    }
    alScrollear()
    window.addEventListener('scroll', alScrollear, { passive: true })
    return () => window.removeEventListener('scroll', alScrollear)
  }, [])

  useEffect(() => {
    if (!enInicio) return
    const secciones = ENLACES.map((enlace) => document.querySelector(enlace.href)).filter(
      (el): el is HTMLElement => Boolean(el),
    )
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) setActivo(`#${entrada.target.id}`)
        }
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    secciones.forEach((seccion) => observador.observe(seccion))
    return () => observador.disconnect()
  }, [enInicio])

  useEffect(() => {
    document.body.style.overflow = abierto ? 'hidden' : ''
    document.body.classList.toggle('menu-movil-abierto', abierto)
    return () => {
      document.body.style.overflow = ''
      document.body.classList.remove('menu-movil-abierto')
    }
  }, [abierto])

  return (
    <>
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-pr-ambar focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-pr-tinta"
      >
        Saltar al contenido
      </a>

      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-all duration-300',
          sobreHero
            ? 'border-b border-white/12 bg-pr-teal-profundo/35 backdrop-blur-md'
            : 'border-b border-pr-linea/80 bg-pr-hueso/95 shadow-[0_10px_34px_-28px_rgba(4,42,50,0.45)] backdrop-blur-xl',
        )}
      >
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-pr-ambar/10">
          <div
            className="h-full bg-gradient-to-r from-pr-teal via-pr-teal to-pr-ambar transition-[width] duration-150 ease-out"
            style={{ width: `${progreso}%` }}
          />
        </div>

        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href={`${prefijo}#inicio`}
            className="group flex min-w-0 items-center gap-3"
            onClick={() => setAbierto(false)}
            aria-label={`${sitio.nombreCompleto} — inicio`}
          >
            <img
              src={assets.logos.emblema}
              alt=""
              width={480}
              height={478}
              className="size-10 shrink-0 transition-transform duration-500 ease-out group-hover:scale-105 sm:size-11"
            />
            <span className="flex min-w-0 flex-col leading-none">
              <span
                className={cn(
                  'font-display text-[21px] uppercase leading-none tracking-[0.05em] sm:text-[24px]',
                  sobreHero ? 'text-white' : 'text-pr-tinta',
                )}
              >
                Puerto Real
              </span>
              <span
                className={cn(
                  'mt-0.5 text-[8px] font-bold uppercase tracking-[0.36em] sm:text-[9px]',
                  sobreHero ? 'text-pr-ambar' : 'text-pr-teal',
                )}
              >
                Urbanización
              </span>
            </span>
            <span
              className={cn(
                'hidden min-w-0 border-l pl-3 2xl:block',
                sobreHero ? 'border-white/20' : 'border-pr-linea',
              )}
            >
              <span
                className={cn(
                  'block truncate font-body text-[10px] font-bold uppercase tracking-[0.14em]',
                  sobreHero ? 'text-white/80' : 'text-pr-tinta/75',
                )}
              >
                Pimentel · Chiclayo
              </span>
              <span
                className={cn(
                  'mt-0.5 block truncate text-[10px] font-medium',
                  sobreHero ? 'text-pr-ambar' : 'text-pr-teal',
                )}
              >
                Preventa · 75 lotes
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Secciones del proyecto">
            {ENLACES.map((enlace) => {
              const esActivo = activo === enlace.href
              return (
                <a
                  key={enlace.href}
                  href={`${prefijo}${enlace.href}`}
                  className={cn(
                    'relative rounded-full px-2.5 py-2 text-[12.5px] font-semibold transition-colors duration-200',
                    sobreHero
                      ? esActivo
                        ? 'text-pr-ambar'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                      : esActivo
                        ? 'text-pr-teal'
                        : 'text-pr-tinta/75 hover:bg-pr-teal/10 hover:text-pr-tinta',
                  )}
                >
                  {enlace.label}
                  {esActivo ? (
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full',
                        sobreHero ? 'bg-pr-ambar' : 'bg-pr-teal',
                      )}
                    />
                  ) : null}
                </a>
              )
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href="#contacto"
              className="hidden items-center gap-2 rounded-full bg-pr-ambar px-4 py-2.5 text-[13px] font-extrabold text-pr-tinta shadow-lg shadow-pr-ambar/25 transition-all duration-300 hover:bg-pr-ambar-claro sm:inline-flex"
            >
              Reserva tu lote
              <ChevronRight className="size-4" />
            </a>

            <a
              href={`tel:+${sitio.telefonos[0]!.llamada}`}
              className={cn(
                'hidden size-10 items-center justify-center rounded-full border transition-colors duration-200 lg:inline-flex xl:hidden 2xl:inline-flex',
                sobreHero
                  ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                  : 'border-pr-linea bg-white text-pr-teal hover:border-pr-teal/50',
              )}
              aria-label={`Llamar al ${sitio.telefonoMostrar}`}
            >
              <Phone className="size-4" />
            </a>

            <button
              type="button"
              onClick={() => setAbierto((valor) => !valor)}
              aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={abierto}
              aria-controls="menu-puerto-real"
              className={cn(
                'inline-flex size-10 items-center justify-center rounded-full border transition-colors duration-200 xl:hidden',
                sobreHero
                  ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                  : 'border-pr-linea bg-white text-pr-tinta hover:border-pr-teal/50',
              )}
            >
              {abierto ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil a pantalla completa, fuera del header para no atrapar el fixed. */}
      <div
        id="menu-puerto-real"
        className={cn(
          'fixed inset-x-0 bottom-0 top-20 z-30 overflow-y-auto bg-pr-teal-profundo transition-all duration-300 xl:hidden',
          abierto ? 'visible opacity-100' : 'invisible opacity-0',
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_400px_at_80%_0%,rgba(250,178,22,0.18),transparent_70%)]"
        />
        <nav className="relative flex min-h-full flex-col px-6 pb-10 pt-6" aria-label="Menú móvil">
          <div className="flex flex-col">
            {ENLACES.map((enlace) => (
              <a
                key={enlace.href}
                href={`${prefijo}${enlace.href}`}
                onClick={() => setAbierto(false)}
                className="group flex items-center justify-between border-b border-white/10 py-3.5"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-display text-[12px] tracking-[0.18em] text-pr-ambar/70">
                    {enlace.numero}
                  </span>
                  <span className="font-display text-2xl uppercase tracking-[0.02em] text-white">
                    {enlace.label}
                  </span>
                </span>
                <ChevronRight className="size-5 text-pr-ambar/60 transition-transform group-hover:translate-x-1" />
              </a>
            ))}
          </div>

          <div className="mt-auto space-y-3 pt-8">
            <p className="text-center text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
              {sitio.estatus} · Pimentel, Chiclayo
            </p>
            <a
              href={urlWhatsapp(mensajeInfo())}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setAbierto(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-wa px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-wa/20"
            >
              <WhatsAppIcon className="size-5" />
              Hablar por WhatsApp
            </a>
            <a
              href={`tel:+${sitio.telefonos[0]!.llamada}`}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-bold text-white"
            >
              <Phone className="size-4 text-pr-ambar" />
              {sitio.telefonoMostrar} · Kevin Valdez
            </a>
            <a
              href="#contacto"
              onClick={() => setAbierto(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-pr-ambar px-5 py-3.5 text-sm font-extrabold text-pr-tinta"
            >
              Reserva tu lote en preventa
            </a>
          </div>
        </nav>
      </div>
    </>
  )
}

import { useEffect, useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Send,
  User,
} from 'lucide-react'
import { enviarLead } from '~/server/lead'
import { trackLead } from '~/lib/analytics'
import { componerMensajeLote, componerMensajeMiVivienda } from '~/lib/lead'
import { alSeleccionarLote } from '~/lib/lote-seleccionado'
import { sitio, urlWhatsapp } from '~/data/site'
import { LOTES_ORDENADOS, lotePorCodigo } from '~/data/puerto-real'
import { INTERES_MIVIVIENDA, type InteresLead } from '~/data/mivivienda'
import { formatoM2, formatoMoneda } from '~/lib/format'
import { Button } from '~/components/ui/button'
import { WhatsAppIcon } from '~/components/WhatsAppIcon'

type Estado = 'idle' | 'enviando' | 'ok' | 'error'

interface FormularioProps {
  /** `mivivienda` marca el lead con `presupuesto: "MiVivienda"` y el interés en el mensaje. */
  interes?: InteresLead
  /** Prefijo de los `id` del formulario: permite dos instancias en la misma página. */
  idPrefijo?: string
  /** Sin selector de lote ni copy de reserva: solo asesoría. */
  compacto?: boolean
  titulo?: string
  subtitulo?: string
  textoBoton?: string
}

const CAMPO =
  'h-12 w-full rounded-xl border border-pr-linea bg-pr-papel/60 pl-10 pr-3.5 text-sm text-pr-tinta shadow-sm transition-all duration-200 placeholder:text-pr-texto/35 focus:border-pr-teal focus:bg-white focus:outline-none focus:ring-4 focus:ring-pr-teal/15'

const ETIQUETA =
  'mb-1.5 flex items-center gap-1.5 font-body text-[10px] font-bold uppercase tracking-[0.1em] text-pr-texto/70'

/**
 * Formulario de reserva en preventa. Envía el lead al CRM con
 * `proyecto: 'puerto-real'` y el lote elegido en el plano, si lo hay.
 *
 * La instancia de MiVivienda usa `interes="mivivienda"` y `compacto`: el lead
 * llega marcado con `presupuesto: "MiVivienda"` y el prefijo
 * `Interés: MiVivienda` en el mensaje.
 */
export function FormularioPuertoReal({
  interes = 'general',
  idPrefijo = 'pr',
  compacto = false,
  titulo,
  subtitulo,
  textoBoton,
}: FormularioProps = {}) {
  const esMivivienda = interes === INTERES_MIVIVIENDA
  const id = (campo: string) => `${idPrefijo}-${campo}`
  const [nombre, setNombre] = useState('')
  const [telefono, setTelefono] = useState('')
  const [email, setEmail] = useState('')
  const [lote, setLote] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [acepta, setAcepta] = useState(false)
  const [estado, setEstado] = useState<Estado>('idle')
  const [error, setError] = useState('')

  useEffect(() => {
    return alSeleccionarLote((codigo) => {
      setLote(codigo)
      setEstado('idle')
    })
  }, [])

  const loteElegido = lote ? lotePorCodigo(lote) : undefined

  const reiniciar = () => {
    setEstado('idle')
    setError('')
    setNombre('')
    setTelefono('')
    setEmail('')
    setLote('')
    setMensaje('')
    setAcepta(false)
  }

  const enviar = async (evento: React.FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    if (estado === 'enviando') return

    if (!acepta) {
      setError('Marca la casilla de autorización para que podamos contactarte.')
      setEstado('error')
      return
    }

    setEstado('enviando')
    setError('')

    try {
      const resultado = await enviarLead({
        data: {
          nombre: nombre.trim(),
          telefono: telefono.trim(),
          email: email.trim(),
          presupuesto: esMivivienda
            ? lote
              ? `MiVivienda · Lote ${lote}`
              : 'MiVivienda'
            : lote
              ? `Lote ${lote}`
              : 'No definido',
          proyecto: 'puerto-real',
          mensaje: esMivivienda
            ? componerMensajeMiVivienda(lote || null, mensaje)
            : componerMensajeLote(lote || null, mensaje),
        },
      })

      if (resultado.ok) {
        trackLead({ nombre: nombre.trim(), proyecto: 'puerto-real' })
        setEstado('ok')
        return
      }

      setError(
        resultado.status
          ? `No pudimos registrar tus datos (error ${resultado.status}).`
          : 'No pudimos conectar con el servidor.',
      )
      setEstado('error')
    } catch {
      setError('No pudimos enviar el formulario. Revisa tu conexión e inténtalo de nuevo.')
      setEstado('error')
    }
  }

  const textoWhatsapp = (esMivivienda
    ? [
        'Hola 👋, quiero que me asesoren con el Fondo MiVivienda para comprar mi lote en Puerto Real · Urbanización.',
        lote ? `Me interesa el lote ${lote}.` : '',
        nombre ? `Soy ${nombre}.` : '',
        telefono ? `Mi teléfono es ${telefono}.` : '',
        mensaje ? `Mensaje: ${mensaje}.` : '',
      ]
    : [
        'Hola 👋, quiero reservar un lote en preventa de Puerto Real · Urbanización.',
        lote ? `Me interesa el lote ${lote}.` : '',
        nombre ? `Soy ${nombre}.` : '',
        telefono ? `Mi teléfono es ${telefono}.` : '',
        mensaje ? `Mensaje: ${mensaje}.` : '',
      ]
  )
    .filter(Boolean)
    .join(' ')

  if (estado === 'ok') {
    return (
      <div className="flex h-full flex-col justify-center rounded-2xl bg-white p-7 text-center shadow-2xl shadow-black/25 sm:p-9">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-pr-verde/15 text-pr-verde-oscuro ring-8 ring-pr-verde/10">
          <CheckCircle2 className="size-8" />
        </span>
        <p className="mt-5 font-display text-3xl uppercase leading-none text-pr-tinta">
          Gracias, {nombre.split(' ')[0] || 'gracias'}
        </p>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-pr-texto/75">
          {esMivivienda
            ? 'Recibimos tu solicitud de asesoría MiVivienda. El equipo comercial de Puerto Real te contactará para revisar tu caso, los requisitos y el proceso de postulación.'
            : `Recibimos tu solicitud${lote ? ` para el lote ${lote}` : ''}. El equipo comercial de Puerto Real te contactará para coordinar la reserva y las cuotas.`}
        </p>
        <Button asChild variant="wa" className="mx-auto mt-6 w-full max-w-xs">
          <a href={urlWhatsapp(textoWhatsapp)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="size-4" />
            Escribir por WhatsApp
          </a>
        </Button>
        <button
          type="button"
          onClick={reiniciar}
          className="mx-auto mt-4 text-xs font-semibold text-pr-texto/55 underline decoration-pr-linea underline-offset-4 transition-colors hover:text-pr-teal"
        >
          Enviar otra consulta
        </button>
      </div>
    )
  }

  return (
    <div className="rounded-2xl bg-white p-5 shadow-2xl shadow-black/25 sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-2xl uppercase leading-none text-pr-tinta">
            {titulo ?? (esMivivienda ? 'Asesoría MiVivienda' : 'Reserva tu lote')}
          </p>
          <p className="mt-1.5 text-sm text-pr-texto/70">
            {subtitulo ??
              (esMivivienda
                ? 'Déjanos tus datos y revisamos tu caso.'
                : 'Déjanos tus datos y te contactamos con precios y cuotas.')}
          </p>
        </div>
        <span className="rounded-full bg-pr-ambar/20 px-2.5 py-1 font-body text-[9px] font-bold uppercase tracking-[0.08em] text-pr-ambar-texto">
          {esMivivienda ? 'MiVivienda' : 'Preventa'}
        </span>
      </div>

      <form onSubmit={enviar} className="mt-5 space-y-4">
        <div>
          <label htmlFor={id('nombre')} className={ETIQUETA}>
            <User className="size-3.5 text-pr-teal" />
            Nombre completo
          </label>
          <div className="relative">
            <User className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-pr-texto/30" />
            <input
              id={id('nombre')}
              required
              minLength={2}
              maxLength={120}
              value={nombre}
              onChange={(evento) => setNombre(evento.target.value)}
              placeholder="Tu nombre y apellido"
              autoComplete="name"
              className={CAMPO}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={id('telefono')} className={ETIQUETA}>
              <Phone className="size-3.5 text-pr-teal" />
              Teléfono
            </label>
            <div className="relative">
              <Phone className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-pr-texto/30" />
              <input
                id={id('telefono')}
                required
                type="tel"
                inputMode="tel"
                pattern="[0-9+\-\(\) ]{7,20}"
                value={telefono}
                onChange={(evento) => setTelefono(evento.target.value)}
                placeholder="930 176 459"
                autoComplete="tel"
                className={CAMPO}
              />
            </div>
          </div>
          <div>
            <label htmlFor={id('email')} className={ETIQUETA}>
              <Mail className="size-3.5 text-pr-teal" />
              Correo{' '}
              <span className="font-medium normal-case tracking-normal text-pr-texto/40">
                (opcional)
              </span>
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-pr-texto/30" />
              <input
                id={id('email')}
                type="email"
                maxLength={160}
                value={email}
                onChange={(evento) => setEmail(evento.target.value)}
                placeholder="tu@correo.com"
                autoComplete="email"
                className={CAMPO}
              />
            </div>
          </div>
        </div>

        {!compacto ? (
          <div>
            <label htmlFor={id('lote')} className={ETIQUETA}>
              <span
                aria-hidden="true"
                className="flex size-3.5 items-center justify-center text-pr-teal"
              >
                ◆
              </span>
              Lote de interés{' '}
              <span className="font-medium normal-case tracking-normal text-pr-texto/40">
                (opcional)
              </span>
            </label>
            <div className="relative">
              <select
                id={id('lote')}
                value={lote}
                onChange={(evento) => setLote(evento.target.value)}
                className={`${CAMPO} appearance-none pr-10`}
              >
                <option value="">Selecciona un lote</option>
                {LOTES_ORDENADOS.map((opcion) => (
                  <option key={opcion.codigo} value={opcion.codigo}>
                    {opcion.codigo} · {formatoM2(opcion.area)} · {formatoMoneda(opcion.precio)}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-pr-texto/40" />
            </div>
            {loteElegido ? (
              <p className="mt-1.5 text-[10px] text-pr-texto/55">
                {loteElegido.codigo} · manzana {loteElegido.manzana} ·{' '}
                {formatoM2(loteElegido.area)} · {formatoMoneda(loteElegido.precio)}
              </p>
            ) : null}
          </div>
        ) : null}

        <div>
          <label htmlFor={id('mensaje')} className={ETIQUETA}>
            <MessageSquare className="size-3.5 text-pr-teal" />
            Mensaje{' '}
            <span className="font-medium normal-case tracking-normal text-pr-texto/40">
              (opcional)
            </span>
          </label>
          <textarea
            id={id('mensaje')}
            value={mensaje}
            onChange={(evento) => setMensaje(evento.target.value)}
            placeholder={
              esMivivienda
                ? 'Cuéntanos si ya tienes grupo familiar o si postulas al Nuevo Crédito Mivivienda'
                : 'Cuéntanos qué lote buscas y cuándo quieres visitarnos'
            }
            maxLength={900}
            rows={3}
            className={`${CAMPO} h-auto min-h-24 resize-none py-3 leading-relaxed`}
          />
        </div>

        <label className="flex items-start gap-2.5 text-[11px] leading-relaxed text-pr-texto/70">
          <input
            type="checkbox"
            required
            checked={acepta}
            onChange={(evento) => setAcepta(evento.target.checked)}
            className="mt-0.5 size-4 shrink-0 rounded border-pr-linea accent-pr-teal focus:ring-pr-teal/30"
          />
          <span>
            Autorizo a {sitio.nombreCompleto} a contactarme por teléfono, WhatsApp o correo.
            Revisa la{' '}
            <a
              href="/politica-de-privacidad"
              className="font-semibold text-pr-teal underline decoration-pr-teal/40 underline-offset-2 hover:text-pr-tinta"
            >
              política de privacidad
            </a>
            .
          </span>
        </label>

        {estado === 'error' && (
          <div
            role="alert"
            className="rounded-xl border border-pr-ambar/50 bg-pr-ambar-suave p-3.5 text-sm text-pr-tinta"
          >
            <p className="flex items-start gap-2">
              <AlertCircle className="mt-0.5 size-4 shrink-0 text-pr-ambar-texto" />
              <span>{error}</span>
            </p>
            <Button asChild variant="wa" size="sm" className="mt-3 w-full">
              <a href={urlWhatsapp(textoWhatsapp)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="size-4" />
                Continuar por WhatsApp
              </a>
            </Button>
          </div>
        )}

        <Button
          type="submit"
          variant="ambar"
          size="lg"
          className="min-h-12 h-auto w-full whitespace-normal py-3 text-center text-sm leading-snug sm:text-base"
          disabled={estado === 'enviando'}
        >
          {estado === 'enviando' ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Enviando…
            </>
          ) : (
            <>
              <Send className="size-4" />
              {textoBoton ??
                (esMivivienda ? 'Quiero que me asesoren con MiVivienda' : 'Reserva tu lote en preventa')}
            </>
          )}
        </Button>

        <p className="text-center text-[10px] leading-relaxed text-pr-texto/50">
          Tus datos se envían al equipo comercial de Blis Corp. Si el envío falla, puedes
          continuar por WhatsApp.
        </p>
      </form>
    </div>
  )
}

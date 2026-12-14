import type { ReactNode } from 'react'
import { ArrowUpRight, Phone } from 'lucide-react'
import {
  AVISO_MIVIVIENDA,
  BENEFICIOS_ASESORIA,
  CTA_MIVIVIENDA,
  FUENTES_MIVIVIENDA,
  INTRO_MIVIVIENDA,
  NOTA_BONO,
  PASOS_POSTULACION,
  PROGRAMAS,
  type PasoPostulacion,
  type Programa,
} from '~/data/mivivienda'
import { sitio } from '~/data/site'
import { PRECIO_MINIMO } from '~/data/puerto-real'
import { formatoMoneda } from '~/lib/format'
import { EncabezadoSeccion } from '~/components/puerto-real/comunes'
import {
  IconoBono,
  IconoCheck,
  IconoCredito,
  IconoDocumentos,
  IconoElegibles,
  IconoEscudo,
  IconoGrupoFamiliar,
  IconoTechoPropio,
} from '~/components/puerto-real/iconos-mivivienda'

const ICONOS_PROGRAMA: Record<Programa['id'], typeof IconoTechoPropio> = {
  'techo-propio': IconoTechoPropio,
  'nuevo-credito': IconoCredito,
}

const ICONOS_PASO: Record<PasoPostulacion['id'], typeof IconoGrupoFamiliar> = {
  inscripcion: IconoGrupoFamiliar,
  documentos: IconoDocumentos,
  elegibles: IconoElegibles,
}

/** Tarjeta de programa: requisitos, cifras y beneficios. */
function TarjetaPrograma({ programa }: { programa: Programa }) {
  const Icono = ICONOS_PROGRAMA[programa.id]
  const destacado = programa.destacado

  return (
    <article
      className={
        destacado
          ? 'relative flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-pr-teal-profundo bg-pr-teal-profundo p-5 text-white shadow-[0_30px_80px_-50px_rgba(4,42,50,0.8)] sm:p-6 lg:p-7'
          : 'relative flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-pr-linea bg-white p-5 shadow-[0_24px_70px_-55px_rgba(4,42,50,0.5)] sm:p-6 lg:p-7'
      }
    >
      <span
        aria-hidden="true"
        className={
          destacado
            ? 'absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-pr-ambar via-pr-ambar-claro to-pr-ambar'
            : 'absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-pr-teal via-pr-teal/60 to-pr-ambar'
        }
      />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <span
          className={
            destacado
              ? 'flex size-12 shrink-0 items-center justify-center rounded-xl bg-pr-ambar text-pr-tinta'
              : 'flex size-12 shrink-0 items-center justify-center rounded-xl bg-pr-teal/10 text-pr-teal'
          }
        >
          <Icono className="size-6" />
        </span>
        <span
          className={
            destacado
              ? 'inline-flex items-center gap-1.5 rounded-full border border-pr-ambar/40 bg-pr-ambar/10 px-3 py-1.5 font-body text-[9px] font-bold uppercase tracking-[0.1em] text-pr-ambar'
              : 'inline-flex items-center gap-1.5 rounded-full bg-pr-teal/10 px-3 py-1.5 font-body text-[9px] font-bold uppercase tracking-[0.1em] text-pr-teal'
          }
        >
          {programa.etiqueta}
        </span>
      </div>

      <h3
        className={
          destacado
            ? 'mt-4 font-display text-[clamp(1.9rem,3vw,2.5rem)] uppercase leading-[0.92] text-white'
            : 'mt-4 font-display text-[clamp(1.9rem,3vw,2.5rem)] uppercase leading-[0.92] text-pr-tinta'
        }
      >
        {programa.nombre}
      </h3>
      <p
        className={
          destacado
            ? 'mt-2 text-[13px] leading-relaxed text-white/70'
            : 'mt-2 text-[13px] leading-relaxed text-pr-texto/75'
        }
      >
        {programa.descripcion}
      </p>

      {programa.bono ? (
        <div className="mt-4 flex items-start gap-3 rounded-2xl border border-pr-ambar/35 bg-pr-ambar/10 p-3.5">
          <IconoBono className="mt-0.5 size-5 shrink-0 text-pr-ambar" />
          <div className="min-w-0">
            <p className="font-body text-[9px] font-bold uppercase tracking-[0.14em] text-pr-ambar">
              Bono Familiar Habitacional
            </p>
            <p className="mt-1 text-[12px] leading-relaxed text-white/80">{programa.bono}</p>
          </div>
        </div>
      ) : null}

      {programa.datos.length > 0 ? (
        <dl className="mt-4 grid grid-cols-2 gap-2">
          {programa.datos.map((dato) => (
            <div
              key={dato.etiqueta}
              className="min-w-0 rounded-xl border border-pr-linea bg-pr-papel/80 px-3 py-2"
            >
              <dt className="font-body text-[8px] font-bold uppercase tracking-[0.1em] text-pr-texto/45">
                {dato.etiqueta}
              </dt>
              <dd className="mt-0.5 break-words text-[12px] font-extrabold leading-snug text-pr-tinta">
                {dato.valor}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      <div className="mt-5">
        <p
          className={
            destacado
              ? 'font-body text-[9px] font-bold uppercase tracking-[0.18em] text-pr-ambar'
              : 'font-body text-[9px] font-bold uppercase tracking-[0.18em] text-pr-teal'
          }
        >
          Requisitos
        </p>
        <ul className="mt-3 space-y-2">
          {programa.requisitos.map((requisito) => (
            <li key={requisito} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className={
                  destacado
                    ? 'mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-pr-ambar/20 text-pr-ambar'
                    : 'mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-pr-teal/15 text-pr-teal'
                }
              >
                <IconoCheck className="size-2.5" />
              </span>
              <span
                className={
                  destacado
                    ? 'text-[12px] leading-relaxed text-white/75'
                    : 'text-[12px] leading-relaxed text-pr-texto/80'
                }
              >
                {requisito}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {destacado ? (
        <p className="mt-4 flex items-start gap-2 rounded-xl border border-white/15 bg-white/[0.05] p-3 text-[11px] leading-relaxed text-white/60">
          <IconoEscudo className="mt-0.5 size-3.5 shrink-0 text-pr-ambar/80" />
          {NOTA_BONO}
        </p>
      ) : null}

      <div
        className={
          destacado
            ? 'mt-auto border-t border-white/15 pt-4'
            : 'mt-auto border-t border-pr-linea pt-4'
        }
      >
        <p
          className={
            destacado
              ? 'font-body text-[9px] font-bold uppercase tracking-[0.18em] text-pr-ambar'
              : 'font-body text-[9px] font-bold uppercase tracking-[0.18em] text-pr-teal'
          }
        >
          Beneficios
        </p>
        <ul className="mt-2.5 space-y-1.5">
          {programa.beneficios.map((beneficio) => (
            <li
              key={beneficio}
              className={
                destacado
                  ? 'text-[12px] leading-relaxed text-white/70'
                  : 'text-[12px] leading-relaxed text-pr-texto/75'
              }
            >
              {beneficio}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

/**
 * Contenido completo de la sección, sin el formulario.
 *
 * Se separa para poder renderizarlo en los tests sin arrastrar la server
 * function de leads. El formulario llega por `formulario` y se monta en la
 * tarjeta de asesoría.
 */
export function MiViviendaContenido({ formulario }: { formulario?: ReactNode }) {
  return (
    <section
      id="mivivienda"
      className="relative scroll-mt-24 overflow-hidden bg-white py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(820px_520px_at_94%_0%,rgba(11,127,146,0.12),transparent_70%),radial-gradient(680px_440px_at_0%_58%,rgba(250,178,22,0.12),transparent_72%)]"
      />
      <div aria-hidden="true" className="fondo-grilla pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.22fr_0.78fr] lg:items-end lg:gap-12">
          <EncabezadoSeccion
            numero="05"
            antetitulo="Fondo MiVivienda"
            titulo="Cómo comprar con el Fondo MiVivienda"
            texto={INTRO_MIVIVIENDA}
          />

          <div className="rounded-2xl border border-pr-linea bg-pr-papel p-5 shadow-[0_20px_60px_-50px_rgba(4,42,50,0.5)]">
            <p className="font-body text-[9px] font-bold uppercase tracking-[0.16em] text-pr-teal">
              Precio de entrada
            </p>
            <p className="mt-1 font-display text-4xl leading-none text-pr-tinta">
              Desde {formatoMoneda(PRECIO_MINIMO)}
            </p>
            <p className="mt-1.5 text-[11px] leading-relaxed text-pr-texto/65">
              Precios en soles (PEN), sujetos a disponibilidad de lotes.
            </p>
            <div className="mt-3 flex items-start gap-2 border-t border-pr-linea pt-3">
              <IconoBono className="mt-0.5 size-4 shrink-0 text-pr-ambar-texto" />
              <p className="text-[11px] leading-relaxed text-pr-texto/70">
                Bono del Estado aplicado a la cuota inicial, según evaluación.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-2">
          {PROGRAMAS.map((programa) => (
            <TarjetaPrograma key={programa.id} programa={programa} />
          ))}
        </div>

        <div className="mt-6 rounded-3xl border border-pr-linea bg-pr-papel/70 p-5 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-body text-[10px] font-bold uppercase tracking-[0.18em] text-pr-teal">
                Proceso de postulación
              </p>
              <h3 className="mt-2 font-display text-3xl uppercase leading-none text-pr-tinta sm:text-4xl">
                Techo Propio en 3 pasos
              </h3>
            </div>
            <p className="max-w-sm text-[11px] leading-relaxed text-pr-texto/60">
              El proceso se hace ante el Fondo Mivivienda. Puerto Real te orienta en cada paso.
            </p>
          </div>

          <ol className="mt-6 grid gap-3 sm:grid-cols-3">
            {PASOS_POSTULACION.map((paso) => {
              const Icono = ICONOS_PASO[paso.id]
              return (
                <li
                  key={paso.numero}
                  className="relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-pr-linea bg-white p-5"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2 top-1 select-none font-display text-[4.6rem] leading-none text-pr-teal/[0.08]"
                  >
                    {paso.numero}
                  </span>
                  <div className="relative">
                    <div className="flex items-center gap-3">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-pr-teal text-white">
                        <Icono className="size-5" />
                      </span>
                      <span className="font-display text-sm tracking-[0.2em] text-pr-teal/60">
                        Paso {paso.numero}
                      </span>
                    </div>
                    <h4 className="mt-4 font-display text-2xl uppercase leading-none text-pr-tinta">
                      {paso.titulo}
                    </h4>
                    <p className="mt-2 text-[11px] leading-relaxed text-pr-texto/75">
                      {paso.texto}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>

          <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-pr-ambar/50 bg-pr-ambar-suave p-4 sm:flex-row sm:items-start sm:p-5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-pr-ambar text-pr-tinta">
              <IconoEscudo className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="font-body text-[9px] font-bold uppercase tracking-[0.16em] text-pr-ambar-texto">
                Importante
              </p>
              <p className="mt-1 text-[13px] font-semibold leading-relaxed text-pr-tinta">
                {AVISO_MIVIVIENDA}
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-pr-texto/65">{NOTA_BONO}</p>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 border-t border-pr-linea pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-body text-[9px] font-bold uppercase tracking-[0.14em] text-pr-texto/45">
              Fuentes oficiales · gob.pe
            </p>
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              {FUENTES_MIVIVIENDA.map((fuente) => (
                <a
                  key={fuente.id}
                  href={fuente.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-between gap-2 rounded-full border border-pr-linea bg-white px-3.5 py-2 text-[10px] font-bold text-pr-texto/75 transition-colors duration-200 hover:border-pr-teal/50 hover:text-pr-teal"
                >
                  <span className="min-w-0">
                    {fuente.nombre}
                    <span className="ml-1 hidden font-medium text-pr-texto/40 sm:inline">
                      · {fuente.organismo}
                    </span>
                  </span>
                  <ArrowUpRight className="size-3.5 shrink-0 text-pr-teal transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="relative mt-8 overflow-hidden rounded-3xl bg-pr-teal-noche p-5 text-white sm:p-8 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_420px_at_6%_0%,rgba(250,178,22,0.2),transparent_66%),radial-gradient(620px_380px_at_98%_100%,rgba(11,127,146,0.45),transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="fondo-grilla-oscura pointer-events-none absolute inset-0 opacity-40"
          />

          <div className="relative grid gap-8 lg:grid-cols-[1fr_0.92fr] lg:items-start lg:gap-10">
            <div className="min-w-0">
              <p className="etiqueta etiqueta--sin-linea text-pr-ambar">Asesoría Puerto Real</p>
              <h3 className="mt-3 max-w-xl font-display text-[clamp(2.3rem,4.6vw,3.7rem)] uppercase leading-[0.9] text-white">
                {CTA_MIVIVIENDA}
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/70">
                Revisamos tu caso y te decimos con qué programa puedes postular. Te acompañamos en la
                inscripción del grupo familiar y en el seguimiento, sin prometer la aprobación del
                bono.
              </p>

              <ul className="mt-6 space-y-2.5">
                {BENEFICIOS_ASESORIA.map((beneficio) => (
                  <li key={beneficio} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-pr-ambar/20 text-pr-ambar"
                    >
                      <IconoCheck className="size-2.5" />
                    </span>
                    <span className="text-[12px] leading-relaxed text-white/70">{beneficio}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 flex items-start gap-2 border-t border-white/15 pt-4 text-[10px] leading-relaxed text-white/40">
                <IconoEscudo className="mt-0.5 size-3.5 shrink-0 text-pr-ambar/80" />
                {AVISO_MIVIVIENDA}
              </p>

              <a
                href={`tel:+${sitio.telefonos[0]!.llamada}`}
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2.5 font-body text-[11px] font-bold text-white/70 transition-colors duration-200 hover:border-pr-ambar/50 hover:text-pr-ambar"
              >
                <Phone className="size-3.5 text-pr-ambar" />
                ¿Prefieres hablar? {sitio.telefonoMostrar} · {sitio.telefonos[0]!.etiqueta}
              </a>
            </div>

            <div className="min-w-0">{formulario}</div>
          </div>
        </div>
      </div>
    </section>
  )
}

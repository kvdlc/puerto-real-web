import { createFileRoute } from '@tanstack/react-router'
import { ArrowLeft, Mail, Phone, ShieldCheck } from 'lucide-react'
import { sitio, urlWhatsapp } from '~/data/site'
import { WhatsAppIcon } from '~/components/WhatsAppIcon'

export const Route = createFileRoute('/politica-de-privacidad')({
  head: () => ({
    meta: [
      { title: `Política de privacidad · ${sitio.nombreCompleto}` },
      {
        name: 'description',
        content: `Cómo trata ${sitio.nombreCompleto} los datos personales que recibimos a través del formulario de reserva y de los canales de contacto.`,
      },
      { name: 'robots', content: 'noindex, follow' },
    ],
    links: [{ rel: 'canonical', href: `${sitio.dominio}/politica-de-privacidad` }],
  }),
  component: PoliticaPrivacidad,
})

const SECCIONES: Array<{ titulo: string; parrafos: string[]; lista?: string[] }> = [
  {
    titulo: '1. Responsable del tratamiento',
    parrafos: [
      `El responsable del tratamiento de tus datos personales es el proyecto ${sitio.nombreCompleto}, desarrollado por Blis Corporation y Mi Primer Hogar Inmobiliaria, con oficina de ventas en ${sitio.oficina}.`,
      `Para cualquier consulta sobre esta política puedes llamar al ${sitio.telefonoMostrar} (Kevin Valdez · Socio), escribir a ${sitio.email} o por WhatsApp al ${sitio.whatsappMostrar}.`,
    ],
  },
  {
    titulo: '2. Datos que recopilamos',
    parrafos: [
      'Recopilamos únicamente los datos que tú nos entregas de forma voluntaria a través del formulario de reserva o de los canales de contacto:',
    ],
    lista: [
      'Nombre y apellido.',
      'Número de teléfono.',
      'Correo electrónico (opcional).',
      'Lote de interés (opcional).',
      'Mensaje o consulta (opcional).',
      'Autorización de contacto.',
    ],
  },
  {
    titulo: '3. Para qué usamos tus datos',
    parrafos: ['Usamos tus datos exclusivamente para:'],
    lista: [
      'Contactarte y responder tu solicitud de información sobre los lotes en preventa.',
      'Coordinar una visita a la oficina de ventas o al proyecto.',
      'Informarte sobre disponibilidad, precios y forma de pago del lote que te interesa.',
      'Cumplir obligaciones legales o contractuales cuando corresponda.',
    ],
  },
  {
    titulo: '4. Base legal y consentimiento',
    parrafos: [
      'Tratamos tus datos sobre la base de tu consentimiento libre, previo, expreso e informado, que otorgas al marcar la casilla de autorización del formulario, conforme a la Ley N.º 29733, Ley de Protección de Datos Personales del Perú, y su reglamento.',
      'No vendemos, alquilamos ni cedemos tus datos a terceros para fines publicitarios ajenos al proyecto.',
    ],
  },
  {
    titulo: '5. Conservación de los datos',
    parrafos: [
      'Conservamos tus datos mientras exista tu interés en recibir información sobre Puerto Real · Urbanización o mientras sea necesario para cumplir una obligación legal. Cuando dejen de ser necesarios, los eliminamos o anonimizamos de forma segura.',
    ],
  },
  {
    titulo: '6. Tus derechos',
    parrafos: [
      'Puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición (ARCO) escribiendo a los canales de contacto indicados. Responderemos en el plazo que establece la normativa aplicable.',
      `Para ejercerlos, contáctanos al ${sitio.telefonoMostrar} o por correo a ${sitio.email}.`,
    ],
  },
  {
    titulo: '7. Seguridad y cambios',
    parrafos: [
      'Aplicamos medidas técnicas y organizativas razonables para proteger tus datos frente a accesos no autorizados, pérdida o alteración.',
      'Si cambiamos esta política, publicaremos la versión actualizada en esta misma página. La fecha de la última actualización aparece al pie.',
    ],
  },
]

function PoliticaPrivacidad() {
  return (
    <main className="bg-pr-papel pb-20 pt-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <a
          href="/"
          className="inline-flex items-center gap-2 font-body text-[11px] font-bold uppercase tracking-[0.12em] text-pr-teal transition-colors hover:text-pr-teal-oscuro"
        >
          <ArrowLeft className="size-3.5" />
          Volver al proyecto
        </a>

        <div className="mt-6 flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-pr-teal/10 text-pr-teal">
            <ShieldCheck className="size-5" />
          </span>
          <p className="font-body text-[10px] font-bold uppercase tracking-[0.18em] text-pr-teal">
            Documento legal
          </p>
        </div>

        <h1 className="mt-4 font-display text-4xl uppercase leading-none tracking-[0.01em] text-pr-tinta sm:text-5xl">
          Política de privacidad
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-pr-texto/75">
          Esta política explica cómo {sitio.nombreCompleto} trata los datos personales que recibimos
          a través del formulario de reserva y de los canales de atención del proyecto.
        </p>

        <div className="mt-8 rounded-xl border border-pr-linea bg-white p-5">
          <p className="font-body text-[10px] font-bold uppercase tracking-[0.12em] text-pr-texto/45">
            Estado del proyecto
          </p>
          <p className="mt-1.5 text-sm font-bold text-pr-tinta">
            {sitio.estatus} · Pimentel, Chiclayo. El formulario se usa para coordinar reservas y
            consultas de los 75 lotes.
          </p>
        </div>

        <div className="mt-8 space-y-8">
          {SECCIONES.map((seccion) => (
            <section key={seccion.titulo}>
              <h2 className="font-body text-lg font-extrabold tracking-[-0.01em] text-pr-tinta">
                {seccion.titulo}
              </h2>
              {seccion.parrafos.map((parrafo) => (
                <p key={parrafo} className="mt-2 text-sm leading-relaxed text-pr-texto/80">
                  {parrafo}
                </p>
              ))}
              {seccion.lista ? (
                <ul className="mt-3 space-y-1.5 pl-5">
                  {seccion.lista.map((item) => (
                    <li
                      key={item}
                      className="list-disc text-sm leading-relaxed text-pr-texto/80 marker:text-pr-teal"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 rounded-xl border border-pr-teal/25 bg-pr-teal-suave/70 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold text-pr-tinta">¿Tienes una consulta?</p>
            <p className="mt-1 text-xs text-pr-texto/70">
              Escríbenos y la respondemos por WhatsApp, teléfono o correo.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={urlWhatsapp('Hola, tengo una consulta sobre la política de privacidad.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-wa px-4 py-2.5 text-[11px] font-bold text-white transition-colors hover:bg-wa/90"
            >
              <WhatsAppIcon className="size-3.5" />
              WhatsApp
            </a>
            <a
              href={`tel:+${sitio.telefonos[0]!.llamada}`}
              className="inline-flex items-center gap-2 rounded-full border border-pr-linea bg-white px-4 py-2.5 text-[11px] font-bold text-pr-tinta transition-colors hover:border-pr-teal/50 hover:text-pr-teal"
            >
              <Phone className="size-3.5" />
              {sitio.telefonoMostrar}
            </a>
            <a
              href={`mailto:${sitio.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-pr-linea bg-white px-4 py-2.5 text-[11px] font-bold text-pr-tinta transition-colors hover:border-pr-teal/50 hover:text-pr-teal"
            >
              <Mail className="size-3.5" />
              Correo
            </a>
          </div>
        </div>

        <p className="mt-8 font-body text-[10px] uppercase tracking-[0.12em] text-pr-texto/40">
          Última actualización: diciembre de 2026
        </p>
      </div>
    </main>
  )
}

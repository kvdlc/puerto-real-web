import { MiViviendaContenido } from '~/components/puerto-real/MiViviendaContenido'
import { FormularioPuertoReal } from '~/components/puerto-real/FormularioPuertoReal'

/**
 * Sección comercial de MiVivienda: programas, requisitos, postulación en tres
 * pasos y asesoría. El formulario viaja al CRM marcado con
 * `interes: "mivivienda"` (ver `FormularioPuertoReal`).
 */
export function MiViviendaPuertoReal() {
  return (
    <MiViviendaContenido
      formulario={
        <FormularioPuertoReal
          interes="mivivienda"
          idPrefijo="pr-mv"
          compacto
          titulo="Asesoría MiVivienda"
          subtitulo="Déjanos tus datos y revisamos tu caso."
          textoBoton="Quiero que me asesoren con MiVivienda"
        />
      }
    />
  )
}

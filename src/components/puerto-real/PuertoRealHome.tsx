import { HeroPuertoReal } from '~/components/puerto-real/HeroPuertoReal'
import { CintaPuertoReal } from '~/components/puerto-real/CintaPuertoReal'
import { ProyectoPuertoReal } from '~/components/puerto-real/ProyectoPuertoReal'
import { PlanoPuertoReal } from '~/components/puerto-real/PlanoPuertoReal'
import { LotesPuertoReal } from '~/components/puerto-real/LotesPuertoReal'
import { ProductoPuertoReal } from '~/components/puerto-real/ProductoPuertoReal'
import { MiViviendaPuertoReal } from '~/components/puerto-real/MiViviendaPuertoReal'
import { ServiciosPuertoReal } from '~/components/puerto-real/ServiciosPuertoReal'
import { GaleriaPuertoReal } from '~/components/puerto-real/GaleriaPuertoReal'
import { UbicacionPuertoReal } from '~/components/puerto-real/UbicacionPuertoReal'
import { DesarrolladoresPuertoReal } from '~/components/puerto-real/DesarrolladoresPuertoReal'
import { ContactoPuertoReal } from '~/components/puerto-real/ContactoPuertoReal'

/**
 * Landing de preventa de Puerto Real · Urbanización.
 *
 * Orden comercial: presentación → proyecto → plano → lotes → producto →
 * MiVivienda → servicios → galería → ubicación → desarrolladores → contacto.
 */
export function PuertoRealHome() {
  return (
    <main className="overflow-x-hidden bg-pr-papel">
      <HeroPuertoReal />
      <CintaPuertoReal />
      <ProyectoPuertoReal />
      <PlanoPuertoReal />
      <LotesPuertoReal />
      <ProductoPuertoReal />
      <MiViviendaPuertoReal />
      <ServiciosPuertoReal />
      <GaleriaPuertoReal />
      <UbicacionPuertoReal />
      <DesarrolladoresPuertoReal />
      <ContactoPuertoReal />
    </main>
  )
}

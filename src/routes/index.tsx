import { createFileRoute } from '@tanstack/react-router'
import { PuertoRealHome } from '~/components/puerto-real/PuertoRealHome'
import { sitio } from '~/data/site'

export const Route = createFileRoute('/')({
  head: () => ({
    links: [{ rel: 'canonical', href: `${sitio.dominio}/` }],
  }),
  component: PuertoRealHome,
})

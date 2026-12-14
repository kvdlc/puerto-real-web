import { PLANO } from '~/data/puerto-real'

const IMG = '/img/puerto-real'

/** Assets de marca de Puerto Real · Urbanización. */
export const assets = {
  logos: {
    color: `${IMG}/logo-color.png`,
    blanco: `${IMG}/logo-blanco.png`,
    emblema: `${IMG}/emblema.png`,
    wordmark: `${IMG}/wordmark.png`,
    blis: `${IMG}/blis-corporation.png`,
    miPrimerHogar: `${IMG}/mi-primer-hogar.png`,
  },
  favicon: `${IMG}/favicon.png`,
  icon192: `${IMG}/icon-192.png`,
  icon512: `${IMG}/icon-512.png`,
  appleTouch: `${IMG}/apple-touch-icon.png`,
  hero: `${IMG}/hero.jpg`,
  og: `${IMG}/og.jpg`,
  plano: PLANO.src,
  planoAlta: PLANO.srcAlta,
  flyer: `${IMG}/flyer.jpg`,
  fotos: {
    entorno: `${IMG}/foto-01-aerea-entorno.jpg`,
    pimentel: `${IMG}/foto-02-pimentel.jpg`,
    aerea: `${IMG}/foto-03-urb-aerea.jpg`,
    viviendas: `${IMG}/foto-04-viviendas.jpg`,
    areasVerdes: `${IMG}/foto-05-areas-verdes.jpg`,
  },
} as const

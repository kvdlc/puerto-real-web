import type { ReactNode } from 'react'
import { Outlet, HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import stylesCss from '../styles.css?url'
import { assets } from '~/data/assets'
import { sitio } from '~/data/site'
import { PROYECTO_ACTIVO } from '~/config/proyectos'
import {
  AREA_MAXIMA,
  AREA_MINIMA,
  AREA_TOTAL,
  MANZANAS,
  PRECIO_MAXIMO,
  PRECIO_MINIMO,
  TOTAL_LOTES,
  ZONAS,
} from '~/data/puerto-real'
import { NavbarPuertoReal } from '~/components/puerto-real/NavbarPuertoReal'
import { FooterPuertoReal } from '~/components/puerto-real/FooterPuertoReal'
import { FloatingWhatsApp } from '~/components/FloatingWhatsApp'
import { VolverArriba } from '~/components/VolverArriba'

const proyecto = PROYECTO_ACTIVO

const pixelId = import.meta.env.VITE_META_PIXEL_ID as string | undefined

const pixelScript = pixelId
  ? {
      children: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`,
    }
  : null

function urlAbsoluta(ruta: string): string {
  if (/^https?:\/\//i.test(ruta)) return ruta
  return `${sitio.dominio}${ruta.startsWith('/') ? '' : '/'}${ruta}`
}

/** JSON-LD de preventa: residencia con oferta agregada de los 75 lotes. */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Residence',
  name: sitio.nombreCompleto,
  description: sitio.descripcion,
  url: sitio.dominio,
  image: [urlAbsoluta(assets.hero), urlAbsoluta(assets.og)],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Pimentel',
    addressRegion: 'Lambayeque',
    addressCountry: 'PE',
    streetAddress: 'Pimentel, Chiclayo',
  },
  telephone: `+${sitio.telefonos[0]!.llamada}`,
  email: sitio.email,
  amenityFeature: ['Agua', 'Luz', 'Desagüe', 'Cochera incluida'].map((name) => ({
    '@type': 'LocationFeatureSpecification',
    name,
    value: true,
  })),
  additionalProperty: [
    { '@type': 'PropertyValue', name: 'Estado', value: 'Preventa' },
    { '@type': 'PropertyValue', name: 'Lotes', value: `${TOTAL_LOTES}` },
    { '@type': 'PropertyValue', name: 'Manzanas', value: MANZANAS.join(' · ') },
    { '@type': 'PropertyValue', name: 'Superficie de lotes', value: `${AREA_TOTAL} m²` },
    {
      '@type': 'PropertyValue',
      name: 'Rango de superficies',
      value: `${AREA_MINIMA} a ${AREA_MAXIMA} m²`,
    },
    {
      '@type': 'PropertyValue',
      name: 'Zonas',
      value: ZONAS.map((zona) => zona.nombre).join(' · '),
    },
    { '@type': 'PropertyValue', name: 'Tipología', value: 'Casas desde 60 m²' },
    { '@type': 'PropertyValue', name: 'Programa', value: 'Proyecto Techo Propio' },
    {
      '@type': 'PropertyValue',
      name: 'Financiamiento',
      value: 'Techo Propio (AVN) y Nuevo Crédito Mivivienda · Fondo MiVivienda',
    },
    { '@type': 'PropertyValue', name: 'Oficina de ventas', value: sitio.oficina },
    {
      '@type': 'PropertyValue',
      name: 'Desarrolladores',
      value: 'Blis Corporation · Mi Primer Hogar Inmobiliaria',
    },
  ],
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'PEN',
    lowPrice: PRECIO_MINIMO,
    highPrice: PRECIO_MAXIMO,
    offerCount: TOTAL_LOTES,
    availability: 'https://schema.org/PreSale',
    url: `${sitio.dominio}/#lotes`,
  },
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#0B7F92' },
      { title: sitio.titulo },
      { name: 'description', content: proyecto.seo.descripcion },
      { name: 'keywords', content: proyecto.seo.keywords },
      { name: 'robots', content: 'index, follow' },
      { name: 'author', content: 'Blis Corporation' },
      { name: 'geo.region', content: 'PE-LAL' },
      { name: 'geo.placename', content: 'Pimentel, Chiclayo, Lambayeque, Perú' },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'es_PE' },
      { property: 'og:site_name', content: sitio.nombreCompleto },
      { property: 'og:title', content: proyecto.seo.titulo },
      { property: 'og:description', content: proyecto.seo.descripcion },
      { property: 'og:url', content: `${sitio.dominio}/` },
      { property: 'og:image', content: urlAbsoluta(assets.og) },
      { property: 'og:image:type', content: 'image/jpeg' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      {
        property: 'og:image:alt',
        content: 'Puerto Real · Urbanización en preventa · 75 lotes en Pimentel, Chiclayo',
      },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: proyecto.seo.titulo },
      { name: 'twitter:description', content: proyecto.seo.descripcion },
      { name: 'twitter:image', content: urlAbsoluta(assets.og) },
      { name: 'apple-mobile-web-app-title', content: 'Puerto Real' },
      { name: 'application-name', content: 'Puerto Real · Urbanización' },
    ],
    links: [
      { rel: 'stylesheet', href: stylesCss },
      { rel: 'icon', type: 'image/png', href: assets.favicon },
      { rel: 'apple-touch-icon', href: assets.appleTouch },
      { rel: 'manifest', href: '/manifest.webmanifest' },
      { rel: 'preconnect', href: 'https://www.google.com' },
      { rel: 'preconnect', href: 'https://maps.google.com' },
      {
        rel: 'preload',
        as: 'font',
        type: 'font/woff2',
        href: '/fonts/bebas-neue-latin.woff2',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'preload',
        as: 'font',
        type: 'font/woff2',
        href: '/fonts/montserrat-latin.woff2',
        crossOrigin: 'anonymous',
      },
      { rel: 'preload', as: 'image', href: assets.hero, fetchPriority: 'high' },
    ],
    scripts: [
      { type: 'application/ld+json', children: JSON.stringify(jsonLd) },
      ...(pixelScript ? [pixelScript] : []),
    ],
  }),
  component: RootLayout,
  shellComponent: RootDocument,
})

function RootLayout() {
  return <Outlet />
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        <NavbarPuertoReal />
        {children}
        <FooterPuertoReal />
        <FloatingWhatsApp />
        <VolverArriba />
        <Scripts />
      </body>
    </html>
  )
}

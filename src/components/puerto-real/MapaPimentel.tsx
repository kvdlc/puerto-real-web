import { useState } from 'react'
import { Hand, Lock } from 'lucide-react'
import { MAPA_PIMENTEL } from '~/data/puerto-real'
import { cn } from '~/lib/utils'

/**
 * Mapa real de Pimentel con el embed de OpenStreetMap.
 *
 * Se usa OSM y no Google Maps porque el embed de Google responde con
 * `X-Frame-Options: SAMEORIGIN` y el iframe queda en blanco. En móvil el mapa
 * arranca bloqueado para que el swipe vertical siga scrolleando la página.
 */
export function MapaPimentel({ className }: { className?: string }) {
  const [activo, setActivo] = useState(false)
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(
    MAPA_PIMENTEL.bbox,
  )}&layer=mapnik&marker=${MAPA_PIMENTEL.lat}%2C${MAPA_PIMENTEL.lng}`

  return (
    <div className={cn('relative overflow-hidden bg-pr-teal-suave/60', className)}>
      <iframe
        title="Mapa de Pimentel, Chiclayo, Perú"
        src={src}
        className={cn(
          'h-full w-full border-0',
          !activo && 'pointer-events-none sm:pointer-events-auto',
        )}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />

      <span className="pointer-events-none absolute left-3 top-3 z-10 hidden items-center gap-1.5 rounded-full border border-white/60 bg-white/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-pr-tinta shadow-sm backdrop-blur sm:inline-flex">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-pr-teal" />
        OpenStreetMap · {MAPA_PIMENTEL.etiqueta}
      </span>

      {!activo && (
        <button
          type="button"
          onClick={() => setActivo(true)}
          aria-label="Activar el mapa interactivo. Después podrás arrastrarlo."
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-pr-teal-noche/40 px-6 text-center backdrop-blur-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-pr-teal sm:hidden"
        >
          <span className="flex size-11 items-center justify-center rounded-full border border-pr-ambar/40 bg-pr-teal-noche/80 text-pr-ambar shadow-lg shadow-pr-teal-noche/40">
            <Hand className="size-5" aria-hidden="true" />
          </span>
          <span className="rounded-full bg-pr-teal-noche/85 px-4 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur">
            Toca para mover el mapa
          </span>
          <span className="max-w-[16rem] rounded-full bg-pr-teal-noche/75 px-3 py-1 text-[11px] leading-relaxed text-white/90">
            Así el scroll de la página no se queda atrapado.
          </span>
        </button>
      )}

      {activo && (
        <button
          type="button"
          onClick={() => setActivo(false)}
          className="absolute left-2 top-2 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-pr-teal-noche/80 px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg backdrop-blur transition-colors hover:border-pr-ambar hover:text-pr-ambar sm:hidden"
        >
          <Lock className="size-3" aria-hidden="true" />
          Bloquear mapa
        </button>
      )}
    </div>
  )
}

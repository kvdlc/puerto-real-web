const CINTA = [
  'Preventa abierta',
  '75 lotes',
  '4 manzanas',
  '4.932,00 m²',
  'Pimentel · Chiclayo',
  'Casas desde 60 m²',
  'Cochera incluida',
  'Proyecto Techo Propio',
  'Agua · Luz · Desagüe',
]

/** Cinta comercial con los datos que venden el proyecto. */
export function CintaPuertoReal() {
  return (
    <div className="overflow-hidden border-y border-pr-tinta/15 bg-pr-ambar py-2.5">
      <div className="flex w-max animate-cinta items-center">
        {[0, 1].map((copia) => (
          <div
            key={copia}
            aria-hidden={copia === 1}
            className="flex shrink-0 items-center gap-5 pr-5 font-body text-[10px] font-extrabold uppercase tracking-[0.2em] text-pr-tinta"
          >
            {CINTA.map((texto) => (
              <span key={`${copia}-${texto}`} className="flex items-center gap-5">
                {texto}
                <span aria-hidden="true" className="text-pr-tinta/35">
                  ◆
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

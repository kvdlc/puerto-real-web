# Puerto Real · Urbanización — web de preventa

Landing de preventa de **Puerto Real · Urbanización**, 75 lotes en 4 manzanas en
**Pimentel, Chiclayo, Perú**. La web vende: el CTA principal es **“Reserva tu lote
en preventa”** y el formulario envía leads al CRM con `proyecto: "puerto-real"`.

Construida con **TanStack Start + React 19 + Tailwind v4**, con marca, contenido y
componentes propios.

- Dominio: **puertoreal.blis-corp.com**
- Canonical: `https://puertoreal.blis-corp.com/`
- `VITE_PROYECTO=puerto-real`
- Deploy: Coolify (no se despliega desde este repo).

## Datos publicados

| Dato | Valor |
|---|---|
| Lotes | 75 en manzanas A (15), B (16), C (18) y D (26) |
| Superficie | 4.932,00 m² · 60,00 a 118,70 m² por lote |
| Precios | US$ 9,900 a US$ 19,585 (suma 932.774) |
| Zonas | Educación 01 (800,60 m²) y Recreación 3 (966,60 m²) |
| Producto | Casas desde 60 m² · Cochera incluida · Proyecto Techo Propio |
| Servicios | Agua · Luz · Desagüe |
| Ubicación | Pimentel, Chiclayo, Perú |
| Oficina | Av. Sáenz Peña #426, Chiclayo |
| Contacto | Kevin Valdez (Socio) · 930 176 459 · ventas@puertoreal.com |
| Desarrolladores | Blis Corporation · Mi Primer Hogar Inmobiliaria |

**Moneda:** el plano no declara moneda. Se asume **US$** y está aislada en
`src/config/proyectos.ts` → `MONEDA` (`codigo`, `simbolo`, `locale`). Para pasar a
soles alcanza con cambiar ese objeto.

**Datos que no se publican porque no existen en el arte:** forma de pago
(entrada, cuotas, plazo) → se muestra “consulta las cuotas” con CTA al formulario;
fecha de entrega; ficha técnica de la vivienda (solo “casas desde 60 m², cochera
incluida”).

## Comandos

```bash
npm install   # usa .npmrc (legacy-peer-deps)
npm run dev        # desarrollo
npm run build      # vite build + tsc --noEmit
npm test           # vitest run (datos, lead y palabras prohibidas)
npm run imagenes   # regenera public/img desde /workspace/puerto-real
```

## Estructura

- `src/data/puerto-real.ts` — los 75 lotes, resúmenes, zonas, galería y documentos.
- `src/data/puerto-real.test.ts` — verifica conteos, sumas, manzana B 01–16 y que
  no aparezcan menciones a los proyectos anteriores.
- `src/config/proyectos.ts` — marca, contacto, SEO y `MONEDA`.
- `src/components/puerto-real/` — secciones de la landing.
- `src/server/lead.ts` — server function que envía el lead a
  `https://blis-corp.com/api/leads`.

## Notas de arte

- El plano impreso rotula ocho celdas de la **manzana B** como “02”; la web usa la
  numeración corregida **01–16** del CSV y conserva el rótulo original en
  `rotulo`.
- Los hotspots del plano usan las coordenadas del PDF convertidas a porcentaje
  (origen superior), con un desplazamiento de 22 pt para caer sobre el número del
  lote.
- Las fotos nativas son de ~876 × 502 px: se publican a 1600 px como máximo.
- El logo `lockup-blanco` trae un rectángulo gris de fondo; por eso el hero usa
  `logo-blanco.png` + “Urbanización” tipográfico.

## Pendientes de negocio

1. Confirmar moneda y vigencia de precios.
2. Definir forma de pago (entrada, cuotas, plazo) para reemplazar “consulta las cuotas”.
3. Definir fecha de entrega si se quiere publicar.
4. Pedir el vector (SVG/AI) de los logos.
5. Definir estado por lote (reservado/vendido) si la preventa avanza.

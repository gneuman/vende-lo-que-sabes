# Tu página

Página de venta de una sola persona, hecha con Astro y publicada en Cloudflare. Todo el texto vive en `src/data/sitio.json`; las páginas solo lo acomodan.

## Reglas

- **Un campo con [corchetes] es un hueco.** No sale en la página. Llénalo con lo que diga la persona, nunca con supuestos.
- **Ninguna cifra ni testimonio inventado.** Una cita va palabra por palabra y con permiso; si no hay, el bloque de pruebas no sale.
- **Una sola meta por página:** que agenden (o escriban). No agregues botones a otras cosas.
- **Cero JavaScript en el navegador.** Si algo lo necesita, primero pregunta.
- Español de México, sin voseo.

## Cuando la persona diga “llena mi página”

1. Si existe `../marca/` o `../cerebro-de-marketing/negocio/`, léelo primero: ahí ya están su oferta, su cliente y su voz.
2. Pregunta una cosa a la vez lo que falte: a quién ayuda, qué resultado, qué vende y a cuánto (con IVA), una prueba real, su liga de agenda y de tarjeta.
3. Escribe `sitio.json`, corre `npm run build` y enséñale la página con `npm run dev` antes de publicar.
4. Publicar es `git push` (si conectó Cloudflare con GitHub) o `npm run deploy`. Pide su sí antes.

Pasos completos para la persona: `INSTRUCCIONES.md`.

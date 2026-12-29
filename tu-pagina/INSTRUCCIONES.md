# Tu página gratis con Astro y Cloudflare

Una página de venta con tu dominio, rápida y sin pagar hosting. La llenas con Claude Code y la publicas en Cloudflare, que no cobra por un sitio como este.

Tiempo: una tarde. No necesitas saber programar: Claude Code escribe por ti y tú apruebas.

## Lo que necesitas (todo gratis)

1. **Node.js 22 o más nuevo:** bájalo de nodejs.org (versión LTS) e instálalo.
2. **Una cuenta de GitHub:** github.com. Ahí vive tu página.
3. **Una cuenta de Cloudflare:** dash.cloudflare.com. Ahí se publica.
4. **Claude Code:** claude.ai/code, o la app de escritorio de Claude.

## 1. Pruébala en tu compu

Abre esta carpeta (`tu-pagina/`) en una terminal y escribe:

```
npm install
npm run dev
```

Abre la dirección que te da (algo como `http://localhost:4321`). Vas a ver la página con huecos en [corchetes].

## 2. Llénala con Claude Code

Abre Claude Code en esta carpeta y escribe:

> llena mi página

Te va a preguntar una cosa a la vez: a quién ayudas, qué resultado das, qué vendes y a cuánto, una prueba real, tu liga de agenda y la de tu tarjeta. Todo queda en `src/data/sitio.json`. Cambia `public/foto.jpg` por tu foto (vertical, 840×960 o parecido).

Si ya usaste el equipo de agentes de este kit, dile que lea `../marca/` primero: ahí está tu oferta.

## 3. Súbela a GitHub

1. En github.com, botón **New repository**. Ponle nombre (por ejemplo `mi-pagina`) y créalo vacío.
2. En la terminal, dentro de esta carpeta:

```
git init
git add .
git commit -m "agrega: mi página"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/mi-pagina.git
git push -u origin main
```

O pídeselo a Claude Code: “súbela a mi repo de GitHub mi-pagina”.

## 4. Publícala en Cloudflare

1. En dash.cloudflare.com entra a **Workers & Pages** y elige **Create** (Crear).
2. Escoge **Import a repository** (Importar un repositorio) y conecta tu cuenta de GitHub.
3. Elige tu repo. Revisa que diga:
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
4. **Deploy**. En uno o dos minutos te da una dirección `.workers.dev`. Esa ya es tu página, en vivo.

Desde ahí, cada `git push` a `main` la vuelve a publicar sola.

## 5. Ponle tu dominio

En tu proyecto de Cloudflare: **Settings**, luego **Domains & Routes**, **Add** y **Custom domain**, y escribe tu dominio (por ejemplo `www.tunombre.com`). Si tu dominio ya está en Cloudflare, queda solo; si está en otro lado, Cloudflare te dice qué registro agregar.

Después cambia `"dominio"` en `sitio.json` por tu dirección real.

## 6. Conecta tu agenda y tu tarjeta

- **Agenda:** pon la liga en `"agenda"`. Todos los botones de la página llevan ahí. Sirve cualquier agenda. [La mía](https://www.gabrielneuman.com/vende-desde-tu-sitio/?utm_source=kit&utm_medium=tu-pagina), dentro de tu página y sin Calendly, cuesta 15 USD al mes.
- **Tarjeta digital:** pon tu liga en `"tarjeta"` y sale el botón “Guarda mi contacto”. [La mía](https://tarjetas.gnb.mx/?utm_source=kit&utm_medium=tu-pagina) cuesta 1,740 MXN al año.

## Si algo falla

Copia el error completo y pégaselo a Claude Code: “me salió esto al publicar”. Casi siempre es una versión vieja de Node o una liga mal escrita en `sitio.json`.

## ¿Prefieres que te la deje publicada?

En el [Plan de automatización](https://www.gabrielneuman.com/plan-de-automatizacion/?utm_source=kit&utm_medium=tu-pagina) (90 minutos, 104 USD con IVA) la dejamos en vivo con tu dominio, tu agenda y tus agentes conectados.

# Cómo se arma, para el agente

El dueño te pidió armar su cerebro de marketing. Hazlo tú. Habla corto y sencillo. Nunca lo mandes a descargar ni a abrir archivos. Ve en este orden y termina un paso antes de empezar el siguiente.

Antes de empezar, dile en una línea: “Te van a salir unos avisos de Permitir. Cada uno debería ser para crear archivos en esta carpeta.”

## 1. Pon la carpeta
- Si te dieron la liga del zip, descárgala (https://www.gabrielneuman.com/downloads/cerebro-de-marketing.zip) y descomprímela. Pasa el contenido de `cerebro-de-marketing/` a la carpeta donde estás, si está vacía. Si no está vacía, usa una carpeta nueva llamada `cerebro-de-marketing` junto a ella. Si ya hay un cerebro ahí, para y pregunta antes de tocarlo.
- Corre `python3 --version`. El juez lo necesita. Si no está, dilo en una línea y ayúdale a instalarlo (en Mac, `xcode-select --install`; en Windows, Python desde la tienda de Microsoft).
- Lee `AGENTS.md`. Desde aquí, esas son las reglas.

## 2. Lee su sitio
- Lee las páginas principales, no solo la de inicio. Si no te dio su sitio, pídeselo.
- Dile en pocas líneas qué vende, a quién y por qué lo escogen. Luego, sin rodeos, qué busca un comprador y no encuentra (precios, casos, cómo contratar, a quién llamar). Eso es lo primero que hay que arreglar, antes de conectar nada.
- Llena `negocio/`. Lo que no se sepa: “no se sabe todavía”.

## 3. Unas preguntas y una meta
- Pregunta lo que el sitio no dice, una pregunta a la vez, cinco como máximo: qué deja más dinero, qué dicen los clientes con sus palabras, qué nunca se debe decir o prometer, qué ya probaron y cómo les fue.
- Luego pide una meta, con número y fecha. “Más clientes” todavía no es meta; “30 citas al mes para el 31 de marzo” sí. Va a `metas.csv`. Si no sabe dónde está hoy, el paso 4 lo saca.

## 4. Conecta una herramienta
- La que tiene el número de su meta (ver `rutinas/conectar.md`).
- Solo permiso para leer. Nunca necesita enviar ni cambiar nada.
- Trae ese número de cada día del último año y guárdalo en `numeros/diario.csv`.
- Léele un número y pregúntale si es igual al que ve en su herramienta.

## 5. Contesta la primera pregunta de verdad
- Corre `python3 juez/juez.py --picos`: son los días que se salieron de lo normal. Pregúntale qué hizo ese día o el anterior. Si no sabe, se anota que no se sabe.
- Contesta “¿qué hacemos ahora? Escoge una y dime por qué” con los pasos de `AGENTS.md`.
- Cuando diga que sí, escríbelo en `pruebas.csv` antes de hacerlo.

## 6. Cada lunes
- Ofrece correr `rutinas/lunes.md` cada lunes a las 8 con las tareas programadas de su app.
- Dile dos cosas: la computadora tiene que estar prendida y con la app abierta, y conviene correrla una vez ahora y permitir lo que pida, para que el lunes no se quede esperando.

## Después, cuando pida más
- Más herramientas: una a la vez, solo lectura, y di cuánto cuesta antes de que se registre en algo.
- Un equipo: pregunta primero. Luego sube la carpeta a un repositorio **privado** de GitHub y cada quien trabaja sobre esa copia.
- Una base de datos con su propio conector: `CRECER.md`. Nadie la necesita el primer mes.

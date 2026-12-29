# El cerebro de marketing

Si le preguntas a la IA cómo conseguir más clientes, te da la misma respuesta que a todos: cien ideas que suenan bien. No sabe qué vendes, qué ya probaste ni qué te funcionó.

Esta carpeta se lo dice. Tiene tu meta, todo lo que has probado y lo que sí funcionó. Antes de escribir tu siguiente correo, post o anuncio, la IA la lee y empieza desde ahí. Y cuando algo sale, lo apunta sola, y unas semanas después un juez (un programa chico, no la IA) dice si de verdad funcionó.

Gabriel Neuman

## Qué necesitas

- Claude (la app de escritorio, en Code o Cowork) o Codex en la app de ChatGPT, en un plan de pago.
- Tu sitio web y una meta con número y fecha.
- 20 minutos. No vas a programar nada, y no necesitas un año de notas: empieza vacía.

## Cómo se arma

1. Crea una carpeta vacía en tu computadora y ábrela en Claude (Code o Cowork) o en Codex.
2. Escribe esto, con tu sitio:

   > Arma mi cerebro de marketing con esta carpeta: https://www.gabrielneuman.com/downloads/cerebro-de-marketing.zip Mi sitio es [tu sitio].

   Si ya descomprimiste la carpeta, ábrela y escribe solo: “Arma mi cerebro de marketing. Mi sitio es [tu sitio].”
3. Lee tu sitio y te dice lo que un comprador busca y no encuentra. Luego te hace unas preguntas y te pide una meta.
4. Conecta una herramienta: la que tiene el número de tu meta (tu calendario si quieres citas, tu herramienta de correo si quieres suscriptores). Solo lectura.
5. Pregúntale: “¿Qué hacemos ahora? Escoge una y dime por qué.”

## Las cinco piezas

| Pieza | Qué es | Dónde vive |
|---|---|---|
| **Lo que es verdad** | Qué vendes, a quién, cuánto cuesta, cómo hablas y las palabras de tus clientes | `negocio/` |
| **La memoria** | Lo que probaste, por qué y qué dio | `pruebas.csv` y `aprendido.md` |
| **La meta** | Un número y una fecha | `metas.csv` |
| **El juez** | Un programa que decide qué funcionó, para que la IA nunca califique su propio trabajo | `juez/juez.py` |
| **Los números** | Cómo los trae la IA sola | `rutinas/conectar.md` y `numeros/` |

## Cómo funciona

1. **Lee la carpeta primero.** Tu meta, tu negocio, lo que dicen tus clientes, lo que probaste y lo que funcionó.
2. **Hace la pieza.** Otro agente la lee en frío y busca por qué no debería salir.
3. **Tú dices que sí.** Nada se envía, publica ni paga sin tu sí.
4. **Lo apunta.** Qué salió, por qué y qué número debería mover. Antes de saber el resultado.
5. **El juez revisa.** Compara lo que dio con todos los periodos normales que tuviste antes. Si casi ninguno llegó ahí, se ve real. Si varios llegaron, todavía no se sabe.
6. **Se vuelve regla.** Una vez es “repetir para confirmar”. Dos veces, en fechas distintas, es regla de la casa.

## Lo de todos los días

Pide lo que necesites, como siempre:

- Escríbeme un correo corto para mi lista sobre el servicio nuevo.
- ¿Qué posts me trajeron clientes? Escríbeme tres más así.
- ¿Qué busca la gente en Google que no tiene página en mi sitio?
- ¿Qué sale esta semana y por qué?
- ¿Qué hacemos ahora? Escoge una y dime por qué.

No tienes que pedirle que apunte nada ni recordarle qué funcionó.

## Cada lunes

Pídele: “Cada lunes a las 8, revisa mis números, dime qué funcionó y qué sigue.” Cada lunes te deja una página en `semanas/`: lo único que hay que hacer esa semana, tus metas y cuánto falta, lo que dijo el juez, lo que no sabe (y lo dice: “no sé por qué”), lo que espera tu sí y lo que se rompió.

## Lo que el juez puede y no puede

- Compara lo que dio una prueba contra todos los periodos del mismo largo del último año. Para una prueba de 14 días necesita unos cuatro meses de números antes.
- Probado con números inventados: cuando no pasó nada, dijo “dio más” alrededor de 1 de cada 100 veces. Por eso una regla tiene que funcionar dos veces.
- Se le escapan los cambios chicos: un salto de 60% lo ve casi siempre; uno de 30%, más o menos 7 de cada 10 veces. Puedes correr esa prueba tú: `python3 juez/juez.py --prueba`.
- No sabe de quincenas, puentes, el Buen Fin ni noticias. Te pregunta qué más pasó esos días.
- Los números malos lo engañan. Un día que falta se queda en blanco; si se vuelve cero, las respuestas salen mal.

Solo necesita Python 3.

## Con tu equipo

Pídele a tu IA que suba la carpeta a un repositorio privado de GitHub. Cada quien trabaja sobre esa copia, y todas sus IA leen y escriben el mismo cerebro, con el nombre de quien hizo cada cambio. Cuando la carpeta ya no alcance, `CRECER.md` dice cómo volverla una base de datos con su propio conector.

## Fuera de la carpeta

Contraseñas, llaves, y nombres, teléfonos o correos de tus clientes.

## ¿Y lo demás de tu negocio?

Esta carpeta es solo marketing. Si quieres que la IA también sepa tus precios, cómo cotizas y cómo das seguimiento, eso es El cerebro de tu negocio: https://www.gabrielneuman.com/cerebro-de-tu-negocio/ (ya trae esta misma carpeta adentro).

Si quieres saber qué automatizar primero en tu empresa, haz el diagnóstico (3 minutos, gratis): https://www.gabrielneuman.com/diagnostico/

Licencia MIT: úsala, cámbiala y vende lo que hagas con ella.

# Cuando la carpeta ya no alcanza

Para la mayoría de los negocios la carpeta basta, a veces por años. Ofrece esto solo si pasa algo de esto:

- Varias personas o agentes escriben todos los días y se pisan.
- Quieren que los números lleguen aunque todas las computadoras estén apagadas.
- Quieren usar el cerebro desde una IA que no abre archivos, como el chat del celular.
- `numeros/` ya pesa tanto que tarda en leerse.

Es el mismo cerebro en tres capas. Se arma una a la vez y se enseña funcionando antes de la siguiente.

## 1. La memoria: una base de datos
Empieza con algo chico (SQLite es un solo archivo). Pasa cada archivo a su tabla y deja la carpeta hasta que los números cuadren: lecturas (de `numeros/`, guardando el valor viejo si una herramienta lo cambia), pruebas, ideas, metas, veredictos (con la versión del juez) y lecciones. Agrega una tabla de corridas: cada vez que se leyó una fuente y si funcionó. Si falló, se apunta la falla y ningún número.

## 2. Las rutinas: programas con horario
En un servidor que siempre está prendido (o en tu herramienta de automatizaciones):
- **Cada mañana:** trae los números, corre el juez en cada prueba que ya cumplió y actualiza lo aprendido.
- **Cada semana:** escribe la página del lunes y mándala a donde el dueño sí lee (correo o Slack).
El juez sigue siendo código y lleva número de versión. Pruébalo con días donde no pasó nada: si dice “dio más” en más de 5 de cada 100, es muy fácil de convencer. Una lección sube de nivel por código, no porque un agente lo diga.

## 3. El enchufe: un servidor MCP
MCP es como una app de IA se conecta a una herramienta. Pocas funciones, con nombres claros: qué está funcionando (lo primero que llama cualquier IA), los números detrás de un renglón, apuntar lo que salió, proponer o aprobar una prueba y manejar las ideas. Cada persona con su propia llave, para que su nombre quede en lo que agrega y se pueda apagar una sola. Solo la llave del dueño aprueba pruebas. Si llevas el marketing de clientes, una base por cliente; nunca se mezclan.

## Antes de cambiarte
Corre la carpeta y la base juntas dos semanas, con las mismas preguntas y las mismas respuestas. Respalda la base todos los días en otro lugar y prueba una vez que el respaldo abre. Di cuánto cuesta el servidor al mes antes de contratarlo.

Así opera Gabriel Neuman su empresa: su carpeta está abierta en https://www.gabrielneuman.com/cerebro/ y su conector MCP en https://www.gabrielneuman.com/mcp/

# Dossier del caso (§12)

Parte de la skill fiel. Los números (§) son las secciones de SKILL.md.

**Qué es.** Material de trabajo para escribir el caso: hechos, fechas, decisiones, citas e imágenes. No es la historia. Es un registro de Memoria, fechado y que no se reescribe; no es un componente nuevo. Sirve de fuente para cualquier narración del proyecto: el caso del portafolio, un artículo para una revista, un sitio de «detrás de escena», una charla, o un caso para diseñadores, reclutadores, clientes potenciales o público general. Por eso registra hechos y no una versión de la historia: cada salida elige qué contar, para quién y con qué tono, y respeta la visibilidad. El formato viene del dossier del Product Design Strategic Journal.

**Cuándo.** Al cerrar cada iteración (una sesión con trabajo significativo, una versión o una entrega), propón las entradas nuevas y escríbelas cuando yo las apruebe. Mientras tanto esperan en una línea «revisar» de «Por resolver», con cada entrada numerada; si son más de tres, el texto completo va en un archivo que esa línea cita. Una sesión corta deja pocas líneas: no rellenes. El handoff sirve a la próxima sesión y el dossier, a la historia: uno no sustituye al otro.

**Secciones**, en este orden:
1. **Encabezado**: fecha de actualización y hasta qué acto llega, de qué documento continúa, desde qué número siguen las decisiones, los errores y el cuestionario, y la visibilidad por defecto. Horas en la zona horaria que fijan las instrucciones generales.
2. **Cronología** por actos: «Acto N · título (fecha, horas)», un párrafo y, en sesiones largas, una tabla Hora | Hito. Cada fecha es «cierta» (con marca de hora o archivo) o «inferida», y lleva su fuente.
3. **Hilos transversales**: lo que cambia entre versiones, contado como «Hasta la vX… Desde la vY…». Hay dos fijos: **Cómo se trabajó con IA** (qué hizo la IA, qué hice yo, dónde la corregí o la descarté, y con qué herramienta y modelo, según la bitácora de modelos, §14) y **La IA dentro del producto** (qué hace en la experiencia y qué se decidió sobre ella), si el producto la tiene.
4. **Registro de decisiones**, agrupado por tema y con numeración continua. Cada entrada dice qué se decidió, qué lo provocó, la alternativa descartada y por qué, con la cita textual cuando exista, y su fuente. Marca «(sin preguntar)» lo que decidió Claude, di qué decisión anterior cambia y cita su ID de la bitácora (DEC-xx) si existe.
5. **Errores y correcciones**: tabla con #, fecha, qué pasó, quién lo detectó, corrección y qué cambió después, más los patrones que se repiten.
6. **Citas** textuales, con fecha y fuente: las mías, para que el caso tenga mi voz, y las del asistente que explican una decisión.
7. **Evolución visual**: índice de imágenes (archivo, qué muestra, fecha, versión), pares antes/después sugeridos y lo que no existe como imagen, para capturarlo a tiempo. Las capturas nunca se sobrescriben: cada archivo lleva fecha y versión en su nombre.
8. **Uso e impacto**: quién lo usa, qué produjo, qué dejó de medirse por decisión y qué falta. Cada cifra lleva su fecha de verificación y su estatus.
9. **Notas técnicas**, si hubo construcción: forma, arquitectura, datos, pruebas y límites.
10. **Cuestionario · lo que solo tú sabes**: preguntas sobre motivos, reacciones, resultados, qué no publicar y para quién o dónde podría contarse. Cada pregunta va en su línea, con un número que no se repite en el proyecto: «- **p12.** pregunta». El tablero me las muestra para que las responda, y mis respuestas llegan a ANSWERS.md con ese número. Mis respuestas se integran a las demás secciones; al integrar una, marca su pregunta con «**Respondida** (fecha)» al final de la línea, y el tablero deja de mostrarla.

**Visibilidad.** La dice la cabecera. Con «confidencial hasta que lo apruebe…», nada se publica sin esa aprobación; con «publicable salvo lo marcado», todo se puede publicar salvo lo que lleve marca. Si la cabecera no lo dice, trátalo como confidencial y pregúntame. Marca solo lo que se aparta de la regla: «[público]», «[solo caso completo]» o «[confidencial]». En un proyecto propio que nació con un cliente, el material del cliente es confidencial hasta que el cliente apruebe publicarlo.

**Dónde vive.** En la carpeta de documentos del proyecto o en un Claude Doc, donde el proyecto que escriba la historia (el del sitio u otro) pueda leerlo; nunca solo en la memoria ni en un chat. Nombres: CASE-DOSSIER.md y, para cada addendum, CASE-DOSSIER-addendum-N.md, con «desde el [fecha]» en su encabezado; en un Claude Doc, «[Proyecto] · CASE-DOSSIER (fecha)».

**Addenda.** Cuando el documento crezca demasiado (más de unos 100 KB), abre un addendum que continúe la numeración. El anterior queda como foto: no se reescribe.

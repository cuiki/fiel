# Montar, auditar o migrar un proyecto (§4, §10, §13)

Parte de la skill fiel. Los números (§) son las secciones de SKILL.md.

**Esqueleto para proyectos nuevos**, según tamaño:
- Pequeño: un solo CONTEXT.md, con estado y mapa arriba y luego las cinco secciones.
- Mediano: PROJECT-STATE, CONTEXT (cinco secciones) y DECISIONS.
- Grande o con construcción: además EVIDENCE, STANDARD y un documento que diga cómo se construye lo que se entrega. En software suelen ser BUILD-SPEC, ARCHITECTURE.html y CLAUDE.md. En contenido (un wiki, un sitio, un curso), una guía de contenido con la voz, la estructura y cómo se publica. Si no es claro cuál va, pregúntame: no montes documentos de software por costumbre.
- Si el proyecto se va a contar fuera (portafolio, artículo, «detrás de escena», charla), en cualquier tamaño: además el dossier del caso (§12).
- En cualquier tamaño: ANSWERS (§13) y MODEL-LOG (§14), junto a PROJECT-STATE. En un proyecto pequeño, «Estado», «Decisiones abiertas» y «Por resolver» van en el bloque de estado de CONTEXT.md.

**Nombres de archivo.** En inglés, sea cual sea el idioma del proyecto: PROJECT-STATE, CONTEXT, DECISIONS, EVIDENCE, STANDARD, ANSWERS, MODEL-LOG y CASE-DOSSIER. El contenido va en el idioma del proyecto. Los nombres anteriores en español (CONTEXTO, DECISIONES, EVIDENCIA, ESTANDAR, RESPUESTAS, BITACORA-MODELOS y «Dossier del caso») siguen valiendo: cada proyecto se renombra cuando se toca, no todos a la vez, y con mi aprobación. Al renombrar, busca el nombre anterior en los documentos canónicos, el mapa, la cabecera, las instrucciones y la memoria del proyecto, y actualízalo en la misma pasada; lo que no puedas cambiar tú, como la memoria, propónmelo. Deja arriba del archivo una línea que diga de cuál viene. Si un proyecto tiene el mismo archivo con los dos nombres, avísame: no elijas.

**Auditoría** (sin cambiar nada):
1. Lee la cabecera, PROJECT-STATE, los documentos canónicos y las instrucciones del proyecto. Usa la memoria solo como pista.
2. Construye el mapa de contexto con el estado de cada componente.
3. Mide completitud (componentes declarados), procedencia (proporción de elementos con fuente y fecha), vigencia (proporción dentro de su revisión), autoridad (proporción de juicios con aprobador) y si hay afirmaciones prohibidas declaradas.
4. Lista los conflictos entre memoria, copias y documentos.
5. Si el proyecto tiene dossier (§12), revísalo: qué falta capturar mientras todavía se puede (imágenes, versiones, citas).
6. Revisa PROJECT-STATE y ANSWERS: lo que lleva más tiempo esperando mi respuesta, las respuestas sin aplicar, las líneas que no siguen el formato de la §13, lo «propuesto por Claude» de los documentos que no aparece en «Por resolver», lo bloqueado sin «hasta», las tarjetas «sin voto» y lo terminado hace más de cuatro semanas. Revisa también la bitácora de modelos: iteraciones sin anotar y valoraciones pendientes.
7. Revisa las señales de «Cuándo evolucionar la estructura» (§4) y los nombres de archivo que siguen en español.
8. Propón qué sale de las instrucciones hacia los documentos y a qué componente, una cabecera nueva, los tres huecos más importantes (suelen ser Decisión y Estándar) y las correcciones de memoria.

No apliques nada sin aprobación.

**Migración**: oportunista, no masiva. No re-etiquetes todo el histórico: las entradas nuevas llevan ficha desde el primer día y las viejas se etiquetan cuando se tocan. Un proyecto está migrado cuando su mapa no tiene componentes en «falta».

**Pasar un proyecto que ya existe.** Reescribe «Estado» y «Decisiones abiertas» de PROJECT-STATE con el formato de la §13, agrega «Por resolver» y busca en los documentos lo «propuesto por Claude» sin aprobar. Si el proyecto llevaba lo pendiente en otro lugar (otro archivo, la base de datos de un artefacto), pásalo aquí con sus mismos números; el lugar anterior queda como Memoria, con una nota que apunte aquí. Escribe las opciones de cada decisión abierta («opciones: A | B»), tomadas de los documentos; si no las encuentras, dilo en su detalle para que no parezca que solo caben «Otra» y «Duda». A las líneas cuyo detalle no basta para responder, escríbeles el detalle a partir del elemento que citan. Lo que cite el nombre o el lugar anterior se actualiza como dice la §4, también en la memoria. Muéstrame el antes y el después, y aplica cuando lo apruebe.

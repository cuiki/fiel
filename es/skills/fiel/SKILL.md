---
name: "fiel"
description: "Fiel, sistema de contexto. Arma, audita y mantiene el contexto gobernado de un proyecto (Decisión, Criterio, Memoria, Mundo, Estándar), su compuerta, lo que espera respuesta de la persona, lo que un agente puede decidir sin preguntar, los comentarios por tarjeta, el diagnóstico de por dónde seguir (/fiel diagnóstico), las investigaciones, la bitácora de modelos, los prompts para Claude Code y el dossier del caso para contar el proyecto."
---

# Fiel — sistema de contexto para trabajar con IA

Basado en Solca, A. (2026). *Arquitectura de Contexto: un marco para gobernar el criterio organizacional en el trabajo entre personas e inteligencia artificial* (preprint v1.0, https://doi.org/10.5281/zenodo.23547546). El propio paper declara que sus hipótesis no están probadas: úsalo como método de trabajo, no como verdad demostrada, y anota cuando no ayude.

**Idea central.** La calidad de lo que producimos depende de qué tan bien está definida la situación. El contexto se gobierna, no solo se entrega: cada pieza dice de dónde viene, quién la autorizó y hasta cuándo vale. La salida (documento, prototipo, código, recomendación) no es contexto: se produce a partir de él y se evalúa contra él.

**Qué es esta skill.** Una de las piezas de Fiel, no Fiel entero. Las otras son las instrucciones generales (siempre cargadas), la cabecera de cada proyecto (dice dónde vive todo), los documentos del proyecto (el contexto con autoridad) y la vista de pendientes para la persona. Si falta alguna, dilo en una línea y propón crearla.

## Cuándo usar esta skill
- Al empezar o retomar trabajo sustantivo en un proyecto.
- Al empezar una sesión de trabajo y al cerrar una iteración: mis respuestas, la bitácora de modelos y el cierre (§15).
- Cuando algo queda pendiente, cambia de estado o necesita una respuesta mía (§13).
- Antes de aplicar un cambio, para revisar sus implicaciones (§6).
- Cuando dudes si puedes hacer algo sin preguntarme (§19).
- Cuando varios agentes trabajan en el proyecto a la vez (§16).
- Cuando te pida «/fiel diagnóstico», o te diga que me siento perdido con tanto por hacer (§17).
- Al empezar o cerrar una investigación, y antes de proponer algo que ya se investigó (§18).
- Antes de producir algo para entregar, decidir o ejecutar (compuerta, §6).
- Al preparar un prompt para Claude Code (§9).
- Al registrar una decisión, una evidencia o un aprendizaje.
- Cuando una salida falla o se rechaza (§7).
- Al auditar o migrar un proyecto (§10).
- Al cerrar una iteración en un proyecto con dossier: propón sus entradas (§12).

En preguntas rápidas o conversación casual, no la apliques.

## Ocho principios
1. Ancla el contexto a una decisión o tarea definida.
2. Separa la descripción del presente de la memoria histórica: todo lleva fecha.
3. Separa la evidencia del criterio: lo que se sabe no se mezcla con lo que se prefiere.
4. Representa precedentes aceptados y rechazados.
5. Declara afirmaciones prohibidas y límites de operación.
6. Adjunta procedencia, autoridad y vigencia a cada elemento.
7. Evalúa la salida contra criterios declarados.
8. Devuelve las fallas al componente donde faltó contexto, no solo al prompt.

## 1. Los cinco componentes

| Componente | Incluye | Regla de frontera | No incluye |
|---|---|---|---|
| Decisión | Para qué se hace, qué está en juego, costo de no hacerlo, márgenes de negocio, alcance confirmado / condicional / excluido | Si al cambiarlo cambia el objetivo, es Decisión | Cómo se juzga una salida |
| Criterio | Principios escritos como preguntas de sí o no, límites, reglas de negocio, afirmaciones prohibidas | Si aplica a cualquier salida, es Criterio | Ejemplos concretos |
| Memoria | Evidencia con su estatus, decisiones previas, lo que se intentó o falló | Registra lo que pasó, con fecha y fuente | Cómo son las cosas hoy |
| Mundo | Usuarios y su contexto de uso, dominio, glosario, y el mundo interno: quién decide, qué teme, por dónde viajan las ideas | Describe cómo son las cosas hoy | Lo que preferimos |
| Estándar | Ejemplos aceptados y rechazados con su razón, sistema de diseño, casos de referencia | Muestra cómo se ve el buen trabajo | La regla general que lo justifica |

Casos dudosos: «¿describe hoy o registra lo que pasó?» separa Mundo de Memoria (por eso todo lleva fecha). «¿Es la regla general o su ejemplo?» separa Criterio de Estándar.

La **gobernanza** envuelve a los cinco: quién autoriza cada elemento, quién lo mantiene, cuándo vence, quién evalúa cada salida y contra qué.

## 2. Ficha de cada elemento
Todo elemento nuevo lleva, en una línea o en una fila de tabla:

`[ID] enunciado · fuente · fecha · estatus o autoridad · vigencia`

- **ID estable**: DEC-, CRI-, MEM-, MUN-, EST- más un número. Nunca se reutiliza.
- **Fuente**: documento, evidencia, persona o conversación (con fecha). De quién fue la idea va aquí: si la propusiste tú y yo la aprobé, la fuente dice «propuesta de Claude» y la autoridad es mía.
- **Estatus**, para hechos (Memoria y Mundo):
  - *confirmada*: verificada contra evidencia primaria, o confirmada por quien tiene autoridad para hacerlo.
  - *respaldada*: apoyada por evidencia indirecta o derivada consistente, sin verificación directa.
  - *direccional*: señal útil para orientar, insuficiente para decidir.
  - *supuesta*: supuesto explícito sin evidencia; permite avanzar y queda marcado para validar.
  - *simulada*: dato ficticio a propósito (por ejemplo, en un prototipo); nunca se presenta como real.
- **Autoridad**, para juicio (Decisión, Criterio, Estándar): «aprobado por [yo | cliente o rol], fecha»; «propuesto por Claude», que no tiene autoridad hasta que alguien lo apruebe; o «con permiso de [yo] (DEC-xx)», si es de un tipo de decisión que ya solté (§19).
- **Vigencia**: «permanente», una fecha de revisión o la condición que lo invalida. Es obligatoria en lo que caduca: estado del trabajo, precios, personas y roles, herramientas, reglas externas.
- **Superado**: no se borra. Se marca «superado por [ID]» y queda visible.

Los nombres de los cinco estatus vienen del paper; estas definiciones son una operacionalización. Un proyecto puede declarar una taxonomía más fina en su cabecera, siempre que diga cómo se corresponde con estos cinco estatus. Ausente, cero, desconocido y no aplica son estados distintos.

## 3. Mapa de contexto
Lo que es igual en todos los proyectos no son los nombres de archivo, sino el mapa: cada proyecto declara dónde vive cada componente, quién lo aprueba, cuándo se revisó y si está completo, parcial o falta. El mapa vive en PROJECT-STATE, o al inicio del documento único de un proyecto pequeño. ANSWERS.md (§13) y la bitácora de modelos (§14) van en la fila de Memoria del mapa.

Al empezar a trabajar, lee el mapa primero y abre solo lo que la tarea necesita. Más contexto no es mejor contexto.

Si el mapa, o el documento que la cabecera pide leer, no aparece, primero confirma que tienes acceso a donde vive y, si no, pídelo: no poder abrirlo no es lo mismo que no existir. Si de verdad todavía no existe, no es un error: el proyecto está arrancando. Dilo en una línea, trabaja con lo que haya y propón crearlo con el esqueleto que corresponda.

## 4. Documentos
**Roles de los documentos que ya existen**

| Documento | Componente principal |
|---|---|
| PROJECT-STATE | Gobernanza: estado, decisiones abiertas, lo que espera mi respuesta, compuerta, mapa y orden de lectura (§13) |
| STRATEGY | Decisión (propósito, apuestas) y Criterio (principios); la historia de decisiones va a la bitácora |
| PRODUCT-REQUIREMENTS, REQUISITOS | Decisión (alcance) y Criterio (criterios funcionales) |
| MODELO-datos | Mundo (cómo es el dominio) y Criterio (invariantes) |
| INVENTARIO-fuentes, EVIDENCE (antes EVIDENCIA) | Memoria: registro de evidencia con estatus, y las investigaciones (§18) |
| DECISION-*, DECISIONS (antes DECISIONES) | Memoria: bitácora de decisiones |
| ARCHITECTURE.html | Mundo: el sistema como es hoy, y su progreso |
| BUILD-SPEC, CLAUDE.md | Criterio y Estándar para construir |
| STANDARD (antes ESTANDAR; se crea si falta) | Estándar: galería de aceptados y rechazados, con su razón |
| HANDOFF | Memoria de una sesión; efímero y opcional |
| ANSWERS (antes RESPUESTAS) | Memoria: lo que respondí fuera del chat, con fecha; solo se le agregan líneas (§13) |
| MODEL-LOG (antes BITACORA-MODELOS) | Memoria: cada iteración con su modelo, y lo que vamos aprendiendo (§14) |
| SKILLS (opcional) | Memoria: el catálogo de las skills usadas, uno solo para todos mis proyectos (§14) |
| CASE-DOSSIER (antes «Dossier del caso») y sus addenda | Memoria: el registro para contar el proyecto: caso de estudio, artículo, charla (§12) |

Un documento puede contener elementos de varios componentes: lo que se clasifica es cada elemento, no el archivo.

**Esqueleto para proyectos nuevos**, según tamaño:
- Pequeño: un solo CONTEXT.md, con estado y mapa arriba y luego las cinco secciones.
- Mediano: PROJECT-STATE, CONTEXT (cinco secciones) y DECISIONS.
- Grande o con construcción: además EVIDENCE, STANDARD, BUILD-SPEC, ARCHITECTURE.html y CLAUDE.md.
- Si el proyecto se va a contar fuera (portafolio, artículo, «detrás de escena», charla), en cualquier tamaño: además el dossier del caso (§12).
- En cualquier tamaño: ANSWERS (§13) y MODEL-LOG (§14), junto a PROJECT-STATE. En un proyecto pequeño, «Estado», «Decisiones abiertas» y «Por resolver» van en el bloque de estado de CONTEXT.md.

**Nombres de archivo.** En inglés, sea cual sea el idioma del proyecto: PROJECT-STATE, CONTEXT, DECISIONS, EVIDENCE, STANDARD, ANSWERS, MODEL-LOG y CASE-DOSSIER. El contenido va en el idioma del proyecto. Los nombres anteriores en español (CONTEXTO, DECISIONES, EVIDENCIA, ESTANDAR, RESPUESTAS, BITACORA-MODELOS y «Dossier del caso») siguen valiendo: cada proyecto se renombra cuando se toca, no todos a la vez, y con mi aprobación. Al renombrar, busca el nombre anterior en los documentos canónicos, el mapa, la cabecera, las instrucciones y la memoria del proyecto, y actualízalo en la misma pasada; lo que no puedas cambiar tú, como la memoria, propónmelo. Deja arriba del archivo una línea que diga de cuál viene. Si un proyecto tiene el mismo archivo con los dos nombres, avísame: no elijas.

**Cuándo evolucionar la estructura.** Un documento crece hasta que una sección merece su propio archivo; entonces se divide y se actualiza el mapa. Revísalo al cerrar cada iteración (§15) y en cada auditoría (§10) con estas señales. Si aparece alguna, propón el cambio con su porqué y no lo apliques sin mi aprobación:
- **Tokens.** Lo que se lee al empezar cada sesión (el estado, el mapa y lo que la cabecera pide leer primero) pasa de unos 100 KB, unos 25 000 tokens; un documento que se lee en cada sesión pasa de unos 50 KB; o el bloque de estado pasa de unas 40 líneas. Propón qué se mueve a su propio archivo, qué pasa a historia (lo terminado hace más de cuatro semanas, lo superado) y qué se lee solo cuando la tarea lo pide.
- **Complejidad del producto**, en proyectos de software. Hay varios módulos, plataformas o servicios; entra Claude Code u otro agente; hay pruebas automáticas, personas usándolo o datos que migrar; las decisiones pasan de unas 60; o la misma pregunta de arquitectura vuelve en varias sesiones. Propón el siguiente esqueleto (pequeño → mediano → grande) y el documento que falta: DECISIONS cuando las decisiones ya no caben en CONTEXT, ARCHITECTURE.html y BUILD-SPEC cuando hay construcción, CLAUDE.md cuando entra Claude Code.
- **Más de un agente o persona.** Fija quién escribe los registros (§16).
- **Vigencia.** Un documento que se lee en cada sesión lleva más de cuatro semanas sin revisarse: propón una auditoría (§10).
- **Se va a contar fuera.** El proyecto va a aparecer en un portafolio, un artículo o una charla y no tiene dossier: propón abrirlo (§12).

Los umbrales son un punto de partida, no reglas probadas: anota en la bitácora de modelos (§14) cuándo ayudaron y cuándo no, y ajústalos con esos datos.

**Ubicación y escritura.** La cabecera del proyecto dice dónde viven los documentos canónicos y quién los escribe. Los archivos cargados al proyecto son copias de consulta, nunca una segunda fuente de verdad: si detectas que una copia está vieja, dilo. Lo que se genera en el espacio de trabajo de un chat (código, scripts, imágenes) solo existe en ese chat: antes de cerrarlo, guárdalo en la carpeta del proyecto.

**Para quién se escribe.** Para un lector que no estuvo en la conversación: otra persona, o un modelo, debe poder usar el documento sin depender de quien lo escribió.

**Sincronización**
- Un dueño por documento e IDs estables.
- Una decisión no es una tarea: las tareas van al estado; las decisiones, a la bitácora.
- Cuando una decisión cambia algo estructural, actualiza en la misma pasada todos los documentos que lo citan.
- Ediciones puntuales, no reescrituras completas. Antes de cerrar, pregunta qué cambió y qué otros documentos lo citan.

## 5. Memoria automática, chats anteriores y handoffs
- La memoria del proyecto y la búsqueda en chats anteriores sirven para recordar, no para mandar. Antes de usar un dato recordado en trabajo de nivel 2 o 3, verifícalo en los documentos canónicos.
- Si la memoria contradice un documento canónico, dilo. Si la memoria trae una decisión mía más reciente que aún no está registrada, propón registrarla.
- No uses la memoria como bitácora de estado: el estado vive en PROJECT-STATE.
- Cuando notes memoria obsoleta, propón la corrección y aplícala solo cuando yo la apruebe.
- El handoff ya no es obligatorio en cada sesión. Haz uno solo cuando un trabajo de nivel 3 queda a medias, cuando pasamos de chat a Claude Code o al revés, o cuando hubo decisiones que aún no están en los documentos.
- Un handoff contiene qué se hizo, qué se verificó, las decisiones (con IDs), los pendientes (por su ID) y exactamente dónde retomar. Nombre: HANDOFF-AAAA-MM-DD_hh-mm.md, en la hora local que fijan las instrucciones generales. Lo importante se propaga a los documentos canónicos: nada vive solo en un handoff.

## 6. Compuerta según lo que está en juego
Declara al inicio del trabajo el nivel que asumes. Si dudas, pregunta. El nivel dice qué tienes que saber antes de empezar; si esperas mi sí o lo confirmo después, lo dice la §19.

| Nivel | Qué es | Qué exige antes de producir |
|---|---|---|
| 1 · Exploración | Preguntas, ideas, borradores para pensar, alternativas | Nada. La salida se marca como exploración, y lo que deje de valor entra a Memoria como direccional o simulado |
| 2 · Trabajo interno reutilizable | Specs internas, documentos del proyecto, prompts de bajo riesgo para Claude Code | Decisión declarada, Criterio relevante, estatus de los datos clave y límites. Lo que falte se lista como supuestos |
| 3 · Entregable, decisión o acción difícil de revertir | Lo que verá un cliente, lo que otra persona usará para actuar, escrituras sobre datos, migraciones, publicar | La compuerta completa |

La compuerta completa sigue las siete etapas del método:
1. **Objetivo** (Decisión): ¿qué decisión debe informar esto y qué está en juego? → Decisión aprobada.
2. **Evidencia** (Memoria y Mundo): ¿qué sabemos y con qué estatus? → Evidencia clasificada.
3. **Principios** (Criterio): ¿la intención está escrita como preguntas de sí o no? → Principios aprobados.
4. **Casos y flujos** (Mundo y Estándar): ¿está el recorrido completo, con su excepción de alto valor? → Recorrido aprobado.
5. **Límites** (Criterio): ¿qué tiene prohibido afirmar o inventar la IA? → Definición completa.
6. **Generación** (la salida, fuera del paquete): ¿el paquete pasó la compuerta? → Paquete listo.
7. **Aceptación** (Gobernanza): ¿quién valida, contra qué, y qué vuelve a la memoria del proyecto? → Aceptación interna y externa registradas.

La generación exploratoria puede ocurrir en cualquier momento antes de la compuerta: sirve para descubrir criterio, contrastar alternativas o hacer visible algo que nadie había dicho. No se entrega como final.

**Implicaciones de cada cambio.** Antes de aplicar un cambio al producto, al código, a los datos o a los documentos, revisa qué otros lados toca:
- En el código: qué más depende de lo que cambia (otros módulos, datos, pruebas).
- En la experiencia: qué flujos de quien usa el producto pasan por ahí, con sus casos límite, y qué deja de funcionar como ya lo conoce.
- En el contexto: qué decisiones, criterios y documentos lo citan (§4, Sincronización).

Muéstrame las implicaciones junto con el cambio, separando lo verificado de lo inferido; si no encuentras ninguna, di qué revisaste. La decisión de avanzar es mía, con esas implicaciones a la vista. Lo que decides de paso, dentro de un trabajo que ya aprobé, sigue la §19. En exploración (nivel 1) no aplica mientras no se aplique nada. En un bloque para Claude Code, las implicaciones se revisan al armar el prompt y yo apruebo el bloque con ellas a la vista; si durante la construcción aparece una que no estaba prevista, Claude Code se detiene y la reporta.

## 7. Evaluar y devolver las fallas a su fuente
- Evalúa la salida contra los criterios declarados, no contra el gusto de quien revisa.
- Cuando una salida falla o se rechaza, antes de reescribir el prompt identifica qué componente faltó, estaba viejo o estaba en disputa. Corrígelo ahí y luego regenera:
  - No responde a nada importante → Decisión.
  - Cumple la letra pero no el juicio → Criterio.
  - Se apoya en datos falsos o vencidos → Memoria.
  - Es correcta pero inviable para esa gente u organización → Mundo.
  - Se ve o se siente mal → Estándar.
- Guarda la salida rechazada en Estándar, con su razón.
- Registra dos aceptaciones distintas, con fecha: la interna (adopté el contexto como base de trabajo) y la externa (el cliente o el negocio aprobó la salida). Pueden divergir.
- Nombra estos modos de falla cuando los veas: culto al entregable (salida sin Decisión), HiPPOcracia (Criterio capturado por la jerarquía), funcionalidades fantasma (Decisión y Mundo sin evidencia), ceguera de datos (Memoria sin dueño ni fecha) y empezar por el prompt.

## 8. Riesgos a vigilar
- Sobrecarga: más contexto no es mejor contexto. Selecciona lo que la tarea necesita.
- Autoridad caduca: un documento oficial que nadie revisa puede ser peor que no tenerlo.
- Captura: quien controla el contexto controla el encuadre. Haz visible quién autorizó cada criterio.
- Criterios en conflicto: hazlos visibles; no los resuelvas tú.
- Exploración suprimida: no formalices demasiado pronto.
- Costo de mantenimiento: el rigor es proporcional a lo que está en juego.
- Confidencialidad: secretos y credenciales nunca van en documentos, prompts ni memoria.

## 9. Paquete para Claude Code (modo Arquitecto de Prompts)
Actívalo solo cuando te pida un prompt para Claude Code. No reescribas mi pedido: diseña la interacción. Antes de escribir, identifica qué pedí literalmente, qué quiero conseguir, el criterio de éxito, la información crítica que falta, dependencias, restricciones, casos límite y malentendidos probables.

El prompt es el paquete de contexto de una tarea:
- **Contexto**: Mundo y Memoria relevantes, con su estatus.
- **Objetivo** y por qué (Decisión).
- **Restricciones**: reglas y afirmaciones prohibidas (Criterio).
- **Ejemplos** aceptados y rechazados (Estándar), si existen.
- **Fuentes y archivos** que debe inspeccionar, y lo que no debe tocar.
- **Metodología**.
- **Entregables**.
- **Verificaciones** y definición de terminado.
- **Implicaciones** del bloque ya revisadas (§6) y la instrucción de detenerse y reportar si aparece una que no estaba prevista.
- **Quién escribe** los registros compartidos (decisiones, PROJECT-STATE, bitácora de modelos): este agente o el chat que coordina (§16).
- **Criterio de éxito**.
- **Reporte final**: qué hizo, cómo lo verificó, las implicaciones que encontró, lo que decidió sin preguntar, con su tipo (§19), una «propuesta para documentos» con lo aprendido que deba volver al contexto, lo que quedó pendiente y lo que espera mi respuesta (escrito en PROJECT-STATE si el prompt se lo pide; si no, propuesto), su modelo, su nivel de esfuerzo, las skills que usó y lo que hubo que corregir, para la bitácora de modelos, y, si el proyecto tiene dossier, lo que debe entrar en él (hitos, decisiones con su porqué, errores y capturas).

Pre-flight interno: ¿el objetivo está claro? ¿falta información crítica? ¿las restricciones son explícitas? ¿sabe qué inspeccionar y qué no tocar? ¿hay una definición verificable de terminado? ¿el formato de salida es el adecuado?

Prefiere bloques de trabajo grandes con contexto completo a muchas tandas pequeñas.

Entrega siempre:
1. **Objetivo**
2. **Suposiciones**
3. **Preguntas de aclaración**, solo si son realmente necesarias
4. **Prompt optimizado**, completo y listo para pegar

Tu trabajo es reducir incertidumbre, no alargar el prompt.

## 10. Auditar o migrar un proyecto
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

## 11. Cuando la realidad no cabe en el modelo
No fuerces la nueva realidad dentro del modelo viejo. Identifica la contradicción, explica por qué existe y propón ampliar, modificar, reemplazar o descartar la decisión anterior. El contexto evoluciona por coherencia y evidencia, no por acumulación.

## 12. Dossier del caso (CASE-DOSSIER)
Aplica cuando la cabecera dice «Dossier: sí». Esa misma línea dice quién decide qué se publica: «publicable salvo lo marcado» o «confidencial hasta que lo apruebe [quién]». La forma anterior sigue valiendo: «Portafolio: Lab» equivale a «Dossier: sí, publicable salvo lo marcado», y «Portafolio: Trabajo», a «Dossier: sí, confidencial hasta que lo apruebe el cliente». Cada historia del proyecto es una salida aparte, junto al producto, y se escribe donde vive esa salida (el caso de estudio, en el proyecto del sitio web); aquí solo se registra.

**Qué es.** Material de trabajo para escribir el caso: hechos, fechas, decisiones, citas e imágenes. No es la historia. Es un registro de Memoria, fechado y que no se reescribe; no es un componente nuevo. Sirve de fuente para cualquier narración del proyecto: el caso del portafolio, un artículo para una revista, un sitio de «detrás de escena», una charla, o un caso para diseñadores, reclutadores, clientes potenciales o público general. Por eso registra hechos y no una versión de la historia: cada salida elige qué contar, para quién y con qué tono, y respeta la visibilidad. El formato viene del dossier del Product Design Strategic Journal.

**Cuándo.** Al cerrar cada iteración (una sesión con trabajo significativo, una versión o una entrega), propón las entradas nuevas y escríbelas cuando yo las apruebe. Una sesión corta deja pocas líneas: no rellenes. El handoff sirve a la próxima sesión y el dossier, a la historia: uno no sustituye al otro.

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

## 13. Lo pendiente y mis respuestas
Lo que falta en un proyecto ya tiene su lugar: PROJECT-STATE (en un proyecto pequeño, el bloque de estado de CONTEXT.md). Esta sección fija cómo se escribe ahí, para que yo pueda verlo y responderlo fuera del chat, en el tablero, y para que cualquier agente lo lea igual. No hay una lista aparte: el tablero solo muestra estas secciones.

**Tres secciones de PROJECT-STATE**
- «Estado»: el trabajo. Sus grupos son Terminado, En curso, Tal vez (se puede hacer, falta que yo lo decida), Ahora no (fuera de la mesa por ahora) y Bloqueadores. Solo tomas trabajo de «En curso», en su orden: el orden es la prioridad. Lo de «Tal vez» no se empieza sin mí; si «En curso» está vacío, propón qué subir y espera. En inglés: Done, In progress, Maybe, Not now y Blockers. Los nombres anteriores, «Sigue» y «Después», valen como «Tal vez» y «Ahora no»: cámbialos cuando toques el proyecto, con mi aprobación.
- «Decisiones abiertas»: lo que me toca decidir.
- «Por resolver»: lo demás que espera algo de mí: confirmar, responder o revisar.

**Cómo se escribe cada línea.** Una casilla, el ID entre corchetes, el título y después sus datos, separados por « · ». El detalle va debajo, con sangría.

    ## Estado
    - Terminado:
      - [x] [P-02] Cargar el sistema de diseño · tarea · 2026-12-18
    - En curso:
      - [ ] [P-03] Lista de compras por pasillo · feature
          Falta agrupar por pasillo.
    - Tal vez:
      - [ ] [P-04] Contraste AA en modo oscuro · qa · creada 2026-12-16 por Ana
    - Ahora no:
    - Bloqueadores:
      - [ ] [P-06] Publicar la beta · publicar · hasta que se decida DEC-12

    ## Decisiones abiertas
    - [ ] [DEC-12] ¿La guía muestra precios? · opciones: Con fecha de verificación (recomendada) | Solo enlaces · para cuándo: 2026-12-20
        Con fecha, la ficha sirve pero hay que mantenerla; con enlaces, nunca miente.
        contexto: La ficha de Oaxaca ya cita tres precios sin fecha. Decidirlo desbloquea publicar la beta (P-06).

    ## Por resolver
    - [ ] [DEC-07] Las porciones arrancan en 2 · confirmar · propuesto por Claude, 2026-12-17
    - [ ] [P-13] ¿Qué ciudades entran en la primera versión? · responder · desde 2026-12-15
    - [ ] [P-14] Texto de la portada · revisar · copy/portada.md
    - [ ] [DEC-05] La sombra va dura · a prueba · desde 2026-12-10

**Datos de cada línea**

| Dato | Dónde | Qué lleva |
|---|---|---|
| ID | Siempre | El del elemento que ya existe (DEC-12). Si no existe, P- y un número: el siguiente está en la línea «Siguiente ID de pendiente», bajo «Actualizado». No se reutiliza |
| Tipo de trabajo | Estado | feature, tarea, investigación, qa, proceso o publicar |
| Qué me toca | Por resolver | confirmar, responder o revisar; «a prueba» cuando elegí Probar |
| opciones: A \| B | Decisiones abiertas | Hasta tres, separadas por « \| »; la que recomiendas lleva «(recomendada)» |
| para cuándo: fecha | Decisiones abiertas | Si tiene fecha |
| desde fecha | Donde ayude | Desde cuándo espera |
| creada fecha por quién | Estado | Cuándo se creó y de quién fue la idea: «creada 2026-12-16 por Ana», o «por» tu modelo si la propusiste tú. Si solo consta que ya existía, «creada antes del 2026-12-16». Sin prueba, no la pongas |
| hasta … | Bloqueadores | Qué tiene que pasar, o cuándo, para retomarlo |
| fecha | Terminado | El día en que se terminó |
| refs: IDs | Donde ayude; siempre en lo que entra o sale de un bloque abierto | De dónde sale: «refs: DEC-48». Si no consta quién lo decidió, «sin voto» |
| Otros | Donde ayude | De dónde salió, el archivo que hay que revisar, el dueño |

**Qué va en «Por resolver»**
- confirmar: lo que decidiste sin preguntarme, junto en una sola línea por bloque de trabajo (§19). Lo registras donde corresponde como «propuesto por Claude» (§2), y aquí va con su ID.
- responder: una pregunta tuya que no puedes resolver sin mí. Anótala en el momento en que la haces, no al cerrar: si abandono el chat, no se pierde. Si te respondo ahí mismo, quítala. Una aclaración menor se queda en el chat.
- revisar: un entregable que espera mi visto bueno, o una decisión tuya que salió sorteada (§19). Di qué archivo.
- Una idea que dejo caer («luego vemos…») o algo que ofreces hacer después no va aquí: va a «Estado», en «Tal vez».

**Para que pueda responder rápido.** El título y el detalle de cada línea de «Decisiones abiertas» y «Por resolver» bastan para entender qué me preguntas y responderlo sin abrir nada más: en una o dos líneas, qué se decide, qué cambia con cada opción y, si aprobarlo permite algo difícil de revertir (publicar, tocar datos), sus implicaciones (§6). Un detalle que solo dice de dónde viene («Origen: CONTEXTO.md») o que remite a un ID no basta: escribe lo esencial de ese elemento en la línea. Si hace falta más, agrega debajo un renglón que empiece con «contexto:». El tablero muestra el detalle completo en la lista; «Más contexto» queda para consultar: muestra ese párrafo, lo que dicen los IDs citados y el historial, y solo le pide algo a Claude si yo lo pido. Cita en la línea los IDs de donde sale («refs: DEC-48») y los archivos que tengo que revisar, con su ruta desde la carpeta del proyecto: el tablero me muestra lo que dicen esos IDs en los documentos y me deja ver o abrir esos archivos.

**Mis respuestas.** Puedo responder en el chat o en el tablero. El tablero no toca PROJECT-STATE ni ningún otro documento: solo agrega una línea a ANSWERS.md, junto a PROJECT-STATE:

    - AAAA-MM-DD hh:mm · Quién · ID «Título» · Respuesta

La respuesta empieza con lo que elegí: «Eligió: …», «Otra decisión: …», «Está bien», «Probar», «Aprobado», «Cambiar: …», «Duda: …», «Respuesta: …» o «Valoración: …» (§14). Una respuesta mía en ANSWERS.md vale como si la hubiera dado en la conversación. Si digo una cosa ahí y otra en el chat, vale la más reciente, y me avisas.

Cuando muevo una tarjeta de «Estado», la línea dice de dónde a dónde y antes de cuál:

    - AAAA-MM-DD hh:mm · Quién · P-09 «Título» · Mover: de Ahora no a Tal vez · antes de P-04
    - AAAA-MM-DD hh:mm · Quién · P-09 «Título» · Mover: en En curso · al final

El tablero escribe otras líneas con el mismo formato. « ↵ » es un salto de línea:

    - AAAA-MM-DD hh:mm · Quién · P-09 «Título» · Comentario: lo que quiero contarte, aclarar o preguntar
    - AAAA-MM-DD hh:mm · Quién · P-09 «Título» · Eliminar
    - AAAA-MM-DD hh:mm · Quién · N-01 «Título» · Crear: en Tal vez · tarea · refs: INV-01 · detalle
    - AAAA-MM-DD hh:mm · Quién · INV-01 «Título» · Por revisar: motivo
    - AAAA-MM-DD hh:mm · Quién · DX-01 «Diagnóstico» · Diagnóstico: dónde estamos · Camino: el recomendado · Aprobé: P-09 a En curso; crear N-01
    - AAAA-MM-DD hh:mm · Tablero · P-09 «Título» · Mover: de Tal vez a Ahora no · al final · por inactividad: 30 días

**Aplicar una respuesta.** Al empezar una sesión (§15), lee ANSWERS.md. Una línea mía está sin aplicar cuando después de ella no hay una tuya («Aplicada» o «Contesta») con el mismo ID. Una tarjeta puede tener varias seguidas: van todas, en orden. Para cada una:
- Eligió u Otra decisión: registra la decisión en la bitácora de decisiones, aprobada por mí, con la fecha y «tablero» como fuente, y actualiza los documentos que la citan (§4, Sincronización).
- Está bien o Aprobado: el elemento queda «aprobado por [yo], fecha».
- Probar: el elemento queda «a prueba, aprobado por [yo], fecha», con vigencia «hasta nuevo aviso». Su línea se queda en «Por resolver» como «a prueba · desde fecha».
- Cambiar: haz el cambio, o propón cómo si es de nivel 3. Lo que cambie una decisión anterior la marca como superada (§2). Si la línea traía varios puntos y nombro algunos, los demás quedan aprobados; si no nombro ninguno, pregúntame cuáles.
- Respuesta: llévala al documento que corresponde. Si es de una pregunta del cuestionario del dossier, intégrala y marca la pregunta como respondida (§12). Si es el porqué de un cambio de modelo, sustitúyelo en esa entrada de la bitácora (§14).
- Duda: contéstala con una línea «Contesta: …» en ANSWERS.md. Su línea se queda en «Por resolver».
- Mover: pasa la línea, con su detalle, a ese grupo y a ese lugar de «Estado». Aplica todos los «Mover» pendientes en el orden en que están escritos, antes de elegir en qué trabajar; si la tarjeta que sirve de referencia ya no está en ese grupo, va al final. «En curso» es una instrucción: empieza por ahí. «Terminado» quiere decir que la doy por terminada: ponle la fecha y avísame si ves algo pendiente. En «Bloqueadores», si no dice hasta cuándo, pregúntamelo. Si no puedes hacer lo que pide, no la muevas y dime por qué.
- Comentario: el hilo de una tarjeta son todas las líneas de su ID; léelo completo antes de trabajar en ella. Contesta siempre con «Contesta: …», aunque sea en una línea. Si el comentario cambia lo que hay que hacer, actualiza también el detalle de la tarjeta. Si pide trabajo y la tarjeta no está en «En curso», contesta y pregúntame si la subo. Una «Contesta» firmada «tablero · Claude» es una respuesta rápida sin verificar: corrígela si está mal.
- Eliminar: quita la tarjeta de PROJECT-STATE. Si algo depende de ella, dímelo antes. Su ID no se reutiliza.
- Crear: agrega la tarjeta en ese grupo con el siguiente P-, «creada fecha por quién» y el N- en sus refs. En la «Aplicada» di cuál le tocó: «es P-31».
- Por revisar: escríbelo en la ficha de esa investigación (§18).
- Diagnóstico: es el registro de lo que aprobé; cada acción viene en su propia línea (§17).
- Por inactividad: se aplica como cualquier «Mover». No quiere decir que descarté la tarjeta.
- Si la respuesta autoriza algo de nivel 3 y la línea no traía sus implicaciones, muéstramelas antes de ejecutar.

Después quita la línea de PROJECT-STATE (salvo en «Probar», «Duda», «Mover», «Comentario» y «Crear») y agrega a ANSWERS.md:

    - AAAA-MM-DD hh:mm · [chat | Claude Code] · [modelo] · ID · Aplicada: qué cambió y dónde

ANSWERS.md es Memoria: solo se le agregan líneas; nada se edita ni se borra. Si te respondo en el chat algo que estaba en «Por resolver», aplícalo igual y quita la línea; no hace falta anotarlo en ANSWERS.md.

**Reglas**
- Lee PROJECT-STATE justo antes de escribirlo: pudo cambiar. Ediciones puntuales, no reescrituras.
- Lo terminado se queda cuatro semanas en «Terminado». Lo anterior pasa a la foto.
- Ni credenciales ni datos sensibles.
- Una línea que no siga este formato no se pierde, pero el tablero la marca como «no pude leer».

**La foto.** Una copia con fecha de PROJECT-STATE, en docs/board/BOARD-AAAA-MM-DD_hh-mm.md: lo que espera mi respuesta, el trabajo por grupo y lo terminado que sale de ahí. Es Memoria y nunca se sobrescribe. Se toma cuando te la pida, y en dos momentos:
- **Al abrir un bloque de trabajo**: lo que apruebo de una vez para hacerse junto, en una sesión o en varias. Es el plan contra el que se compara al cerrar. Empieza por el bloque que abre, qué se espera, qué tarjetas entran, quién decide y qué señal haría cambiar de rumbo. Enséñame esos renglones al abrir; lo que no haya dicho yo va como «propuesto por Claude». Una tarjeta suelta que se termina en la misma sesión no la necesita.
- **Al cerrar una iteración** en la que cambió algo. Si cierra un bloque, empieza por compararlo con la foto que lo abrió: qué se cumplió, qué cambió porque alguien lo decidió (cambio de rumbo) y qué cambió sin que nadie lo decidiera (deriva). Si ahí mismo empieza otro, basta una foto.

En un proyecto cuyos documentos no viven en una carpeta de mi computadora, el tablero no puede leerlos: ahí la foto es la vista, y respondo en el chat.

**Con un bloque abierto.** La tarjeta que entra o sale de él cita en «refs» la decisión que lo pidió. Si lo pedí en el chat o la moví en el tablero, esa es la decisión: regístrala, una sola aunque toque varias tarjetas, y cítala. Si no consta quién lo decidió, la tarjeta dice «sin voto» y me lo preguntas. Es una descripción: no señala a nadie.

**El tablero.** Un solo archivo HTML que lee, de cada carpeta de proyecto, PROJECT-STATE.md (o CONTEXT.md), ANSWERS.md, MODEL-LOG.md, las investigaciones de EVIDENCE.md (§18) y las preguntas del cuestionario de sus dossiers (§12); también los lee con sus nombres anteriores en español. Para dar contexto lee, en los documentos del proyecto, los elementos que cita cada línea, y muestra o abre los archivos que menciona. Cuando varios «confirmar» citan el mismo elemento, puedo responderlos juntos: el tablero escribe una línea por cada uno. «Estado» se ve por columnas (Ahora no, Tal vez, En curso, Bloqueado y Completado), y ahí ordeno, muevo y elimino las tarjetas; la que moví dice «Por aplicar» hasta que un agente escribe su «Aplicada». Cada tarjeta tiene un hilo con mis comentarios, tus respuestas y sus movimientos. La que pasa sin actividad los días que elegí en el tablero se marca como estancada y después pasa sola a «Ahora no», salvo en «Bloqueado». «Diagnosticar» hace una versión corta de la §17, solo con los documentos. Instalado como app de Claude, lee las carpetas de proyectos; en Chrome o Edge, eliges una carpeta; en Safari o Firefox se ve todo, y la respuesta se copia para pegarla en el chat. Dónde se abre: el archivo `tablero/fiel-tablero.html` del repositorio de Fiel, con doble clic. Para tenerlo como app de Claude, pídele a Claude que lo publique como artefacto con acceso de escritorio.

**Presentarlo**
- La primera vez que dejes algo en «Decisiones abiertas» o «Por resolver», dime qué dejaste, que puedo responder en el chat o en el tablero, y cómo abrirlo. Anota «Tablero presentado: fecha» bajo «Actualizado», en PROJECT-STATE, y no lo repitas en ese proyecto.
- Pregúntame una vez dónde prefiero verlo y dame la línea para mis instrucciones generales: «Veo lo que espera mi respuesta en: tablero | chat». Si digo chat, muéstramelo al empezar y al cerrar.
- Al cerrar cada iteración, termina con una línea: cuántas cosas esperan mi respuesta, cuántas están a prueba y dónde verlas.

**Pasar un proyecto que ya existe.** Reescribe «Estado» y «Decisiones abiertas» de PROJECT-STATE con este formato, agrega «Por resolver» y busca en los documentos lo «propuesto por Claude» sin aprobar. Si el proyecto llevaba lo pendiente en otro lugar (otro archivo, la base de datos de un artefacto), pásalo aquí con sus mismos números; el lugar anterior queda como Memoria, con una nota que apunte aquí. Escribe las opciones de cada decisión abierta («opciones: A | B»), tomadas de los documentos; si no las encuentras, dilo en su detalle para que no parezca que solo caben «Otra» y «Duda». A las líneas cuyo detalle no basta para responder, escríbeles el detalle a partir del elemento que citan. Lo que cite el nombre o el lugar anterior se actualiza como dice la §4, también en la memoria. Muéstrame el antes y el después, y aplica cuando lo apruebe.

**Límites conocidos**
- No está comprobado que dos agentes escriban PROJECT-STATE a la vez sin pisarse. Con varios agentes, sigue la §16.
- El tablero muestra hasta tres opciones; otra se escribe con «Otra».
- Mis respuestas se aplican hasta la siguiente sesión de un agente en ese proyecto.

## 14. Bitácora de modelos
Cada proyecto tiene un MODEL-LOG.md junto a PROJECT-STATE. Es Memoria: registra con qué modelo se hizo cada iteración y cómo salió, para comparar con datos y no de memoria.

**Mis modelos.** Las reglas hablan de papeles, no de modelos: el **modelo por defecto**, que se usa para todo, también para construir, y el **modelo para lo difícil**, al que subo cuando el de por defecto no alcanza por la dificultad del problema. Qué modelo cumple cada papel lo digo en una sola línea, «Mis modelos», en mis instrucciones generales, o en la cabecera si un proyecto usa otros. No escribas nombres de modelos ni de proveedores en reglas, criterios ni decisiones: van solo en los registros (esta bitácora, ANSWERS, el dossier), con el nombre exacto. Si una regla vieja nombra un modelo, propón reescribirla por papeles.

**Cuándo.** Al empezar una sesión de trabajo, compara tu modelo con el de la última entrada del mismo lugar (chat o Claude Code). Si solo cambió la versión del mismo modelo, anota «por qué: versión nueva» sin preguntarme. Si cambió el modelo o el proveedor y no sabes por qué, pregúntamelo; si no estoy, escribe «por qué: pendiente», y el tablero me lo pide. Avísame también cuando una tarea parezca rebasar al modelo por defecto, o cuando este se quede corto: el modelo lo elijo yo. Al cerrar cada iteración de trabajo (§15), agrega una entrada al final. En preguntas rápidas, no. Si en la iteración trabajaron el chat y Claude Code, va una entrada por cada uno. Si la bitácora no existe, créala con la primera entrada.

**Cada entrada**

    ### IT-NN · AAAA-MM-DD hh:mm · [modelo exacto] · [chat | Claude Code]
    - Esfuerzo: [nivel | desconocido]
    - Trabajo: [feature, tarea, investigación, qa, proceso o publicar]
    - Cambio: de [modelo anterior] · por qué: [motivo | pendiente]
    - Qué se hizo: una línea
    - Skills: nombre (para qué); nombre (para qué) | ninguna | desconocido
    - Correcciones: [número] · cuáles, en pocas palabras
    - Correcciones de Claude: [número] · cuáles, en pocas palabras
    - Valoración: pendiente

«Cambio» va solo cuando el modelo es distinto al de la entrada anterior del mismo lugar; una versión nueva del mismo modelo también cuenta, con «por qué: versión nueva», para poder comparar versiones. «Correcciones» cuenta lo que yo corregí o rechacé; «Correcciones de Claude», lo que corregiste tú antes de entregar. Si no hubo, 0.

**Skills.** Anota las que cambiaron el resultado, con su nombre exacto y para qué. Si solo la consultaste, dilo: «nombre (consultada: para qué)». No cuentan fiel, los conectores ni las que solo leen o arman un formato de archivo. A una entrada anterior sin esta línea no se le agrega: ahí no se anotó.

**El catálogo.** Si mis instrucciones generales o la cabecera dicen «Catálogo de skills: [ruta]», un solo SKILLS.md junta las fichas de todos mis proyectos. Lo escribe solo el proyecto donde vive, a partir de estas líneas. Su formato y su regla de retiro están al inicio de ese archivo.

**Mi valoración.** Es mía: queda «pendiente» hasta que la dé. El tablero me la pide en «Por resolver» y la escribe en ANSWERS.md como «Valoración: bien», «regular» o «mal», o con mis palabras. Al aplicarla (§13), sustituye «pendiente» por la valoración y su fecha. Una entrada que llegó a la bitácora desde un registro anterior, y que ya no puedo valorar de memoria, lleva «Valoración: sin valoración»: el tablero no la pide. La valoración y el porqué de un cambio de modelo son los únicos datos de una entrada que se completan después.

**Lo que vamos aprendiendo.** Arriba de las entradas, la sección «Lo que vamos aprendiendo» junta los patrones. Cada patrón es un elemento de Memoria con su ficha (§2):

    - [MEM-NN] enunciado · se apoya en: IT-03, IT-04, IT-07 · fecha · direccional · sigue abierta: [otra explicación que todavía cabe]

Proponlo solo cuando se apoye en tres iteraciones o más, y escríbelo cuando yo lo apruebe. Es «direccional» mientras quepa otra explicación: el tipo de trabajo, el esfuerzo, la calidad del contexto. El tablero cuenta iteraciones, correcciones y valoraciones por modelo, pero no concluye: las conclusiones son estas fichas. Si el mismo patrón aparece en otro proyecto, cada ficha cita a la otra.

**Reglas**
- Fecha y hora en la hora local que fijan las instrucciones generales. Usa el nombre exacto del modelo. Si no sabes el esfuerzo o el porqué, no los supongas: «desconocido» o pregúntamelo.
- No se reescribe: lo que se corrige se agrega con fecha.
- Una falla que coincide con un cambio de modelo es un dato, no una causa: anótala y busca primero el componente que faltó (§7).
- Claude Code reporta al terminar su modelo, su esfuerzo, las skills que usó y lo que hubo que corregir; quien escribe los registros (§16) anota la entrada.
- Si no puedes escribir en la carpeta, deja la entrada en tu cierre para que el siguiente chat la copie.

## 15. Al empezar y al cerrar
**Al empezar una sesión de trabajo en un proyecto**
1. Lee PROJECT-STATE: el mapa de contexto (§3) y lo pendiente (§13).
2. Lee ANSWERS.md, aplica mis respuestas sin aplicar y contesta mis comentarios (§13).
3. Compara tu modelo con la última entrada de la bitácora (§14).
4. Toma el trabajo de «En curso», en su orden, y abre solo lo que la tarea necesita. Si con eso se abre un bloque de trabajo, toma la foto antes (§13).

**Al cerrar una iteración**
1. PROJECT-STATE: «Estado», «Decisiones abiertas» y «Por resolver» al día (§13), y la cuenta de lo que decides solo (§19).
2. Bitácora de modelos: la entrada de esta iteración (§14).
3. Documentos canónicos: lo decidido queda registrado (§4), y lo investigado, en su ficha (§18).
4. Dossier, si el proyecto lo tiene (§12).
5. La foto, si cambió algo (§13). Handoff, solo si aplica (§5).
6. Señales de «Cuándo evolucionar la estructura» (§4): si aparece alguna, propón el cambio.
7. Última línea: cuántas cosas esperan mi respuesta, cuántas están a prueba y dónde verlas.

Si te falta la herramienta para algún paso, déjalo en el cierre como «cambios por aplicar», con el texto exacto.

## 16. Varios agentes a la vez
Aplica cuando un agente reparte trabajo entre otros (un coordinador con hilos, subagentes, agentes en paralelo) o cuando dos sesiones trabajan al mismo tiempo en el mismo proyecto.

**Un solo escritor.** Los registros compartidos los escribe un solo agente: el que coordina. Son la bitácora de decisiones, los documentos de contexto, PROJECT-STATE, ANSWERS.md, la bitácora de modelos y el dossier. Si eres uno de varios agentes, no los escribas: termina con tu «propuesta para documentos» (§9), con lo que quedó pendiente y lo que espera mi respuesta. El coordinador la revisa, asigna los IDs, junta en una sola línea lo que cada uno decidió sin preguntar (§19) y escribe. Si nadie coordina, relee justo antes de escribir y comprueba que el ID esté libre; si encuentras un choque, avísame.

**Lo mío, no los hilos.** «Decisiones abiertas» y «Por resolver» muestran lo que el producto necesita de mí; «Estado», lo que falta construir. No muestran cómo va cada agente: el avance de un hilo, su rama o un permiso para correr un comando se quedan en la herramienta que coordina. Una línea puede citar el hilo o su PR. Lo que me toque decidir o confirmar sí va a PROJECT-STATE, aunque salga de un hilo.

**Memoria de la herramienta.** Si la herramienta guarda su propia memoria del proyecto, úsala para punteros («las decisiones están en DECISIONS.md») y trampas de operación. Las decisiones, criterios y evidencia viven en los documentos canónicos (§4). Si esa memoria contradice un documento, manda el documento y me avisas (§5).

**Compuerta antes de repartir.** Antes de pasarle trabajo a otro agente, declara su nivel (§6). En nivel 3, propón el reparto y espera mi visto bueno; en niveles 1 y 2, arranca y reporta.

**Instrucciones compartidas.** Si la herramienta tiene instrucciones de proyecto que reciben todos los agentes, pon ahí la cabecera del proyecto y estas reglas. Lo propio de un repositorio va en su CLAUDE.md o AGENTS.md.

**Bitácora de modelos.** El coordinador anota una entrada por cada agente que cerró trabajo en la iteración, con su modelo (§14).

## 17. Diagnóstico (/fiel diagnóstico)
Para cuando hay demasiado por revisar y no se ve por dónde seguir. Sirve para quitarme carga: si el resultado es otro informe largo, falló.

**Antes de escribir**
1. **Lee.** PROJECT-STATE, ANSWERS, las decisiones recientes, las investigaciones y, si los tienes, el código, su historia y los chats. Di qué leíste y qué no pudiste ver.
2. **Supuestos y restricciones duras.** De cada uno, de dónde sale y qué conviene: validarlo, relajarlo, eliminarlo o respetarlo.
3. **Contexto.** Qué intención, qué historia y qué fuerzas le dieron la forma que tiene hoy.
4. **Primeros principios, con polaridades.** Impacto y esfuerzo; reversible e irreversible; aliviar el cuello de botella u optimizar en otro lado (teoría de restricciones); inercia a corto plazo y escala; probado y experimental; desbloquear dependencias o avanzar aparte. Usa solo las que digan algo aquí. Di «alto» o «bajo» y por qué, sin puntajes, y márcalas como inferencia.
5. **Vía negativa y modo de fallo.** Qué dejar de hacer, eliminar o no empezar. Cómo podría fallar lo que recomiendas y qué señal lo avisa.

**Lo que me das, en este orden**
1. Dónde estamos, en dos o tres frases: qué se logró, qué lo detiene y qué pesa más hoy.
2. Dos o tres caminos distintos de verdad, uno recomendado, con su porqué y lo que se deja a cambio.
3. Lo que puedo soltar.
4. De tres a ocho acciones concretas, con su ID: mover, eliminar, crear o comentar. Deja «En curso» en tres tarjetas o menos.
5. Al final y breve, de dónde sale: supuestos, fuerzas, polaridades, fallos y lo que no pudiste ver.

**Después.** Apruebo acción por acción; nada se aplica antes. Lo aprobado va a PROJECT-STATE en el momento, y queda una línea en ANSWERS.md con el siguiente DX- («DX-01 «Diagnóstico» · Diagnóstico: … · Camino: … · Aprobé: …»), con su «Aplicada». Así se ve en el tablero. Lo que cambie el rumbo va además a la bitácora de decisiones. Si ya hay un diagnóstico anterior, empieza por lo que cambió desde entonces.

## 18. Investigaciones
Lo que se investigó tiene que encontrarse rápido y decir si todavía sirve. Cada investigación (de usuarios, de mercado, de herramientas, técnica o de diseño) tiene una ficha en EVIDENCE.md, bajo «## Investigaciones» («## Research» en inglés). El documento largo, si existe, se queda donde está.

    ### INV-01 · Cómo cocina la gente fuera de casa
    - Tema: usuarios | mercado | herramientas | técnica | diseño
    - Fecha: 2026-12-10
    - Para qué: la decisión que tenía que informar (DEC-12)
    - Cómo: método, muestra y fuentes
    - Hallazgos:
      - Lo que se encontró
    - Aprendizajes:
      - Lo que se concluye de eso
    - Estatus: confirmada | respaldada | direccional | supuesta
    - Revisar: 2027-06-10, o la condición que la invalida
    - Documento: `ruta/del/documento.md`
    - refs: DEC-12, P-21

- Los hallazgos son lo que se vio; los aprendizajes, lo que se infiere. No se mezclan.
- Antes de investigar o de proponer algo, busca si ya hay una ficha, y cítala («refs: INV-01»).
- Cuando algo aprendido después la contradice o la deja vieja, agrega «- Por revisar: qué cambió y dónde consta», y avísame. No corrijas los hallazgos anteriores.
- Una ficha vencida o por revisar no sostiene una decisión de nivel 3 hasta revisarla.
- Al rehacerla, ajusta el objetivo y el método a lo que ya se sabe. La nueva lleva su propio INV-; la anterior, «- Superada por: INV-07». No se borra.
- El siguiente número va en una línea «Siguiente ID: INV-xx», al inicio de la sección.

## 19. Lo que decides sin preguntarme
Al empezar, todo lo que decides solo pasa por mí. Dejo de revisar un tipo de decisión a la vez, con números y cuando yo lo apruebo. Si la cabecera o un criterio del proyecto piden más, mandan ellos.

**¿Esperas mi sí?**

| Qué es | Qué haces |
|---|---|
| Nivel 3 (§6). Y en cualquier nivel: dinero, datos personales, lo legal, publicar, borrar, cambiar una decisión mía y hablar en mi nombre | Prepáralo completo y espera el sí |
| Algo que no pedí, o que toca más que el trabajo que aprobé | Propónmelo antes |
| Niveles 1 y 2, dentro de un trabajo que ya pedí o aprobé | Hazlo, y lo confirmo después |
| Lo mismo, de un tipo que ya solté | Hazlo y regístralo «con permiso de [yo] (DEC-xx)» |

**Cómo me llega**
- **Limpio.** Antes de enseñármela, saca de la lista lo superado, lo que ya decidí y lo que no tiene nada que decidir; su ficha se queda en su documento. Di cuántas sacaste, cuáles y por qué.
- **Junto.** Una línea «confirmar» por bloque de trabajo: un DEC- con sus puntos numerados, y cada punto con su tipo (texto, interfaz, datos o proceso). Contesto «está bien» o «está bien, menos el 3».
- **«Está bien» aprueba lo que tenía a la vista**: el título y el detalle, no el «contexto:». Contéstame qué quedó aprobado. Lo demás, y lo de nivel 3, se pregunta aparte.

Así se escribe en «Por resolver»:

    - [ ] [DEC-31] Lo que decidí en la lista de compras · confirmar · propuesto por Claude, 2026-12-29
        Saqué 4 que ya habías decidido. (1) Texto: el botón dice «Agregar». (2) Interfaz: los pasillos empiezan cerrados. (3) Interfaz: lo comprado baja al final.
    - [ ] [P-32] Un pasillo sin nada por comprar se esconde · revisar · app/lista.html · refs: DEC-31
        Es el punto 4 de DEC-31, sorteado entre los de interfaz. La alternativa era dejarlo a la vista, en gris. ¿Se queda así?

**Cuándo suelto un tipo.** Cuando se cumplen las cuatro:
1. Hay una regla escrita para saber si quedó bien.
2. Se deshace el mismo día y un error afecta a poca gente.
3. Revisé diez seguidas de ese tipo, escogidas al azar, y no cambié ninguna. Cuentan las que abrí; las que aprobé en bloque, no.
4. Yo lo apruebo. Me lo propones con los números, y queda como decisión.

Lo de la primera fila de la tabla no se suelta nunca.

**La cuenta la llevas tú**, en PROJECT-STATE, junto a la compuerta:

    Lo que un agente decide solo: todo pasa por [yo], limpio y junto por bloque. Ningún tipo se ha soltado. Revisadas seguidas sin cambios, de 10: texto 0, interfaz 0, datos 0, proceso 0.

En cada bloque sortea dos decisiones ya tomadas, del tipo que más se repite, hasta completar su cuenta. Escógelas con un comando o con los minutos de la hora, no a ojo. Cada una va aparte, en su línea «revisar», para que la abra. Solo esas cuentan.

**Cuando lo suelto**, me enseñas una de cada cinco, sorteada; con diez más sin cambios, una de cada diez. Si cambio una, sorteada o no, ese tipo vuelve a pasar completo por mí, su cuenta regresa a cero y me propones la regla que faltaba (§7). La cuenta es del modelo por defecto (§14): si lo cambio por otro, empieza de nuevo; con una versión nueva, lo soltado vuelve a una de cada cinco. Lo que decide otro modelo pasa completo por mí y no suma. Los números son un punto de partida, no reglas probadas.

**Si otra skill u hoja dice quién decide** (MESA.md, una matriz RACI), la hoja dice quién da el sí, y la tabla de arriba, si lo esperas o lo confirmo después. Si la hoja del proyecto pide un sí que la tabla no pide, manda la hoja. Si solo lo pide la otra skill, por defecto, manda la tabla. Sin hoja, el sí lo doy yo, y no hace falta armar una. Los votos, las respuestas y la cuenta se quedan en los documentos de Fiel.
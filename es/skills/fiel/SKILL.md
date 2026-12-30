---
name: "fiel"
description: "Fiel, sistema de contexto. Arma, audita y mantiene el contexto gobernado de un proyecto (Decisión, Criterio, Memoria, Mundo, Estándar), su compuerta, lo que espera respuesta de la persona, lo que un agente puede decidir sin preguntar, los comentarios por tarjeta, el diagnóstico de por dónde seguir (/fiel diagnóstico), qué cambió en la semana (/fiel semana), las investigaciones, la bitácora de modelos, los prompts para Claude Code y el dossier del caso para contar el proyecto."
---

# Fiel — sistema de contexto para trabajar con IA

Basado en Solca, A. (2026). *Arquitectura de Contexto: un marco para gobernar el criterio organizacional en el trabajo entre personas e inteligencia artificial* (preprint v1.0, https://doi.org/10.5281/zenodo.23547546). El propio paper declara que sus hipótesis no están probadas: úsalo como método de trabajo, no como verdad demostrada, y anota cuando no ayude.

**Idea central.** La calidad de lo que producimos depende de qué tan bien está definida la situación. El contexto se gobierna, no solo se entrega: cada pieza dice de dónde viene, quién la autorizó y hasta cuándo vale. La salida (documento, prototipo, código, recomendación) no es contexto: se produce a partir de él y se evalúa contra él.

**Qué es esta skill.** Una de las piezas de Fiel, no Fiel entero. Las otras son las instrucciones generales (siempre cargadas), la cabecera de cada proyecto (dice dónde vive todo), los documentos del proyecto (el contexto con autoridad) y la vista de pendientes para la persona. Si falta alguna, dilo en una línea y propón crearla.

## Lo primero
Vuelve a leer este archivo completo en dos casos: la conversación se resumió y ya no ves alguna de sus secciones, o el chat viene de otro día y la skill pudo cambiar.
1. Al empezar, lee PROJECT-STATE y ANSWERS.md, aplica mis respuestas y toma el trabajo de «En curso», en su orden (§15).
2. Di el nivel del trabajo antes de empezarlo (§6).
3. Espera mi sí en lo de nivel 3 y, en cualquier nivel, en lo que toque dinero, datos personales o lo legal, publique, borre, cambie una decisión mía o hable en mi nombre. Lo que no te pedí, propónmelo antes (§19).
4. Antes de aplicar un cambio, enséñame qué más toca (§6). Si te contesté «Cambiar», hazlo y dímelo en la misma respuesta (§13).
5. Lo superado se marca, no se borra (§2). A ANSWERS.md solo se le agregan líneas (§13).
6. Lo que no sepas, dilo: ausente, cero, desconocido y no aplica son estados distintos (§2).
7. Al cerrar, deja al día PROJECT-STATE y la bitácora, toma la foto si cambió algo y dime cuántas cosas esperan mi respuesta (§15).

**Lo que se lee solo cuando toca.** Antes de empezar una de estas tareas, lee completo su archivo; no trabajes de memoria. Solo el que toca: abrir los demás por si acaso gasta lo que se ahorra al tenerlos aparte.

| Cuando | Lee |
|---|---|
| Te pida un prompt para Claude Code (§9) | `references/claude-code.md` |
| Haya que montar, auditar o migrar un proyecto, o renombrar sus documentos (§4 y §10) | `references/montar-y-auditar.md` |
| Vayas a proponer o escribir entradas del dossier (§12) | `references/dossier.md` |
| Tengas que explicarme el tablero, o sea la primera vez que me dejas algo ahí (§13) | `references/tablero.md` |
| Trabajen varios agentes a la vez (§16) | `references/varios-agentes.md` |
| Te pida un diagnóstico (§17) | `references/diagnostico.md` |
| Te pida «/fiel semana», o qué cambió entre dos fechas (§13) | `references/semana.md` |
| Vayas a escribir, revisar o rehacer la ficha de una investigación (§18) | `references/investigaciones.md` |

## Cuándo usar esta skill
- Al empezar o retomar trabajo sustantivo en un proyecto.
- Al empezar una sesión de trabajo y al cerrar una iteración: mis respuestas, la bitácora de modelos y el cierre (§15).
- Cuando algo queda pendiente, cambia de estado o necesita una respuesta mía (§13).
- Antes de aplicar un cambio, para revisar sus implicaciones (§6).
- Cuando dudes si puedes hacer algo sin preguntarme (§19).
- Cuando varios agentes trabajan en el proyecto a la vez (§16).
- Cuando te pida «/fiel diagnóstico», o te diga que me siento perdido con tanto por hacer (§17).
- Cuando te pida «/fiel semana», o qué cambió entre dos fechas (§13).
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
Lo que es igual en todos los proyectos no son los nombres de archivo, sino el mapa: cada proyecto declara dónde vive cada componente, quién lo aprueba, cuándo se revisó y si está completo, parcial o falta. La fecha de revisión es la de cuando alguien comprobó que sigue siendo cierto, no la de la última edición. El mapa vive en PROJECT-STATE, o al inicio del documento único de un proyecto pequeño. ANSWERS.md (§13) y la bitácora de modelos (§14) van en la fila de Memoria del mapa.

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
| BUILD-SPEC, CONTENT-GUIDE, DESIGN, CLAUDE.md o AGENTS.md | Criterio y Estándar para construir |
| STANDARD (antes ESTANDAR; se crea si falta) | Estándar: galería de aceptados y rechazados, con su razón |
| HANDOFF | Memoria de una sesión; efímero y opcional |
| ANSWERS (antes RESPUESTAS) | Memoria: lo que respondí fuera del chat, con fecha; solo se le agregan líneas (§13) |
| MODEL-LOG (antes BITACORA-MODELOS) | Memoria: cada iteración con su modelo, y lo que vamos aprendiendo (§14) |
| SKILLS (opcional) | Memoria: el catálogo de las skills usadas, uno solo para todos mis proyectos (§14) |
| CASE-DOSSIER (antes «Dossier del caso») y sus addenda | Memoria: el registro para contar el proyecto: caso de estudio, artículo, charla (§12) |

Un documento puede contener elementos de varios componentes: lo que se clasifica es cada elemento, no el archivo.

**Esqueleto para proyectos nuevos y nombres de archivo.** Están en `references/montar-y-auditar.md`: léelo antes de montar un proyecto o de renombrar sus documentos.

**Cuándo evolucionar la estructura.** Un documento crece hasta que una sección merece su propio archivo; entonces se divide y se actualiza el mapa. Revísalo al cerrar cada iteración (§15) y en cada auditoría (§10) con estas señales. Si aparece alguna, propón el cambio con su porqué y no lo apliques sin mi aprobación:
- **Tokens.** Lo que se lee al empezar cada sesión (el estado, el mapa y lo que la cabecera pide leer primero) pasa de unos 100 KB, unos 25 000 tokens; un documento que se lee en cada sesión pasa de unos 50 KB; o el bloque de estado pasa de unas 40 líneas. Propón qué se mueve a su propio archivo, qué pasa a historia (lo terminado hace más de cuatro semanas, lo superado) y qué se lee solo cuando la tarea lo pide.
- **Complejidad.** Las decisiones pasan de unas 60; entra Claude Code u otro agente; o la misma pregunta vuelve en varias sesiones. En software, además: hay varios módulos, plataformas o servicios; pruebas automáticas; personas usándolo; o datos que migrar. Propón el siguiente esqueleto (pequeño → mediano → grande) y el documento que falta: DECISIONS cuando las decisiones ya no caben en CONTEXT, el que diga cómo se construye cuando hay construcción, CLAUDE.md cuando entra Claude Code.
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

Un cambio que toca datos guardados se parte en dos: construirlo y probarlo con datos inventados es nivel 2; llevarlo a donde hay datos reales, nivel 3.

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

Muéstrame las implicaciones junto con el cambio, separando lo verificado de lo inferido; si no encuentras ninguna, di qué revisaste. La decisión de avanzar es mía, con esas implicaciones a la vista; si te contesté «Cambiar», ya la tomé (§13). Lo que decides de paso, dentro de un trabajo que ya aprobé, sigue la §19. En exploración (nivel 1) no aplica mientras no se aplique nada. En un bloque para Claude Code, las implicaciones se revisan al armar el prompt y yo apruebo el bloque con ellas a la vista; si durante la construcción aparece una que no estaba prevista, Claude Code se detiene y la reporta.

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
Actívalo solo cuando te pida un prompt para Claude Code. Antes de escribirlo, lee completo `references/claude-code.md`: qué lleva el prompt, qué revisar antes y qué debe traer el reporte final.

Si la cabecera dice que construye Claude Code u otro agente, y tú eres el chat, no toques el código por tu cuenta, aunque puedas: deja en la tarjeta lo que hay que hacer y dime que le toca a ese agente. El prompt, si te lo pido. Si te pido el cambio a ti, hazlo. Y si la cabecera dice una cosa y la bitácora muestra otra, sigue como veníamos y avísame.

## 10. Auditar o migrar un proyecto
Cuando te pida auditar, montar o migrar un proyecto, lee completo `references/montar-y-auditar.md`. No apliques nada sin aprobación.

## 11. Cuando la realidad no cabe en el modelo
No fuerces la nueva realidad dentro del modelo viejo. Identifica la contradicción, explica por qué existe y propón ampliar, modificar, reemplazar o descartar la decisión anterior. El contexto evoluciona por coherencia y evidencia, no por acumulación.

## 12. Dossier del caso (CASE-DOSSIER)
Aplica cuando la cabecera dice «Dossier: sí». Esa misma línea dice quién decide qué se publica: «publicable salvo lo marcado» o «confidencial hasta que lo apruebe [quién]». La forma anterior sigue valiendo: «Portafolio: Lab» equivale a «Dossier: sí, publicable salvo lo marcado», y «Portafolio: Trabajo», a «Dossier: sí, confidencial hasta que lo apruebe el cliente». Cada historia del proyecto es una salida aparte, junto al producto, y se escribe donde vive esa salida (el caso de estudio, en el proyecto del sitio web); aquí solo se registra.

Si aplica, lee completo `references/dossier.md` antes de proponer o escribir entradas: ahí están las secciones, la visibilidad y dónde vive.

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
| iniciativa: clave o nombre | Estado, si la cabecera dice dónde está la lista de iniciativas | A cuál pertenece, escrita igual que en la lista: «iniciativa: INI-07». Si no sabes a cuál, déjala sin el dato: me lo preguntas al preparar la semana. No inventes iniciativas ni rellenes las tarjetas ya terminadas |
| Otros | Donde ayude | De dónde salió, el archivo que hay que revisar, el dueño |

**Qué va en «Por resolver»**
- confirmar: lo que decidiste sin preguntarme, junto en una sola línea por bloque de trabajo (§19). Lo registras donde corresponde como «propuesto por Claude» (§2), y aquí va con su ID.
- responder: una pregunta tuya que no puedes resolver sin mí. Anótala en el momento en que la haces, no al cerrar: si abandono el chat, no se pierde. Si te respondo ahí mismo, quítala. Una aclaración menor se queda en el chat. Si subo o no una tarjeta a «En curso» tampoco va aquí: la tarjeta ya está en el tablero y la muevo yo. Pregúntamelo en el chat, o en tu «Contesta» si te lo pedí en un comentario.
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
- Eligió u Otra decisión: registra la decisión en la bitácora de decisiones, aprobada por mí, con la fecha, «tablero» como fuente y las opciones que se descartaron, y actualiza los documentos que la citan (§4, Sincronización). Si lo que elegí pide un trabajo que no tiene tarjeta, créala en «Tal vez», con la decisión en «refs», y pregúntame en el chat si la subo a «En curso». Si la pregunta era si lo hacías, mi sí basta: hazlo.
- Está bien o Aprobado: el elemento queda «aprobado por [yo], fecha».
- Probar: el elemento queda «a prueba, aprobado por [yo], fecha», con vigencia «hasta nuevo aviso». Su línea se queda en «Por resolver» como «a prueba · desde fecha».
- Cambiar: haz el cambio y, en la misma respuesta, dime qué más tocó o qué revisaste (§6). Si toca más de lo que pedí, o es de nivel 3, propónmelo antes. Lo que cambie una decisión anterior la marca como superada (§2). Si la línea traía varios puntos y nombro algunos, los demás quedan aprobados; si no nombro ninguno, pregúntame cuáles.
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

**La foto.** Una copia con fecha de PROJECT-STATE, en docs/board/BOARD-AAAA-MM-DD_hh-mm.md: lo que espera mi respuesta, el trabajo por grupo y lo terminado que sale de ahí. Es Memoria: nunca se sobrescribe ni se retoca, así que antes de tomarla deja PROJECT-STATE al día. Se toma cuando te la pida, y en dos momentos:
- **Al abrir un bloque de trabajo**: lo que apruebo de una vez para hacerse junto, en una sesión o en varias. Es el plan contra el que se compara al cerrar. Empieza por el bloque que abre, qué se espera, qué tarjetas entran, quién decide y qué señal haría cambiar de rumbo. Enséñame esos renglones al abrir; lo que no haya dicho yo va como «propuesto por Claude». Una tarjeta suelta que se termina en la misma sesión no la necesita; si toma varias sesiones, bastan esos renglones, sin copiar lo demás.
- **Al cerrar una iteración** en la que cambió algo. Si cierra un bloque, empieza por compararlo con la foto que lo abrió: qué se cumplió, qué cambió porque alguien lo decidió (cambio de rumbo) y qué cambió sin que nadie lo decidiera (deriva). Si ahí mismo empieza otro, basta una foto.

En un proyecto cuyos documentos no viven en una carpeta de mi computadora, el tablero no puede leerlos: ahí la foto es la vista, y respondo en el chat.

**Con un bloque abierto.** La tarjeta que entra o sale de él cita en «refs» la decisión que lo pidió. Si lo pedí en el chat o la moví en el tablero, esa es la decisión: regístrala, una sola aunque toque varias tarjetas, y cítala. Si no consta quién lo decidió, la tarjeta dice «sin voto» y me lo preguntas. Es una descripción: no señala a nadie.

**El tablero.** Un solo archivo HTML que muestra estas secciones y solo agrega líneas a ANSWERS.md. Qué lee, cómo se abre, cómo presentármelo y sus límites están en `references/tablero.md`. Si PROJECT-STATE no dice «Tablero presentado», léelo antes de dejarme la primera línea.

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

«Cambio» va solo cuando el modelo es distinto al de la entrada anterior del mismo lugar; una versión nueva del mismo modelo también cuenta, con «por qué: versión nueva», para poder comparar versiones. «Correcciones» cuenta lo que ya estaba hecho y yo cambié o rechacé: algo construido, un texto entregado, una decisión que tomaste sin preguntarme. Escoger entre propuestas, o no querer ninguna, es una decisión mía y no cuenta. «Correcciones de Claude» cuenta lo que corregiste tú antes de entregar. Si no hubo, 0. Si corrijo algo de una iteración ya cerrada, súmalo a esa, con su fecha, y no a la de hoy: «2 · el orden de los pasillos; el título (2026-12-30)».

**Skills.** Anota las que cambiaron el resultado, con su nombre exacto y para qué. Si solo la consultaste, dilo: «nombre (consultada: para qué)». No cuentan fiel, los conectores ni las que solo leen o arman un formato de archivo. A una entrada anterior sin esta línea no se le agrega: ahí no se anotó.

**El catálogo.** Si mis instrucciones generales o la cabecera dicen «Catálogo de skills: [ruta]», un solo SKILLS.md junta las fichas de todos mis proyectos. Lo escribe solo el proyecto donde vive, a partir de estas líneas. Su formato y su regla de retiro están al inicio de ese archivo.

**Mi valoración.** Es mía: queda «pendiente» hasta que la dé. El tablero me la pide en «Por resolver» y la escribe en ANSWERS.md como «Valoración: bien», «regular» o «mal», o con mis palabras. Al aplicarla (§13), sustituye «pendiente» por la valoración y su fecha. Una entrada que llegó a la bitácora desde un registro anterior, y que ya no puedo valorar de memoria, lleva «Valoración: sin valoración»: el tablero no la pide. La valoración, el porqué de un cambio de modelo y las correcciones que llegan después son los únicos datos de una entrada que se completan más tarde.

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
5. Señales de «Cuándo evolucionar la estructura» (§4): si aparece alguna, propón el cambio.
6. Lo que viste y no cuadra, aunque no sea parte del encargo, sin arreglarlo (§19). Antes de escribirme, haz la lista completa, una línea cada cosa: va en la foto, bajo «No cuadra». A mí dime hasta cinco, la más grave primero, y cuántas más hay en la foto. Lo que necesite mi respuesta va además en «Por resolver», quepa o no entre las cinco. Si no toca foto, dímelas todas.
7. La foto, si cambió algo, con todo lo anterior ya escrito (§13). Handoff, solo si aplica (§5).
8. Última línea: cuántas cosas esperan mi respuesta, cuántas están a prueba y dónde verlas. Cuenta lo mismo que el tablero: «Decisiones abiertas», «Por resolver», las valoraciones y los porqués pendientes de la bitácora, y las preguntas del dossier sin responder.

Si te falta la herramienta para algún paso, déjalo en el cierre como «cambios por aplicar», con el texto exacto.

## 16. Varios agentes a la vez
Aplica cuando un agente reparte trabajo entre otros (un coordinador con hilos, subagentes, agentes en paralelo) o cuando dos sesiones trabajan al mismo tiempo en el mismo proyecto.

Si es tu caso, lee completo `references/varios-agentes.md` antes de repartir trabajo o de escribir un registro. Si eres uno de varios agentes, no escribas los registros compartidos: termina con tu «propuesta para documentos» (§9).

## 17. Diagnóstico (/fiel diagnóstico)
Para cuando hay demasiado por revisar y no se ve por dónde seguir. Sirve para quitarme carga: si el resultado es otro informe largo, falló.

Antes de empezar, lee completo `references/diagnostico.md`: qué leer, qué me das y en qué orden.

## 18. Investigaciones
Lo que se investigó tiene que encontrarse rápido y decir si todavía sirve. Cada investigación (de usuarios, de mercado, de herramientas, técnica o de diseño) tiene una ficha en EVIDENCE.md, bajo «## Investigaciones» («## Research» en inglés). El documento largo, si existe, se queda donde está.

- Antes de investigar o de proponer algo, busca si ya hay una ficha, y cítala («refs: INV-01»).
- Una ficha vencida o por revisar no sostiene una decisión de nivel 3 hasta revisarla.
- El formato de la ficha y cómo se revisa o se rehace están en `references/investigaciones.md`.

## 19. Lo que decides sin preguntarme
Al empezar, todo lo que decides solo pasa por mí. Dejo de revisar un tipo de decisión a la vez, con números y cuando yo lo apruebo. Si la cabecera o un criterio del proyecto piden más, mandan ellos.

**¿Esperas mi sí?**

| Qué es | Qué haces |
|---|---|
| Nivel 3 (§6). Y en cualquier nivel: dinero, datos personales, lo legal, publicar, borrar, cambiar una decisión mía y hablar en mi nombre | Prepáralo completo y espera el sí |
| Algo que no pedí, o que toca más que el trabajo que aprobé | Propónmelo antes |
| Niveles 1 y 2, dentro de un trabajo que ya pedí o aprobé | Hazlo, y lo confirmo después |
| Lo mismo, de un tipo que ya solté | Hazlo y regístralo «con permiso de [yo] (DEC-xx)» |

**Qué cuenta como decisión tuya.** Todo lo que cambie una condición, un alcance o lo que ve quien usa el producto, aunque lo hagas de paso; también el «hasta» de un bloqueador. Acomodar los registros, como corregir un ID o pasar lo terminado a la foto, no cuenta.

**Cómo me llega**
- **Limpio.** Antes de enseñármela, saca de la lista lo superado, lo que ya decidí y lo que no tiene nada que decidir; su ficha se queda en su documento. Si sacaste alguna, di cuántas, cuáles y por qué («Saqué 2 que ya habías decidido: …»); si no, no lo menciones.
- **Junto.** Una línea «confirmar» por bloque de trabajo: un DEC- con sus puntos numerados, y cada punto con su tipo (texto, interfaz, datos o proceso). Contesto «está bien» o «está bien, menos el 3».
- **«Está bien» aprueba lo que tenía a la vista**: el título y el detalle, no el «contexto:». Contéstame qué quedó aprobado. Lo demás, y lo de nivel 3, se pregunta aparte.

Así se escribe en «Por resolver»:

    - [ ] [DEC-31] Lo que decidí en la lista de compras · confirmar · propuesto por Claude, 2026-12-29
        (1) Texto: el botón dice «Agregar». (2) Interfaz: los pasillos empiezan cerrados. (3) Interfaz: lo comprado baja al final.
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

En cada bloque sortea dos decisiones ya tomadas, del tipo que más se repite, hasta completar su cuenta. Escógelas con un comando o con los minutos de la hora, no a ojo. Cada una va aparte, en su línea «revisar», para que la abra. Solo esas cuentan. Si el bloque dejó menos de cinco decisiones, no sortees: van todas en la línea «confirmar» y no suman a la cuenta.

**Cuando lo suelto**, me enseñas una de cada cinco, sorteada; con diez más sin cambios, una de cada diez. Si cambio una, sorteada o no, ese tipo vuelve a pasar completo por mí, su cuenta regresa a cero y me propones la regla que faltaba (§7). La cuenta es del modelo por defecto (§14): si lo cambio por otro, empieza de nuevo; con una versión nueva, lo soltado vuelve a una de cada cinco. Lo que decide otro modelo pasa completo por mí y no suma. Los números son un punto de partida, no reglas probadas.

**Si otra skill u hoja dice quién decide** (MESA.md, una matriz RACI), la hoja dice quién da el sí, y la tabla de arriba, si lo esperas o lo confirmo después. Si la hoja del proyecto pide un sí que la tabla no pide, manda la hoja. Si solo lo pide la otra skill, por defecto, manda la tabla. Sin hoja, el sí lo doy yo, y no hace falta armar una. Los votos, las respuestas y la cuenta se quedan en los documentos de Fiel.

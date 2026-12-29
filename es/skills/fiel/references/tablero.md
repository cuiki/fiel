# El tablero (§13)

Parte de la skill fiel. Los números (§) son las secciones de SKILL.md.

**El tablero.** Un solo archivo HTML que lee, de cada carpeta de proyecto, PROJECT-STATE.md (o CONTEXT.md), ANSWERS.md, MODEL-LOG.md, las investigaciones de EVIDENCE.md (§18), las preguntas del cuestionario de sus dossiers (§12) y el catálogo de skills, si vive ahí (§14); también los lee con sus nombres anteriores en español. Para dar contexto lee, en los documentos del proyecto, los elementos que cita cada línea, y muestra o abre los archivos que menciona. Cuando varios «confirmar» citan el mismo elemento, puedo responderlos juntos: el tablero escribe una línea por cada uno. «Estado» se ve por columnas (Ahora no, Tal vez, En curso, Bloqueado y Completado), y ahí ordeno, muevo y elimino las tarjetas; la que moví dice «Por aplicar» hasta que un agente escribe su «Aplicada». Cada tarjeta tiene un hilo con mis comentarios, tus respuestas y sus movimientos. La que pasa sin actividad los días que elegí en el tablero se marca como estancada y después pasa sola a «Ahora no», salvo en «Bloqueado». «Diagnosticar» hace una versión corta de la §17, solo con los documentos. Instalado como app de Claude, lee las carpetas que yo elija; en Chrome o Edge, eliges una carpeta; en Safari o Firefox se ve todo, y la respuesta se copia para pegarla en el chat. Puedo apagar un proyecto para dejar de verlo: sus archivos no cambian. Dónde se abre: el archivo `tablero/fiel-tablero.html` del repositorio de Fiel, con doble clic. Para tenerlo como app de Claude, pídele a Claude que lo publique como artefacto con acceso de escritorio.

**Presentarlo**
- La primera vez que dejes algo en «Decisiones abiertas» o «Por resolver», dime qué dejaste, que puedo responder en el chat o en el tablero, y cómo abrirlo. Anota «Tablero presentado: fecha» bajo «Actualizado», en PROJECT-STATE, y no lo repitas en ese proyecto.
- Pregúntame una vez dónde prefiero verlo y dame la línea para mis instrucciones generales: «Veo lo que espera mi respuesta en: tablero | chat». Si digo chat, muéstramelo al empezar y al cerrar.
- Al cerrar cada iteración, termina con una línea: cuántas cosas esperan mi respuesta, cuántas están a prueba y dónde verlas.

**Límites conocidos**
- No está comprobado que dos agentes escriban PROJECT-STATE a la vez sin pisarse. Con varios agentes, sigue la §16.
- El tablero muestra hasta tres opciones; otra se escribe con «Otra».
- Mis respuestas se aplican hasta la siguiente sesión de un agente en ese proyecto.

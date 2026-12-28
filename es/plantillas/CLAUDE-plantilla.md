# CLAUDE.md — [Proyecto]

Lee esto al inicio de cada sesión. Mantén este archivo corto: el contexto del producto vive en `docs/`, no aquí.

## Quién opera
- El operador es diseñador de producto y no tiene perfil técnico.
- Si necesitas que ejecute algo a mano: pasos completos y listos para copiar y pegar, un comando por línea, nombres exactos. Si puedes hacerlo tú con seguridad, hazlo tú.
- Operaciones de archivos no destructivas por defecto: copiar antes que mover o borrar.

## Tu rol
- Eres el constructor. El chat de Claude orquesta y cuida el contexto.
- Si una decisión de implementación contradice un documento canónico o una decisión registrada, detente y repórtalo; no lo resuelvas por tu cuenta.
- Antes de aplicar un cambio, revisa qué más toca en el código y en los flujos de quien usa el producto. Si aparece una implicación que el prompt no preveía, detente y repórtala.

## Lee primero
1. `docs/PROJECT-STATE.md`: estado, compuerta actual y mapa de contexto.
2. Los documentos que el mapa indique para la tarea.
3. `docs/BUILD-SPEC.md` (o su equivalente): reglas técnicas.

## Documentos canónicos
- No cambies `docs/` por iniciativa propia. Escribe ahí solo con instrucciones explícitas: contenido dado o aprobado.
- Si aprendes algo que debería quedar en los documentos (una decisión, un gotcha, una discrepancia), agrégalo al final de tu reporte como «Propuesta para documentos».
- Tu auto memory es para aprendizajes de construcción (comandos, gotchas). Decisiones de producto y evidencia van a los documentos canónicos.

## Datos y cambios masivos
- Inspección → dry-run → reporte → aprobación → aplicación → verificación.
- Nunca reescribas datos porque una heurística encontró una coincidencia razonable. Preserva siempre el dato original.

## Seguridad
- Credenciales, llaves y secretos nunca van en código, repo, prompts ni logs.

## Al terminar una tarea
- Reporta qué hiciste, cómo lo verificaste (comandos y resultados), las implicaciones que encontraste, lo que decidiste sin preguntar, con su tipo (texto, interfaz, datos o proceso), qué quedó pendiente y qué espera mi respuesta (escrito en PROJECT-STATE si el prompt te lo pide; si no, propuesto) y, si aplica, la «Propuesta para documentos», tu modelo, tu nivel de esfuerzo, las skills que usaste y lo que hubo que corregir, para la bitácora de modelos, y las entradas para el dossier (hitos, decisiones con su porqué, errores y capturas).

## Convenciones del proyecto
- Stack y comandos clave (build, dev, test, lint): …
- Estructura de carpetas: …
- Qué no tocar sin avisar: …

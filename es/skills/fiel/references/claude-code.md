# Paquete para Claude Code (§9)

Parte de la skill fiel. Los números (§) son las secciones de SKILL.md.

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
4. **Prompt optimizado**, completo y listo para pegar. Si depende de una respuesta que no te he dado, no escribas que ya la di: pide, hasta arriba, que la busque en los documentos y, si no está, que se detenga y me pregunte

Guarda el prompt en la carpeta de documentos como el handoff de ese paso (§5), HANDOFF-AAAA-MM-DD_hh-mm.md, salvo que el proyecto ya los guarde de otra forma. Así no vive solo en el chat.

Tu trabajo es reducir incertidumbre, no alargar el prompt.

# Fiel

**Make AI work from what you decided, not from what it assumes.**

Your decisions stay yours: your vision and the evidence travel with the work, in one session or across many agents at once, and the story of what happens is there for whoever needs to see it.

*Fiel* is Spanish for "faithful". It is a context system for working with Claude and other agents. With Fiel, context is **governed**: every decision, criterion, piece of evidence and standard says where it comes from, who approved it and how long it holds. It comes with a skill and templates to use the method in your projects.

See what it does: [cuiki.github.io/fiel](https://cuiki.github.io/fiel/)

[Español abajo](#español)

## What's inside

- `en/skills/fiel-en/`: the skill, in English.
- `en/templates/`: general instructions for Claude, project header, `PROJECT-STATE`, `CLAUDE.md` for Claude Code, the case dossier for telling a project's story, and the audit, closing, start and case prompts.
- `es/`: the same in Spanish, with the `fiel` skill.
- `dist/`: both skills as ZIP files, ready to upload to Claude.
- `tablero/`: the board, a single HTML file where you see what waits for your answer in each project and answer it. Open `fiel-tablero.html` with a double click (Chrome or Edge).

Install one version per agent.

## Install

**Claude (app, chat and Cowork).** Download [fiel-en.zip](https://github.com/cuiki/fiel/raw/main/dist/fiel-en.zip) and upload it in Plugins › Add › Upload plugin (in some accounts, Customize › Skills).

**Claude Code.**

```
/plugin marketplace add cuiki/fiel
/plugin install fiel-en@fiel
```

**Codex and other agents** (Cursor, Gemini CLI, Copilot and more), with [skills.sh](https://skills.sh):

```
npx skills@latest add cuiki/fiel --skill fiel-en -g
```

**By hand.** Copy the `en/skills/fiel-en` folder to `~/.claude/skills/` (Claude Code) or `~/.agents/skills/` (Codex).

## How to use it

1. Paste `en/templates/general-instructions.md` into your Claude instructions and fill in what's in brackets.
2. In each project, paste `en/templates/header.md` into its instructions and adjust it.
3. For an existing project, start with `audit.md`. To move a chat to this way of working, use `closing-prompt.md` in the old chat and `start-prompt.md` in a new one.
4. To see in one place what is waiting for you, download [`fiel-tablero.html`](tablero/fiel-tablero.html), open it with a double click in Chrome or Edge and choose your projects folder. What you answer there counts the same as in the chat: your agent applies it the next time it works on that project.

## Credit

Based on Solca, A. (2026). *Context Architecture: A Framework for Governing Organizational Judgment in Human-AI Work* (preprint v1.0, https://doi.org/10.5281/zenodo.23546876). The skill is an independent operationalization of the method, not part of the paper. The paper itself states that its hypotheses are untested.

## License

MIT. See [LICENSE](LICENSE).

---

## Español

**Que la IA trabaje con lo que decidiste, no con lo que supone.**

Tus decisiones siguen siendo tuyas: tu visión y la evidencia viajan con el trabajo, en una sesión o con muchos agentes a la vez, y lo que pasa queda contado para quien lo necesite ver.

Fiel es un sistema de contexto para trabajar con Claude y otros agentes. Con Fiel, el contexto está **gobernado**: cada decisión, criterio, evidencia y estándar dice de dónde viene, quién lo aprobó y hasta cuándo vale. Incluye una skill y las plantillas para usar el método en tus proyectos.

Mira qué hace: [cuiki.github.io/fiel/es](https://cuiki.github.io/fiel/es/)

### Qué incluye

- `es/skills/fiel/`: la skill, en español.
- `es/plantillas/`: instrucciones generales para Claude, cabecera de proyecto, `PROJECT-STATE`, `CLAUDE.md` para Claude Code, el dossier del caso para contar el proyecto y los prompts de auditoría, cierre, arranque y caso.
- `en/`: lo mismo en inglés, con la skill `fiel-en`.
- `dist/`: las dos skills en ZIP, listas para subir a Claude.
- `tablero/`: el tablero, un solo archivo HTML donde ves lo que espera tu respuesta en cada proyecto y lo respondes. Abre `fiel-tablero.html` con doble clic (Chrome o Edge).

Instala una sola versión por agente.

### Instalar

**Claude (app, chat y Cowork).** Descarga [fiel.zip](https://github.com/cuiki/fiel/raw/main/dist/fiel.zip) y súbelo en Plugins › Add › Upload plugin (en algunas cuentas, Customize › Skills).

**Claude Code.**

```
/plugin marketplace add cuiki/fiel
/plugin install fiel@fiel
```

**Codex y otros agentes** (Cursor, Gemini CLI, Copilot y más), con [skills.sh](https://skills.sh):

```
npx skills@latest add cuiki/fiel --skill fiel -g
```

**A mano.** Copia la carpeta `es/skills/fiel` a `~/.claude/skills/` (Claude Code) o a `~/.agents/skills/` (Codex).

### Cómo se usa

1. Pega `es/plantillas/instrucciones-generales.md` en tus instrucciones de Claude y llena lo que está entre corchetes.
2. En cada proyecto, pega `es/plantillas/cabecera-proyecto.md` en sus instrucciones y ajústala.
3. Para un proyecto que ya existe, empieza con `prompt-auditoria.md`. Para pasar un chat a esta forma de trabajo, usa `prompt-cierre.md` en el chat viejo y `prompt-arranque.md` en uno nuevo.
4. Para ver en un solo lugar lo que espera tu respuesta, descarga [`fiel-tablero.html`](tablero/fiel-tablero.html), ábrelo con doble clic en Chrome o Edge y elige la carpeta de tus proyectos. Lo que respondas ahí vale igual que en el chat: tu agente lo aplica la próxima vez que trabaje en ese proyecto.

### Crédito

Basado en Solca, A. (2026). *Arquitectura de Contexto: un marco para gobernar el criterio organizacional en el trabajo entre personas e inteligencia artificial* (preprint v1.0, https://doi.org/10.5281/zenodo.23547546). La skill es una operacionalización propia del método, no parte del paper. El propio paper declara que sus hipótesis no están probadas.

### Licencia

MIT. Ver [LICENSE](LICENSE).

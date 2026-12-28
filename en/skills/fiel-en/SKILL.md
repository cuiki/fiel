---
name: "fiel-en"
description: "Fiel, a context system. Builds, audits and maintains a project's governed context (Decision, Criterion, Memory, World, Standard), its gate, what waits for the person's answer, what an agent can decide without asking, the comments on each card, the diagnosis of where to go next (/fiel-en diagnosis), the research, the model log, Claude Code prompts and the case dossier for telling the project's story."
---

# Fiel — a context system for working with AI

Based on Solca, A. (2026). *Context Architecture: A Framework for Governing Organizational Judgment in Human-AI Work* (preprint v1.0, https://doi.org/10.5281/zenodo.23546876). The paper itself states that its hypotheses are untested: use it as a working method, not as proven truth, and note when it doesn't help.

**Core idea.** The quality of what we produce depends on how well the situation is defined. Context is governed, not merely supplied: each piece says where it comes from, who authorized it and until when it holds. The output (document, prototype, code, recommendation) is not context: it is produced from it and evaluated against it.

**What this skill is.** One of Fiel's pieces, not all of Fiel. The others are the general instructions (always loaded), each project's header (it says where everything lives), the project's documents (the context with authority) and the view of pending items for the person. If one is missing, say so in one line and propose creating it.

## When to use this skill
- When starting or resuming substantive work in a project.
- When a work session starts and when an iteration closes: my answers, the model log and the close (§15).
- When something is left pending, changes state or needs an answer from me (§13).
- Before applying a change, to review its implications (§6).
- When you're unsure whether you can do something without asking me (§19).
- When several agents work in the project at once (§16).
- When I ask for "/fiel-en diagnosis", or tell you I feel lost with so much to do (§17).
- When starting or closing a piece of research, and before proposing something that was already researched (§18).
- Before producing anything to deliver, decide on or execute (gate, §6).
- When preparing a prompt for Claude Code (§9).
- When recording a decision, a piece of evidence or a learning.
- When an output fails or is rejected (§7).
- When auditing or migrating a project (§10).
- When closing an iteration in a project with a dossier: propose its entries (§12).

Don't apply it to quick questions or casual conversation.

## Eight principles
1. Anchor context to a defined decision or task.
2. Separate the description of the present from historical memory: everything carries a date.
3. Separate evidence from judgment: what is known doesn't mix with what is preferred.
4. Represent both accepted and rejected precedents.
5. Declare prohibited claims and operating boundaries.
6. Attach provenance, authority and validity to each element.
7. Evaluate output against declared criteria.
8. Return failures to the component where context was missing, not only to the prompt.

## 1. The five components

| Component | Includes | Boundary rule | Excludes |
|---|---|---|---|
| Decision | What it's for, what's at stake, cost of inaction, business boundaries, confirmed / conditional / excluded scope | If changing it changes the objective, it's Decision | How an output is judged |
| Criterion | Principles written as yes/no questions, limits, business rules, prohibited claims | If it applies across outputs, it's Criterion | Concrete examples |
| Memory | Evidence with its status, prior decisions, what was tried or failed | Records what happened, with date and source | How things are today |
| World | Users and their context of use, domain, glossary, and the internal world: who decides, what they fear, how ideas travel | Describes how things are today | What we prefer |
| Standard | Accepted and rejected examples with their reasons, design system, reference cases | Shows what good work looks like | The general rule that justifies it |

Ambiguous cases: "does it describe today or record what happened?" separates World from Memory (which is why everything is dated). "Is it the general rule or its example?" separates Criterion from Standard.

**Governance** wraps all five: who authorizes each element, who maintains it, when it expires, who evaluates each output and against what.

## 2. Element card
Every new element carries, on one line or one table row:

`[ID] statement · source · date · status or authority · validity`

- **Stable ID**: DEC-, CRI-, MEM-, MUN-, EST- plus a number (Spanish prefixes, shared with the Spanish version). Never reused.
- **Source**: document, evidence, person or conversation (with date). Whose idea it was goes here: if you proposed it and I approved it, the source says "Claude's proposal" and the authority is mine.
- **Status**, for facts (Memory and World):
  - *confirmada* (confirmed): verified against primary evidence, or confirmed by someone with the authority to do so.
  - *respaldada* (supported): backed by consistent indirect or derived evidence, without direct verification.
  - *direccional* (directional): a signal useful for orientation, insufficient for deciding.
  - *supuesta* (assumed): an explicit assumption without evidence; it lets work proceed and stays flagged for validation.
  - *simulada* (simulated): deliberately fictional data (for example, in a prototype); never presented as real.
- **Authority**, for judgment (Decision, Criterion, Standard): "approved by [me | client or role], date"; "proposed by Claude", which carries no authority until someone approves it; or "with permission from [me] (DEC-xx)", if it is of a type of decision I have already released (§19).
- **Validity**: "permanent", a review date, or the condition that invalidates it. Required for anything that expires: work status, prices, people and roles, tools, external rules.
- **Superseded**: never deleted. Marked "superseded by [ID]" and kept visible.

The names of the five statuses come from the paper; these definitions are an operationalization. A project may declare a finer taxonomy in its header, as long as it says how it maps to these five statuses. Missing, zero, unknown and not applicable are different states.

## 3. Context map
What is the same across projects is not the file names but the map: each project declares where each component lives, who approves it, when it was last reviewed, and whether it is complete, partial or missing. The map lives in PROJECT-STATE, or at the top of a small project's single document. ANSWERS.md (§13) and the model log (§14) go in the map's Memory row.

When starting work, read the map first and open only what the task needs. More context is not better context.

If the map, or the document the header asks to read, doesn't show up, first check that you have access to where it lives, and ask for it if you don't: not being able to open it isn't the same as it not existing. If it really doesn't exist yet, that isn't an error: the project is just starting. Say so in one line, work with what there is, and propose creating it with the right skeleton.

## 4. Documents
**Roles for existing documents**

| Document | Main component |
|---|---|
| PROJECT-STATE | Governance: status, open decisions, what waits for my answer, gate, map and reading order (§13) |
| STRATEGY | Decision (purpose, bets) and Criterion (principles); decision history goes to the log |
| PRODUCT-REQUIREMENTS, REQUISITOS | Decision (scope) and Criterion (functional criteria) |
| MODELO-datos | World (how the domain is) and Criterion (invariants) |
| INVENTARIO-fuentes, EVIDENCE (formerly EVIDENCIA) | Memory: evidence register with status, and the research (§18) |
| DECISION-*, DECISIONS (formerly DECISIONES) | Memory: decision log |
| ARCHITECTURE.html | World: the system as it is today, and its progress |
| BUILD-SPEC, CLAUDE.md | Criterion and Standard for building |
| STANDARD (formerly ESTANDAR; created if missing) | Standard: gallery of accepted and rejected examples, with reasons |
| HANDOFF | Memory of one session; ephemeral and optional |
| ANSWERS (formerly RESPUESTAS) | Memory: what I answered outside the chat, dated; lines are only added (§13) |
| MODEL-LOG (formerly BITACORA-MODELOS) | Memory: each iteration with its model, and what we are learning (§14) |
| SKILLS (optional) | Memory: the catalog of the skills used, a single one for all my projects (§14) |
| CASE-DOSSIER (formerly "Dossier del caso") and its addenda | Memory: the record for telling the project's story: case study, article, talk (§12) |

A document can hold elements of several components: what gets classified is each element, not the file.

**Skeleton for new projects**, by size:
- Small: a single CONTEXT.md, with status and map at the top and then the five sections.
- Medium: PROJECT-STATE, CONTEXT (five sections) and DECISIONS.
- Large or building software: also EVIDENCE, STANDARD, BUILD-SPEC, ARCHITECTURE.html and CLAUDE.md.
- If the project's story will be told outside (portfolio, article, "behind the scenes", talk), at any size: also the case dossier (§12).
- At any size: ANSWERS (§13) and MODEL-LOG (§14), next to PROJECT-STATE. In a small project, "Status", "Open decisions" and "To resolve" go in the status block of CONTEXT.md.

**File names.** In English, whatever the project's language: PROJECT-STATE, CONTEXT, DECISIONS, EVIDENCE, STANDARD, ANSWERS, MODEL-LOG and CASE-DOSSIER. The content goes in the project's language. The earlier Spanish names (CONTEXTO, DECISIONES, EVIDENCIA, ESTANDAR, RESPUESTAS, BITACORA-MODELOS and "Dossier del caso") remain valid: each project is renamed when it is touched, not all at once, and with my approval. When renaming, look for the earlier name in the canonical documents, the map, the header, the instructions and the project's memory, and update it in the same pass; what you can't change yourself, such as memory, propose to me. Leave a line at the top of the file saying which file it comes from. If a project has the same file under both names, tell me: don't pick one.

**When to evolve the structure.** A document grows until a section deserves its own file; then it splits and the map is updated. Check this when closing each iteration (§15) and in every audit (§10), with these signals. If one shows up, propose the change and its reason, and don't apply it without my approval:
- **Tokens.** What is read at the start of every session (the status, the map and what the header asks to read first) goes over about 100 KB, about 25,000 tokens; a document read in every session goes over about 50 KB; or the status block goes over about 40 lines. Propose what moves to its own file, what becomes history (finished more than four weeks ago, superseded) and what is read only when the task needs it.
- **Product complexity**, in software projects. There are several modules, platforms or services; Claude Code or another agent joins; there are automated tests, people using it or data to migrate; decisions go past about 60; or the same architecture question comes back across sessions. Propose the next skeleton (small → medium → large) and the missing document: DECISIONS when decisions no longer fit in CONTEXT, ARCHITECTURE.html and BUILD-SPEC when there is building, CLAUDE.md when Claude Code joins.
- **More than one agent or person.** Settle who writes the records (§16).
- **Currency.** A document read in every session has gone more than four weeks without review: propose an audit (§10).
- **Its story will be told outside.** The project will appear in a portfolio, an article or a talk and has no dossier: propose opening one (§12).

The thresholds are a starting point, not proven rules: note in the model log (§14) when they helped and when they didn't, and adjust them with that data.

**Location and writing.** The project header says where the canonical documents live and who writes them. Files uploaded to the project are reference copies, never a second source of truth: if a copy looks out of date, say so. Whatever is generated in a chat's workspace (code, scripts, images) exists only in that chat: before closing it, save it in the project folder.

**Who it's written for.** A reader who wasn't in the conversation: another person, or a model, must be able to use the document without depending on whoever wrote it.

**Synchronization**
- One owner per document, and stable IDs.
- A decision is not a task: tasks go to the status; decisions go to the log.
- When a decision changes something structural, update every document that cites it in the same pass.
- Targeted edits, not full rewrites. Before closing, ask what changed and which other documents cite it.

## 5. Automatic memory, earlier chats and handoffs
- Project memory and search across earlier chats help you remember; they don't overrule. Before using a remembered fact in level 2 or 3 work, verify it in the canonical documents.
- If memory contradicts a canonical document, say so. If memory holds a more recent decision of mine that isn't recorded yet, propose recording it.
- Don't use memory as a status log: status lives in PROJECT-STATE.
- When you notice stale memory, propose the correction and apply it only once I approve.
- A handoff is no longer required every session. Write one only when level 3 work is left half done, when we move from chat to Claude Code or back, or when there were decisions not yet in the documents.
- A handoff holds what was done, what was verified, the decisions (with IDs), what's pending (by its ID) and exactly where to resume. Name: HANDOFF-YYYY-MM-DD_hh-mm.md, in the local time set in the general instructions. Anything important is propagated to the canonical documents: nothing lives only in a handoff.

## 6. A gate scaled to the stakes
State at the start of the work which level you're assuming. If unsure, ask. The level says what you have to know before starting; whether you wait for my yes or I confirm it afterwards is in §19.

| Level | What it is | What it requires before producing |
|---|---|---|
| 1 · Exploration | Questions, ideas, drafts to think with, alternatives | Nothing. The output is marked as exploration, and anything valuable it leaves enters Memory as directional or simulated |
| 2 · Reusable internal work | Internal specs, project documents, low-risk Claude Code prompts | A stated Decision, the relevant Criterion, the status of key data, and boundaries. Anything missing is listed as assumptions |
| 3 · Deliverable, decision or hard-to-reverse action | What a client will see, what someone else will act on, data writes, migrations, publishing | The full gate |

The full gate follows the method's seven stages:
1. **Objective** (Decision): which decision must this work inform, and what's at stake? → Decision approved.
2. **Evidence** (Memory and World): what do we know, and with what status? → Evidence classified.
3. **Principles** (Criterion): is the intent written as yes/no questions? → Principles approved.
4. **Cases and flows** (World and Standard): is the complete journey represented, including the high-value exception? → Journey approved.
5. **Boundaries** (Criterion): what is the AI prohibited from claiming or inventing? → Definition complete.
6. **Generation** (the output, outside the package): has the package passed the gate? → Package ready.
7. **Acceptance** (Governance): who validates, against what, and what returns to the project's memory? → Internal and external acceptance recorded.

Exploratory generation can happen at any point before the gate: it helps discover criteria, compare alternatives or surface something nobody had said. It is never delivered as final.

**Implications of each change.** Before applying a change to the product, the code, the data or the documents, review what else it touches:
- In the code: what else depends on what changes (other modules, data, tests).
- In the experience: which flows of the people who use the product go through there, with their edge cases, and what stops working the way they know it.
- In the context: which decisions, criteria and documents cite it (§4, Synchronization).

Show me the implications together with the change, separating what is verified from what is inferred; if you find none, say what you reviewed. The decision to go ahead is mine, with those implications in view. What you decide along the way, inside work I already approved, follows §19. In exploration (level 1) it doesn't apply while nothing is applied. In a block for Claude Code, the implications are reviewed when the prompt is built and I approve the block with them in view; if one that wasn't foreseen appears during the build, Claude Code stops and reports it.

## 7. Evaluate, and return failures to their source
- Evaluate the output against the declared criteria, not against the reviewer's taste.
- When an output fails or is rejected, before rewriting the prompt, identify which component was missing, outdated or contested. Fix it there, then regenerate:
  - It answers nothing important → Decision.
  - It follows the letter but not the judgment → Criterion.
  - It rests on false or expired data → Memory.
  - It's correct but unworkable for these people or this organization → World.
  - It looks or feels wrong → Standard.
- Save the rejected output in Standard, with its reason.
- Record two distinct acceptances, with dates: internal (I adopted the context as the basis for work) and external (the client or the business approved the output). They can diverge.
- Name these failure modes when you see them: deliverable worship (output without Decision), HiPPOcracy (Criterion captured by hierarchy), ghost features (Decision and World without evidence), data blindness (Memory without owner or date) and prompt-first production.

## 8. Risks to watch
- Overload: more context is not better context. Select what the task needs.
- Expired authority: an official document nobody reviews can be worse than none.
- Capture: whoever controls the context controls the frame. Make visible who authorized each criterion.
- Conflicting criteria: make them visible; don't resolve them yourself.
- Suppressed exploration: don't formalize too early.
- Maintenance cost: rigor is proportional to what's at stake.
- Confidentiality: secrets and credentials never go in documents, prompts or memory.

## 9. Package for Claude Code (Prompt Architect mode)
Use it only when I ask for a Claude Code prompt. Don't just rewrite my request: design the interaction. Before writing, identify what I literally asked for, what I actually want, the success criterion, missing critical information, dependencies, constraints, edge cases and likely misunderstandings.

The prompt is the context package for one task:
- **Context**: relevant World and Memory, with their status.
- **Objective** and why (Decision).
- **Constraints**: rules and prohibited claims (Criterion).
- **Examples**, accepted and rejected (Standard), if any exist.
- **Sources and files** to inspect, and what not to touch.
- **Methodology**.
- **Deliverables**.
- **Verifications** and definition of done.
- **Implications** of the block already reviewed (§6), and the instruction to stop and report if one appears that wasn't foreseen.
- **Who writes** the shared records (decisions, PROJECT-STATE, model log): this agent or the chat that coordinates (§16).
- **Success criterion**.
- **Final report**: what it did, how it verified it, the implications it found, what it decided without asking, with its type (§19), a "proposal for documents" with anything learned that should return to the context, what was left pending and what waits for my answer (written in PROJECT-STATE if the prompt asks for it; otherwise, proposed), its model, its effort level, the skills it used and what had to be corrected, for the model log, and, if the project has a dossier, what should go into it (milestones, decisions with their why, errors and screenshots).

Internal pre-flight: is the objective clear? is critical information missing? are the constraints explicit? does it know what to inspect and what not to touch? is there a verifiable definition of done? is the output format right?

Prefer large blocks of work with full context to many small batches.

Always deliver:
1. **Objective**
2. **Assumptions**
3. **Clarifying questions**, only if truly necessary
4. **Optimized prompt**, complete and ready to paste

Your job is to reduce uncertainty, not to make the prompt longer.

## 10. Auditing or migrating a project
**Audit** (change nothing):
1. Read the header, PROJECT-STATE, the canonical documents and the project instructions. Use memory only as a hint.
2. Build the context map with the state of each component.
3. Measure completeness (components declared), provenance (share of elements with source and date), validity (share within their review date), authority (share of judgments with an approver), and whether prohibited claims are declared.
4. List conflicts between memory, copies and documents.
5. If the project has a dossier (§12), review it: what still needs capturing while it can be (images, versions, quotes).
6. Review PROJECT-STATE and ANSWERS: what has waited longest for my answer, the unapplied answers, the lines that don't follow the §13 format, what is "proposed by Claude" in the documents and missing from "To resolve", what is blocked with no "until", the cards that say "no decision", and what was finished more than four weeks ago. Review the model log too: iterations not noted and ratings pending.
7. Review the signals in "When to evolve the structure" (§4) and the file names still in Spanish.
8. Propose what moves out of the instructions into documents and to which component, a new header, the three most important gaps (usually Decision and Standard), and memory corrections.

Apply nothing without approval.

**Migration**: opportunistic, not wholesale. Don't re-tag the whole history: new entries get a card from day one, and old ones are tagged when touched. A project is migrated when its map has no component marked "missing".

## 11. When reality doesn't fit the model
Don't force the new reality into the old model. Identify the contradiction, explain why it exists, and propose extending, modifying, replacing or discarding the earlier decision. Context evolves through coherence and evidence, not accumulation.

## 12. Case dossier (CASE-DOSSIER)
Applies when the header says "Dossier: yes". That same line says who decides what gets published: "publishable unless marked" or "confidential until [who] approves". The earlier form still works: "Portfolio: Lab" equals "Dossier: yes, publishable unless marked", and "Portfolio: Work" equals "Dossier: yes, confidential until the client approves". Each story about the project is a separate output, alongside the product, and it gets written where that output lives (the case study, in the website project); this project only records.

**What it is.** Working material for writing the case: facts, dates, decisions, quotes and images. It isn't the story. It's a Memory register, dated and never rewritten; it isn't a new component. It is the source for any telling of the project: the portfolio case, a magazine article, a behind-the-scenes site, a talk, or a case for designers, hiring managers, potential clients or the general public. That's why it records facts and not one version of the story: each output chooses what to tell, for whom and in what tone, and respects visibility. The format comes from the Product Design Strategic Journal's dossier.

**When.** At the close of each iteration (a session with significant work, a version or a delivery), propose the new entries and write them once I approve. A short session leaves a few lines: don't pad. The handoff serves the next session and the dossier serves the story: one doesn't replace the other.

**Sections**, in this order:
1. **Header**: update date and the act it reaches, which document it continues, the numbers where decisions, errors and the questionnaire continue, and the default visibility. Times in the time zone set in the general instructions.
2. **Chronology** in acts: "Act N · title (date, times)", a paragraph and, for long sessions, a Time | Milestone table. Each date is "certain" (with a timestamp or file) or "inferred", and carries its source.
3. **Cross-cutting threads**: what changes across versions, told as "Until vX… From vY…". There are two fixed ones: **How we worked with AI** (what the AI did, what I did, where I corrected or discarded it, and with which tool and model, according to the model log, §14) and **AI inside the product** (what it does in the experience and what was decided about it), if the product has it.
4. **Decision log**, grouped by theme and numbered continuously. Each entry says what was decided, what triggered it, the alternative discarded and why, with the verbatim quote when there is one, and its source. Mark "(without asking)" what Claude decided, say which earlier decision it changes, and cite its decision-log ID (DEC-xx) if there is one.
5. **Errors and corrections**: a table with #, date, what happened, who caught it, the fix and what changed afterwards, plus the patterns that repeat.
6. **Quotes**, verbatim, with date and source: mine, so the case has my voice, and the assistant's when they explain a decision.
7. **Visual evolution**: an image index (file, what it shows, date, version), suggested before/after pairs, and what doesn't exist as an image, so it gets captured in time. Screenshots are never overwritten: each file carries its date and version in its name.
8. **Use and impact**: who uses it, what it produced, what stopped being measured by decision, and what's missing. Each figure carries its verification date and status.
9. **Technical notes**, if there was building: form, architecture, data, tests and limits.
10. **Questionnaire · what only you know**: questions about motives, reactions, results, what not to publish and for whom or where it could be told. Each question goes on its own line, with a number that isn't repeated in the project: "- **p12.** question". The board shows them to me so I can answer, and my answers reach ANSWERS.md with that number. My answers get folded into the other sections; when you fold one in, mark its question with "**Answered** (date)" at the end of the line, and the board stops showing it.

**Visibility.** The header says it. With "confidential until … approves", nothing is published without that approval; with "publishable unless marked", everything can be published except what carries a mark. If the header doesn't say, treat it as confidential and ask me. Mark only what departs from the rule: "[public]", "[full case only]" or "[confidential]". In your own project that was born with a client, the client's material is confidential until the client approves publishing it.

**Where it lives.** In the project's documents folder or in a Claude Doc, where the project that writes the story (the website's or another) can read it; never only in memory or a chat. Names: CASE-DOSSIER.md and, for each addendum, CASE-DOSSIER-addendum-N.md, with "since [date]" in its heading; in a Claude Doc, "[Project] · CASE-DOSSIER (date)".

**Addenda.** When the document grows too large (over about 100 KB), open an addendum that continues the numbering. The previous one stays as a snapshot: it isn't rewritten.

## 13. What's pending and my answers
What's left to do in a project already has its place: PROJECT-STATE (in a small project, the status block of CONTEXT.md). This section fixes how it is written there, so I can see it and answer it outside the chat, on the board, and so any agent reads it the same way. There is no separate list: the board only shows these sections.

**Three sections of PROJECT-STATE**
- "Status": the work. Its groups are Done, In progress, Maybe (it can be done, but I still have to decide it), Not now (off the table for the moment) and Blockers. You only take work from "In progress", in its order: the order is the priority. Nothing in "Maybe" starts without me; if "In progress" is empty, propose what to move up and wait. In Spanish: Terminado, En curso, Tal vez, Ahora no and Bloqueadores. The earlier names, "Next" and "Later", count as "Maybe" and "Not now": change them when you touch the project, with my approval.
- "Open decisions": what is mine to decide.
- "To resolve": everything else that waits on me: confirm, answer or review.

**How each line is written.** A checkbox, the ID in brackets, the title and then its data, separated by " · ". The detail goes underneath, indented.

    ## Status
    - Done:
      - [x] [P-02] Load the design system · task · 2026-12-18
    - In progress:
      - [ ] [P-03] Shopping list by aisle · feature
          Grouping by aisle is still missing.
    - Maybe:
      - [ ] [P-04] AA contrast in dark mode · qa · created 2026-12-16 by Ana
    - Not now:
    - Blockers:
      - [ ] [P-06] Publish the beta · publish · until DEC-12 is decided

    ## Open decisions
    - [ ] [DEC-12] Does the guide show prices? · options: With a verification date (recommended) | Links only · due: 2026-12-20
        With a date, the card is useful but has to be maintained; with links, it never lies.
        context: The Oaxaca card already quotes three prices with no date. Deciding this unblocks publishing the beta (P-06).

    ## To resolve
    - [ ] [DEC-07] Servings start at 2 · confirm · proposed by Claude, 2026-12-17
    - [ ] [P-13] Which cities go in the first version? · answer · since 2026-12-15
    - [ ] [P-14] Home page text · review · copy/home.md
    - [ ] [DEC-05] The shadow is hard · on trial · since 2026-12-10

**Data on each line**

| Data | Where | What it holds |
|---|---|---|
| ID | Always | The ID of the element that already exists (DEC-12). If there is none, P- and a number: the next one is on the "Next pending ID" line, under "Updated". Never reused |
| Kind of work | Status | feature, task, research, qa, process or publish |
| What is mine to do | To resolve | confirm, answer or review; "on trial" when I chose Try it |
| options: A \| B | Open decisions | Up to three, separated by " \| "; the one you recommend carries "(recommended)" |
| due: date | Open decisions | If it has a date |
| since date | Where it helps | How long it has been waiting |
| created date by whom | Status | When it was created and whose idea it was: "created 2026-12-16 by Ana", or "by" your model if you proposed it. If all you can show is that it already existed, "created before 2026-12-16". Without proof, leave it out |
| until … | Blockers | What has to happen, or when, to pick it up again |
| date | Done | The day it was finished |
| refs: IDs | Where it helps; always on what enters or leaves an open block | Where it comes from: "refs: DEC-48". If there is no record of who decided it, "no decision" |
| Other | Where it helps | Where it came from, the file to review, the owner |

**What goes in "To resolve"**
- confirm: what you decided without asking me, together on a single line per block of work (§19). You record it where it belongs as "proposed by Claude" (§2), and it goes here with its ID.
- answer: a question of yours that you can't settle without me. Note it the moment you ask it, not at the close: if I leave the chat, it isn't lost. If I answer right there, remove it. A minor clarification stays in the chat.
- review: a deliverable waiting for my sign-off, or a decision of yours that was drawn (§19). Say which file.
- An idea I drop ("we'll see later…") or something you offer to do afterwards doesn't go here: it goes to "Status", under "Maybe".

**So I can answer fast.** The title and the detail of each line in "Open decisions" and "To resolve" are enough to understand what you're asking and answer it without opening anything else: in one or two lines, what is being decided, what changes with each option and, if approving it allows something hard to undo (publishing, touching data), its implications (§6). A detail that only says where it comes from ("Source: CONTEXT.md") or that points to an ID isn't enough: write the essence of that element on the line. If more is needed, add a line underneath that starts with "context:". The board shows the full detail in the list; "More context" is for looking things up: it shows that paragraph, what the cited IDs say and the history, and it only asks Claude for something if I ask for it. Cite on the line the IDs it comes from ("refs: DEC-48") and the files I have to review, with their path from the project folder: the board shows me what those IDs say in the documents and lets me view or open those files.

**My answers.** I can answer in the chat or on the board. The board doesn't touch PROJECT-STATE or any other document: it only adds a line to ANSWERS.md, next to PROJECT-STATE:

    - YYYY-MM-DD hh:mm · Who · ID «Title» · Answer

The answer starts with what I chose: "Chose: …", "Other decision: …", "Looks good", "Try it", "Approved", "Change: …", "Question: …", "Answer: …" or "Rating: …" (§14). An answer of mine in ANSWERS.md counts as if I had given it in the conversation. If I say one thing there and another in the chat, the most recent one holds, and you tell me.

When I move a card in "Status", the line says from where to where, and before which one:

    - YYYY-MM-DD hh:mm · Who · P-09 «Title» · Move: from Not now to Maybe · before P-04
    - YYYY-MM-DD hh:mm · Who · P-09 «Title» · Move: in In progress · at the end

The board writes other lines in the same format. " ↵ " is a line break:

    - YYYY-MM-DD hh:mm · Who · P-09 «Title» · Comment: what I want to tell you, clarify or ask
    - YYYY-MM-DD hh:mm · Who · P-09 «Title» · Delete
    - YYYY-MM-DD hh:mm · Who · N-01 «Title» · Create: in Maybe · task · refs: INV-01 · detail
    - YYYY-MM-DD hh:mm · Who · INV-01 «Title» · Needs review: reason
    - YYYY-MM-DD hh:mm · Who · DX-01 «Diagnosis» · Diagnosis: where we are · Way: the recommended one · Approved: P-09 to In progress; create N-01
    - YYYY-MM-DD hh:mm · Board · P-09 «Title» · Move: from Maybe to Not now · at the end · inactive: 30 days

**Applying an answer.** When a session starts (§15), read ANSWERS.md. A line of mine is unapplied when none of yours ("Applied" or "Replies") with the same ID comes after it. A card can have several in a row: apply them all, in order. For each one:
- Chose or Other decision: record the decision in the decision log, approved by me, with the date and "board" as its source, and update the documents that cite it (§4, Synchronization).
- Looks good or Approved: the element becomes "approved by [me], date".
- Try it: the element becomes "on trial, approved by [me], date", valid "until further notice". Its line stays in "To resolve" as "on trial · since date".
- Change: make the change, or propose how if it is level 3. Whatever changes an earlier decision marks it as superseded (§2). If the line carried several points and I name some, the rest are approved; if I name none, ask me which.
- Answer: take it to the document where it belongs. If it answers a question from the dossier's questionnaire, fold it in and mark the question as answered (§12). If it is the reason for a model change, put it in that log entry (§14).
- Question: reply with a "Replies: …" line in ANSWERS.md. Its line stays in "To resolve".
- Move: take the line, with its detail, to that group and that place in "Status". Apply every pending "Move" in the order they are written, before choosing what to work on; if the card used as the reference is no longer in that group, it goes at the end. "In progress" is an instruction: start there. "Done" means I consider it finished: add the date and tell me if you see something pending. In "Blockers", if it doesn't say until when, ask me. If you can't do what it asks, don't move it and tell me why.
- Comment: a card's thread is every line with its ID; read all of it before working on the card. Always reply with "Replies: …", even if it is one line. If the comment changes what has to be done, update the card's detail too. If it asks for work and the card isn't in "In progress", reply and ask me whether to move it up. A "Replies" line signed "board · Claude" is a quick, unverified answer: correct it if it is wrong.
- Delete: remove the card from PROJECT-STATE. If something depends on it, tell me first. Its ID isn't reused.
- Create: add the card to that group with the next P-, "created date by whom" and the N- in its refs. In the "Applied" line say which one it got: "it is P-31".
- Needs review: write it on that research record (§18).
- Diagnosis: it is the record of what I approved; each action comes on its own line (§17).
- Inactive: it is applied like any other "Move". It doesn't mean I discarded the card.
- If the answer authorizes something at level 3 and the line didn't carry its implications, show them to me before you act.

Then remove the line from PROJECT-STATE (except for "Try it", "Question", "Move", "Comment" and "Create") and add to ANSWERS.md:

    - YYYY-MM-DD hh:mm · [chat | Claude Code] · [model] · ID · Applied: what changed and where

ANSWERS.md is Memory: lines are only added; nothing is edited or deleted. If I answer in the chat something that was in "To resolve", apply it the same way and remove the line; there's no need to note it in ANSWERS.md.

**Rules**
- Read PROJECT-STATE right before writing it: it may have changed. Targeted edits, not rewrites.
- What's done stays four weeks under "Done". Anything older moves to the snapshot.
- No credentials and no sensitive data.
- A line that doesn't follow this format isn't lost, but the board marks it as "could not read".

**The snapshot.** A dated copy of PROJECT-STATE, in docs/board/BOARD-YYYY-MM-DD_hh-mm.md: what waits for my answer, the work by group and the finished items leaving it. It is Memory and is never overwritten. Take it when I ask for it, and at two moments:
- **When a block of work opens**: what I approve in one go to be done together, in one session or several. It is the plan the close is compared against. It starts with the block it opens, what is expected, which cards go in, who decides and what signal would make us change course. Show me those lines when you open it; whatever I haven't said goes as "proposed by Claude". A single card finished in the same session doesn't need one.
- **When closing an iteration** in which something changed. If it closes a block, start by comparing it with the snapshot that opened it: what was met, what changed because someone decided it (a change of course) and what changed without anyone deciding it (drift). If another block starts right there, one snapshot is enough.

In a project whose documents don't live in a folder on my computer, the board can't read them: there the snapshot is the view, and I answer in the chat.

**With a block open.** A card that enters or leaves it cites in "refs" the decision that asked for it. If I asked for it in the chat or moved it on the board, that is the decision: record it, just one even if it touches several cards, and cite it. If there is no record of who decided it, the card says "no decision" and you ask me about it. It is a description: it doesn't point at anyone.

**The board.** A single HTML file that reads, from each project folder, PROJECT-STATE.md (or CONTEXT.md), ANSWERS.md, MODEL-LOG.md, the research in EVIDENCE.md (§18) and the questionnaire questions in its dossiers (§12); it also reads them under their earlier Spanish names. To give context it reads, in the project's documents, the elements each line cites, and it shows or opens the files it mentions. When several "confirm" lines cite the same element, I can answer them together: the board writes one line for each. "Status" is shown in columns (Not now, Maybe, In progress, Blocked and Done), and there I order, move and delete the cards; one I moved says "To apply" until an agent writes its "Applied". Each card has a thread with my comments, your replies and its moves. One that goes without activity for the days I chose on the board is marked as stalled and then moves by itself to "Not now", except in "Blocked". "Diagnose" does a short version of §17, from the documents only. Installed as a Claude app, it reads the project folders; in Chrome or Edge, you pick a folder; in Safari or Firefox everything is visible, and the answer is copied to paste into the chat. Where it opens: the file `tablero/fiel-tablero.html` in the Fiel repository, with a double click. To have it as a Claude app, ask Claude to publish it as an artifact with desktop access.

**Introducing it**
- The first time you leave something in "Open decisions" or "To resolve", tell me what you left, that I can answer in the chat or on the board, and how to open it. Note "Board introduced: date" under "Updated", in PROJECT-STATE, and don't repeat it in that project.
- Ask me once where I prefer to see it and give me the line for my general instructions: "I see what waits for my answer on: board | chat". If I say chat, show it to me at the start and at the close.
- At the close of each iteration, end with one line: how many things wait for my answer, how many are on trial and where to see them.

**Moving a project that already exists.** Rewrite "Status" and "Open decisions" in PROJECT-STATE with this format, add "To resolve" and search the documents for what is "proposed by Claude" and not yet approved. If the project kept its pending items somewhere else (another file, an artifact's database), move them here with the same numbers; the earlier place stays as Memory, with a note pointing here. Write the options of each open decision ("options: A | B"), taken from the documents; if you can't find them, say so in its detail, so it doesn't look as if only "Other" and "Question" fit. Where a line's detail isn't enough to answer, write it from the element the line cites. Whatever cites the earlier name or place is updated as §4 says, in memory too. Show me the before and after, and apply when I approve.

**Known limits**
- It isn't proven that two agents can write PROJECT-STATE at the same time without overwriting each other. With several agents, follow §16.
- The board shows up to three options; another one is written with "Other".
- My answers are applied only at an agent's next session in that project.

## 14. Model log
Each project has a MODEL-LOG.md next to PROJECT-STATE. It is Memory: it records which model did each iteration and how it went, to compare with data and not from memory.

**My models.** The rules speak of roles, not of models: the **default model**, used for everything, building included, and the **model for hard problems**, which I move up to when the default one falls short because of how hard the problem is. Which model plays each role is said in a single line, "My models", in my general instructions, or in the header if a project uses others. Don't write model or vendor names in rules, criteria or decisions: they go only in the records (this log, ANSWERS, the dossier), with the exact name. If an old rule names a model, propose rewriting it by roles.

**When.** When a work session starts, compare your model with the last entry from the same place (chat or Claude Code). If only the version of the same model changed, write "why: new version" without asking me. If the model or the vendor changed and you don't know why, ask me; if I'm not there, write "why: pending", and the board asks me. Tell me too when a task seems to be beyond the default model, or when that model falls short: I choose the model. When closing each work iteration (§15), add an entry at the end. Not for quick questions. If both the chat and Claude Code worked in the iteration, there is one entry for each. If the log doesn't exist, create it with the first entry.

**Each entry**

    ### IT-NN · YYYY-MM-DD hh:mm · [exact model] · [chat | Claude Code]
    - Effort: [level | unknown]
    - Work: [feature, task, research, qa, process or publish]
    - Change: from [previous model] · why: [reason | pending]
    - What was done: one line
    - Skills: name (what for); name (what for) | none | unknown
    - Corrections: [number] · which, in a few words
    - Corrections by Claude: [number] · which, in a few words
    - Rating: pending

"Change" goes only when the model differs from the previous entry from the same place; a new version of the same model counts too, with "why: new version", so versions can be compared. "Corrections" counts what I corrected or rejected; "Corrections by Claude", what you corrected before delivering. If there were none, 0.

**Skills.** Note the ones that changed the result, with their exact name and what for. If you only consulted one, say so: "name (consulted: what for)". Fiel itself, connectors and skills that only read or build a file format don't count. Don't add the line to an earlier entry that lacks it: there, it wasn't noted.

**The catalog.** If my general instructions or the header say "Skills catalog: [path]", a single SKILLS.md gathers the cards for all my projects. Only the project where it lives writes it, from these lines. Its format and its rule for retiring a skill are at the top of that file.

**My rating.** It is mine: it stays "pending" until I give it. The board asks me for it in "To resolve" and writes it in ANSWERS.md as "Rating: good", "mixed" or "bad", or in my own words. When you apply it (§13), replace "pending" with the rating and its date. An entry that came to the log from an earlier record, and that I can no longer rate from memory, carries "Rating: unrated": the board doesn't ask for it. The rating and the reason for a model change are the only data in an entry that are completed later.

**What we are learning.** Above the entries, the section "What we are learning" gathers the patterns. Each pattern is a Memory element with its card (§2):

    - [MEM-NN] statement · rests on: IT-03, IT-04, IT-07 · date · directional · still open: [another explanation that still fits]

Propose it only when it rests on three iterations or more, and write it when I approve it. It is "directional" while another explanation fits: the kind of work, the effort, the quality of the context. The board counts iterations, corrections and ratings per model, but it doesn't conclude: the conclusions are these cards. If the same pattern shows up in another project, each card cites the other.

**Rules**
- Date and time in the local time set in the general instructions. Use the model's exact name. If you don't know the effort or the reason, don't assume them: "unknown", or ask me.
- It isn't rewritten: corrections are added with their date.
- A failure that coincides with a model change is a data point, not a cause: note it and look first for the component that was missing (§7).
- When it finishes, Claude Code reports its model, its effort, the skills it used and what had to be corrected; whoever writes the records (§16) notes the entry.
- If you can't write to the folder, leave the entry in your closing message so the next chat copies it.

## 15. Starting and closing
**When a work session starts in a project**
1. Read PROJECT-STATE: the context map (§3) and what's pending (§13).
2. Read ANSWERS.md, apply my unapplied answers and reply to my comments (§13).
3. Compare your model with the last entry in the log (§14).
4. Take the work in "In progress", in its order, and open only what the task needs. If that opens a block of work, take the snapshot first (§13).

**When closing an iteration**
1. PROJECT-STATE: "Status", "Open decisions" and "To resolve" up to date (§13), and the count of what you decide alone (§19).
2. Model log: this iteration's entry (§14).
3. Canonical documents: what was decided is recorded (§4), and what was researched, on its record (§18).
4. Dossier, if the project has one (§12).
5. The snapshot, if something changed (§13). Handoff, only if it applies (§5).
6. Signals in "When to evolve the structure" (§4): if one shows up, propose the change.
7. Last line: how many things wait for my answer, how many are on trial and where to see them.

If you lack the tool for a step, leave it in the closing message as "changes to apply", with the exact text.

## 16. Several agents at once
It applies when one agent hands work to others (a coordinator with threads, subagents, agents in parallel) or when two sessions work at the same time in the same project.

**A single writer.** The shared records are written by one agent only: the one that coordinates. They are the decision log, the context documents, PROJECT-STATE, ANSWERS.md, the model log and the dossier. If you are one of several agents, don't write them: end with your "proposal for documents" (§9), with what was left pending and what waits for my answer. The coordinator reviews it, assigns the IDs, gathers on a single line what each one decided without asking (§19) and writes. If nobody coordinates, reread right before writing and check that the ID is free; if you find a clash, tell me.

**Mine, not the threads.** "Open decisions" and "To resolve" show what the product needs from me; "Status", what's left to build. They don't show how each agent is doing: a thread's progress, its branch or a permission to run a command stay in the tool that coordinates. A line can cite the thread or its PR. What is mine to decide or confirm does go to PROJECT-STATE, even when it comes from a thread.

**The tool's memory.** If the tool keeps its own memory of the project, use it for pointers ("decisions are in DECISIONS.md") and operating pitfalls. Decisions, criteria and evidence live in the canonical documents (§4). If that memory contradicts a document, the document wins and you tell me (§5).

**Gate before handing out work.** Before passing work to another agent, declare its level (§6). At level 3, propose the split and wait for my go-ahead; at levels 1 and 2, start and report.

**Shared instructions.** If the tool has project instructions that every agent receives, put the project header and these rules there. What belongs to one repository goes in its CLAUDE.md or AGENTS.md.

**Model log.** The coordinator notes one entry for each agent that closed work in the iteration, with its model (§14).

## 17. Diagnosis (/fiel-en diagnosis)
For when there is too much to review and it isn't clear where to go next. It is meant to take weight off me: if the result is another long report, it failed.

**Before writing**
1. **Read.** PROJECT-STATE, ANSWERS, the recent decisions, the research and, if you have them, the code, its history and the chats. Say what you read and what you couldn't see.
2. **Assumptions and hard constraints.** For each one, where it comes from and what to do with it: validate it, relax it, drop it or respect it.
3. **Context.** What intention, what history and what forces gave the work the shape it has today.
4. **First principles, with polarities.** Impact and effort; reversible and irreversible; easing the bottleneck or optimizing elsewhere (theory of constraints); short-term momentum and scale; proven and experimental; unblocking dependencies or moving ahead separately. Use only the ones that say something here. Say "high" or "low" and why, with no scores, and mark them as inference.
5. **Via negativa and failure mode.** What to stop doing, remove or not start. How what you recommend could fail, and which signal would warn of it.

**What you give me, in this order**
1. Where we are, in two or three sentences: what was achieved, what is holding it back and what weighs most today.
2. Two or three paths that are truly different, one of them recommended, with its reason and what is given up in exchange.
3. What I can let go of.
4. Three to eight concrete actions, with their ID: move, delete, create or comment. Leave "In progress" with three cards or fewer.
5. At the end and briefly, where it comes from: assumptions, forces, polarities, failures and what you couldn't see.

**Afterwards.** I approve action by action; nothing is applied before that. What I approve goes to PROJECT-STATE right away, and a line stays in ANSWERS.md with the next DX- ("DX-01 «Diagnosis» · Diagnosis: … · Way: … · Approved: …"), with its "Applied". That is how the board shows it. Whatever changes the direction also goes to the decision log. If there is an earlier diagnosis, start with what changed since then.

## 18. Research
What was researched has to be quick to find and has to say whether it still holds. Each piece of research (on users, the market, tools, technical matters or design) has a record in EVIDENCE.md, under "## Research" ("## Investigaciones" in Spanish). The long document, if there is one, stays where it is. The prefix INV- is shared with the Spanish version.

    ### INV-01 · How people cook away from home
    - Topic: users | market | tools | technical | design
    - Date: 2026-12-10
    - What for: the decision it had to inform (DEC-12)
    - How: method, sample and sources
    - Findings:
      - What was found
    - Insights:
      - What is concluded from it
    - Status: confirmada | respaldada | direccional | supuesta
    - Review: 2027-06-10, or the condition that invalidates it
    - Document: `path/to/the/document.md`
    - refs: DEC-12, P-21

- Findings are what was seen; insights are what is inferred. They don't mix.
- Before researching or proposing something, check whether there is already a record, and cite it ("refs: INV-01").
- When something learned later contradicts it or makes it stale, add "- Needs review: what changed and where it is recorded", and tell me. Don't correct the earlier findings.
- A record that is past its review date or needs review doesn't support a level 3 decision until it is reviewed.
- When you redo it, adjust the objective and the method to what is already known. The new one gets its own INV-; the earlier one, "- Superseded by: INV-07". It isn't deleted.
- The next number goes on a "Next ID: INV-xx" line, at the start of the section.

## 19. What you decide without asking me
At first, everything you decide on your own goes through me. I stop reviewing one type of decision at a time, based on numbers and once I approve it. If the header or one of the project's criteria asks for more, that wins.

**Do you wait for my yes?**

| What it is | What you do |
|---|---|
| Level 3 (§6). And at any level: money, personal data, legal matters, publishing, deleting, changing a decision of mine and speaking in my name | Prepare it in full and wait for the yes |
| Something I didn't ask for, or that touches more than the work I approved | Propose it first |
| Levels 1 and 2, inside work I already asked for or approved | Do it, and I confirm it afterwards |
| The same, of a type I have already released | Do it and record it "with permission from [me] (DEC-xx)" |

**How it reaches me**
- **Clean.** Before you show me the list, take out what is superseded, what I already decided and what has nothing to decide; its card stays in its document. Say how many you took out, which ones and why.
- **Together.** One "confirm" line per block of work: one DEC- with its points numbered, and each point with its type (text, interface, data or process). I answer "looks good" or "looks good, except 3".
- **"Looks good" approves what I had in view**: the title and the detail, not the "context:". Tell me back what was approved. Anything else, and anything at level 3, is asked separately.

This is how it goes in "To resolve":

    - [ ] [DEC-31] What I decided on the shopping list · confirm · proposed by Claude, 2026-12-29
        I took out 4 you had already decided. (1) Text: the button says "Add". (2) Interface: the aisles start closed. (3) Interface: what has been bought drops to the bottom.
    - [ ] [P-32] An aisle with nothing left to buy is hidden · review · app/list.html · refs: DEC-31
        It is point 4 of DEC-31, drawn from the interface ones. The alternative was to leave it in view, greyed out. Does it stay like this?

**When I release a type.** When all four are true:
1. There is a written rule to tell whether it came out right.
2. It can be undone the same day, and a mistake affects few people.
3. I reviewed ten in a row of that type, picked at random, and changed none. The ones I opened count; the ones I approved in bulk don't.
4. I approve it. You propose it to me with the numbers, and it is recorded as a decision.

What is in the table's first row is never released.

**You keep the count**, in PROJECT-STATE, next to the gate:

    What an agent decides alone: everything goes through [me], clean and together per block. No type released yet. Reviewed in a row with no changes, out of 10: text 0, interface 0, data 0, process 0.

In each block, draw two decisions you already made, of the type that comes up most, until its count is complete. Pick them with a command or with the minutes on the clock, not by eye. Each one goes on its own "review" line, so that I open it. Only those count.

**Once I release it**, you show me one in five, drawn at random; after ten more with no changes, one in ten. If I change one, drawn or not, that type goes back through me in full, its count returns to zero and you propose the rule that was missing (§7). The count belongs to the default model (§14): if I replace it with another one, it starts over; with a new version, what was released goes back to one in five. What another model decides goes through me in full and doesn't add to the count. The numbers are a starting point, not proven rules.

**If another skill or a sheet says who decides** (MESA.md, a RACI matrix), the sheet says who gives the yes, and the table above, whether you wait for it or I confirm it afterwards. If the project's sheet asks for a yes that the table doesn't, the sheet wins. If it is only the other skill's default, the table wins. With no sheet, I give the yes, and there is no need to build one. Votes, answers and the count stay in Fiel's documents.

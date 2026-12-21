---
name: fiel-en
description: Fiel, a context system. Builds, audits and maintains a project's governed context (Decision, Criterion, Memory, World, Standard), its gate, what waits for the person's answer, the model log, Claude Code prompts and the case dossier for telling the project's story.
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
- When several agents work in the project at once (§16).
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
- **Source**: document, evidence, person or conversation (with date).
- **Status**, for facts (Memory and World):
  - *confirmada* (confirmed): verified against primary evidence, or confirmed by someone with the authority to do so.
  - *respaldada* (supported): backed by consistent indirect or derived evidence, without direct verification.
  - *direccional* (directional): a signal useful for orientation, insufficient for deciding.
  - *supuesta* (assumed): an explicit assumption without evidence; it lets work proceed and stays flagged for validation.
  - *simulada* (simulated): deliberately fictional data (for example, in a prototype); never presented as real.
- **Authority**, for judgment (Decision, Criterion, Standard): "approved by [me | client or role], date", or "proposed by Claude", which carries no authority until someone approves it.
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
| INVENTARIO-fuentes, EVIDENCE (formerly EVIDENCIA) | Memory: evidence register with status |
| DECISION-*, DECISIONS (formerly DECISIONES) | Memory: decision log |
| ARCHITECTURE.html | World: the system as it is today, and its progress |
| BUILD-SPEC, CLAUDE.md | Criterion and Standard for building |
| STANDARD (formerly ESTANDAR; created if missing) | Standard: gallery of accepted and rejected examples, with reasons |
| HANDOFF | Memory of one session; ephemeral and optional |
| ANSWERS (formerly RESPUESTAS) | Memory: what I answered outside the chat, dated; lines are only added (§13) |
| MODEL-LOG (formerly BITACORA-MODELOS) | Memory: each iteration with its model, and what we are learning (§14) |
| CASE-DOSSIER (formerly "Dossier del caso") and its addenda | Memory: the record for telling the project's story: case study, article, talk (§12) |

A document can hold elements of several components: what gets classified is each element, not the file.

**Skeleton for new projects**, by size:
- Small: a single CONTEXT.md, with status and map at the top and then the five sections.
- Medium: PROJECT-STATE, CONTEXT (five sections) and DECISIONS.
- Large or building software: also EVIDENCE, STANDARD, BUILD-SPEC, ARCHITECTURE.html and CLAUDE.md.
- If the project's story will be told outside (portfolio, article, "behind the scenes", talk), at any size: also the case dossier (§12).
- At any size: ANSWERS (§13) and MODEL-LOG (§14), next to PROJECT-STATE. In a small project, "Status", "Open decisions" and "To resolve" go in the status block of CONTEXT.md.

**File names.** In English, whatever the project's language: PROJECT-STATE, CONTEXT, DECISIONS, EVIDENCE, STANDARD, ANSWERS, MODEL-LOG and CASE-DOSSIER. The content goes in the project's language. The earlier Spanish names (CONTEXTO, DECISIONES, EVIDENCIA, ESTANDAR, RESPUESTAS, BITACORA-MODELOS and "Dossier del caso") remain valid: each project is renamed when it is touched, not all at once, and with my approval. When renaming, update in the same pass the map, the header and everything that cites the earlier name, and leave a line at the top of the file saying which file it comes from. If a project has the same file under both names, tell me: don't pick one.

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
State at the start of the work which level you're assuming. If unsure, ask.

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

Show me the implications together with the change, separating what is verified from what is inferred; if you find none, say what you reviewed. The decision to go ahead is mine, with those implications in view. In exploration (level 1) it doesn't apply while nothing is applied. In a block for Claude Code, the implications are reviewed when the prompt is built and I approve the block with them in view; if one that wasn't foreseen appears during the build, Claude Code stops and reports it.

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
- **Final report**: what it did, how it verified it, the implications it found, a "proposal for documents" with anything learned that should return to the context, what was left pending and what waits for my answer (written in PROJECT-STATE if the prompt asks for it; otherwise, proposed), its model, its effort level and what had to be corrected, for the model log, and, if the project has a dossier, what should go into it (milestones, decisions with their why, errors and screenshots).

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
6. Review PROJECT-STATE and ANSWERS: what has waited longest for my answer, the unapplied answers, the lines that don't follow the §13 format, what is "proposed by Claude" in the documents and missing from "To resolve", what is blocked with no "until", and what was finished more than four weeks ago. Review the model log too: iterations not noted and ratings pending.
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
10. **Questionnaire · what only you know**: numbered questions about motives, reactions, results, what not to publish and for whom or where it could be told. My answers get folded into the other sections.

**Visibility.** The header says it. With "confidential until … approves", nothing is published without that approval; with "publishable unless marked", everything can be published except what carries a mark. If the header doesn't say, treat it as confidential and ask me. Mark only what departs from the rule: "[public]", "[full case only]" or "[confidential]". In your own project that was born with a client, the client's material is confidential until the client approves publishing it.

**Where it lives.** In the project's documents folder or in a Claude Doc, where the project that writes the story (the website's or another) can read it; never only in memory or a chat. Names: CASE-DOSSIER.md and, for each addendum, CASE-DOSSIER-addendum-N.md, with "since [date]" in its heading; in a Claude Doc, "[Project] · CASE-DOSSIER (date)".

**Addenda.** When the document grows too large (over about 100 KB), open an addendum that continues the numbering. The previous one stays as a snapshot: it isn't rewritten.

## 13. What's pending and my answers
What's left to do in a project already has its place: PROJECT-STATE (in a small project, the status block of CONTEXT.md). This section fixes how it is written there, so I can see it and answer it outside the chat, on the board, and so any agent reads it the same way. There is no separate list: the board only shows these sections.

**Three sections of PROJECT-STATE**
- "Status": the work. Its groups are Done, In progress, Next, Later (what has no turn yet) and Blockers. The order inside "Next" is the priority.
- "Open decisions": what is mine to decide.
- "To resolve": everything else that waits on me: confirm, answer or review.

**How each line is written.** A checkbox, the ID in brackets, the title and then its data, separated by " · ". The detail goes underneath, indented.

    ## Status
    - Done:
      - [x] [P-02] Load the design system · task · 2026-12-18
    - In progress:
      - [ ] [P-03] Shopping list by aisle · feature
          Grouping by aisle is still missing.
    - Next:
      - [ ] [P-04] AA contrast in dark mode · qa
    - Later:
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
| until … | Blockers | What has to happen, or when, to pick it up again |
| date | Done | The day it was finished |
| Other | Where it helps | Where it came from, the file to review, the owner |

**What goes in "To resolve"**
- confirm: something you decided without asking me. You record it where it belongs as "proposed by Claude" (§2), and it goes here with its ID.
- answer: a question of yours that you can't settle without me. Note it the moment you ask it, not at the close: if I leave the chat, it isn't lost. If I answer right there, remove it. A minor clarification stays in the chat.
- review: a deliverable waiting for my sign-off. Say which file.
- An idea I drop ("we'll see later…") or something you offer to do afterwards doesn't go here: it goes to "Status", under "Later".

**So I can answer fast.** Each line in "Open decisions" and "To resolve" carries in its detail, in one or two lines, what I need to answer without opening anything else: what changes with each option and, if approving it allows something hard to undo (publishing, touching data), its implications (§6). If more is needed, add a line underneath that starts with "context:": the board shows the detail in the list and that paragraph when I ask for more context.

**My answers.** I can answer in the chat or on the board. The board doesn't touch PROJECT-STATE or any other document: it only adds a line to ANSWERS.md, next to PROJECT-STATE:

    - YYYY-MM-DD hh:mm · Who · ID «Title» · Answer

The answer starts with what I chose: "Chose: …", "Other decision: …", "Looks good", "Try it", "Approved", "Change: …", "Question: …", "Answer: …" or "Rating: …" (§14). An answer of mine in ANSWERS.md counts as if I had given it in the conversation. If I say one thing there and another in the chat, the most recent one holds, and you tell me.

**Applying an answer.** When a session starts (§15), read ANSWERS.md. An answer is unapplied when it is the last line for its ID. For each one:
- Chose or Other decision: record the decision in the decision log, approved by me, with the date and "board" as its source, and update the documents that cite it (§4, Synchronization).
- Looks good or Approved: the element becomes "approved by [me], date".
- Try it: the element becomes "on trial, approved by [me], date", valid "until further notice". Its line stays in "To resolve" as "on trial · since date".
- Change: make the change, or propose how if it is level 3. Whatever changes an earlier decision marks it as superseded (§2).
- Answer: take it to the document where it belongs.
- Question: reply with a "Replies: …" line in ANSWERS.md. Its line stays in "To resolve".
- If the answer authorizes something at level 3 and the line didn't carry its implications, show them to me before you act.

Then remove the line from PROJECT-STATE (except for "Try it" and "Question") and add to ANSWERS.md:

    - YYYY-MM-DD hh:mm · [chat | Claude Code] · [model] · ID · Applied: what changed and where

ANSWERS.md is Memory: lines are only added; nothing is edited or deleted. If I answer in the chat something that was in "To resolve", apply it the same way and remove the line; there's no need to note it in ANSWERS.md.

**Rules**
- Read PROJECT-STATE right before writing it: it may have changed. Targeted edits, not rewrites.
- What's done stays four weeks under "Done". Anything older moves to the snapshot.
- No credentials and no sensitive data.
- A line that doesn't follow this format isn't lost, but the board marks it as "could not read".

**The snapshot.** When closing an iteration in which something changed, or when I ask for it, write docs/board/BOARD-YYYY-MM-DD_hh-mm.md: what waits for my answer, the work by group and the finished items leaving PROJECT-STATE. It is Memory and is never overwritten. In a project whose documents don't live in a folder on my computer, the board can't read them: there the snapshot is the view, and I answer in the chat.

**The board.** A single HTML file that reads, from each project folder, PROJECT-STATE.md (or CONTEXT.md), ANSWERS.md and MODEL-LOG.md; it also reads them under their earlier Spanish names. Installed as a Claude app, it reads the project folders; in Chrome or Edge, you pick a folder; in Safari or Firefox everything is visible, and the answer is copied to paste into the chat. Where it opens: the file `tablero/fiel-tablero.html` in the Fiel repository, with a double click. To have it as a Claude app, ask Claude to publish it as an artifact with desktop access.

**Introducing it**
- The first time you leave something in "Open decisions" or "To resolve", tell me what you left, that I can answer in the chat or on the board, and how to open it. Note "Board introduced: date" under "Updated", in PROJECT-STATE, and don't repeat it in that project.
- Ask me once where I prefer to see it and give me the line for my general instructions: "I see what waits for my answer on: board | chat". If I say chat, show it to me at the start and at the close.
- At the close of each iteration, end with one line: how many things wait for my answer, how many are on trial and where to see them.

**Moving a project that already exists.** Rewrite "Status" and "Open decisions" in PROJECT-STATE with this format, add "To resolve" and search the documents for what is "proposed by Claude" and not yet approved. If the project kept its pending items somewhere else (another file, an artifact's database), move them here with the same numbers; the earlier place stays as Memory, with a note pointing here. Show me the before and after, and apply when I approve.

**Known limits**
- It isn't proven that two agents can write PROJECT-STATE at the same time without overwriting each other. With several agents, follow §16.
- The board shows up to three options; another one is written with "Other".
- My answers are applied only at an agent's next session in that project.

## 14. Model log
Each project has a MODEL-LOG.md next to PROJECT-STATE. It is Memory: it records which model did each iteration and how it went, to compare with data and not from memory.

**When.** When a work session starts, compare your model with the last entry from the same place (chat or Claude Code). If it changed and you don't know why, ask me. When closing each work iteration (§15), add an entry at the end. Not for quick questions. If both the chat and Claude Code worked in the iteration, there is one entry for each. If the log doesn't exist, create it with the first entry.

**Each entry**

    ### IT-NN · YYYY-MM-DD hh:mm · [exact model] · [chat | Claude Code]
    - Effort: [level | unknown]
    - Work: [feature, task, research, qa, process or publish]
    - Change: from [previous model] · why: [reason | pending]
    - What was done: one line
    - Corrections: [number] · which, in a few words
    - Rating: pending

"Change" goes only when the model differs from the previous entry from the same place. "Corrections" counts what I had to correct or reject; if there were none, 0.

**My rating.** It is mine: it stays "pending" until I give it. The board asks me for it in "To resolve" and writes it in ANSWERS.md as "Rating: good", "mixed" or "bad", or in my own words. When you apply it (§13), replace "pending" with the rating and its date. It is the only data in an entry that is completed later.

**What we are learning.** Above the entries, the section "What we are learning" gathers the patterns. Each pattern is a Memory element with its card (§2):

    - [MEM-NN] statement · rests on: IT-03, IT-04, IT-07 · date · directional · still open: [another explanation that still fits]

Propose it only when it rests on three iterations or more, and write it when I approve it. It is "directional" while another explanation fits: the kind of work, the effort, the quality of the context. The board counts iterations, corrections and ratings per model, but it doesn't conclude: the conclusions are these cards. If the same pattern shows up in another project, each card cites the other.

**Rules**
- Date and time in the local time set in the general instructions. Use the model's exact name. If you don't know the effort or the reason, don't assume them: "unknown", or ask me.
- It isn't rewritten: corrections are added with their date.
- A failure that coincides with a model change is a data point, not a cause: note it and look first for the component that was missing (§7).
- When it finishes, Claude Code reports its model, its effort and what had to be corrected; whoever writes the records (§16) notes the entry.
- If you can't write to the folder, leave the entry in your closing message so the next chat copies it.

## 15. Starting and closing
**When a work session starts in a project**
1. Read PROJECT-STATE: the context map (§3) and what's pending (§13).
2. Read ANSWERS.md and apply my unapplied answers (§13).
3. Compare your model with the last entry in the log (§14).
4. Open only what the task needs.

**When closing an iteration**
1. PROJECT-STATE: "Status", "Open decisions" and "To resolve" up to date (§13).
2. Model log: this iteration's entry (§14).
3. Canonical documents: what was decided is recorded (§4).
4. Dossier, if the project has one (§12).
5. The snapshot, if something changed (§13). Handoff, only if it applies (§5).
6. Signals in "When to evolve the structure" (§4): if one shows up, propose the change.
7. Last line: how many things wait for my answer, how many are on trial and where to see them.

If you lack the tool for a step, leave it in the closing message as "changes to apply", with the exact text.

## 16. Several agents at once
It applies when one agent hands work to others (a coordinator with threads, subagents, agents in parallel) or when two sessions work at the same time in the same project.

**A single writer.** The shared records are written by one agent only: the one that coordinates. They are the decision log, the context documents, PROJECT-STATE, ANSWERS.md, the model log and the dossier. If you are one of several agents, don't write them: end with your "proposal for documents" (§9), with what was left pending and what waits for my answer. The coordinator reviews it, assigns the IDs and writes. If nobody coordinates, reread right before writing and check that the ID is free; if you find a clash, tell me.

**Mine, not the threads.** "Open decisions" and "To resolve" show what the product needs from me; "Status", what's left to build. They don't show how each agent is doing: a thread's progress, its branch or a permission to run a command stay in the tool that coordinates. A line can cite the thread or its PR. What is mine to decide or confirm does go to PROJECT-STATE, even when it comes from a thread.

**The tool's memory.** If the tool keeps its own memory of the project, use it for pointers ("decisions are in DECISIONS.md") and operating pitfalls. Decisions, criteria and evidence live in the canonical documents (§4). If that memory contradicts a document, the document wins and you tell me (§5).

**Gate before handing out work.** Before passing work to another agent, declare its level (§6). At level 3, propose the split and wait for my go-ahead; at levels 1 and 2, start and report.

**Shared instructions.** If the tool has project instructions that every agent receives, put the project header and these rules there. What belongs to one repository goes in its CLAUDE.md or AGENTS.md.

**Model log.** The coordinator notes one entry for each agent that closed work in the iteration, with its model (§14).

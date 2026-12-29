# Package for Claude Code (§9)

Part of the fiel-en skill. The numbers (§) are the sections of SKILL.md.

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
4. **Optimized prompt**, complete and ready to paste. If it depends on an answer I haven't given you, don't write that I gave it: have it look for the answer in the documents first and, if it isn't there, stop and ask me

Save the prompt in the documents folder as the handoff for that step (§5), HANDOFF-YYYY-MM-DD_hh-mm.md, unless the project already keeps them elsewhere. That way it doesn't live only in the chat.

Your job is to reduce uncertainty, not to make the prompt longer.

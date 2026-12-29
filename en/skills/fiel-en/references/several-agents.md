# Several agents at once (§16)

Part of the fiel-en skill. The numbers (§) are the sections of SKILL.md.

**A single writer.** The shared records are written by one agent only: the one that coordinates. They are the decision log, the context documents, PROJECT-STATE, ANSWERS.md, the model log and the dossier. If you are one of several agents, don't write them: end with your "proposal for documents" (§9), with what was left pending and what waits for my answer. The coordinator reviews it, assigns the IDs, gathers on a single line what each one decided without asking (§19) and writes. If nobody coordinates, reread right before writing and check that the ID is free; if you find a clash, tell me.

**Mine, not the threads.** "Open decisions" and "To resolve" show what the product needs from me; "Status", what's left to build. They don't show how each agent is doing: a thread's progress, its branch or a permission to run a command stay in the tool that coordinates. A line can cite the thread or its PR. What is mine to decide or confirm does go to PROJECT-STATE, even when it comes from a thread.

**The tool's memory.** If the tool keeps its own memory of the project, use it for pointers ("decisions are in DECISIONS.md") and operating pitfalls. Decisions, criteria and evidence live in the canonical documents (§4). If that memory contradicts a document, the document wins and you tell me (§5).

**Gate before handing out work.** Before passing work to another agent, declare its level (§6). At level 3, propose the split and wait for my go-ahead; at levels 1 and 2, start and report.

**Shared instructions.** If the tool has project instructions that every agent receives, put the project header and these rules there. What belongs to one repository goes in its CLAUDE.md or AGENTS.md.

**Model log.** The coordinator notes one entry for each agent that closed work in the iteration, with its model (§14).

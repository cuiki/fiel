# Case dossier (§12)

Part of the fiel-en skill. The numbers (§) are the sections of SKILL.md.

**What it is.** Working material for writing the case: facts, dates, decisions, quotes and images. It isn't the story. It's a Memory register, dated and never rewritten; it isn't a new component. It is the source for any telling of the project: the portfolio case, a magazine article, a behind-the-scenes site, a talk, or a case for designers, hiring managers, potential clients or the general public. That's why it records facts and not one version of the story: each output chooses what to tell, for whom and in what tone, and respects visibility. The format comes from the Product Design Strategic Journal's dossier.

**When.** At the close of each iteration (a session with significant work, a version or a delivery), propose the new entries and write them once I approve. Until then they wait on a "review" line in "To resolve", with each entry numbered; if there are more than three, the full text goes in a file that line cites. A short session leaves a few lines: don't pad. The handoff serves the next session and the dossier serves the story: one doesn't replace the other.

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

# The board (§13)

Part of the fiel-en skill. The numbers (§) are the sections of SKILL.md.

**The board.** A single HTML file that reads, from each project folder, PROJECT-STATE.md (or CONTEXT.md), ANSWERS.md, MODEL-LOG.md, the research in EVIDENCE.md (§18), the questionnaire questions in its dossiers (§12) and the skills catalog, if it lives there (§14); it also reads them under their earlier Spanish names. To give context it reads, in the project's documents, the elements each line cites, and it shows or opens the files it mentions. When several "confirm" lines cite the same element, I can answer them together: the board writes one line for each. "Status" is shown in columns (Not now, Maybe, In progress, Blocked and Done), and there I order, move and delete the cards; one I moved says "To apply" until an agent writes its "Applied". Each card has a thread with my comments, your replies and its moves. One that goes without activity for the days I chose on the board is marked as stalled and then moves by itself to "Not now", except in "Blocked". "Diagnose" does a short version of §17, from the documents only. Installed as a Claude app, it reads the folders I choose; in Chrome or Edge, you pick a folder; in Safari or Firefox everything is visible, and the answer is copied to paste into the chat. I can turn a project off to stop seeing it: its files don't change. Where it opens: the file `tablero/fiel-tablero.html` in the Fiel repository, with a double click. To have it as a Claude app, ask Claude to publish it as an artifact with desktop access.

**Introducing it**
- The first time you leave something in "Open decisions" or "To resolve", tell me what you left, that I can answer in the chat or on the board, and how to open it. Note "Board introduced: date" under "Updated", in PROJECT-STATE, and don't repeat it in that project.
- Ask me once where I prefer to see it and give me the line for my general instructions: "I see what waits for my answer on: board | chat". If I say chat, show it to me at the start and at the close.
- At the close of each iteration, end with one line: how many things wait for my answer, how many are on trial and where to see them.

**Known limits**
- It isn't proven that two agents can write PROJECT-STATE at the same time without overwriting each other. With several agents, follow §16.
- The board shows up to three options; another one is written with "Other".
- My answers are applied only at an agent's next session in that project.

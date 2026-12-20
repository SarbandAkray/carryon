---
name: carryon-resume
allowed-tools: Bash(node ${CLAUDE_SKILL_DIR}/scripts/carryon.mjs *)
description: Resume an interrupted task after a power cut, shutdown, crash, running out of tokens, or switching to another AI. Reads the .carryon/ checkpoint, checks the real repo state (git status, half-written or missing files, conflicts), and continues from the first unfinished step.
---

Resume interrupted work.

The helper script is `scripts/carryon.mjs` in this skill's directory (Node.js, no packages).

1. Run `node ${CLAUDE_SKILL_DIR}/scripts/carryon.mjs resume` and read the whole report. It compares the saved checkpoint with the real repo.
2. Tell the user in a few lines: the goal, what is done, what remains, and every warning.
3. Inspect each flagged file before touching it. Treat half-written files as suspect: check and finish or fix them.
4. Do NOT ask the user to confirm. Continue immediately from the first unfinished step and keep going until every remaining step is done. Only ask a question if you need more explanation about the task itself (for example, a requirement that is genuinely unclear). Never ask permission to proceed, and never ask whether to continue. Keep the checkpoint updated by rewriting `.carryon/plan.json` and running `node ${CLAUDE_SKILL_DIR}/scripts/carryon.mjs set --file .carryon/plan.json`, as `/carryon-start` describes.

Reply to the user in the language they write in (English, Kurdish Sorani, Arabic or any other).

If the report says no checkpoint was found, say plainly that nothing was saved for this project.

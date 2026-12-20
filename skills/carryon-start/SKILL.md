---
name: carryon-start
description: Start interruption-safe tracking of the current task. Saves a checkpoint (goal, steps, notes) in .carryon/ so work can be resumed after a power cut, shutdown, crash, running out of tokens, or switching to another AI, with /carryon-resume. Use at the beginning of any multi-step task.
argument-hint: <short description of the task>
allowed-tools: Bash(node ${CLAUDE_SKILL_DIR}/scripts/carryon.mjs *)
---

Start tracking this task so it survives a power cut: $ARGUMENTS

The helper script is `scripts/carryon.mjs` in this skill's directory (Node.js, no packages). Call it as `node ${CLAUDE_SKILL_DIR}/scripts/carryon.mjs <command>`.

1. Run `init`. It creates `.carryon/` in the project and adds it to `.gitignore`. Safe to repeat.
2. Break the task into small, concrete steps. Write the plan with your file-writing tool to `.carryon/plan.json`:
   `{"goal":"...","steps":[{"id":1,"text":"...","state":"todo"}],"decisions":[],"notes":""}`
   Step states are `todo`, `in_progress`, `done`. Then save it with one plain command (no pipes):
   `node ${CLAUDE_SKILL_DIR}/scripts/carryon.mjs set --file .carryon/plan.json`
3. While working, rewrite `.carryon/plan.json` with the full updated `steps` array and a `notes` line saying exactly where you are, then run `set --file .carryon/plan.json` again: after every finished step, and before any large or risky edit. Do not skip this; it is the only thing that survives a power cut.
4. When everything is finished, run `clear`.

Reply to the user in the language they write in (English, Kurdish Sorani, Arabic or any other).

Then begin the task.

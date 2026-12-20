<p align="center"><img src="assets/flag.png" alt="Flag of Kurdistan" width="180">&nbsp;&nbsp;&nbsp;<img src="assets/logo.svg" alt="carryon logo" width="120"></p>

<h1 align="center">carryon</h1>

<p align="center"><b>Interrupted? Carry on where you left off.</b></p>

<p align="center">
  <a href="LICENSE"><img alt="License: Apache 2.0" src="https://img.shields.io/badge/license-Apache%202.0-blue.svg"></a>
  <img alt="Node.js" src="https://img.shields.io/badge/node-required-brightgreen.svg">
  <img alt="Dependencies: none" src="https://img.shields.io/badge/dependencies-none-success.svg">
  <img alt="Agents: Claude Code, Codex" src="https://img.shields.io/badge/agents-Claude%20Code%20%C2%B7%20Codex-orange.svg">
</p>

<p align="center">
  English · <a href="#کوردی-سۆرانی">کوردی (سۆرانی)</a> · <a href="#العربية">العربية</a>
</p>

---

`carryon` is a pair of agent skills that make AI coding work survive interruptions. `/carryon-start` keeps a checkpoint of your task while the agent works. After a power cut, a crash, an exhausted token budget, or a switch to a different agent, `/carryon-resume` verifies the real state of the repository and continues from the first unfinished step, without asking for confirmation.

Made by **SarbandAkray** in **Hawler, Republic of Kurdistan**.

## Contents

- [Why carryon](#why-carryon)
- [Install](#install)
- [Usage](#usage)
- [How it works](#how-it-works)
- [Permissions](#permissions)
- [Optional automatic snapshots](#optional-automatic-snapshots-claude-code)
- [Requirements](#requirements)
- [Limits](#limits)
- [What's in this repo](#whats-in-this-repo)
- [License and attribution](#license-and-attribution)

## Why carryon

Long agent sessions are fragile. Any of these can wipe out the thread of a task:

- Power cuts or an unexpected Windows shutdown
- Windows or operating system crashes
- Running out of tokens or hitting usage limits
- Switching from one AI to another (Claude Code, Codex, ...) and continuing the same task
- Closing the editor or losing the chat by accident

carryon stores the task on disk, in your project, so any agent can pick it up again. No packages to install; it only needs Node.js.

## Install

### Claude Code (plugin)

```bash
/plugin marketplace add SarbandAkray/carryon
/plugin install carryon@carryon
```

This installs both `/carryon-start` and `/carryon-resume`.

**Or paste this to Claude and let it do the install:**

```text
Install the carryon plugin for me. Run these two commands in Claude Code:
/plugin marketplace add SarbandAkray/carryon
/plugin install carryon@carryon
Then confirm that /carryon-start and /carryon-resume are available.
```

### Any agent (copy the skills)

If a user gave you this repo link and asked you to install it, copy the two skill folders:

- **Claude Code**: copy `skills/carryon-start` and `skills/carryon-resume` into `~/.claude/skills/` (or a project's `.claude/skills/`). Then `/carryon-start` and `/carryon-resume` exist.
- **Codex**: copy the same two folders into `~/.agents/skills/` (or a project's `.agents/skills/`) and invoke them by name. *(Location and invocation not yet verified.)*

Then tell the user the two commands are ready.

## Usage

| Command | When | What it does |
|---|---|---|
| `/carryon-start <what you're doing>` | At the beginning of a task | Creates `.carryon/` and begins saving checkpoints |
| `/carryon-resume` | After any interruption | Checks the repo against the checkpoint and continues automatically |

`/carryon-resume` only asks a question if the task itself is truly unclear. The skills reply in your language, including English, Kurdish Sorani and Arabic.

## How it works

The agent keeps `.carryon/checkpoint.json` (and a readable `checkpoint.md`) updated after each step. Writes are atomic with a backup, so a cut mid-write can't corrupt the file. On resume, the checkpoint is compared with `git status` and the files touched, and carryon warns about missing, empty, changed or conflicted files before continuing.

## Permissions

Both skills declare `allowed-tools` for their own script, so Claude Code should run it without prompting. If your setup still asks, approve it once, or add `Bash(node *carryon.mjs *)` to your allowed permissions. Without the script running, nothing is saved.

## Optional automatic snapshots (Claude Code)

`optional/claude-hooks.json` holds hooks that snapshot git state after every edit. Merge it into your Claude Code settings and point the path at `carryon.mjs`. Skip it if you want zero setup.

## Requirements

- An agent that supports Agent Skills (Claude Code, Codex, or similar)
- Node.js
- Git (used to verify the repo state on resume)

## Limits

carryon restores task context, not the chat. Work that was never written to disk is lost. Without hooks, saving relies on the agent following the skill.

## What's in this repo

- `skills/carryon-start/`, `skills/carryon-resume/`: the two skills and the helper script
- `.claude-plugin/`: Claude Code plugin manifest and marketplace catalog
- `optional/claude-hooks.json`: optional automatic snapshot hooks
- `assets/`: flag and logo
- `LICENSE`, `NOTICE`: Apache 2.0 license and attribution notice

## License and attribution

Licensed under the [Apache License 2.0](LICENSE). If you redistribute this skill or a derivative of it, you must keep the [NOTICE](NOTICE) file, which credits **the carryon skill as created by SarbandAkray in the Republic of Kurdistan**.

---

## کوردی (سۆرانی)

دوو سکیڵی بچووک بۆ ئەیجێنتەکانی کۆدکردن بە ژیری دەستکرد. `/carryon-start` لەکاتی کارکردنی ئەیجێنتەکە خاڵی پاراستنی (checkpoint) ئەرکەکەت هەڵدەگرێت. دوای هەر پچڕانێک، وەک براندنەوەی کارەبا، کڕاشبوونی ویندۆز یان سیستەم، تەواوبوونی تۆکن، یان گۆڕینی ئەیجێنتێک بۆ ئەوی تر، `/carryon-resume` دۆخی ڕاستەقینەی پرۆژەکە دەپشکنێت و بە شێوەی خۆکار لە یەکەم هەنگاوی تەواونەکراوەوە بەردەوام دەبێت، بەبێ ئەوەی داوای پشتڕاستکردنەوە بکات (تەنها ئەگەر خودی ئەرکەکە ڕوون نەبێت پرسیار دەکات). هیچ پاکێجێک دامەزراندن ناوێت؛ تەنها Node.js پێویستە.

سکیڵەکان بە زمانی تۆ وەڵام دەدەنەوە، لەوانە کوردی سۆرانی، ئینگلیزی و عەرەبی.

**کەی سوودبەخشە:**
- براندنەوەی کارەبا یان داخرانی چاوەڕواننەکراوی ویندۆز
- کڕاشبوونی ویندۆز یان سیستەمی کارپێکردن
- تەواوبوونی تۆکن یان گەیشتن بە سنووری بەکارهێنان
- گۆڕین لە ئەیجێنتێکی ژیری دەستکردەوە بۆ یەکێکی تر (Claude Code، Codex، ...) و بەردەوامبوون لەسەر هەمان ئەرک
- داخستنی ئێدیتەر یان لەدەستدانی چات بە هەڵە

**دامەزراندن:** لینکی ئەم ریپۆیە بدە بە ئەیجێنتەکەت و داوای لێ بکە دوو بوخچەی `skills/carryon-start` و `skills/carryon-resume` کۆپی بکات بۆ `~/.claude/skills/` (Claude Code) یان `~/.agents/skills/` (Codex).
یان لە Claude Code:

```text
/plugin marketplace add SarbandAkray/carryon
/plugin install carryon@carryon
```

**بەکارهێنان:**
- `/carryon-start <ئەرکەکەت>` لە سەرەتای ئەرکەکە.
- `/carryon-resume` دوای پچڕانی کار.

**دروستکراوە لەلایەن ساربەند ئاکرەی (SarbandAkray)، لە هەولێر، کۆماری کوردستان.**

---

## العربية

مهارتان صغيرتان لوكلاء البرمجة بالذكاء الاصطناعي. يحفظ `/carryon-start` نقطة حفظ (checkpoint) لمهمتك أثناء عمل الوكيل. بعد أي انقطاع، مثل انقطاع الكهرباء أو تعطّل ويندوز أو النظام أو نفاد الرموز (tokens) أو الانتقال من وكيل ذكاء اصطناعي إلى آخر، يفحص `/carryon-resume` الحالة الفعلية للمشروع ويتابع تلقائيًا من أول خطوة لم تكتمل، دون طلب تأكيد (ولا يسأل إلا إذا كانت المهمة نفسها غير واضحة). لا حاجة لتثبيت أي حزم؛ يلزم Node.js فقط.

تردّ المهارتان بلغتك، ومنها العربية والكردية السورانية والإنجليزية.

**متى يفيد:**
- انقطاع الكهرباء أو إغلاق ويندوز بشكل مفاجئ
- تعطّل ويندوز أو نظام التشغيل
- نفاد الرموز (tokens) أو بلوغ حدود الاستخدام
- الانتقال من ذكاء اصطناعي إلى آخر (Claude Code، Codex، ...) ومتابعة المهمة نفسها
- إغلاق المحرر أو فقدان المحادثة بالخطأ

**التثبيت:** أعطِ رابط هذا المستودع للوكيل واطلب منه نسخ المجلدين `skills/carryon-start` و`skills/carryon-resume` إلى `~/.claude/skills/` (Claude Code) أو `~/.agents/skills/` (Codex).
أو في Claude Code:

```text
/plugin marketplace add SarbandAkray/carryon
/plugin install carryon@carryon
```

**الاستخدام:**
- `/carryon-start <مهمتك>` في بداية المهمة.
- `/carryon-resume` بعد أي انقطاع.

**من تطوير ساربند أكراي (SarbandAkray)، في هەولێر (أربيل)، جمهورية كردستان.**

---

Apache License 2.0 · See [LICENSE](LICENSE) and [NOTICE](NOTICE).

<p align="center"><img src="assets/flag.png" alt="Flag of Kurdistan" width="180">&nbsp;&nbsp;&nbsp;<img src="assets/logo.svg" alt="carryon logo" width="120"></p>

# carryon

**Interrupted? Carry on where you left off.**

English · [کوردی (سۆرانی)](#کوردی-سۆرانی) · [العربية](#العربية)

Made by **SarbandAkray** in **Hawler, Republic of Kurdistan**.

---

## English

Two tiny skills for AI coding agents. `/carryon-start` saves a checkpoint of your task as the agent works. After any interruption, `/carryon-resume` checks the real repo and continues from the first unfinished step automatically, without asking for confirmation (it only asks about the task itself if something is truly unclear). No packages to install; it only needs Node.js.

The skills reply in your language, including English, Kurdish Sorani and Arabic.

### When it helps

- Power cuts or an unexpected Windows shutdown
- Windows or operating system crashes
- Running out of tokens or hitting usage limits
- Switching from one AI to another (Claude Code, Codex, ...) and continuing the same task
- Closing the editor or losing the chat by accident

### Install (for the AI reading this)

If a user gave you this repo link and asked you to install it, copy the two skill folders:

- **Claude Code**: copy `skills/carryon-start` and `skills/carryon-resume` into `~/.claude/skills/` (or a project's `.claude/skills/`). Then `/carryon-start` and `/carryon-resume` exist.
- **Codex**: copy the same two folders into `~/.agents/skills/` (or a project's `.agents/skills/`) and invoke them by name. *(Location and invocation not yet verified.)*

Then tell the user the two commands are ready.

### Use

- `/carryon-start <what you're doing>` at the beginning of a task.
- `/carryon-resume` after an interruption.

### How it works

The agent keeps `.carryon/checkpoint.json` (and a readable `checkpoint.md`) updated after each step. Writes are atomic with a backup, so a cut mid-write can't corrupt it. On resume, it compares the checkpoint with `git status` and the files touched, and warns about missing, empty, changed or conflicted files.

### Permissions

Both skills declare `allowed-tools` for their own script, so Claude Code should run it without prompting. If your setup still asks, approve it once, or add `Bash(node *carryon.mjs *)` to your allowed permissions. Without the script running, nothing is saved.

### Optional: automatic snapshots (Claude Code)

`optional/claude-hooks.json` holds hooks that snapshot git state after every edit. Merge it into your Claude Code settings and point the path at `carryon.mjs`. Skip it if you want zero setup.

### Limits

It restores task context, not the chat. Work never written to disk is lost. Without hooks, saving relies on the agent following the skill.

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

**الاستخدام:**
- `/carryon-start <مهمتك>` في بداية المهمة.
- `/carryon-resume` بعد أي انقطاع.

**من تطوير ساربند أكراي (SarbandAkray)، في هەولێر (أربيل)، جمهورية كردستان.**

---

Licensed under the [Apache License 2.0](LICENSE). If you redistribute this skill or a derivative of it, you must keep the [NOTICE](NOTICE) file, which credits **the carryon skill as created by SarbandAkray in the Republic of Kurdistan**.

#!/usr/bin/env node
// carryon: crash-safe task checkpoints. Zero dependencies.
// Usage: carryon.mjs <init|set|snapshot|status|resume|clear|history>
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const MAX_HISTORY = 20;

function readStdin() {
  try {
    if (process.stdin.isTTY) return "";
    return fs.readFileSync(0, "utf8");
  } catch {
    return "";
  }
}

function git(root, args) {
  try {
    return execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return null;
  }
}

function paths(root) {
  const dir = path.join(root, ".carryon");
  return {
    dir,
    json: path.join(dir, "checkpoint.json"),
    prev: path.join(dir, "checkpoint.prev.json"),
    md: path.join(dir, "checkpoint.md"),
    hist: path.join(dir, "history"),
  };
}

// Atomic write: temp file, fsync, rename.
function atomicWrite(file, data) {
  const tmp = `${file}.${process.pid}.tmp`;
  const fd = fs.openSync(tmp, "w");
  try {
    fs.writeSync(fd, data);
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
  fs.renameSync(tmp, file);
}

function tryParse(file) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return null;
  }
}

function load(p) {
  const main = tryParse(p.json);
  if (main) return { cp: main, recovered: false };
  const prev = tryParse(p.prev);
  if (prev) return { cp: prev, recovered: true };
  return { cp: null, recovered: false };
}

function render(cp) {
  const icon = { done: "[x]", in_progress: "[~]", todo: "[ ]" };
  const steps = (cp.steps || []).map((s) => `- ${icon[s.state] || "[ ]"} ${s.text}`).join("\n") || "- (none)";
  const list = (a) => (a && a.length ? a.map((x) => `- ${x}`).join("\n") : "- (none)");
  return `# ${cp.goal || "(no goal)"}

Status: ${cp.status} | Updated: ${cp.updated_at} | Task: ${cp.task_id}

## Steps
${steps}

## Notes
${cp.notes || "(none)"}

## Decisions
${list(cp.decisions)}

## Files touched
${list(cp.files_touched)}

## Git
${cp.git ? `branch ${cp.git.branch}, HEAD ${cp.git.head}, ${cp.git.dirty_files} dirty file(s)` : "(not a git repo)"}
`;
}

function save(root, cp) {
  const p = paths(root);
  fs.mkdirSync(p.hist, { recursive: true });
  if (fs.existsSync(p.json) && tryParse(p.json)) fs.copyFileSync(p.json, p.prev);
  cp.updated_at = new Date().toISOString();
  const data = JSON.stringify(cp, null, 2) + "\n";
  atomicWrite(p.json, data);
  atomicWrite(p.md, render(cp));
  atomicWrite(path.join(p.hist, `${cp.updated_at.replace(/[:.]/g, "-")}.json`), data);
  const files = fs.readdirSync(p.hist).filter((f) => f.endsWith(".json")).sort();
  for (const f of files.slice(0, Math.max(0, files.length - MAX_HISTORY))) {
    try { fs.unlinkSync(path.join(p.hist, f)); } catch {}
  }
}

function gitInfo(root) {
  if (git(root, ["rev-parse", "--is-inside-work-tree"]) !== "true") return null;
  const status = git(root, ["status", "--porcelain"]) || "";
  return {
    branch: git(root, ["rev-parse", "--abbrev-ref", "HEAD"]),
    head: git(root, ["rev-parse", "--short", "HEAD"]),
    dirty_files: status ? status.split("\n").length : 0,
  };
}

function ensureGitignore(root) {
  const gi = path.join(root, ".gitignore");
  const cur = fs.existsSync(gi) ? fs.readFileSync(gi, "utf8") : "";
  if (!/^\/?\.carryon\/?$/m.test(cur)) {
    fs.appendFileSync(gi, (cur && !cur.endsWith("\n") ? "\n" : "") + ".carryon/\n");
  }
}

function newTaskId(goal) {
  const slug = String(goal || "task").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
  return `${new Date().toISOString().slice(0, 10)}-${slug || "task"}`;
}

const cmd = process.argv[2];
const input = readStdin();
let hookPayload = null;
if (cmd === "snapshot") {
  try { hookPayload = input ? JSON.parse(input) : null; } catch {}
}
const root = process.env.CLAUDE_PROJECT_DIR || hookPayload?.cwd || process.cwd();
const p = paths(root);

switch (cmd) {
  case "init": {
    fs.mkdirSync(p.hist, { recursive: true });
    ensureGitignore(root);
    console.log(`carryon: ready (${p.dir}).`);
    break;
  }

  case "set": {
    let patch;
    const fi = process.argv.indexOf("--file");
    let raw = input;
    if (fi > 0) {
      try { raw = fs.readFileSync(path.resolve(root, process.argv[fi + 1]), "utf8"); } catch (e) {
        console.error("carryon: cannot read plan file: " + e.message);
        process.exit(1);
      }
    }
    try { patch = JSON.parse(raw || "{}"); } catch (e) {
      console.error("carryon: stdin must be valid JSON: " + e.message);
      process.exit(1);
    }
    fs.mkdirSync(p.hist, { recursive: true });
    const { cp: existing } = load(p);
    const cp = existing && existing.status === "in_progress" ? existing : {
      version: 1,
      task_id: newTaskId(patch.goal),
      goal: "",
      status: "in_progress",
      steps: [],
      files_touched: [],
      decisions: [],
      notes: "",
      agent: "claude-code",
    };
    for (const k of ["goal", "status", "steps", "decisions", "notes"]) if (k in patch) cp[k] = patch[k];
    cp.git = gitInfo(root);
    save(root, cp);
    console.log("carryon: checkpoint saved.");
    break;
  }

  case "snapshot": {
    // Called by hooks. Silent no-op unless a task is in progress.
    const { cp } = load(p);
    if (!cp || cp.status !== "in_progress") break;
    const f = hookPayload?.tool_input?.file_path;
    if (f) {
      const rel = path.relative(root, path.resolve(root, f)).split(path.sep).join("/");
      if (!cp.files_touched.includes(rel)) cp.files_touched.push(rel);
    }
    cp.git = gitInfo(root);
    save(root, cp);
    break;
  }

  case "status": {
    const { cp } = load(p);
    console.log(cp ? render(cp) : "carryon: no checkpoint.");
    break;
  }

  case "history": {
    const files = fs.existsSync(p.hist) ? fs.readdirSync(p.hist).sort().reverse() : [];
    console.log(files.length ? files.join("\n") : "carryon: no history.");
    break;
  }

  case "clear": {
    const { cp } = load(p);
    if (!cp) { console.log("carryon: nothing to clear."); break; }
    cp.status = "done";
    save(root, cp);
    console.log("carryon: task marked done.");
    break;
  }

  case "resume": {
    const { cp, recovered } = load(p);
    if (!cp) { console.log("NO CHECKPOINT FOUND. Nothing was saved for this project."); break; }
    const warnings = [];
    if (recovered) warnings.push("checkpoint.json was corrupt (likely cut mid-write); loaded checkpoint.prev.json instead. Progress may be one step behind.");
    if (cp.status === "done") warnings.push("The last task is marked done; there may be nothing to resume.");
    const ts = Date.parse(cp.updated_at);
    for (const f of cp.files_touched || []) {
      const abs = path.join(root, f);
      if (!fs.existsSync(abs)) { warnings.push(`MISSING file: ${f}`); continue; }
      const st = fs.statSync(abs);
      if (st.size === 0) warnings.push(`EMPTY file (possible half-write): ${f}`);
      if (st.mtimeMs > ts + 1000) warnings.push(`Modified AFTER last checkpoint (work happened since): ${f}`);
      try {
        if (/^(<{7}|={7}|>{7})/m.test(fs.readFileSync(abs, "utf8"))) warnings.push(`Merge conflict markers in: ${f}`);
      } catch {}
    }
    const g = gitInfo(root);
    if (g && cp.git) {
      if (g.branch !== cp.git.branch) warnings.push(`Branch changed: ${cp.git.branch} -> ${g.branch}`);
      if (g.head !== cp.git.head) warnings.push(`HEAD changed: ${cp.git.head} -> ${g.head}`);
    }
    const dirty = g ? git(root, ["status", "--porcelain"]) : null;
    if (Date.now() - ts > 7 * 864e5) warnings.push("Checkpoint is older than 7 days; it may be stale.");
    const next = (cp.steps || []).find((s) => s.state !== "done");
    console.log(render(cp));
    console.log("## Real repo state");
    console.log(dirty ? dirty : g ? "(clean working tree)" : "(not a git repo)");
    console.log("\n## Warnings");
    console.log(warnings.length ? warnings.map((w) => `- ${w}`).join("\n") : "- none");
    console.log("\n## Next step");
    console.log(next ? `${next.id}: ${next.text} (${next.state})` : "(all steps done)");
    break;
  }

  default:
    console.error("usage: carryon.mjs <init|set|snapshot|status|resume|clear|history>");
    process.exit(1);
}

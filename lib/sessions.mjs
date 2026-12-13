/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch Sessions (digiSpace Edition - v1.4)
 *     - File Name: sessions.mjs
 *     - Relative Path: lib/sessions.mjs
 *     - Artifact Type: library
 *     - Version: 1.4.0
 *     - Date: 12/12/2026
 *     - Update: Saturday, December 12, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.4.0 (12/12/2026) — A turn the transcript opened before the running
 *       process started is the last process's, cut off by a restart: the turn
 *       in progress is timed from when this process said busy, or from its
 *       start, in the now line, the board and the Live view; a tool call made
 *       before the process started is not open.
 *     - 1.3.2 (12/10/2026) [dendogg + Anthropic - Claude Opus 5.5] — The
 *       slugFor example takes an invented project, and the sync-client comment
 *       names no product.
 *     - 1.3.1 (12/11/2026) — A
 *       session's project is named by collect.mjs's folderName, as the
 *       project list names it: a Windows-form path by its last folder on any
 *       machine, any other path as this machine splits it.
 *     - 1.3.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — A feed
 *       event whose tool call involves an image carries img and its
 *       tool-use id, so the page can open the image in its row.
 *     - 1.2.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — Every
 *       Claude on the machine: activity() gives each session its state, the
 *       action an open one has under way, the turn's output tokens and its
 *       background commands still running, and lists the desktop app's
 *       chats; projectWork() adds a card for each session at work with no
 *       run going. The desktop app's Code sessions are found by their
 *       transcripts and records, open while the app runs, their turns closed
 *       at the model's final answer since they write no turn_duration. An
 *       interrupt ends a turn and is no prompt; a custom title wins; registry
 *       entries naming another machine are skipped. workflowsRunning follows
 *       the collector's rule (it read 0 while a run's agents wrote and its
 *       journal sat still).
 *     - 1.1.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — For
 *       the Live view's focus board: activity() lists every subagent of the
 *       sessions open or written since a time, in every project, from meta
 *       files and modified times; projectWork() gives one project's
 *       subagents and background commands with the running agents' tokens
 *       and latest action. A notification queued while Claude was busy now
 *       finishes its task (such commands read as running for good); a
 *       command keeps its output file, whose modified time says when it
 *       last wrote; a workflow's task is named by its run.
 *     - 1.0.1 (11/16/2026) [dendogg + Anthropic - Claude Opus 5.5] — A
 *       background command launched before the session's Claude Code
 *       process started reads as stopped: a restart ends it without a
 *       notification, and it had been counted as running for good.
 *     - 1.0.0 (11/16/2026) [dendogg + Anthropic - Claude Opus 5.5] — First
 *       version, for the Sessions view.
 *
 * ✒ Description:
 *     Everything Claude is doing on this machine, not only workflow runs:
 *     every terminal session that is open, the desktop app's Code sessions
 *     and chats, what each is doing this second, and what it has done. A session is its own transcript (the
 *     person's prompts, Claude's replies and every tool call), the subagents
 *     it started, the workflow runs it launched and the commands it left
 *     running in the background. It only reads.
 *
 * ✒ Key Features:
 *     - Open sessions from Claude Code's own registry (~/.claude/sessions),
 *       each confirmed against the process list, with the busy or idle
 *       status Claude Code itself writes; closed sessions from transcripts
 *       written in the last 24 hours
 *     - The main thread read with the agent rules (calls paired with
 *       results, tests and commits judged by their output) plus what only a
 *       session holds: prompts, slash commands, finished turns and their
 *       durations, messages queued mid-turn, task notifications, the title,
 *       the permission mode and the cost record
 *     - Subagents from the session's subagents folder, background shells and
 *       workflows from their launch results, each finished by its
 *       notification
 *     - A "now" sentence for each session, with where it came from
 *     - One merged feed across every lane of a session, and one across every
 *       active session on the machine
 *     - Large transcripts read from their last 16 MB, said to be partial
 *     - activity() and projectWork(): what is running or finished in each
 *       project outside its workflow runs, for the Live view's board,
 *       sessions at work included
 *     - The desktop app's Code sessions (no registry entry: open while the
 *       app runs and the transcript moves) and its chats, from desktop.mjs
 *     - Registry entries from another machine (pidDomain) never matched
 *
 * ✒ Usage Instructions:
 *     const s = createSessions({ root, collector, health });
 *     await s.list()                          // every open and recent session
 *     await s.view({ session: id, lane: 'all' })   // the page's payload
 *     await s.projectWork(slug, { since })   // { since, items: [agents, commands] }
 *
 * ✒ Examples:
 *     slugFor('C:\\work\\Shop')               // 'C--work-Shop'
 *     userKind({ type: 'user', message: { content: 'hi' } })   // { kind: 'prompt', text: 'hi' }
 *     taskNote('<task-id>b1</task-id><status>completed</status>')   // { id: 'b1', status: 'completed', ... }
 *
 * ✒ Other Important Information:
 *     - Dependencies: Node.js 20+; read.mjs, claude.mjs, evidence.mjs,
 *       desktop.mjs, git.mjs (exec); tasklist on Windows (optional; a
 *       signal probe otherwise)
 *     - Compatible platforms: Windows 11 (primary), macOS, Linux
 *     - Limits: the registry and transcript formats are Claude Code's own
 *       and undocumented; a session started before the registry existed is
 *       seen only through its transcript
 * ----------------------------------------------------------------------------
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { readNewAsync, readJson, parseLine } from './read.mjs';
import { freshAgent, ingestAgentLine, agentStats, feedOf, readMeta, resultText, pushEvent } from './claude.mjs';
import { excerpt, prov } from './evidence.mjs';
import { exec } from './git.mjs';
import { DESKTOP_ID, newestIn } from './desktop.mjs';
import { folderName } from './collect.mjs';

export const SESSION_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export { DESKTOP_ID };
export const LANE_ID = /^(?:all|main|[\w-]{1,64})$/;
/** A run with no saved record is running while something in it was written this recently, as the collector says. */
const RUN_STALE_MS = 30 * 60 * 1000;
/** The stop reasons that end the model's turn; tool_use and pause_turn carry on. */
const TERMINAL = /^(?:end_turn|stop_sequence|max_tokens|refusal)$/;
/** A closed session stays on the list this long after its transcript was last written. */
export const RECENT_MS = 24 * 3600 * 1000;
/** A closed session written this recently still feeds the machine-wide activity. */
export const ACTIVE_MS = 15 * 60 * 1000;
/** A running subagent with nothing written for this long is marked quiet. */
export const QUIET_MS = 5 * 60 * 1000;
/** A transcript larger than this is read from its last 16 MB. */
export const TAIL_BYTES = 16 << 20;
const PEEK_BYTES = 256 << 10;
const CLOSED_MAX = 30;
const LANE_SENT = 120;
const MERGED_SENT = 160;
const RANGE_SENT = 600;
const MACHINE_SENT = 200;
const PER_LANE_MACHINE = 40;
const IDLE_EVICT_MS = 10 * 60 * 1000;

const mtime = (p) => {
  try {
    return fs.statSync(p).mtimeMs;
  } catch {
    return 0;
  }
};
const dirsOf = (p) => {
  try {
    return fs.readdirSync(p, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  } catch {
    return [];
  }
};
const filesOf = (p) => {
  try {
    return fs.readdirSync(p);
  } catch {
    return [];
  }
};
const ago = (ms) => {
  const s = Math.max(0, Math.round(ms / 1000));
  if (s < 60) return `${s} s`;
  const m = Math.round(s / 60);
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`;
};
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const tsOf = (o) => (o?.timestamp ? Date.parse(o.timestamp) || null : null);

/* ---------- where sessions are ---------- */

/** The folder name Claude Code gives a working directory: every character not a letter or digit as "-". */
export const slugFor = (cwd) => String(cwd || '').replace(/[^A-Za-z0-9]/g, '-');

/** Claude Code's registry of its own processes: one <pid>.json per terminal it has open, or had. */
export function readRegistry(dir, health = null) {
  const out = [];
  for (const f of filesOf(dir)) {
    const m = /^(\d{1,10})\.json$/.exec(f);
    if (!m) continue;
    const file = path.join(dir, f);
    const o = readJson(file, health, 'registry');
    if (!o || !SESSION_ID.test(String(o.sessionId || ''))) continue;
    const n = (v) => (Number.isFinite(Number(v)) && Number(v) > 0 ? Number(v) : null);
    out.push({
      pid: n(o.pid) || Number(m[1]),
      sessionId: String(o.sessionId),
      cwd: typeof o.cwd === 'string' ? o.cwd : null,
      startedAt: n(o.startedAt),
      kind: typeof o.kind === 'string' ? o.kind : null,
      name: typeof o.name === 'string' ? excerpt(o.name, 60) : null,
      status: typeof o.status === 'string' ? o.status : null,
      statusAt: n(o.statusUpdatedAt) || n(o.updatedAt),
      version: typeof o.version === 'string' ? o.version : null,
      entrypoint: typeof o.entrypoint === 'string' ? o.entrypoint : null,
      domain: typeof o.pidDomain === 'string' ? o.pidDomain.toLowerCase() : null,
      file,
    });
  }
  return out;
}

/**
 * The registry entries written on this machine: Claude Code names the machine an entry's pid
 * belongs to (pidDomain, "win32:<host>"), so an entry left by another install or an earlier
 * name of this computer is never matched against a pid here, whatever now holds that number.
 */
export function ownEntries(reg, domain) {
  const want = String(domain || '').toLowerCase();
  return reg.filter((r) => !r.domain || !want || r.domain === want);
}

/**
 * Which of the pids belong to running Claude Code processes. On Windows one
 * tasklist call, keeping pids whose image is claude, node or bun (a pid the
 * system has given to some other program does not count); elsewhere, or when
 * tasklist gives nothing, a signal-0 probe.
 */
export async function alivePids(pids, { platform = process.platform, execFn = exec, probe = (p) => process.kill(p, 0) } = {}) {
  const want = [...new Set(pids.filter((p) => Number.isInteger(p) && p > 0))];
  if (!want.length) return new Set();
  if (platform === 'win32') {
    const out = await execFn('tasklist', ['/FO', 'CSV', '/NH']);
    if (out) {
      const live = new Set();
      for (const l of out.split('\n')) {
        const m = /^"([^"]*)","(\d+)"/.exec(l.trim());
        if (m && /^(claude|node|bun)(\.exe)?$/i.test(m[1])) live.add(Number(m[2]));
      }
      return new Set(want.filter((p) => live.has(p)));
    }
  }
  return new Set(want.filter((p) => {
    try {
      probe(p);
      return true;
    } catch (err) {
      return err?.code === 'EPERM';
    }
  }));
}

/** A session's transcript: the folder its working directory names first, then every project folder. */
export function transcriptOf(root, id, cwd = null) {
  if (!SESSION_ID.test(String(id || ''))) return null;
  const at = (slug) => {
    const file = path.join(root, slug, `${id}.jsonl`);
    return fs.existsSync(file) ? { slug, file } : null;
  };
  if (cwd) {
    const hit = at(slugFor(cwd));
    if (hit) return hit;
  }
  for (const d of dirsOf(root)) {
    const hit = at(d);
    if (hit) return hit;
  }
  return null;
}

/* ---------- reading a session's lines ---------- */

const textOf = (c) => (typeof c === 'string' ? c : Array.isArray(c) ? c.filter((b) => b?.type === 'text').map((b) => b.text || '').join('\n') : '');

/**
 * What a user line is: a prompt the person typed, a slash command, a task
 * notification, a system message, or nothing worth a row (tool results, meta
 * lines and command output are handled elsewhere or skipped).
 */
export function userKind(o) {
  if (!o || o.type !== 'user' || o.isMeta || o.isSidechain) return null;
  const c = o.message?.content;
  if (Array.isArray(c) && c.some((b) => b?.type === 'tool_result')) return null;
  const text = textOf(c).trim();
  if (!text) return null;
  if (text.includes('<task-notification>')) return { kind: 'notify', text };
  // Claude Code's own mark when the person stops a turn: it ends the turn and is not a prompt.
  if (/^\[Request interrupted by user/.test(text)) return { kind: 'interrupt', text };
  if (text.startsWith('<command-name>')) return { kind: 'command', text: commandText(text) };
  if (text.startsWith('<bash-input>')) return { kind: 'command', text: `! ${(/<bash-input>([\s\S]*?)<\/bash-input>/.exec(text) || [])[1]?.trim() || ''}` };
  if (/^<(local-command-(stdout|stderr|caveat)|bash-(stdout|stderr)|system-reminder)>/.test(text)) return null;
  if (o.origin && typeof o.origin.kind === 'string' && o.origin.kind !== 'human') return { kind: 'system', text };
  return { kind: 'prompt', text };
}

/** A slash command's wrapper as the person typed it: "/name args". */
export function commandText(text) {
  const g = (tag) => (new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`).exec(text) || [])[1]?.trim() || '';
  const name = g('command-name') || g('command-message');
  const args = g('command-args');
  return `${name.startsWith('/') ? name : `/${name}`}${args ? ` ${args}` : ''}`;
}

/** The fields of a task notification: which task, its status and summary. */
export function taskNote(text) {
  const g = (tag) => (new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`).exec(String(text || '')) || [])[1]?.trim() || null;
  return { id: g('task-id'), use: g('tool-use-id'), status: g('status'), summary: g('summary'), output: g('output-file') };
}

/** The session's cost record, reduced to what the page shows. */
export function costOf(o) {
  const models = {};
  for (const [k, v] of Object.entries(o?.modelUsage || {})) {
    models[k] = { input: v?.inputTokens || 0, output: v?.outputTokens || 0, cacheRead: v?.cacheReadInputTokens || 0, cacheWrite: v?.cacheCreationInputTokens || 0, usd: typeof v?.costUSD === 'number' ? v.costUSD : null };
  }
  const n = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
  return { usd: n(o?.totalCostUSD), apiMs: n(o?.totalAPIDuration), toolMs: n(o?.totalToolDuration), linesAdded: n(o?.totalLinesAdded), linesRemoved: n(o?.totalLinesRemoved), wallMs: n(o?.totalDuration), since: n(o?.startTime), models };
}

export function freshSession(id = '') {
  return Object.assign(freshAgent('main'), {
    sid: id,
    title: null,
    lastPrompt: null,
    prompts: [],
    turns: [],
    permissionMode: null,
    mode: null,
    version: null,
    cost: null,
    models: {},
    hooks: 0,
    hookErrors: 0,
    thinking: 0,
    inTurn: false,
    turnStart: null,
    turnTools: 0,
    turnPrompt: null,
    lastTurnEnd: null,
    turnOut: 0,
    entrypoint: null,
    customTitle: null,
    durations: false,
    closedByEnd: null,
    bg: new Map(),
    spawns: new Map(),
    skipped: 0,
    skipPartial: false,
  });
}

/**
 * Whether a transcript's turns end at the model's last word. Claude Code in a terminal closes
 * each turn with a turn_duration line; the desktop app's Code tab writes none, so there a turn
 * ends at a terminal stop reason.
 */
const endsAtLastWord = (st) => !st.durations && st.entrypoint === 'claude-desktop';

// Lines no view needs, recognised before they are parsed: request bodies and attachments are most of a transcript's bytes.
const SKIP = /^\{"type":"(?:api-request|attachment|atis-latch|session-owner|tools-used)/;
/** The line filter for a session: skips the partial first line of a tail read, then the heavy kinds. */
export const sessionLineFilter = (st) => (l) => {
  if (st.skipPartial) {
    st.skipPartial = false;
    return false;
  }
  return !SKIP.test(l);
};

const BG_SHELL = /(?:Command running in background with ID|Command was moved to the background \(ID): ([\w-]+)/;
const BG_TASK = /\bTask ID: ([\w-]+)/;
const OUTPUT = /Output is being written to: (.+?\.output)\b/;
const RUN_ID = /Run ID: (wf_[\w-]+)/;
const SPAWN = /^(Agent|Task|Workflow)$/;
const DONE = { completed: 'ok', failed: 'error', killed: 'error', stopped: 'error' };

/** Finishes a background task from its notification; false when the task is unknown or already finished. */
function finishTask(st, n, ts, queued = false) {
  const task = n.id ? st.bg.get(n.id) : null;
  if (!task || task.ended) return false;
  task.status = n.status || 'finished';
  task.ended = ts;
  task.summary = n.summary ? excerpt(n.summary, 240) : null;
  if (queued) task.queued = true;
  return true;
}

function add(st, o, lineNo, kind, text, extra = {}) {
  pushEvent(st, { id: `${st.agentId}#${++st.seq}`, agent: st.agentId, t: tsOf(o), line: lineNo, kind, text, ...extra });
}

/**
 * When the turn in progress began. A turn the transcript opened before the running process
 * started belongs to the process before a restart and never closed, so the turn now going is
 * timed from when this process said busy, or from its start; a session with no process record
 * keeps the transcript's time.
 */
export function currentTurnStart(turnStart, s) {
  const floor = s?.startedAt || s?.started || 0;
  if (!floor || !turnStart || turnStart >= floor) return turnStart || null;
  return s.statusAt && s.statusAt >= floor ? s.statusAt : floor;
}

/** A tool call made before the running process started: a restart cut it off, so it is not open. */
const cutByRestart = (t, s) => !!(s?.startedAt || s?.started) && (t || 0) < (s.startedAt || s.started);

/** Opens a turn at a prompt, a notification or a system message. */
function openTurn(st, ts, prompt) {
  st.inTurn = true;
  st.turnStart = ts;
  st.turnTools = st.tools;
  st.turnOut = st.outTokens;
  st.turnPrompt = prompt;
  st.closedByEnd = null;
}

/** Closes a turn of the desktop's Code tab at the model's last word, or at an interrupt. */
function closeTurn(st, o, lineNo, ts, interrupted = false) {
  const ms = ts && st.turnStart ? ts - st.turnStart : null;
  const turn = { start: st.turnStart, end: ts, ms, messages: null, tools: st.tools - st.turnTools, prompt: st.turnPrompt, interrupted };
  st.turns.push(turn);
  if (st.turns.length > 500) st.turns.shift();
  st.inTurn = false;
  st.lastTurnEnd = ts;
  add(st, o, lineNo, 'turn', interrupted ? 'Turn stopped by you' : `Turn finished${turn.tools ? `, ${plural(turn.tools, 'tool call')}` : ''}`, { status: interrupted ? null : 'ok', ms });
  st.closedByEnd = interrupted ? null : { turn, event: st.events.at(-1) };
}

/** Folds one line of a session transcript into its state. */
export function ingestSessionLine(st, line, lineNo = null, health = null) {
  const o = parseLine(line, health, 'session');
  if (!o || o.isSidechain) return;
  const ts = tsOf(o);
  if (typeof o.version === 'string') st.version = o.version;
  if (typeof o.entrypoint === 'string') st.entrypoint = o.entrypoint;
  // Lines the agent rules fold set the times, folder and branch themselves; the rest are set below.
  let folded = false;
  switch (o.type) {
    case 'assistant': {
      ingestAgentLine(st, line, lineNo, health, o);
      folded = true;
      if (endsAtLastWord(st)) {
        // An answer after a turn closed at its last word, with no prompt between, carries that turn on
        // (a stop hook sent Claude back to work): the close is undone.
        const back = st.closedByEnd;
        if (!st.inTurn && back && st.turns.at(-1) === back.turn) {
          st.turns.pop();
          const i = st.events.lastIndexOf(back.event);
          if (i >= 0) st.events.splice(i, 1);
          st.inTurn = true;
          st.lastTurnEnd = st.turns.at(-1)?.end || null;
          st.closedByEnd = null;
        }
        if (st.inTurn && TERMINAL.test(String(o.message?.stop_reason || ''))) closeTurn(st, o, lineNo, ts);
      }
      const c = o.message?.content;
      if (o.message?.model) st.models[o.message.model] = (st.models[o.message.model] || 0) + 1;
      if (!Array.isArray(c)) break;
      for (const b of c) {
        if (b?.type === 'thinking' || b?.type === 'redacted_thinking') st.thinking++;
        if (b?.type !== 'tool_use') continue;
        const ev = b.id ? st.pending.get(b.id) : null;
        const input = b.input || {};
        if (ev && SPAWN.test(b.name)) {
          ev.kind = 'spawn';
          st.spawns.set(b.id, { use: b.id, tool: b.name, label: excerpt(input.description || input.name || input.title || ev.text, 160), type: input.subagent_type || null, background: input.run_in_background === true || b.name === 'Workflow', t: ts, ev: ev.id });
        }
        if (ev && input.run_in_background === true) ev.bg = true;
      }
      break;
    }
    case 'user': {
      const c = o.message?.content;
      if (Array.isArray(c) && c.some((b) => b?.type === 'tool_result')) {
        const before = new Map(c.filter((b) => b?.type === 'tool_result').map((b) => [b.tool_use_id, st.pending.get(b.tool_use_id)]));
        ingestAgentLine(st, line, lineNo, health, o);
        folded = true;
        for (const b of c) {
          if (b?.type !== 'tool_result' || b.is_error) continue;
          const ev = before.get(b.tool_use_id);
          const text = resultText(b.content);
          // Claude Code's own launch message is the result's first line. Text that only quotes one
          // (a grep through a transcript, say) launches nothing, and a known task is never reopened.
          const first = text.trimStart().split('\n')[0];
          const shell = BG_SHELL.exec(first);
          const task = /\blaunched\b/i.test(first) ? BG_TASK.exec(first) : null;
          const id = shell?.index === 0 ? shell[1] : task ? task[1] : null;
          if (!id || st.bg.has(id)) continue;
          const run = RUN_ID.exec(text)?.[1] || null;
          const kind = run || ev?.tool === 'Workflow' ? 'workflow' : ev?.tool === 'Bash' || ev?.tool === 'PowerShell' ? 'shell' : String(ev?.tool || 'task').toLowerCase();
          const output = OUTPUT.exec(first)?.[1] || null;
          st.bg.set(id, { id, kind, label: ev?.text || id, run, use: b.tool_use_id, started: ev?.t || ts, ended: null, status: 'running', summary: null, of: ev?.id || null, output });
          if (ev) ev.bgId = id;
        }
        break;
      }
      const u = userKind(o);
      if (!u) break;
      if (u.kind === 'interrupt') {
        // Stopped by the person: the turn is over, whatever the model was doing.
        if (st.inTurn && endsAtLastWord(st)) closeTurn(st, o, lineNo, ts, true);
        else if (st.inTurn) {
          st.inTurn = false;
          st.lastTurnEnd = ts;
          add(st, o, lineNo, 'notify', 'Turn stopped by you');
        }
        st.closedByEnd = null;
        break;
      }
      // A notification or system message can open a turn of its own (Claude answers it with no one
      // typing); the turn is named after it rather than after the last prompt.
      if ((u.kind === 'notify' || u.kind === 'system') && !st.inTurn) {
        openTurn(st, ts, u.kind === 'notify' ? `Task notification: ${excerpt(taskNote(u.text).summary || taskNote(u.text).id || '', 200)}` : excerpt(u.text, 200));
      }
      if (u.kind === 'notify') {
        const n = taskNote(u.text);
        // A notification queued while Claude was busy has finished its task already (see queue-operation).
        if (!finishTask(st, n, ts) && st.bg.get(n.id)?.queued) break;
        add(st, o, lineNo, 'notify', excerpt(n.summary || `Background task ${n.id || ''} ${n.status || 'finished'}`, 240), { status: DONE[n.status] || null, task: n.id || null });
      } else if (u.kind === 'prompt' || u.kind === 'command') {
        const text = excerpt(u.text, 600);
        st.prompts.push({ t: ts, text, command: u.kind === 'command', line: lineNo });
        if (st.prompts.length > 500) st.prompts.shift();
        st.lastPrompt = excerpt(u.text, 300);
        if (u.kind === 'prompt') openTurn(st, ts, st.lastPrompt);
        add(st, o, lineNo, 'prompt', text, u.kind === 'command' ? { tool: 'command' } : {});
      }
      break;
    }
    case 'system': {
      if (o.subtype === 'turn_duration') {
        const ms = Number.isFinite(Number(o.durationMs)) ? Number(o.durationMs) : (ts && st.turnStart ? ts - st.turnStart : null);
        st.turns.push({ start: st.turnStart || (ts && ms !== null ? ts - ms : null), end: ts, ms, messages: Number.isFinite(o.messageCount) ? o.messageCount : null, tools: st.tools - st.turnTools, prompt: st.turnPrompt });
        if (st.turns.length > 500) st.turns.shift();
        st.inTurn = false;
        st.lastTurnEnd = ts;
        st.durations = true;
        st.closedByEnd = null;
        add(st, o, lineNo, 'turn', `Turn finished${st.turns.at(-1).tools ? `, ${plural(st.turns.at(-1).tools, 'tool call')}` : ''}`, { status: 'ok', ms });
      } else if (o.subtype === 'stop_hook_summary') {
        st.hooks += Number(o.hookCount) || 0;
        st.hookErrors += Array.isArray(o.hookErrors) ? o.hookErrors.length : 0;
      } else if (o.level === 'error' || /error/i.test(String(o.subtype || ''))) {
        st.errors++;
        add(st, o, lineNo, 'error', excerpt(textOf(o.content) || o.subtype || 'An error', 240));
      } else if (o.subtype === 'compact_boundary') {
        add(st, o, lineNo, 'notify', 'The conversation was compacted to free context');
      } else if (o.subtype === 'informational' && o.content) {
        add(st, o, lineNo, 'notify', excerpt(textOf(o.content), 240));
      }
      break;
    }
    case 'ai-title':
      if (o.aiTitle) st.title = excerpt(o.aiTitle, 160);
      break;
    case 'custom-title':
      // A title the person gave (or the desktop app set) wins over the one Claude Code made up.
      if (o.customTitle) st.customTitle = excerpt(o.customTitle, 160);
      break;
    case 'last-prompt':
      if (o.lastPrompt) st.lastPrompt = excerpt(o.lastPrompt, 300);
      break;
    case 'permission-mode':
      if (o.permissionMode) st.permissionMode = String(o.permissionMode);
      break;
    case 'mode':
      if (o.mode) st.mode = String(o.mode);
      break;
    case 'cost-state':
      // The record carries no time of its own, and Claude Code writes it now and then rather than
      // live; it is dated by the newest line read before it, so the page can say how old it is.
      st.cost = { ...costOf(o), at: st.last || null };
      break;
    case 'queue-operation':
      if (o.operation === 'enqueue' && typeof o.content === 'string' && o.content.includes('<task-notification>')) {
        // A task that finishes while Claude is busy is announced by a queued notification, delivered
        // later as an attachment rather than a user line: the task ends when it is queued.
        const n = taskNote(o.content);
        if (finishTask(st, n, ts, true)) add(st, o, lineNo, 'notify', excerpt(n.summary || `Background task ${n.id || ''} ${n.status || 'finished'}`, 240), { status: DONE[n.status] || null, task: n.id || null });
      } else if (o.operation === 'enqueue' && typeof o.content === 'string' && o.content.trim()) {
        add(st, o, lineNo, 'queue', excerpt(o.content, 240));
      }
      break;
    default:
      break;
  }
  if (!folded) {
    if (typeof o.cwd === 'string') st.cwd = o.cwd;
    if (typeof o.gitBranch === 'string') st.gitBranch = o.gitBranch;
    if (ts) {
      if (!st.first) st.first = ts;
      st.last = Math.max(st.last || 0, ts);
    }
  }
}

/**
 * What the end of a transcript says, from its last 256 KB: title, last
 * prompt, whether a turn is open, branch, cwd and the newest time written.
 */
export function peek(file) {
  let fd;
  let text = '';
  let size = 0;
  try {
    size = fs.statSync(file).size;
    const from = Math.max(0, size - PEEK_BYTES);
    fd = fs.openSync(file, 'r');
    const buf = Buffer.alloc(size - from);
    const n = fs.readSync(fd, buf, 0, buf.length, from);
    text = buf.toString('utf8', 0, n);
    if (from > 0) text = text.slice(text.indexOf('\n') + 1);
  } catch {
    return null;
  } finally {
    if (fd !== undefined) fs.closeSync(fd);
  }
  const out = { title: null, lastPrompt: null, promptAt: null, turnEndAt: null, answerAt: null, endAt: null, stopAt: null, cwd: null, gitBranch: null, version: null, entrypoint: null, last: null, size };
  let custom = null;
  for (const l of text.split('\n')) {
    if (!l || SKIP.test(l)) continue;
    let o;
    try {
      o = JSON.parse(l);
    } catch {
      continue;
    }
    if (o.isSidechain) continue;
    const ts = tsOf(o);
    if (ts) out.last = Math.max(out.last || 0, ts);
    if (typeof o.cwd === 'string') out.cwd = o.cwd;
    if (typeof o.gitBranch === 'string') out.gitBranch = o.gitBranch;
    if (typeof o.version === 'string') out.version = o.version;
    if (typeof o.entrypoint === 'string') out.entrypoint = o.entrypoint;
    if (o.type === 'ai-title' && o.aiTitle) out.title = excerpt(o.aiTitle, 160);
    else if (o.type === 'custom-title' && o.customTitle) custom = excerpt(o.customTitle, 160);
    else if (o.type === 'last-prompt' && o.lastPrompt) out.lastPrompt = excerpt(o.lastPrompt, 300);
    else if (o.type === 'system' && o.subtype === 'turn_duration') out.turnEndAt = ts;
    else if (o.type === 'assistant' && ts) {
      out.answerAt = ts;
      if (TERMINAL.test(String(o.message?.stop_reason || ''))) out.endAt = ts;
    } else if (o.type === 'user') {
      const u = userKind(o);
      if (u?.kind === 'prompt') {
        out.promptAt = ts;
        out.lastPrompt = excerpt(u.text, 300);
      } else if (u?.kind === 'interrupt') out.stopAt = ts;
    }
  }
  if (custom) out.title = custom;
  const p = out.promptAt;
  if (out.turnEndAt || out.entrypoint !== 'claude-desktop') {
    // A terminal session closes each turn with a turn_duration line.
    out.inTurn = !!p && (!out.turnEndAt || p > out.turnEndAt) && !(out.stopAt && out.stopAt >= p);
  } else {
    // The desktop's Code tab writes none: a turn is open while its newest answer is not a final one.
    const answered = out.answerAt && out.answerAt >= p && out.endAt === out.answerAt;
    out.inTurn = !!p && !answered && !(out.stopAt && out.stopAt >= p);
  }
  return out;
}

const starts = new Map();
/** When a transcript began: the first timestamp in its first 16 KB, kept once found, since a start never changes. */
export function firstStamp(file) {
  const hit = starts.get(file);
  if (hit) return hit;
  let fd;
  let t = null;
  try {
    fd = fs.openSync(file, 'r');
    const buf = Buffer.alloc(16384);
    const n = fs.readSync(fd, buf, 0, buf.length, 0);
    const m = /"timestamp":"([^"]{10,40})"/.exec(buf.toString('utf8', 0, n));
    t = m ? Date.parse(m[1]) || null : null;
  } catch {
    return null;
  } finally {
    if (fd !== undefined) fs.closeSync(fd);
  }
  if (t) {
    starts.set(file, t);
    if (starts.size > 2000) starts.delete(starts.keys().next().value);
  }
  return t;
}

const metas = new Map();
/** The subagents a session started: <session>/subagents/agent-<id>.meta.json beside each transcript. */
export function subagentsOf(dir, health = null) {
  const out = [];
  for (const f of filesOf(dir)) {
    const m = /^agent-([\w-]+)\.meta\.json$/.exec(f);
    if (!m) continue;
    const file = path.join(dir, f);
    const born = mtime(file);
    // A meta file is rewritten when its agent finishes, so it is read again only when it changes.
    const key = `${file}:${born}`;
    let meta = metas.get(key);
    if (meta === undefined) {
      meta = readMeta(file, health);
      metas.set(key, meta);
      if (metas.size > 2000) metas.delete(metas.keys().next().value);
    }
    if (!meta) continue;
    out.push({ id: m[1], meta, born, file: path.join(dir, `agent-${m[1]}.jsonl`) });
  }
  return out.sort((a, b) => a.born - b.born);
}

/* ---------- the service's view of sessions ---------- */

export function createSessions({ root, home = os.homedir(), registryDir = null, collector = null, health = null, execFn = exec, platform = process.platform, probe, now = () => Date.now(), desktop = null, hostname = os.hostname() } = {}) {
  const regDir = registryDir || path.join(home, '.claude', 'sessions');
  // The machine Claude Code names in its registry entries, so an entry from another install is never matched.
  const domain = `${platform}:${String(hostname || '').toLowerCase()}`;
  const states = new Map();
  const agents = new Map();
  const peeks = new Map();
  let aliveCache = { at: 0, key: '', value: new Set() };
  let listCache = { at: 0, value: null };

  async function alive(pids) {
    const key = [...pids].sort((a, b) => a - b).join(',');
    if (aliveCache.key === key && now() - aliveCache.at < 4000) return aliveCache.value;
    const value = await alivePids(pids, { platform, execFn, ...(probe ? { probe } : {}) });
    aliveCache = { at: now(), key, value };
    return value;
  }

  function peekOf(file) {
    let st;
    try {
      st = fs.statSync(file);
    } catch {
      return null;
    }
    const sig = `${st.size}:${st.mtimeMs}`;
    const hit = peeks.get(file);
    if (hit && hit.sig === sig) return hit.value;
    const value = peek(file);
    peeks.set(file, { sig, value });
    if (peeks.size > 300) peeks.delete(peeks.keys().next().value);
    return value;
  }

  /** The desktop app: whether it runs and its Code tab's records; nothing when it is not watched. */
  function desktopNow() {
    if (!desktop) return { app: null, records: new Map() };
    try {
      return { app: desktop.status(), records: desktop.codeRecords() };
    } catch (err) {
      health?.fail('desktop', null, err);
      return { app: null, records: new Map() };
    }
  }

  /**
   * Whether a session with no registry entry is one of the desktop app's Code tab, and open: its
   * transcript says it came from the desktop (or the app keeps a record of it), the app is running,
   * and the transcript was written in the last fifteen minutes, or half an hour while a turn is open.
   */
  function desktopSide(id, written, pk, dn) {
    const record = dn.records.get(id) || null;
    const isDesktop = pk?.entrypoint === 'claude-desktop';
    if (!isDesktop) return { desktop: false, open: false, record };
    const age = now() - (written || 0);
    const open = !!dn.app?.running && (age < ACTIVE_MS || (!!pk?.inTurn && age < RUN_STALE_MS));
    return { desktop: true, open, record };
  }

  /**
   * Whether a workflow run is going, by the collector's own rule, so a session's count agrees with
   * the run's card: a saved record decides; with none, the run is going while an agent is and
   * something in its folder was written in the last half hour. Its journal alone does not say: it
   * is written when agents start and finish, and a long phase leaves it untouched.
   */
  function runLive(slug, id, run) {
    const dir = path.join(root, slug, id, 'subagents', 'workflows', run);
    const recFile = path.join(root, slug, id, 'workflows', `${run}.json`);
    const rec = fs.existsSync(recFile);
    if (!rec && now() - newestIn(dir) >= RUN_STALE_MS) return false;
    if (collector) {
      try {
        const rn = collector.runsOf(slug).find((x) => x.id === run && x.session === id);
        if (rn) return collector.describe(rn, false).status === 'running';
      } catch (err) {
        health?.fail('session-runs', dir, err);
      }
    }
    if (rec) return readJson(recFile, health, 'record')?.status === 'running';
    return subagentsOf(dir, health).some((a) => a.meta.finished !== true);
  }

  /** How many subagents and workflow runs a session has, and how many are going, without reading their transcripts. */
  function counts(slug, id, open) {
    const subs = subagentsOf(path.join(root, slug, id, 'subagents'));
    // Going as the session's own lanes say: not marked finished while the session is open, quiet or not.
    const subRunning = open ? subs.filter((a) => a.meta.finished !== true).length : 0;
    const wfDir = path.join(root, slug, id, 'subagents', 'workflows');
    const runs = dirsOf(wfDir).filter((r) => /^wf_[\w-]{4,64}$/.test(r));
    const runRunning = runs.filter((r) => runLive(slug, id, r)).length;
    return { subagents: subs.length, subagentsRunning: subRunning, workflows: runs.length, workflowsRunning: runRunning };
  }

  function summarize(e) {
    const t = now();
    const pk = e.file ? peekOf(e.file) : null;
    const written = e.file ? mtime(e.file) : 0;
    const cwd = e.cwd || pk?.cwd || e.record?.cwd || null;
    let state;
    let why;
    if (e.open && e.desktop) {
      state = pk?.inTurn ? 'working' : 'waiting';
      why = prov('inferred-activity', [e.file, e.record?.file], `a session of the Claude desktop app's Code tab, which keeps no registry entry: the app is running and the transcript was last written ${ago(t - written)} ago; ${pk?.inTurn ? 'its newest answer is not a final one, so a turn is open' : 'its last turn has finished'}`, 'partial');
    } else if (e.open) {
      const said = e.regStatus;
      state = said === 'busy' ? 'working' : said === 'idle' ? 'waiting' : said ? said : pk?.inTurn ? 'working' : 'waiting';
      why = said
        ? prov('session-registry', [e.registry], `Claude Code wrote "${said}" for process ${e.pid} ${ago(t - (e.statusAt || written || t))} ago, and the process is running`)
        : prov('inferred-activity', [e.file], `the process is running and its registry entry gives no status, so this is read from the transcript: ${pk?.inTurn ? 'a prompt with no finished turn after it' : 'the last turn has finished'}`, 'partial');
    } else {
      state = 'closed';
      why = e.desktop
        ? prov('inferred-activity', [e.file], `a session of the Claude desktop app's Code tab with nothing written for ${ago(t - written)}${e.app?.running ? '' : ', and the app is not running'}`, 'partial')
        : prov('process', [e.file], `no running Claude Code process holds this session; its transcript was last written ${ago(t - written)} ago`);
    }
    return {
      id: e.id,
      short: e.id.slice(0, 8),
      open: e.open,
      pid: e.pid || null,
      name: e.name || null,
      kind: e.kind || null,
      source: e.desktop ? 'desktop' : 'cli',
      via: e.desktop ? 'code' : 'terminal',
      slug: e.slug,
      project: cwd ? folderName(cwd) : e.slug.split('-').filter(Boolean).pop() || e.slug,
      cwd,
      title: pk?.title || e.record?.title || null,
      lastPrompt: pk?.lastPrompt || null,
      state,
      why,
      inTurn: !!pk?.inTurn,
      // A closed session's last activity is the newest time written inside it: a sync client
      // can touch a file's modified time long after the session ended.
      last: (e.open ? Math.max(written || 0, e.statusAt || 0) : pk?.last || written) || null,
      started: e.startedAt || null,
      statusAt: e.statusAt || null,
      branch: pk?.gitBranch && pk.gitBranch !== 'HEAD' ? pk.gitBranch : null,
      version: e.version || pk?.version || null,
      bytes: pk?.size || 0,
      file: e.file || null,
      ...(e.file || e.open ? counts(e.slug, e.id, e.open) : { subagents: 0, subagentsRunning: 0, workflows: 0, workflowsRunning: 0 }),
    };
  }

  /** A desktop chat working through the app's bridge, as the list shows a session. */
  function chatSummary(c) {
    return {
      id: c.id,
      short: c.chat ? c.chat.slice(0, 8) : 'chat',
      open: c.state !== 'closed',
      pid: null,
      name: 'Claude desktop',
      kind: null,
      source: 'desktop',
      via: 'bridge',
      slug: c.slug,
      project: c.mapped && c.cwd ? folderName(c.cwd) : 'Claude desktop',
      cwd: c.cwd,
      title: null,
      lastPrompt: null,
      state: c.state,
      why: c.why,
      inTurn: c.state === 'working',
      last: c.last,
      started: c.since,
      statusAt: c.last,
      branch: null,
      version: null,
      bytes: 0,
      file: null,
      subagents: 0,
      subagentsRunning: 0,
      workflows: 0,
      workflowsRunning: 0,
      bridge: { since: c.since, first: c.first, granted: c.granted, lastChange: c.lastChange, changed: c.changed, hour: c.hour, folders: c.folders, foldersMapped: c.foldersMapped, mapped: c.mapped, latest: c.latest },
    };
  }

  function chatsNow() {
    if (!desktop) return [];
    try {
      return desktop.chats();
    } catch (err) {
      health?.fail('desktop', null, err);
      return [];
    }
  }

  /** Every Claude on the machine: working first, then idle, then closed in the last day, newest first in each. */
  async function list({ fresh = false } = {}) {
    if (!fresh && listCache.value && now() - listCache.at < 1500) return listCache.value;
    const t = now();
    const reg = ownEntries(readRegistry(regDir, health), domain);
    const live = await alive(reg.map((r) => r.pid));
    const dn = desktopNow();
    const byId = new Map();
    for (const r of reg.sort((a, b) => (b.statusAt || 0) - (a.statusAt || 0))) {
      if (!live.has(r.pid) || byId.has(r.sessionId)) continue;
      const tr = transcriptOf(root, r.sessionId, r.cwd);
      byId.set(r.sessionId, { id: r.sessionId, open: true, pid: r.pid, name: r.name, kind: r.kind, regStatus: r.status, statusAt: r.statusAt, startedAt: r.startedAt, version: r.version, cwd: r.cwd, slug: tr?.slug || slugFor(r.cwd), file: tr?.file || null, registry: r.file });
    }
    const closed = [];
    for (const d of dirsOf(root)) {
      if (!/^[\w.-]{1,200}$/.test(d)) continue;
      for (const f of filesOf(path.join(root, d))) {
        if (!f.endsWith('.jsonl')) continue;
        const id = f.slice(0, -6);
        if (!SESSION_ID.test(id) || byId.has(id)) continue;
        const file = path.join(root, d, f);
        const m = mtime(file);
        if (t - m <= RECENT_MS) closed.push({ id, open: false, slug: d, file, m });
      }
    }
    closed.sort((a, b) => b.m - a.m);
    for (const c of closed.slice(0, CLOSED_MAX)) {
      // A session with no registry entry may be the desktop app's Code tab, open in the app. Its
      // peek is the one summarize() reads anyway, kept by size and time.
      const side = desktopSide(c.id, c.m, peekOf(c.file), dn);
      byId.set(c.id, { ...c, open: side.open, desktop: side.desktop, record: side.record, app: dn.app });
    }
    const rank = { working: 0, waiting: 1 };
    const value = [...byId.values()].map(summarize).concat(chatsNow().map(chatSummary))
      .filter((s) => s.open || !s.last || t - s.last <= RECENT_MS)
      .sort((a, b) => ((rank[a.state] ?? 2) - (rank[b.state] ?? 2)) || (b.last || 0) - (a.last || 0));
    listCache = { at: t, value, app: dn.app };
    return value;
  }

  /** A session's state, read on from where the last read stopped; a large transcript starts at its last 16 MB. */
  async function sessionState(file, id) {
    let st = states.get(file);
    if (!st) {
      st = freshSession(id);
      st.reset = () => {
        const keep = st.reset;
        Object.assign(st, freshSession(id), { reset: keep });
      };
      states.set(file, st);
    }
    st.used = now();
    if (!st.offset) {
      const size = (() => {
        try {
          return fs.statSync(file).size;
        } catch {
          return 0;
        }
      })();
      if (size > TAIL_BYTES) {
        st.offset = size - TAIL_BYTES;
        st.skipped = st.offset;
        st.skipPartial = true;
      }
    }
    await readNewAsync(file, st, (l, no) => ingestSessionLine(st, l, no, health), sessionLineFilter(st), health, 'session', 0);
    return st;
  }

  async function agentState(file, id) {
    let st = agents.get(file);
    if (!st) {
      st = freshAgent(id);
      st.reset = () => {
        const keep = st.reset;
        Object.assign(st, freshAgent(id), { reset: keep });
      };
      agents.set(file, st);
    }
    st.used = now();
    await readNewAsync(file, st, (l, no) => ingestAgentLine(st, l, no, health), null, health, 'transcript', 0);
    return st;
  }

  function evict() {
    const cutoff = now() - IDLE_EVICT_MS;
    for (const [k, st] of states) if ((st.used || 0) < cutoff) states.delete(k);
    for (const [k, st] of agents) if ((st.used || 0) < cutoff) agents.delete(k);
  }

  /** A session's subagents as lanes, each with its state read. */
  async function lanesOf(s, st) {
    const t = now();
    const out = [];
    for (const a of subagentsOf(path.join(root, s.slug, s.id, 'subagents'), health)) {
      const ast = await agentState(a.file, a.id);
      const last = ast.last || mtime(a.file) || a.born;
      const finished = a.meta.finished === true;
      const quiet = !finished && s.open && t - last > QUIET_MS;
      const status = finished ? 'done' : s.open ? 'running' : 'stopped';
      const spawn = a.meta.toolUseId ? st.spawns.get(a.meta.toolUseId) : null;
      out.push({
        id: a.id,
        label: excerpt(a.meta.description || spawn?.label || a.id, 120),
        type: a.meta.agentType || spawn?.type || null,
        model: a.meta.pickedEffortModel || ast.model || null,
        background: a.meta.requestShape === 'background' || !!spawn?.background,
        status,
        quiet,
        why: finished ? prov('agent-meta', [path.join(path.dirname(a.file), `agent-${a.id}.meta.json`)], 'its meta file says it finished')
          : s.open ? prov('inferred-activity', [a.file], `not marked finished; its transcript was last written ${ago(t - last)} ago${quiet ? ', over five minutes, so it is marked quiet' : ''}`, 'partial')
            : prov('inferred-stale', [a.file], 'not marked finished, and the session that started it is closed', 'partial'),
        started: ast.first || a.born,
        last,
        stats: agentStats(ast),
        latest: ast.events.length ? (({ kind, tool, text, t: at }) => ({ kind, tool, text, t: at }))(ast.events.at(-1)) : null,
        st: ast,
        spawnEvent: spawn?.ev || null,
      });
    }
    // Two agents can share a description; later ones are numbered in the order they started.
    const seen = new Map();
    for (const l of out) {
      const n = (seen.get(l.label) || 0) + 1;
      seen.set(l.label, n);
      if (n > 1) l.label = `${l.label} #${n}`;
    }
    return out;
  }

  /** The runs this session launched, as the collector describes them. */
  function runsOf(s) {
    if (!collector) return [];
    try {
      return collector.runsOf(s.slug).filter((r) => r.session === s.id).map((rn) => {
        const d = collector.describe(rn, false);
        return { id: d.id, title: d.title, name: d.name, status: d.status, why: d.why, started: d.started, last: d.last, agents: d.agents.length, done: d.agents.filter((a) => a.status === 'done').length, running: d.agents.filter((a) => a.status === 'running').length };
      });
    } catch (err) {
      health?.fail('session-runs', s.file, err);
      return [];
    }
  }

  /** What the session is doing this second, as one sentence with where it came from. */
  function nowOf(s, st, lanes, bg) {
    const going = lanes.filter((l) => l.status === 'running').length;
    const bgGoing = bg.filter((b) => b.status === 'running').length;
    const extras = [going ? plural(going, 'agent') + ' working' : null, bgGoing ? `${plural(bgGoing, 'background task')} running` : null].filter(Boolean);
    const tail = extras.length ? ` · ${extras.join(' · ')}` : '';
    if (!s.open) return { state: 'closed', text: `Closed${st.last ? `, last active ${ago(now() - st.last)} ago` : ''}`, since: st.last, why: s.why };
    // A call older than the last finished turn was cut off (an interrupt leaves no result), and so
    // was one made before the running process started (a restart leaves none); neither is open.
    const open = [...st.pending.values()].filter((e) => !e.bg && (e.t || 0) >= (st.lastTurnEnd || 0) && !cutByRestart(e.t, s)).sort((a, b) => (b.t || 0) - (a.t || 0))[0];
    if (open && s.state === 'waiting') {
      return { state: 'blocked', text: `${open.tool} has no result yet while Claude Code reports idle: it may be waiting for your approval`, since: open.t, tool: open.tool, detail: open.text, why: prov('inferred-activity', [s.file], 'a tool call without a result while the registry says idle', 'partial') };
    }
    if (open) {
      const spawn = open.kind === 'spawn';
      return { state: spawn ? 'agent' : 'tool', text: spawn ? `Waiting on ${open.tool === 'Workflow' ? 'a workflow' : 'an agent'}: ${open.text}${tail}` : `Running ${open.tool}: ${open.text}${tail}`, since: open.t, tool: open.tool, detail: open.text, why: prov('tool-use', [s.file], 'the newest tool call in the session with no result yet') };
    }
    if (s.state === 'working') return { state: 'thinking', text: `Thinking and writing${tail}`, since: currentTurnStart(st.turnStart, s) || st.last, why: s.why };
    return { state: 'waiting', text: `Waiting for you${tail}`, since: st.lastTurnEnd || s.statusAt || st.last, why: s.why };
  }

  const pickEvent = (e, lane, label) => ({ id: e.id, t: e.t, kind: e.kind, tool: e.tool, text: e.text, status: e.status, ms: e.ms, outcome: e.outcome, of: e.of, line: e.line, ...(e.img ? { img: true, use: e.use || null } : {}), lane, laneLabel: label });

  /** A desktop chat for the page: its bridge actions as the feed, and what it did in the last hour. */
  function chatDetail(s, { from = null, to = null } = {}) {
    const c = chatsNow().find((x) => x.id === s.id) || null;
    const KIND = { commit: 'edit', stage: 'read', list: 'read', tool: 'tool' };
    const ranged = from !== null || to !== null;
    const feed = (c?.events || [])
      .filter((e) => (from === null || e.t >= from) && (to === null || e.t <= to))
      .map((e, i) => ({ id: `${s.short}#${i}`, t: e.t, kind: KIND[e.kind] || 'tool', tool: e.kind === 'tool' ? 'bridge' : null, text: e.text, status: e.kind === 'commit' && e.rejected ? 'error' : 'ok', ms: null, lane: 'main', laneLabel: 'Bridge' }))
      .slice(-LANE_SENT);
    const where = s.project;
    const changed = c?.lastChange ? ` · last change ${ago(now() - c.lastChange)} ago` : '';
    const text = s.state === 'working' ? `Working in ${where}${changed}` : s.state === 'waiting' ? `Idle, no bridge action for ${ago(now() - (c?.last || now()))}${changed}` : `Ended${changed}`;
    return {
      session: { ...s, model: null, models: {}, prompts: 0, first: c?.first || null },
      bridge: s.bridge,
      stats: agentStats(freshSession(s.id)),
      cost: null,
      now: { state: s.state === 'working' ? 'bridge' : s.state === 'closed' ? 'closed' : 'waiting', text, since: s.state === 'working' ? c?.since : c?.last, why: s.why },
      lanes: [],
      lane: 'all',
      feed,
      ranged,
      runs: [],
      background: [],
      turns: [],
    };
  }

  /**
   * What an open session is doing for the board and the rail, from its transcript read on: the
   * action under way (the newest call with no result, else thinking), the turn's output tokens, the
   * background commands still running, and its titles.
   */
  function liveOf(s, st) {
    const bgRunning = [...st.bg.values()].filter((b) => b.kind !== 'workflow' && b.status === 'running' && !(s.startedAt && (b.started || 0) < s.startedAt)).length;
    const open = [...st.pending.values()].filter((e) => !e.bg && (e.t || 0) >= (st.lastTurnEnd || 0) && !cutByRestart(e.t, s)).sort((a, b) => (b.t || 0) - (a.t || 0))[0];
    let action = null;
    if (open) {
      action = open.kind === 'spawn'
        ? { t: open.t, kind: 'spawn', tool: null, text: `Waiting on ${open.tool === 'Workflow' ? 'a workflow' : 'an agent'}: ${excerpt(open.text || '', 140)}` }
        : { t: open.t, kind: open.kind, tool: open.tool || null, text: excerpt(open.text || '', 160) };
    } else if (st.inTurn) action = { t: st.last, kind: 'think', tool: null, text: 'Thinking and writing' };
    return {
      bgRunning,
      action,
      turnStart: st.inTurn ? currentTurnStart(st.turnStart, s) : null,
      turnTokens: st.inTurn ? Math.max(0, st.outTokens - (st.turnOut || 0)) : null,
      lastTurnEnd: st.lastTurnEnd || null,
      title: st.customTitle || st.title || null,
      lastPrompt: st.lastPrompt || null,
      last: st.last || null,
    };
  }

  /** A session in full for the page: hero, lanes, feed, runs, background tasks, turns. */
  async function detail(s, { lane = 'all', from = null, to = null } = {}) {
    if (s.via === 'bridge') return chatDetail(s, { from, to });
    if (!s.file) return { session: s, empty: true, lanes: [], feed: [], runs: [], background: [], turns: [], now: nowOf(s, freshSession(s.id), [], []) };
    const st = await sessionState(s.file, s.id);
    const lanes = await lanesOf(s, st);
    // A command still marked running has stopped once its session is closed, or when it began
    // before the session's current Claude Code process did: a restart ends it without a notice.
    const ended = (b) => !s.open || (s.started && (b.started || 0) < s.started);
    const bg = [...st.bg.values()].map((b) => ({ ...b, status: b.status === 'running' && ended(b) ? 'stopped' : b.status })).sort((a, b) => (b.started || 0) - (a.started || 0));
    const runs = runsOf(s);
    // A workflow's background task is the run; its notification finishes it.
    for (const b of bg) {
      if (b.kind !== 'workflow') continue;
      if (!b.run) b.run = runs.find((r) => Math.abs((r.started || 0) - (b.started || 0)) < 120000)?.id || null;
      // Named by its run, which knows the workflow's name, rather than by the call's arguments.
      const r = b.run ? runs.find((x) => x.id === b.run) : null;
      if (r) b.label = r.name && r.title && r.title !== r.name && r.title !== r.id ? `${r.name}: ${r.title}` : r.name || r.title || b.label;
    }
    const pool = [{ id: 'main', label: 'Main thread', st }, ...lanes.map((l) => ({ id: l.id, label: l.label, st: l.st }))];
    const ranged = from !== null || to !== null;
    const inRange = (e) => (from === null || (e.t || 0) >= from) && (to === null || (e.t || 0) <= to);
    let feed;
    const picked = lane === 'all' ? pool : pool.filter((p) => p.id === lane);
    // A lane that is gone (an agent's files removed) falls back to every lane rather than an empty feed.
    const want = picked.length ? picked : pool;
    if (ranged) feed = want.flatMap((p) => p.st.events.filter(inRange).map((e) => pickEvent(e, p.id, p.label))).sort((a, b) => (a.t || 0) - (b.t || 0)).slice(-RANGE_SENT);
    else if (want.length === 1) feed = feedOf(want[0].st, LANE_SENT).map((e) => ({ ...e, lane: want[0].id, laneLabel: want[0].label }));
    else feed = want.flatMap((p) => p.st.events.slice(-LANE_SENT).map((e) => pickEvent(e, p.id, p.label))).sort((a, b) => (a.t || 0) - (b.t || 0)).slice(-MERGED_SENT);
    const stats = agentStats(st);
    const turns = st.turns.slice(-40).reverse();
    const open = st.inTurn && s.open ? { start: st.turnStart, end: null, ms: null, tools: st.tools - st.turnTools, prompt: st.turnPrompt, open: true } : null;
    return {
      session: { ...s, title: st.customTitle || st.title || s.title, lastPrompt: st.lastPrompt || s.lastPrompt, branch: st.gitBranch || s.branch, cwd: st.cwd || s.cwd, model: st.model, models: st.models, permissionMode: st.permissionMode, mode: st.mode, version: st.version || s.version, first: st.first, prompts: st.prompts.length, thinking: st.thinking, hooks: st.hooks, hookErrors: st.hookErrors, partial: st.skipped ? { skippedBytes: st.skipped, why: prov('session', [s.file], `the transcript is over 16 MB, so it was read from its last 16 MB; ${Math.round(st.skipped / 1048576)} MB before that were not read`, 'partial') } : null },
      stats,
      cost: st.cost ? { ...st.cost, why: prov('cost-state', [s.file], `the last cost record Claude Code wrote${st.cost.at ? `, near ${new Date(st.cost.at).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}` : ''}; it writes one now and then rather than live, so it can trail the work, and a resumed session counts from the resume`, 'partial') } : null,
      now: nowOf(s, st, lanes, bg),
      lanes: lanes.map(({ st: _st, ...l }) => l),
      lane: picked.length ? lane : 'all',
      feed,
      ranged,
      runs,
      background: bg.slice(0, 30),
      turns: open ? [open, ...turns] : turns,
    };
  }

  /** The newest events of every active session on the machine, newest first. */
  async function machine(sessions, limit = MACHINE_SENT) {
    const t = now();
    const active = sessions.filter((s) => s.file && (s.open || (s.last && t - s.last < ACTIVE_MS)));
    const out = [];
    for (const s of active) {
      const st = await sessionState(s.file, s.id);
      const lanes = await lanesOf(s, st);
      const tag = { session: s.id, sessionLabel: `${s.project}${s.name ? ` · ${s.name}` : ''}` };
      for (const e of st.events.slice(-PER_LANE_MACHINE)) out.push({ ...pickEvent(e, 'main', 'Main thread'), id: `${s.short}:${e.id}`, ...tag });
      for (const l of lanes) for (const e of l.st.events.slice(-PER_LANE_MACHINE)) out.push({ ...pickEvent(e, l.id, l.label), id: `${s.short}:${e.id}`, ...tag });
    }
    return out.sort((a, b) => (b.t || 0) - (a.t || 0)).slice(0, limit);
  }

  let openCache = { at: 0, key: '', value: null };
  /**
   * The open sessions by id, from the registry and the process check. The registry is read each
   * time (a few small files); the process check runs again when its entries change, else at most
   * every 15 s, since terminals open and close rarely. Entries from another machine are skipped.
   */
  async function openSessions() {
    const reg = ownEntries(readRegistry(regDir, health), domain);
    const key = reg.map((r) => `${r.pid}:${r.sessionId}`).sort().join(',');
    if (openCache.value && openCache.key === key && now() - openCache.at < 15000) return openCache.value;
    const live = await alive(reg.map((r) => r.pid));
    const value = new Map();
    for (const r of reg) if (live.has(r.pid) && !value.has(r.sessionId)) value.set(r.sessionId, r);
    openCache = { at: now(), key, value };
    return value;
  }

  let activityCache = { at: 0, since: 0, value: null };
  /**
   * Every Claude on the machine at work, for the Live view's board and its Elsewhere rail: the
   * sessions open now or written since a time in every project, each with its state (working
   * while Claude Code says busy, or, for the desktop app's Code tab, while a turn is open), what
   * an open one is doing and its background commands still running; every subagent of those
   * sessions, from meta files and modified times alone; and the desktop app's chats working
   * through its bridge. Kept two seconds, and the process check behind it fifteen.
   */
  async function activity({ since = now() - 12 * 3600 * 1000 } = {}) {
    const t = now();
    if (activityCache.value && t - activityCache.at < 2000 && activityCache.since <= since) return activityCache.value;
    const open = await openSessions();
    const dn = desktopNow();
    const sessions = [];
    for (const d of dirsOf(root)) {
      if (!/^[\w.-]{1,200}$/.test(d)) continue;
      for (const f of filesOf(path.join(root, d))) {
        if (!f.endsWith('.jsonl')) continue;
        const id = f.slice(0, -6);
        if (!SESSION_ID.test(id)) continue;
        const file = path.join(root, d, f);
        const r = open.get(id);
        const written = mtime(file);
        if (!r && written < since) continue;
        // The end of the transcript, for its state and titles: only for one open or written in the last hour.
        const pk = r || t - written < 3600 * 1000 ? peekOf(file) : null;
        const side = r ? { desktop: false, open: false } : desktopSide(id, written, pk, dn);
        const isOpen = !!r || side.open;
        const state = r ? (r.status === 'busy' ? 'working' : r.status === 'idle' ? 'waiting' : pk?.inTurn ? 'working' : 'waiting') : side.open ? (pk?.inTurn ? 'working' : 'waiting') : 'closed';
        sessions.push({
          id,
          slug: d,
          file,
          open: isOpen,
          source: side.desktop ? 'desktop' : 'cli',
          via: side.desktop ? 'code' : 'terminal',
          name: r?.name || null,
          state,
          startedAt: r?.startedAt || null,
          statusAt: r?.statusAt || null,
          cwd: r?.cwd || pk?.cwd || side.record?.cwd || null,
          title: pk?.title || side.record?.title || null,
          lastPrompt: pk?.lastPrompt || null,
          last: pk?.last || written,
          turnStart: state === 'working' ? pk?.promptAt || null : null,
          lastTurnEnd: pk ? Math.max(pk.turnEndAt || 0, pk.endAt || 0, pk.stopAt || 0) || null : null,
          bgRunning: 0,
          action: null,
          turnTokens: null,
        });
      }
    }
    // What an open session is doing, and its background commands: its transcript read on.
    for (const s of sessions) {
      if (!s.open) continue;
      const lv = liveOf(s, await sessionState(s.file, s.id));
      s.bgRunning = lv.bgRunning;
      if (s.state === 'working') {
        s.action = lv.action;
        s.turnTokens = lv.turnTokens;
        s.turnStart = currentTurnStart(lv.turnStart || s.turnStart || s.statusAt, s);
      }
      s.lastTurnEnd = Math.max(s.lastTurnEnd || 0, lv.lastTurnEnd || 0) || null;
      s.title = lv.title || s.title;
      s.lastPrompt = lv.lastPrompt || s.lastPrompt;
      s.last = Math.max(s.last || 0, lv.last || 0) || s.last;
    }
    const agents = [];
    for (const s of sessions) {
      for (const a of subagentsOf(path.join(root, s.slug, s.id, 'subagents'), health)) {
        const written = mtime(a.file) || a.born;
        const finished = a.meta.finished === true;
        const status = finished ? 'done' : s.open ? 'running' : 'stopped';
        // A meta file is rewritten when its agent finishes, so a finished agent ended at the later
        // of that and its last line; one left behind by a closed session stopped at its last line.
        const ended = finished ? Math.max(written, a.born) : status === 'stopped' ? written : null;
        if (status !== 'running' && (ended || 0) < since) continue;
        agents.push({ slug: s.slug, session: s.id, id: a.id, label: excerpt(a.meta.description || a.id, 120), type: a.meta.agentType || null, background: a.meta.requestShape === 'background', status, quiet: status === 'running' && t - written > QUIET_MS, last: written, born: a.born, ended, file: a.file });
      }
    }
    // The desktop app's chats, which work through its bridge rather than a transcript here.
    for (const c of chatsNow()) {
      if (c.state === 'closed' && (c.last || 0) < since) continue;
      sessions.push({
        id: c.id,
        slug: c.slug,
        file: null,
        open: c.state !== 'closed',
        source: 'desktop',
        via: 'bridge',
        name: 'Claude desktop',
        state: c.state,
        cwd: c.cwd,
        title: null,
        lastPrompt: null,
        last: c.last,
        turnStart: c.state === 'working' ? c.since : null,
        lastTurnEnd: c.state === 'working' ? null : c.last,
        lastChange: c.lastChange,
        bgRunning: 0,
        action: c.latest ? { t: c.latest.t, kind: 'bridge', tool: null, text: c.latest.text } : null,
        turnTokens: null,
        mapped: c.mapped,
      });
    }
    const value = { at: t, since, sessions, agents, app: dn.app };
    activityCache = { at: t, since, value };
    return value;
  }

  /**
   * One project's own work outside its workflow runs, for the Live board: every session working
   * in it that has no workflow run going (the run's card stands for those), its sessions'
   * subagents (the running ones' transcripts read on from where they stopped, for their output
   * tokens and latest action; a finished one's start from its first line) and the background
   * commands they launched, running or ended since a time. A workflow's background task is its
   * run, which the board has already, so it is left out. busy: the sessions whose runs are going.
   */
  async function projectWork(slug, { since = now() - 12 * 3600 * 1000, busy = new Set() } = {}) {
    const t = now();
    const act = await activity({ since });
    const items = [];
    for (const s of act.sessions) {
      if (s.slug !== slug || s.state !== 'working' || busy.has(s.id)) continue;
      const last = s.via === 'bridge' ? s.last : Math.max(s.last || 0, s.action?.t || 0) || null;
      items.push({
        kind: 'session',
        session: s.id,
        id: s.id,
        source: s.source,
        via: s.via,
        label: s.name || (s.source === 'desktop' ? 'Claude desktop' : `session ${s.id.slice(0, 8)}`),
        title: s.title || s.lastPrompt || null,
        status: 'running',
        quiet: !!last && t - last > QUIET_MS,
        started: s.turnStart || s.statusAt || s.last,
        last,
        ended: null,
        lastChange: s.lastChange || null,
        outTokens: s.turnTokens,
        latest: s.action,
      });
    }
    for (const a of act.agents) {
      if (a.slug !== slug || (a.status !== 'running' && (a.ended || 0) < since)) continue;
      const item = { kind: 'agent', session: a.session, id: a.id, label: a.label, type: a.type, background: a.background, status: a.status, quiet: a.quiet, started: a.born, last: a.last, ended: a.ended, outTokens: null, tools: null, latest: null };
      if (a.status === 'running') {
        const ast = await agentState(a.file, a.id);
        const n = agentStats(ast);
        const e = ast.events.at(-1);
        item.started = ast.first || a.born;
        item.last = Math.max(ast.last || 0, a.last || 0) || a.last;
        item.quiet = t - item.last > QUIET_MS;
        item.outTokens = n.outTokens;
        item.tools = n.tools;
        item.latest = e ? { t: e.t, kind: e.kind, tool: e.tool || null, text: excerpt(e.text || '', 160), status: e.status || null } : null;
      } else item.started = firstStamp(a.file) || a.born;
      items.push(item);
    }
    // Two agents can share a description; later ones are numbered in the order they started.
    const seen = new Map();
    for (const it of items.filter((x) => x.kind === 'agent').sort((x, y) => (x.started || 0) - (y.started || 0))) {
      const n = (seen.get(it.label) || 0) + 1;
      seen.set(it.label, n);
      if (n > 1) it.label = `${it.label} #${n}`;
    }
    for (const s of act.sessions) {
      if (s.slug !== slug || !s.file) continue;
      const st = await sessionState(s.file, s.id);
      for (const b of st.bg.values()) {
        if (b.kind === 'workflow') continue;
        // As in a session's own list: a command still marked running has stopped once its session
        // is closed, or when it began before the session's current Claude Code process did.
        const stopped = b.status === 'running' && (!s.open || (s.startedAt && (b.started || 0) < s.startedAt));
        const status = stopped ? 'stopped' : b.status;
        if (status !== 'running' && (b.ended || 0) < since) continue;
        const wrote = b.output ? mtime(b.output) : 0;
        items.push({ kind: b.kind === 'shell' ? 'shell' : 'task', session: s.id, id: b.id, label: b.label, status, quiet: status === 'running' && wrote > 0 && t - wrote > QUIET_MS, started: b.started, last: wrote || null, ended: status === 'running' ? null : b.ended, summary: b.summary });
      }
    }
    evict();
    return {
      since,
      items,
      why: prov('session', act.sessions.filter((s) => s.slug === slug).map((s) => s.file), 'sessions working from Claude Code\'s registry (and, for the desktop app, its log and the transcript\'s open turn); subagents from each session\'s subagents folder, finished when their meta file says so and running while the session\'s Claude Code process is; background commands from their launch results, finished by their notifications'),
    };
  }

  return {
    list,
    detail,
    machine,
    sessionState,
    activity,
    projectWork,
    /** The page's payload: the list, the session in focus and, for the machine scope, everything. */
    async view({ session = null, lane = 'all', scope = 'session', from = null, to = null, closed = true } = {}) {
      const all = await list();
      const sessions = closed ? all : all.filter((s) => s.open);
      // Following: the open session most recently working (one with a transcript first), else the most recently active.
      const follow = all.find((s) => s.open && s.state === 'working' && s.file) || all.find((s) => s.open && s.state === 'working') || all.find((s) => s.open) || all[0] || null;
      let focus = session ? all.find((s) => s.id === session) || null : follow;
      if (session && !focus && SESSION_ID.test(session)) {
        const tr = transcriptOf(root, session);
        if (tr) focus = summarize({ id: session, open: false, slug: tr.slug, file: tr.file });
      }
      const d = focus ? await detail(focus, { lane: LANE_ID.test(lane || '') ? lane : 'all', from, to }) : null;
      const everything = scope === 'machine' ? await machine(all) : null;
      evict();
      const app = listCache.app || null;
      return {
        now: now(),
        sessions,
        counts: { open: all.filter((s) => s.open).length, working: all.filter((s) => s.state === 'working').length, closed: all.filter((s) => !s.open).length, desktop: all.filter((s) => s.source === 'desktop' && s.open).length },
        following: !session,
        focus: focus?.id || null,
        detail: d,
        machine: everything,
        desktop: app ? { running: app.running, readable: app.readable, chats: app.chats, why: app.why } : null,
        why: prov('session-registry', [regDir], `open terminal sessions from Claude Code's registry, each checked against the process list; closed ones from transcripts written in the last 24 hours${desktop ? "; the desktop app's Code sessions from their transcripts and records, its chats from its log" : ''}`),
      };
    },
  };
}

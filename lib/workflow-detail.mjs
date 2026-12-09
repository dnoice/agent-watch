/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch Workflow Detail (dd1 Tools Edition - v1.2)
 *     - File Name: workflow-detail.mjs
 *     - Relative Path: lib/workflow-detail.mjs
 *     - Artifact Type: library
 *     - Version: 1.2.0
 *     - Date: 12/09/2026
 *     - Update: Wednesday, December 9, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.2.0 (12/09/2026) [dendogg + Anthropic - Claude Opus 5.5] —
 *       countUsage() returns the amounts it added (or null), so the Usage
 *       tab's token index reuses the one definition of "each reply once";
 *       existing callers ignore the return and are unchanged.
 *     - 1.1.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] —
 *       countUsage(): what an agent went through, each reply counted once by
 *       its message id (else its request id), a later line of the same reply
 *       replacing the earlier one's figures; a reply with no usage is not
 *       one. freshUsage() and usedTotal() beside it.
 *     - 1.0.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — First
 *       version: an agent's prompt and result, and a run's script, read on
 *       demand for the Agents card; an agent's tokens as Claude Code counts
 *       them.
 *
 * ✒ Description:
 *     What the Agents card loads when a row is opened: the prompt a workflow
 *     agent was given, from the head of its transcript, and its result, from
 *     the run's journal; and the run's orchestration script, from its saved
 *     record or the script file Claude Code wrote. Read only when asked, and
 *     only inside Claude's projects folder.
 *
 * ✒ Key Features:
 *     - contextTokens: the context a turn read, input plus cache written plus
 *       cache read, which is how Claude Code counts an agent's tokens
 *     - countUsage: every reply's input, cache written, cache read and
 *       output, each reply counted once though Claude Code writes it across
 *       several lines
 *     - promptOf: the computed task the workflow harness framed, with its
 *       frame line taken off and its indent undone, and the user request it
 *       relayed; an unframed first message as it was written
 *     - Reads at most the transcript's first 4 MB for the prompt, and stops at
 *       the agent's first reply
 *     - resultOf: a structured result as indented JSON, a final text as text
 *     - lastWordsOf: what an agent with no result said last, from the last
 *       256 KB of its transcript
 *     - scriptOf: the script the record saved, else the script file, which is
 *       said to have changed when it was written after the run began
 *     - inside(): every file read lies under the projects folder; a path that
 *       leaves it is refused
 *
 * ✒ Usage Instructions:
 *     const d = agentDetail({ root, rn, id: 'a1b2', journal: c.journal(rn.dir) });
 *     const s = scriptOf({ root, rn, rec, call, started });
 *
 * ✒ Examples:
 *     contextTokens({ input_tokens: 2, cache_read_input_tokens: 60000 })   // 60002
 *     countUsage(st, line); usedTotal(st.usage)                            // every reply once
 *     unframe('[Workflow harness — computed task] …:\n  Build it\n  now')  // { frame: 'computed task', text: 'Build it\nnow' }
 *     inside('/p/projects', '/p/projects/x/a.jsonl')                       // true
 *     inside('/p/projects', '/p/other.txt')                                // false
 *
 * ✒ Other Important Information:
 *     - Dependencies: Node.js 20+ (node:fs, node:path)
 *     - Compatible platforms: Windows 11, macOS, Linux
 *     - Limits: the transcript and journal formats are Claude Code's own and
 *       undocumented; a prompt it did not write in the first 4 MB is not found
 * ----------------------------------------------------------------------------
 */

import fs from 'node:fs';
import path from 'node:path';

export const AGENT_ID = /^[\w-]{1,64}$/;
const HEAD_MAX = 4 << 20;
const CHUNK = 256 << 10;
const TAIL = 256 << 10;
const SCRIPT_MAX = 1 << 20;

/** The context a turn read: input, cache written and cache read. Claude Code's count of an agent's tokens is its newest turn's. */
export function contextTokens(u) {
  if (!u || typeof u !== 'object') return 0;
  return (Number(u.input_tokens) || 0) + (Number(u.cache_creation_input_tokens) || 0) + (Number(u.cache_read_input_tokens) || 0);
}

const USAGE_KEYS = ['input', 'cacheWrite', 'cacheRead', 'output'];
const RECENT = 64;
/** An empty tally of what an agent's replies went through. */
export const freshUsage = () => ({ input: 0, cacheWrite: 0, cacheRead: 0, output: 0, replies: 0 });
/** A tally's sum: input, cache written, cache read and output. */
export const usedTotal = (u) => (u ? u.input + u.cacheWrite + u.cacheRead + u.output : 0);

/**
 * Folds one transcript line's usage into st.usage, counting each reply once. Claude Code writes
 * one reply across several lines (thinking, text, each tool call) with the same message id and
 * the same usage on each; a reply is known by its message id, else its request id, and a later
 * line of the same reply replaces the earlier one's figures rather than adding to them. A line
 * with neither id counts on its own. Only the last 64 replies' ids are kept, since a reply's lines
 * are written together. Returns what it added, { input, cacheWrite, cacheRead, output, replies }
 * (replies 1 for a new reply, 0 for a later line of one), or null when it added nothing, so the
 * Usage tab's index files the same amounts by hour without a second definition of a reply.
 */
export function countUsage(st, o) {
  const u = o?.message?.usage;
  if (!u || typeof u !== 'object') return null;
  const now = { input: Number(u.input_tokens) || 0, cacheWrite: Number(u.cache_creation_input_tokens) || 0, cacheRead: Number(u.cache_read_input_tokens) || 0, output: Number(u.output_tokens) || 0 };
  // A reply Claude Code wrote itself (an API error) carries a usage of nothing: not a reply.
  if (!now.input && !now.cacheWrite && !now.cacheRead && !now.output) return null;
  st.usage ||= freshUsage();
  st.seenUsage ||= new Map();
  const id = o.message.id || o.requestId || null;
  const prev = id ? st.seenUsage.get(id) : null;
  const delta = { input: 0, cacheWrite: 0, cacheRead: 0, output: 0, replies: prev ? 0 : 1 };
  for (const k of USAGE_KEYS) {
    delta[k] = now[k] - (prev ? prev[k] : 0);
    st.usage[k] += delta[k];
  }
  if (!prev) st.usage.replies++;
  if (id) {
    st.seenUsage.delete(id);
    st.seenUsage.set(id, now);
    if (st.seenUsage.size > RECENT) st.seenUsage.delete(st.seenUsage.keys().next().value);
  }
  return delta.replies || delta.input || delta.cacheWrite || delta.cacheRead || delta.output ? delta : null;
}

/** Whether p lies inside root (not root itself), once both are resolved. */
export function inside(root, p) {
  if (!root || !p) return false;
  const rel = path.relative(path.resolve(root), path.resolve(p));
  return !!rel && !rel.startsWith('..') && !path.isAbsolute(rel);
}

const FRAME = /^\[Workflow harness [—–-] ([^\]\n]+)\][^\n]*\n?/;
/** A harness-framed message as { frame, text }: the frame's line off and its two-space indent undone. Unframed text comes back as it was. */
export function unframe(s) {
  const str = String(s ?? '');
  const m = FRAME.exec(str);
  if (!m) return { frame: null, text: str };
  const body = str.slice(m[0].length);
  const lines = body.split('\n');
  const indented = lines.every((l) => !l || l.startsWith('  '));
  return { frame: m[1].trim(), text: indented ? lines.map((l) => l.slice(2)).join('\n') : body };
}

const textOf = (c) => (typeof c === 'string' ? c : Array.isArray(c) ? c.filter((b) => b?.type === 'text').map((b) => b.text || '').join('\n') : '');

/**
 * The prompt at the head of an agent's transcript: { prompt, request, framed, t }. The harness
 * frames the computed task and the user request it relays; without a frame the first message is
 * the prompt. Reads in 256 KB steps, the first 4 MB at most, and stops at the first reply.
 */
export function promptOf(file) {
  let fd;
  try {
    fd = fs.openSync(file, 'r');
  } catch {
    return null;
  }
  const msgs = [];
  let carry = '';
  let pos = 0;
  let done = false;
  try {
    const buf = Buffer.alloc(CHUNK);
    while (!done && pos < HEAD_MAX) {
      const n = fs.readSync(fd, buf, 0, buf.length, pos);
      if (!n) break;
      pos += n;
      const lines = (carry + buf.toString('utf8', 0, n)).split('\n');
      carry = lines.pop();
      for (const l of lines) {
        if (!l.includes('"type":"user"') && !l.includes('"type":"assistant"')) continue;
        let o;
        try {
          o = JSON.parse(l);
        } catch {
          continue;
        }
        if (o.type === 'assistant') {
          done = true;
          break;
        }
        const c = o.message?.content;
        // A tool result is the agent at work: the prompt is behind it.
        if (Array.isArray(c) && c.some((b) => b?.type === 'tool_result')) {
          done = true;
          break;
        }
        const text = textOf(c);
        if (o.type === 'user' && text) msgs.push({ text, t: o.timestamp ? Date.parse(o.timestamp) || null : null });
      }
    }
  } finally {
    fs.closeSync(fd);
  }
  if (!msgs.length) return { prompt: null, request: null, framed: false, t: null };
  const parts = msgs.map((m) => ({ ...unframe(m.text), t: m.t }));
  const task = parts.find((p) => p.frame && /task/i.test(p.frame));
  const req = parts.find((p) => p.frame && /request/i.test(p.frame));
  if (task) return { prompt: task.text, request: req ? req.text : null, framed: true, t: task.t };
  return { prompt: parts[0].text, request: null, framed: false, t: parts[0].t };
}

/** A journal result for the page: a structured result as indented JSON, a final text as text. */
export function resultOf(r) {
  if (r === null || r === undefined) return null;
  if (typeof r === 'string') return { kind: 'text', text: r };
  return { kind: 'structured', text: JSON.stringify(r, null, 2) };
}

/** What an agent with no result said last, from the last 256 KB of its transcript: { text, t } or null. */
export function lastWordsOf(file) {
  let fd;
  try {
    fd = fs.openSync(file, 'r');
  } catch {
    return null;
  }
  try {
    const size = fs.fstatSync(fd).size;
    const from = Math.max(0, size - TAIL);
    const buf = Buffer.alloc(size - from);
    fs.readSync(fd, buf, 0, buf.length, from);
    const lines = buf.toString('utf8').split('\n');
    if (from > 0) lines.shift();
    for (let i = lines.length - 1; i >= 0; i--) {
      if (!lines[i].includes('"type":"assistant"')) continue;
      let o;
      try {
        o = JSON.parse(lines[i]);
      } catch {
        continue;
      }
      const text = textOf(o.message?.content).trim();
      if (o.type === 'assistant' && text) return { text, t: o.timestamp ? Date.parse(o.timestamp) || null : null };
    }
    return null;
  } finally {
    fs.closeSync(fd);
  }
}

/**
 * One workflow agent's prompt and result. rn is the run's folder as the collector lists it;
 * journal is its parsed journal. Null when the agent has no transcript; { $status: 400 } for an id
 * that is not an agent's, or a file that would lie outside root.
 */
export function agentDetail({ root, rn, id, journal }) {
  if (!AGENT_ID.test(String(id || ''))) return { $status: 400, text: 'An agent id is letters, digits, dashes and underscores.' };
  const file = path.join(rn.dir, `agent-${id}.jsonl`);
  if (!inside(root, file)) return { $status: 400, text: 'That file is outside Claude\'s projects folder.' };
  if (!fs.existsSync(file)) return null;
  const p = promptOf(file);
  const has = journal?.results?.has(id);
  const failed = !has && !!journal?.failed?.has(id);
  return {
    run: rn.id,
    agent: id,
    prompt: p?.prompt ?? null,
    request: p?.request ?? null,
    framed: !!p?.framed,
    at: p?.t ?? null,
    result: has ? resultOf(journal.results.get(id)) : null,
    failed,
    last: has ? null : lastWordsOf(file),
  };
}

/**
 * A run's orchestration script: the one its saved record keeps, else the script file Claude Code
 * wrote for it (from the Workflow call's result), when that lies inside root and is 1 MB at most.
 * { text, from: 'record' | 'file' | null, name, path, changed, note }.
 */
export function scriptOf({ root, rn, rec = null, call = null, started = null }) {
  const name = (p) => (p ? path.basename(String(p).replace(/\\/g, '/')) : null);
  if (rec && typeof rec.script === 'string' && rec.script) {
    return { run: rn.id, text: rec.script, from: 'record', name: name(rec.scriptPath) || `${rn.id}.js`, path: null, changed: false, note: 'The script as Claude Code saved it with the run.' };
  }
  const file = call?.scriptFile || call?.scriptPath || null;
  if (!file) return { run: rn.id, text: null, from: null, name: null, path: null, changed: false, note: 'No script found: the run has no saved record yet, and its session names no script file.' };
  if (!inside(root, file)) return { run: rn.id, text: null, from: null, name: name(file), path: null, changed: false, note: `The script file is outside Claude's projects folder, so it is not served: ${name(file)}.` };
  let st;
  try {
    st = fs.statSync(file);
  } catch {
    return { run: rn.id, text: null, from: null, name: name(file), path: null, changed: false, note: `The script file is gone: ${name(file)}.` };
  }
  if (!st.isFile() || st.size > SCRIPT_MAX) return { run: rn.id, text: null, from: null, name: name(file), path: null, changed: false, note: 'The script file is over 1 MB, so it is not served.' };
  const changed = !!started && st.mtimeMs > started + 5000;
  return {
    run: rn.id,
    text: fs.readFileSync(file, 'utf8'),
    from: 'file',
    name: name(file),
    path: path.relative(path.resolve(root), path.resolve(file)).replace(/\\/g, '/'),
    changed,
    note: changed ? 'The script file as it is now. It was written after this run began, so it may differ from what ran.' : 'The script file Claude Code wrote for the run.',
  };
}

/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch Images (digiSpace Edition - v1.0)
 *     - File Name: images.mjs
 *     - Relative Path: lib/images.mjs
 *     - Artifact Type: library
 *     - Version: 1.0.0
 *     - Date: 11/19/2026
 *     - Update: Thursday, November 19, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.0.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — First
 *       version: which tool calls involve an image, and the image a call came
 *       back with or named, found by its tool-use id for the page's inline
 *       view.
 *
 * ✒ Description:
 *     Tells which tool calls involve an image (a Read of a picture, a
 *     screenshot step whose command names one) and finds that image again by
 *     the call's tool-use id: the copy Claude Code kept in the transcript
 *     first, else the file the call's input names. Only image bytes ever come
 *     back.
 *
 * ✒ Key Features:
 *     - inputNamesImage: a path or a command in a call's input that names a
 *       .png, .jpg, .jpeg, .gif or .webp file
 *     - contentHasImage and outputNamesImage: a tool result that carries an
 *       image block, or whose text names an image by its full path
 *     - transcriptFor: the transcript a call is in, from the session, run and
 *       agent ids alone, and never outside the projects folder
 *     - findImage: scans one transcript for the call by id, and answers the
 *       image block of its result, so it works after the file is gone
 *     - The fallback reads only a file the call names (its input's path, a
 *       name in its command, a full path in its output), with an image
 *       extension, existing, and under 20 MB
 *     - Every answer's first bytes must be a PNG, JPEG, GIF or WebP signature,
 *       whatever the file or the transcript calls it
 *     - A small cache of the images found, 32 MB at most
 *
 * ✒ Usage Instructions:
 *     inputNamesImage({ file_path: 'C:/shots/home.png' })   // true
 *     const img = findImage({ file, use: 'toolu_01...' });
 *     if (img) res.end(img.bytes)                           // img.type, img.from
 *
 * ✒ Examples:
 *     inputNamesImage({ command: 'node shot.cjs /tmp/a.png' })   // true
 *     inputNamesImage({ file_path: 'notes.md' })                 // false
 *     contentHasImage([{ type: 'image', source: { ... } }])      // true
 *     outputNamesImage('Saved C:/shots/wide.webp')               // true
 *     outputNamesImage('logo.png')                               // false
 *     imageType(Buffer.from('89504e47', 'hex'))                  // 'image/png'
 *
 * ✒ Other Important Information:
 *     - Dependencies: Node.js 20+ (node:fs, node:path); read.mjs
 *     - Compatible platforms: Windows 11, macOS, Linux
 *     - Security: the page asks by session, agent and tool-use id, never by a
 *       path; a path is only ever one the transcript's own call named, and
 *       only image bytes are answered
 *     - Limits: a relative name in a command is read from the folder a
 *       leading cd names, else the call's own; a call whose picture was
 *       deleted and never kept in the transcript has none to show
 * ----------------------------------------------------------------------------
 */

import fs from 'node:fs';
import path from 'node:path';
import { readNew } from './read.mjs';

export const IMAGE_EXT = /\.(?:png|jpe?g|gif|webp)$/i;
/** A path-like run of characters that ends in an image extension. */
const NAMED = /(?:[A-Za-z]:[\\/]|[\\/~.])?[\w .~:\\/@+-]*?[\w~@+-]\.(?:png|jpe?g|gif|webp)\b/gi;
export const USE_ID = /^[\w-]{1,128}$/;
export const IMAGE_MAX = 20 << 20;
const CACHE_MAX = 32 << 20;
const TEXT_LOOK = 64 << 10;

/** The image type its first bytes say, or null: PNG, JPEG, GIF or WebP only. */
export function imageType(b) {
  if (!b || b.length < 12) return null;
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'image/png';
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg';
  if (b.toString('latin1', 0, 4) === 'GIF8') return 'image/gif';
  if (b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP') return 'image/webp';
  return null;
}

/** Whether a tool call's input names an image: a path with an image extension, or a command that names one. */
export function inputNamesImage(input = {}) {
  if (!input || typeof input !== 'object') return false;
  for (const k of ['file_path', 'path', 'notebook_path']) if (typeof input[k] === 'string' && IMAGE_EXT.test(input[k].trim())) return true;
  return typeof input.command === 'string' && textNamesImage(input.command);
}

/** Whether a tool result's content carries an image block. */
export const contentHasImage = (content) => Array.isArray(content) && content.some((b) => b?.type === 'image');

/** Whether a command's text names an image file (its first 64 KB). */
export function textNamesImage(text) {
  NAMED.lastIndex = 0;
  return typeof text === 'string' && NAMED.test(text.length > TEXT_LOOK ? text.slice(0, TEXT_LOOK) : text);
}

/** An absolute path to an image in a tool's output: a drive letter or a leading slash. */
const ABS_NAMED = /(?:\b[A-Za-z]:[\\/]|(?<![\w.])\/)[^\s"'<>|*?\n]*?\.(?:png|jpe?g|gif|webp)\b/gi;
/** Whether a tool's output names an image by an absolute path (its first 64 KB); a bare name in a listing does not count. */
export function outputNamesImage(text) {
  ABS_NAMED.lastIndex = 0;
  return typeof text === 'string' && ABS_NAMED.test(text.length > TEXT_LOOK ? text.slice(0, TEXT_LOOK) : text);
}

const winPath = (s) => (process.platform === 'win32' && /^\/[a-z]\//i.test(s) ? `${s[1]}:${s.slice(2)}` : s);

/**
 * The image paths a tool call names, in order: its input's path fields, the names in its command
 * (a relative one taken from the folder a leading `cd` names, else the call's own folder), then
 * absolute paths in its output.
 */
export function namedPaths(input = {}, { cwd = null, output = '' } = {}) {
  const out = [];
  const add = (p, base = null) => {
    let s = winPath(String(p).trim().replace(/^['"]|['"]$/g, '').replace(/[),;:]+$/, ''));
    if (!IMAGE_EXT.test(s)) return;
    if (!path.isAbsolute(s)) {
      if (!base) return;
      s = path.join(base, s);
    }
    if (!out.includes(s)) out.push(s);
  };
  for (const k of ['file_path', 'path', 'notebook_path']) if (typeof input?.[k] === 'string') add(input[k], cwd);
  if (typeof input?.command === 'string') {
    const cd = /^\s*cd\s+(?:"([^"]+)"|'([^']+)'|(\S+))\s*(?:&&|;)/.exec(input.command);
    const base = cd ? winPath(cd[1] || cd[2] || cd[3]) : cwd;
    for (const m of input.command.matchAll(/"([^"\n]+)"|'([^'\n]+)'|(\S+)/g)) add(m[1] || m[2] || m[3], base && path.isAbsolute(base) ? base : null);
  }
  if (output) {
    ABS_NAMED.lastIndex = 0;
    for (const m of String(output).slice(0, TEXT_LOOK).matchAll(ABS_NAMED)) add(m[0].replace(/\\\\/g, '\\'));
  }
  return out;
}

const ID = /^[\w-]{1,80}$/;
const homes = new Map();
/** The project folder under root that holds a session, or null. */
function homeOf(root, session) {
  const hit = homes.get(session);
  if (hit && fs.existsSync(path.join(hit, `${session}.jsonl`))) return hit;
  let dirs = [];
  try {
    dirs = fs.readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory() && /^[\w.-]{1,200}$/.test(d.name) && !/^\.+$/.test(d.name));
  } catch {
    return null;
  }
  for (const d of dirs) {
    const p = path.join(root, d.name);
    if (fs.existsSync(path.join(p, `${session}.jsonl`)) || fs.existsSync(path.join(p, session))) {
      homes.set(session, p);
      return p;
    }
  }
  return null;
}

/**
 * The transcript a tool call is in, from ids alone: a workflow agent's (run and agent), a
 * subagent's (agent), or the session's own (no agent, or main). Null for an id of the wrong form,
 * a session not under root, or a file that would leave root.
 */
export function transcriptFor({ root, session, agent = null, run = null }) {
  if (!root || !ID.test(session || '') || (agent && !ID.test(agent)) || (run && !/^wf_[\w-]{4,64}$/.test(run))) return null;
  const home = homeOf(root, session);
  if (!home) return null;
  let file = null;
  if (run && agent) file = path.join(home, session, 'subagents', 'workflows', run, `agent-${agent}.jsonl`);
  else if (agent && agent !== 'main') {
    file = path.join(home, session, 'subagents', `agent-${agent}.jsonl`);
    // A workflow agent asked for without its run: its run's folder is found.
    if (!fs.existsSync(file)) {
      try {
        const wf = path.join(home, session, 'subagents', 'workflows');
        const r = fs.readdirSync(wf).find((d) => fs.existsSync(path.join(wf, d, `agent-${agent}.jsonl`)));
        if (r) file = path.join(wf, r, `agent-${agent}.jsonl`);
      } catch { /* no workflows */ }
    }
  } else file = path.join(home, `${session}.jsonl`);
  const rel = path.relative(path.resolve(root), path.resolve(file));
  if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) return null;
  return fs.existsSync(file) ? file : null;
}

const cache = new Map();
let cached = 0;
function remember(key, v) {
  if (v.bytes.length > CACHE_MAX / 2) return v;
  cache.set(key, v);
  cached += v.bytes.length;
  while (cached > CACHE_MAX && cache.size) {
    const [k, old] = cache.entries().next().value;
    cache.delete(k);
    cached -= old.bytes.length;
  }
  return v;
}

/**
 * The image a tool call involves, by its tool-use id, from one transcript: the image block its
 * result carries, else the first file its input names that has an image extension, exists and is
 * under 20 MB. { bytes, type, from: 'transcript' | 'file', name } or null. Only bytes whose
 * signature is an image's come back.
 */
export function findImage({ file, use, maxBytes = IMAGE_MAX }) {
  if (!file || !USE_ID.test(use || '')) return null;
  if (!fs.existsSync(file)) return null;
  const key = `${file}|${use}`;
  const hit = cache.get(key);
  if (hit) return hit;
  let input = null;
  let cwd = null;
  let output = '';
  let block = null;
  const st = {};
  const needle = `"${use}"`;
  readNew(file, st, (l) => {
    if (block) return;
    let o;
    try {
      o = JSON.parse(l);
    } catch {
      return;
    }
    const c = o?.message?.content;
    if (!Array.isArray(c)) return;
    for (const b of c) {
      if (b?.type === 'tool_use' && b.id === use) {
        input = b.input || {};
        cwd = typeof o.cwd === 'string' ? o.cwd : null;
      } else if (b?.type === 'tool_result' && b.tool_use_id === use) {
        if (Array.isArray(b.content)) block = b.content.find((x) => x?.type === 'image' && x.source?.type === 'base64' && typeof x.source.data === 'string') || block;
        output = typeof b.content === 'string' ? b.content : Array.isArray(b.content) ? b.content.map((x) => (typeof x?.text === 'string' ? x.text : '')).join('\n') : '';
      }
    }
  }, (l) => l.includes(needle));
  if (block) {
    const bytes = Buffer.from(block.source.data, 'base64');
    const type = imageType(bytes);
    // A transcript only grows, so the image a call came back with never changes: kept by its id.
    if (type && bytes.length <= maxBytes) return remember(key, { bytes, type, from: 'transcript', name: input ? path.basename(namedPaths(input, { cwd })[0] || '') || null : null });
  }
  if (!input) return null;
  for (const p of namedPaths(input, { cwd, output })) {
    try {
      const s = fs.statSync(p);
      if (!s.isFile() || s.size > maxBytes || s.size < 12) continue;
      const bytes = fs.readFileSync(p);
      const type = imageType(bytes);
      if (type) return { bytes, type, from: 'file', name: path.basename(p) };
    } catch { /* gone or unreadable: try the next */ }
  }
  return null;
}

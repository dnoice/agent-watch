/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch Desktop Source (digiSpace Edition - v1.0)
 *     - File Name: desktop.mjs
 *     - Relative Path: lib/desktop.mjs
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
 *       version: what the Claude desktop app does on this machine, from its
 *       own log, its record of the folders each chat may use, and its Code
 *       sessions' records.
 *
 * ✒ Description:
 *     The Claude desktop app's side of the machine. Its chats run in
 *     Anthropic's cloud and reach this computer only through the app's
 *     device bridge, which lists, reads and writes the folders a chat was
 *     granted; their conversations are never on this disk. What is here is
 *     the app's log (main.log), which records each bridge action with its
 *     time but not its path or its words, and the app's list of the folders
 *     each chat was granted. Together they say that a chat is working, in
 *     which folders, and when it last changed a file. The app's Code tab is
 *     different: it runs Claude Code here, writing ordinary transcripts, and
 *     keeps a small record per session, read here for its title and folder.
 *
 * ✒ Key Features:
 *     - desktopPaths(): where the app keeps its log and its data, for the
 *       Store build (Claude-Data\claude_<package>) and the installer build
 *       (%APPDATA%\Claude) on Windows, and the macOS and Linux places
 *     - logEvent(): one log line as a bridge event (looked in a folder, took
 *       files, saved files, used a tool), a folder grant, or a sign the app
 *       is running; the line's own words are never kept
 *     - The log read on from where it stopped, its last megabyte first, a
 *       rotated log started again
 *     - Each chat's bridge work grouped by the chat granted folders most
 *       recently; working while its last action is under five minutes old
 *     - A chat's project from the folders it was granted: the nearest
 *       Claude project folder above each, the one changed last when they
 *       differ, else the "Claude desktop" group
 *     - The app is running while its log has a line under three minutes
 *       old: it writes a memory line every minute
 *
 * ✒ Usage Instructions:
 *     const d = createDesktop({ ...desktopPaths(), projectsRoot });
 *     d.status();      // { running, lastLine, log, chats, codeSessions }
 *     d.chats();       // [{ id, state, slug, folders, lastChange, ... }]
 *     d.codeRecords(); // Map cliSessionId -> { title, cwd, ... }
 *
 * ✒ Examples:
 *     logEvent('2026-11-19 02:45:25 [info] [remote-file] committed 2 files, 0 rejected')
 *       // { t, kind: 'commit', n: 2, rejected: 0 }
 *
 * ✒ Other Important Information:
 *     - Dependencies: Node.js 20+ (node:fs, node:os, node:path); evidence.mjs
 *     - Compatible platforms: Windows 11 (primary), macOS, Linux
 *     - Read only. The log and the records are the app's own and
 *       undocumented; a chat working in two folders at once is told apart
 *       only by which folder changed. Cloud sessions with no bridge work
 *       here (claude.ai/code, Remote Control) are not on this machine
 * ----------------------------------------------------------------------------
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { prov } from './evidence.mjs';

/** A chat whose last bridge action is this recent is working. */
export const WORKING_MS = 5 * 60 * 1000;
/** A chat that stopped this recently counts as just ended. */
export const RECENT_MS = 60 * 60 * 1000;
/** Bridge events are kept, and a chat listed, this long. */
export const KEEP_MS = 24 * 3600 * 1000;
/** The app writes a memory line every minute while it runs; a log this quiet means it is closed. */
export const ALIVE_MS = 3 * 60 * 1000;
/** The group a chat joins when none of its folders is inside a Claude project. */
export const DESKTOP_GROUP = 'claude-desktop';
export const DESKTOP_ID = /^desktop-[A-Za-z0-9]{1,40}$/;
const FIRST_READ = 1 << 20;
const STEP = 4 << 20;
const EVENTS_MAX = 20000;
const FOLDERS_MAX = 8;
const ENTRIES_MAX = 400;

const exists = (p) => {
  try {
    fs.statSync(p);
    return true;
  } catch {
    return false;
  }
};
const dirsOf = (p) => {
  try {
    return fs.readdirSync(p, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  } catch {
    return [];
  }
};
const mtime = (p) => {
  try {
    return fs.statSync(p).mtimeMs;
  } catch {
    return 0;
  }
};
const slugFor = (cwd) => String(cwd || '').replace(/[^A-Za-z0-9]/g, '-');

/** Where the desktop app keeps its log folder and its data folders on this machine, those that exist. */
export function desktopPaths({ home = os.homedir(), env = process.env, platform = process.platform } = {}) {
  const logs = [];
  const data = [];
  if (platform === 'win32') {
    const local = env.LOCALAPPDATA || path.join(home, 'AppData', 'Local');
    const roaming = env.APPDATA || path.join(home, 'AppData', 'Roaming');
    logs.push(path.join(local, 'Claude', 'logs'), path.join(roaming, 'Claude', 'logs'));
    // The Store build keeps its data in Claude-Data\claude_<package>; the installer build in %APPDATA%\Claude.
    for (const d of dirsOf(path.join(local, 'Claude-Data'))) if (/^claude_/i.test(d)) data.push(path.join(local, 'Claude-Data', d));
    data.push(path.join(roaming, 'Claude'));
  } else if (platform === 'darwin') {
    logs.push(path.join(home, 'Library', 'Logs', 'Claude'));
    data.push(path.join(home, 'Library', 'Application Support', 'Claude'));
  } else {
    const conf = env.XDG_CONFIG_HOME || path.join(home, '.config');
    logs.push(path.join(conf, 'Claude', 'logs'));
    data.push(path.join(conf, 'Claude'));
  }
  // The log written most recently first, in case an older install left one behind.
  const logFiles = logs.map((d) => path.join(d, 'main.log')).filter(exists).sort((a, b) => mtime(b) - mtime(a));
  return { logFile: logFiles[0] || null, dataDirs: data.filter(exists) };
}

const LINE = /^(\d{4})-(\d\d)-(\d\d)[ T](\d\d):(\d\d):(\d\d)(?:\.\d+)? \[(\w+)\] (?:\[([^\]]{1,40})\] )?(.*)$/;

/**
 * One line of the app's log as an event, keeping only its time and the counts and ids its
 * pattern names: a bridge action (list, stage, commit, tool), a folder grant or its end, a Code
 * turn, or a line that only says the app is running. Never the line's words.
 */
export function logEvent(l) {
  const m = LINE.exec(l);
  if (!m) return null;
  // The app writes its own local time with no zone.
  const t = new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]).getTime();
  const tag = m[8] || '';
  const msg = m[9] || '';
  let x;
  if (tag === 'remote-file') {
    if ((x = /^listed (\d+) entr(?:y|ies)/.exec(msg))) return { t, kind: 'list', n: +x[1] };
    if ((x = /^staged (\d+)\/(\d+) files?/.exec(msg))) return { t, kind: 'stage', n: +x[1] };
    if ((x = /^committed (\d+) files?, (\d+) rejected/.exec(msg))) return { t, kind: 'commit', n: +x[1], rejected: +x[2] };
    if ((x = /^auto-save: (\d+) saved/.exec(msg))) return { t, kind: 'commit', n: +x[1], rejected: 0 };
    return { t, kind: 'alive' };
  }
  if (tag === 'keep-awake' && (x = /^started \(id=\d+, claims=([\w,]+)\)/.exec(msg))) {
    if (/\bremote_tools\b/.test(x[1])) return { t, kind: 'tool' };
    if (/\bcode_turn\b/.test(x[1])) return { t, kind: 'code-turn' };
  }
  if ((x = /(?:grant|reattach)RemoteSessionFolders: (?:cse|session)_([A-Za-z0-9]{12,40}) \[(\d+)\]/.exec(msg))) return { t, kind: 'grant', chat: x[1], folders: +x[2] };
  if ((x = /clearRemoteSessionFolderGrants: (?:cse|session)_([A-Za-z0-9]{12,40})/.exec(msg))) return { t, kind: 'clear', chat: x[1] };
  return { t, kind: 'alive' };
}

/** What a bridge event did, in words for the page. */
export function actionText(e) {
  if (!e) return null;
  const files = (n) => `${n} ${n === 1 ? 'file' : 'files'}`;
  if (e.kind === 'commit') return `Saved ${files(e.n)} here${e.rejected ? `, ${e.rejected} refused` : ''}`;
  if (e.kind === 'stage') return `Took ${files(e.n)} from here`;
  if (e.kind === 'list') return `Looked in a folder (${e.n} ${e.n === 1 ? 'entry' : 'entries'})`;
  if (e.kind === 'tool') return 'Used a tool on this machine';
  return null;
}

/** Each chat id's suffix -> the folders it was granted, from every remote-session-spaces.json under a data folder. */
export function readSpaces(dataDir) {
  const out = new Map();
  const base = path.join(dataDir, 'local-agent-mode-sessions');
  for (const a of dirsOf(base)) {
    for (const o of dirsOf(path.join(base, a))) {
      const file = path.join(base, a, o, 'remote-session-spaces.json');
      if (!exists(file)) continue;
      let v;
      try {
        v = JSON.parse(fs.readFileSync(file, 'utf8'));
      } catch {
        continue;
      }
      for (const e of Array.isArray(v?.entries) ? v.entries : []) {
        const id = /^(?:cse|session)_([A-Za-z0-9]{12,40})$/.exec(String(e?.sessionId || ''))?.[1];
        if (!id) continue;
        const folders = (Array.isArray(e.folders) ? e.folders : []).filter((f) => typeof f === 'string' && f.length < 1000);
        out.set(id, [...new Set([...(out.get(id) || []), ...folders])]);
      }
    }
  }
  return out;
}

/** The Code tab's record of each session, by the id of its Claude Code transcript: title, folder, times. */
export function readCodeRecords(dataDir, cache = new Map()) {
  const out = new Map();
  const base = path.join(dataDir, 'claude-code-sessions');
  for (const a of dirsOf(base)) {
    for (const o of dirsOf(path.join(base, a))) {
      const dir = path.join(base, a, o);
      let names = [];
      try {
        names = fs.readdirSync(dir);
      } catch {
        continue;
      }
      for (const f of names) {
        if (!/^local_[\w-]{8,60}\.json$/.test(f)) continue;
        const file = path.join(dir, f);
        const m = mtime(file);
        let rec = cache.get(file);
        if (!rec || rec.m !== m) {
          let v = null;
          try {
            v = JSON.parse(fs.readFileSync(file, 'utf8'));
          } catch { /* skipped */ }
          const n = (x) => (Number.isFinite(Number(x)) && Number(x) > 0 ? Number(x) : null);
          rec = { m, value: v && typeof v.cliSessionId === 'string' ? { id: v.cliSessionId, local: String(v.sessionId || ''), title: typeof v.title === 'string' ? v.title.slice(0, 160) : null, cwd: typeof v.cwd === 'string' ? v.cwd : null, created: n(v.createdAt), lastActivity: n(v.lastActivityAt), model: typeof v.model === 'string' ? v.model : null, archived: v.isArchived === true, file } : null };
          cache.set(file, rec);
        }
        if (rec.value) out.set(rec.value.id, rec.value);
      }
    }
  }
  return out;
}

/** The newest modified time among a folder's own entries, at most ENTRIES_MAX of them looked at. */
export function newestIn(dir) {
  let names = [];
  try {
    names = fs.readdirSync(dir).slice(0, ENTRIES_MAX);
  } catch {
    return 0;
  }
  let best = mtime(dir);
  for (const n of names) best = Math.max(best, mtime(path.join(dir, n)));
  return best;
}

export function createDesktop({ logFile = null, dataDirs = [], projectsRoot = null, now = () => Date.now(), health = null } = {}) {
  const log = { file: null, offset: 0, partial: '', skip: false, events: [], lastLine: 0, dev: null };
  const recCache = new Map();
  let spacesCache = { key: '', value: new Map() };
  let projCache = { at: 0, value: new Set() };
  const changedCache = new Map();

  /** Reads the log on from where it stopped; a rotated or replaced log is begun again. */
  function readLog() {
    if (!logFile) return;
    let st;
    try {
      st = fs.statSync(logFile);
    } catch {
      return;
    }
    const dev = `${st.ino}:${st.birthtimeMs}`;
    if (log.file !== logFile || st.size < log.offset || (log.dev && log.dev !== dev)) {
      log.file = logFile;
      log.offset = Math.max(0, st.size - FIRST_READ);
      log.skip = log.offset > 0;
      log.partial = '';
      log.dev = dev;
    }
    if (st.size <= log.offset) return;
    let fd;
    try {
      fd = fs.openSync(logFile, 'r');
      while (log.offset < st.size) {
        const want = Math.min(STEP, st.size - log.offset);
        const buf = Buffer.alloc(want);
        const n = fs.readSync(fd, buf, 0, want, log.offset);
        if (!n) break;
        log.offset += n;
        const lines = (log.partial + buf.toString('utf8', 0, n)).split(/\r?\n/);
        log.partial = lines.pop() || '';
        if (log.partial.length > 65536) log.partial = '';
        if (log.skip) {
          lines.shift();
          log.skip = false;
        }
        for (const l of lines) {
          const e = logEvent(l);
          if (!e) continue;
          if (e.t > log.lastLine) log.lastLine = e.t;
          if (e.kind !== 'alive') log.events.push(e);
        }
      }
      health?.read('desktop-log');
    } catch (err) {
      health?.fail('desktop-log', logFile, err);
    } finally {
      if (fd !== undefined) fs.closeSync(fd);
    }
    const cutoff = now() - KEEP_MS;
    if (log.events.length && (log.events[0].t < cutoff || log.events.length > EVENTS_MAX)) {
      log.events = log.events.filter((e) => e.t >= cutoff).slice(-EVENTS_MAX);
    }
  }

  function spaces() {
    const files = [];
    for (const d of dataDirs) {
      const base = path.join(d, 'local-agent-mode-sessions');
      for (const a of dirsOf(base)) for (const o of dirsOf(path.join(base, a))) files.push(path.join(base, a, o, 'remote-session-spaces.json'));
    }
    const key = files.map((f) => `${f}:${mtime(f)}`).join('|');
    if (key === spacesCache.key) return spacesCache.value;
    const value = new Map();
    for (const d of dataDirs) for (const [k, v] of readSpaces(d)) value.set(k, [...new Set([...(value.get(k) || []), ...v])]);
    spacesCache = { key, value };
    return value;
  }

  function projects() {
    if (!projectsRoot) return new Set();
    if (now() - projCache.at < 30000) return projCache.value;
    projCache = { at: now(), value: new Set(dirsOf(projectsRoot)) };
    return projCache.value;
  }

  /** The nearest Claude project at or above a folder: { slug, cwd }, or null. */
  function projectOf(folder) {
    const set = projects();
    let p = String(folder || '');
    for (let i = 0; p && i < 40; i++) {
      if (set.has(slugFor(p))) return { slug: slugFor(p), cwd: p };
      const up = path.dirname(p);
      if (up === p) break;
      p = up;
    }
    return null;
  }

  /** Of a chat's folders, the one changed most recently at or after a time: where its last save landed. */
  function changedFolder(id, folders, at) {
    const key = `${id}:${at}`;
    if (changedCache.has(key)) return changedCache.get(key);
    let best = null;
    let bestT = 0;
    for (const f of folders.slice(0, FOLDERS_MAX)) {
      const t = newestIn(f);
      if (t >= at - 10000 && t > bestT) {
        best = f;
        bestT = t;
      }
    }
    const value = best ? { folder: best, t: bestT } : null;
    changedCache.set(key, value);
    if (changedCache.size > 200) changedCache.delete(changedCache.keys().next().value);
    return value;
  }

  /**
   * Every chat with bridge work in the last day, newest first. A bridge action is counted to the
   * chat granted folders most recently before it (the log does not name the chat on the action);
   * a chat's run of work starts again after five quiet minutes.
   */
  function chats() {
    readLog();
    const t = now();
    const granted = spaces();
    const byId = new Map();
    let current = null;
    const entry = (id) => {
      if (!byId.has(id)) byId.set(id, { id, granted: null, since: null, first: null, last: null, latest: null, lastChange: null, changed: 0, hour: { list: 0, stage: 0, commit: 0, tool: 0 }, events: [] });
      return byId.get(id);
    };
    for (const e of log.events) {
      if (e.kind === 'grant') {
        current = e.chat;
        entry(e.chat).granted = e.t;
        continue;
      }
      if (e.kind === 'clear') {
        if (current === e.chat) current = null;
        continue;
      }
      if (!['list', 'stage', 'commit', 'tool'].includes(e.kind)) continue;
      const c = entry(current || 'unnamed');
      if (!c.last || e.t - c.last > WORKING_MS) c.since = e.t;
      if (!c.first) c.first = e.t;
      c.last = e.t;
      if (e.kind !== 'tool') c.latest = e;
      if (e.kind === 'commit' && e.n > 0) {
        c.lastChange = e.t;
        c.changed += e.n;
      }
      if (t - e.t < RECENT_MS) c.hour[e.kind] += e.kind === 'tool' ? 1 : e.n;
      c.events.push(e);
      if (c.events.length > 400) c.events.shift();
    }
    const out = [];
    for (const c of byId.values()) {
      if (!c.last || t - c.last > KEEP_MS) continue;
      const folders = granted.get(c.id) || [];
      const where = c.lastChange && folders.length ? changedFolder(c.id, folders, c.lastChange) : null;
      const mapped = (where ? [where.folder] : []).concat(folders).map(projectOf).find(Boolean) || null;
      const state = t - c.last < WORKING_MS ? 'working' : t - c.last < RECENT_MS ? 'waiting' : 'closed';
      out.push({
        id: `desktop-${c.id === 'unnamed' ? 'chat' : c.id}`,
        chat: c.id === 'unnamed' ? null : c.id,
        state,
        slug: mapped?.slug || DESKTOP_GROUP,
        cwd: mapped?.cwd || null,
        mapped: !!mapped,
        folders: folders.length,
        foldersMapped: folders.filter((f) => projectOf(f)).length,
        changedIn: where?.folder || null,
        since: c.since,
        first: c.first,
        last: c.last,
        granted: c.granted,
        lastChange: c.lastChange,
        changed: c.changed,
        hour: c.hour,
        latest: c.latest ? { t: c.latest.t, kind: c.latest.kind, text: actionText(c.latest) } : null,
        events: c.events.slice(-120).map((e) => ({ t: e.t, kind: e.kind, n: e.n ?? null, rejected: e.rejected ?? null, text: actionText(e) })),
        why: prov('desktop-log', [logFile], `the desktop app's log records each bridge action with its time; ${c.id === 'unnamed' ? 'no chat had been granted folders before this work in the part of the log read, so it is not tied to one' : 'each is counted to the chat granted folders most recently before it'}; working while the last is under five minutes old${where ? ', and the folder changed last after its last save says where it landed' : ''}`, 'partial'),
      });
    }
    return out.sort((a, b) => (b.last || 0) - (a.last || 0));
  }

  return {
    chats,
    /** The app: running while its log has a line under three minutes old. */
    status() {
      readLog();
      const t = now();
      const running = !!log.lastLine && t - log.lastLine < ALIVE_MS;
      return {
        running,
        lastLine: log.lastLine || null,
        log: logFile,
        readable: !!logFile,
        chats: spaces().size,
        why: logFile
          ? prov('desktop-log', [logFile], running ? 'the app writes a line to its log every minute while it runs, and the newest is under three minutes old' : `its log's newest line is ${log.lastLine ? `${Math.round((t - log.lastLine) / 60000)} min old` : 'missing'}, and it writes one every minute while it runs`, 'partial')
          : prov('desktop-log', [], 'no log of the desktop app was found on this machine', 'unavailable'),
      };
    },
    codeRecords() {
      const out = new Map();
      for (const d of dataDirs) for (const [k, v] of readCodeRecords(d, recCache)) out.set(k, v);
      return out;
    },
    /** When the app last started a Code turn, from its keep-awake claims. */
    codeTurns() {
      readLog();
      return log.events.filter((e) => e.kind === 'code-turn').map((e) => e.t);
    },
    projectOf,
  };
}

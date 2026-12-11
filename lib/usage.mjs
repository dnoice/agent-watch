/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch Usage (digiSpace Edition - v1.1)
 *     - File Name: usage.mjs
 *     - Relative Path: lib/usage.mjs
 *     - Artifact Type: library
 *     - Version: 1.1.3
 *     - Date: 12/10/2026
 *     - Update: Thursday, December 10, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.1.3 (12/10/2026) [dendogg + Anthropic - Claude Opus 5.5] — The
 *       standby default is neutral, "Claude Code pauses until the reset.", and
 *       the clients example takes an invented path.
 *     - 1.1.2 (12/11/2026) [dendogg + Anthropic - Claude Opus 5.5] — A project in the
 *       breakdowns is named by collect.mjs's folderName, as the project list names it.
 *     - 1.1.1 (12/09/2026) [dendogg + Anthropic - Claude Opus 5.5] — rateOf gives the
 *       last 24 hours' rate only when the readings reach back that far (or to the week's
 *       start, when the week is younger); with less history it gives none and the
 *       projection takes the week's average, as the README says. A few busy hours of
 *       readings no longer stand for the whole week.
 *     - 1.1.0 (12/09/2026) [dendogg + Anthropic - Claude Opus 5.5] — Review
 *       fixes: a reading drawn after its own reset is stale, so it no longer
 *       counts in the next week or raises its notices, nor turns an observed
 *       boundary into an estimate; IDE sessions are a kind of their own
 *       (index version 2, rebuilt once); a worktree's sessions count to its
 *       project; each week carries tokens per 1 % worked out as the pace
 *       card's; a spent week has no projection; the five-hour figure says
 *       why it is missing; files read no longer counts a file twice.
 *     - 1.0.0 (12/09/2026) [dendogg + Anthropic - Claude Opus 5.5] — First
 *       version, for the Usage tab Dennis asked for on 12/09/2026: the
 *       weekly and five-hour percentages from the status line's history,
 *       the week's boundary, pace and projection, an hourly token index of
 *       every transcript with each reply counted once across files, and the
 *       usage notices.
 *
 * ✒ Description:
 *     Watches the weekly allotment. The percentages come from the history
 *     the status line keeps (~/.claude/state/usage/rate-limits.jsonl), one
 *     line each time a value changes; they cover every Claude surface on the
 *     account. The tokens come from every transcript under the projects
 *     folder, read once and then only as they grow, filed by hour, project,
 *     kind and model; they cover this machine's Claude Code only. Every
 *     figure says whether it was observed, estimated or assumed.
 *
 * ✒ Key Features:
 *     - Readings grouped into windows by their reset time; inside a window
 *       usage only grows, so a lower reading from an idle session is stale
 *       and the window's value is its running maximum; a reading drawn at or
 *       after the reset it carries belongs to the window that reset
 *     - Kinds: terminal, IDE, desktop app, subagent and workflow agent
 *     - The week's end: the hand-set statusline-week-reset while it lies
 *       ahead, then the reading's resets_at, then a known reset rolled
 *       forward by whole weeks (estimated), then Monday (assumed)
 *     - Pace against an even week, the last 24 hours' rate, the projection
 *       to the reset and the time it would run out, the allowance a day
 *     - Tokens: each reply once by its id across every file (resumed and
 *       forked sessions copy replies), oldest-born file first, so a copy
 *       never takes an original's project or kind
 *     - The index kept in the state folder (usage/index.json) and read
 *       incrementally after the first, throttled scan
 *     - Project names as agent-watch shows them, a worktree's sessions under
 *       its project; the clients lane by its folder code only; private
 *       projects folded into one row
 *     - pending(): a notice for each threshold the week crossed (50, 75, 90,
 *       100) and for a five-hour window at 100
 *
 * ✒ Usage Instructions:
 *     const u = createUsage({ root: '~/.claude/projects', stateDir, health });
 *     await u.refresh();   // readings, then one look at the transcripts
 *     u.view();            // what /api/usage serves
 *
 * ✒ Examples:
 *     parseReading('{"v":1,"t":1796859600,"week":41.2,"weekReset":1797111000}')
 *     weekWindow({ readings, override: null, now })   // { start, end, basis, label }
 *     paceOf({ pct: 41.2, start, end, now })          // { points: -17.2, word: 'behind' }
 *     clientCodeOf('D:\\code\\_clients\\ACM\\site')    // 'ACM'
 *
 * ✒ Other Important Information:
 *     - Dependencies: Node.js 20+ (node:fs, node:path, node:os, node:crypto);
 *       read.mjs, workflow-detail.mjs, collect.mjs
 *     - Compatible platforms: Windows 11, macOS, Linux
 *     - Privacy: from a transcript only usage numbers, model ids, times,
 *       reply ids (hashed), the entrypoint and the working folder's name are
 *       taken; never a message. It writes only in its own state folder.
 *     - Limits: days are local days made from UTC hours, so a zone with a
 *       half-hour offset files a reply in the neighbouring local hour
 * ----------------------------------------------------------------------------
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { readNew, readNewAsync, parseLine, createHealth } from './read.mjs';
import { countUsage, freshUsage } from './workflow-detail.mjs';
import { cwdOf, nameOf, folderName, SLUG } from './collect.mjs';

export const HORIZON_DAYS = 84;
export const LEVELS = [{ at: 75, level: 'high' }, { at: 90, level: 'critical' }, { at: 100, level: 'spent' }];
export const THRESHOLDS = [50, 75, 90, 100];
export const STANDBY = 'Claude Code pauses until the reset.';
// 2: IDE sessions are a kind of their own (1 filed them with the terminal's), so an index of 1 is rebuilt.
export const INDEX_VERSION = 2;

const HOUR = 3600000;
const DAY = 24 * HOUR;
const WEEK = 7 * DAY;
const FIVE = 5 * HOUR;
const NEAR = 120000;
const BIG_READ = 4 << 20;
const LOOK_MS = 15000;
const NAME_MS = 5 * 60000;
const TOP_PROJECTS = 12;
const KEYS = { week: { pct: 'week', reset: 'weekReset', span: WEEK }, five: { pct: 'five', reset: 'fiveReset', span: FIVE } };
export const KINDS = ['cli', 'ide', 'desktop', 'subagent', 'workflow'];
const KIND_LABEL = { cli: 'Terminal sessions', ide: 'IDE sessions', desktop: 'Desktop Code', subagent: 'Subagents', workflow: 'Workflow agents' };
// Worktree sessions live in a folder of their own, named for the project with
// --claude-worktrees-<name> after it; they are the project's work, so they count to it.
const WORKTREE_SLUG = /--claude-worktrees-[^/\\]+$/i;
const WORKTREE_CWD = /[\\/]\.claude[\\/]worktrees[\\/][^\\/]+[\\/]*$/i;
const NOTE = 'Desktop chats and cloud sessions count toward the percentage but leave no transcript here: the token figures cover this machine\'s Claude Code only.';

/* ---------- small helpers ---------- */

const HOME = os.homedir();
/** A path for people, with the home folder as ~. */
const tilde = (p) => (p && HOME && String(p).startsWith(HOME) ? `~${String(p).slice(HOME.length).replace(/\\/g, '/')}` : String(p || ''));
const p2 = (n) => String(n).padStart(2, '0');
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
/** 1:30 PM */
export function clockText(t) {
  const d = new Date(t);
  const h = d.getHours();
  return `${h % 12 || 12}:${p2(d.getMinutes())} ${h >= 12 ? 'PM' : 'AM'}`;
}
/** Sat 12/12, or Sat 12/12/2026 with the year. */
export function dayText(t, year = false) {
  const d = new Date(t);
  return `${DOW[d.getDay()]} ${p2(d.getMonth() + 1)}/${p2(d.getDate())}${year ? `/${d.getFullYear()}` : ''}`;
}
/** 3 d 4 h, 4 h 12 min, 12 min. */
export function spanText(ms) {
  const m = Math.max(0, Math.round(ms / 60000));
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} h ${p2(m % 60)} min`;
  return `${Math.floor(h / 24)} d ${h % 24} h`;
}
const round1 = (n) => (n === null || n === undefined || !Number.isFinite(n) ? null : Math.round(n * 10) / 10);
const round3 = (n) => (n === null || n === undefined || !Number.isFinite(n) ? null : Math.round(n * 1000) / 1000);
/** Epoch seconds or milliseconds as milliseconds; anything else null. */
const msOf = (v) => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? (v < 1e11 ? Math.round(v * 1000) : Math.round(v)) : null);
/** A percentage: a finite number from 0 to 100 (100 is the cap), else null. */
const pctOf = (v) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= 100 ? v : null);
export const localDayStart = (t) => {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};
const nextLocalDay = (t) => {
  const d = new Date(localDayStart(t));
  d.setDate(d.getDate() + 1);
  return d.getTime();
};
export const hourStart = (t) => Math.floor(t / HOUR) * HOUR;
/** A provenance record, as evidence.mjs makes them: method, label, basis, sources, note, completeness. */
const why = (method, label, basis, sources = [], note = '', completeness = 'complete') => ({ method, label, basis, sources: sources.map(tilde), note, completeness });
/** The level a percentage draws in: ok under 75, high to 90, critical to 100, spent at 100. */
export function levelOf(pct) {
  if (pct === null || pct === undefined || !Number.isFinite(pct)) return 'unknown';
  let level = 'ok';
  for (const l of LEVELS) if (pct >= l.at) level = l.level;
  return level;
}
const zero = () => [0, 0, 0, 0];
const addTo = (a, b) => {
  for (let i = 0; i < 4; i++) a[i] += b[i];
  return a;
};
const all = (s) => s[0] + s[1] + s[2] + s[3];

/** A 48-bit hash of a reply's id: equal ids give equal numbers, and 150,000 replies collide about 4 times in 100,000. */
export const idHash = (id) => crypto.createHash('sha1').update(String(id)).digest().readUIntBE(0, 6);

/* ---------- the readings ---------- */

/** One line of rate-limits.jsonl as { t, five, fiveReset, week, weekReset, model }, times in milliseconds; null when it is not a reading. */
export function parseReading(line) {
  let o;
  try {
    o = JSON.parse(String(line).replace(/\r$/, ''));
  } catch {
    return null;
  }
  if (!o || typeof o !== 'object' || Array.isArray(o)) return null;
  const t = msOf(o.t);
  if (!t) return null;
  return { t, five: pctOf(o.five), fiveReset: msOf(o.fiveReset), week: pctOf(o.week), weekReset: msOf(o.weekReset), model: typeof o.model === 'string' ? o.model.slice(0, 80) : '' };
}

/**
 * The windows the readings fall in, oldest first: readings whose reset lies within 120 s of
 * each other share a window; a reading with no reset but a percentage joins the window whose
 * span holds its time. Each { end, start, readings, peak }.
 */
export function windowsOf(readings, key) {
  const k = KEYS[key];
  const list = readings.filter((r) => r[k.pct] !== null).sort((a, b) => a.t - b.t);
  const wins = [];
  for (const r of list) {
    const reset = r[k.reset];
    if (reset === null) continue;
    // The readings come in time order and their resets mostly in order too: the newest window first.
    const lastWin = wins[wins.length - 1];
    let w = lastWin && Math.abs(lastWin.end - reset) <= NEAR ? lastWin : wins.find((x) => Math.abs(x.end - reset) <= NEAR);
    if (!w) {
      w = { end: reset, start: reset - k.span, readings: [], peak: 0 };
      wins.push(w);
    }
    w.readings.push(r);
  }
  for (const r of list) {
    if (r[k.reset] !== null) continue;
    const w = wins.find((x) => r.t >= x.start && r.t < x.end);
    if (w) w.readings.push(r);
  }
  for (const w of wins) {
    w.readings.sort((a, b) => a.t - b.t);
    w.peak = Math.max(...w.readings.map((r) => r[k.pct]));
  }
  return wins.sort((a, b) => a.end - b.end);
}

/** Whether a reading belongs to a window: its reset is the window's, or it has none (or the window is known by time only) and its time lies inside. */
function memberOf(r, key, win) {
  const k = KEYS[key];
  if (r[k.pct] === null) return false;
  const reset = r[k.reset];
  if (reset !== null && Math.abs(reset - win.end) <= NEAR) return true;
  // A reading taken at or after its own reset is an idle session's stale payload: its figure
  // belongs to the window that reset, never to the one its time falls in.
  if (staleReading(r, key)) return false;
  if (r.t < win.start || r.t >= win.end) return false;
  return reset === null || !!win.byTime;
}

/** Whether a reading was taken at or after the reset it carries (or within 120 s of it), so its figure is the old window's. */
export function staleReading(r, key = 'week') {
  const reset = r[KEYS[key].reset];
  return reset !== null && reset !== undefined && reset <= r.t + NEAR;
}

/**
 * A window's readings as a step series of its running maximum, [[t, pct]]: usage only grows
 * inside a window, so a reading lower than one before it is a stale payload from an idle
 * session and is dropped (counted in series.stale).
 */
export function envelope(readings, key) {
  const k = KEYS[key];
  const out = [];
  let max = -1;
  let stale = 0;
  for (const r of readings.slice().sort((a, b) => a.t - b.t)) {
    const v = r[k.pct];
    if (v === null) continue;
    if (v > max) {
      out.push([r.t, v]);
      max = v;
    } else if (v < max) stale++;
  }
  out.stale = stale;
  return out;
}

/** The step series' value at t: the last point at or before it, else null. */
export function valueAt(series, t) {
  let v = null;
  for (const [pt, pv] of series) {
    if (pt > t) break;
    v = pv;
  }
  return v;
}

/** Next Monday 12:00 AM local, after now. */
function nextMonday(now) {
  const d = new Date(localDayStart(now));
  const dow = d.getDay();
  d.setDate(d.getDate() + (((8 - dow) % 7) || 7));
  return d.getTime();
}

/**
 * The week the readings are counted in: { start, end, basis, label, source, alt }. Its end, in
 * the status line's order: the hand-set override while it lies ahead (observed), the newest
 * reading's reset while it lies ahead (observed), a reset seen in the readings or the override
 * rolled forward by whole weeks (estimated), else next Monday 12:00 AM local (assumed). It
 * starts at the previous reset when that lies within the week before, else a week before its end.
 */
export function weekWindow({ readings = [], override = null, now = Date.now() } = {}) {
  // The newest reading that is not stale: an idle session drawing its status line after the reset
  // still carries the reset that passed, and would turn an observed boundary into an estimate.
  const newest = readings.filter((r) => r.weekReset && r.week !== null && !staleReading(r)).sort((a, b) => b.t - a.t)[0] || null;
  let end;
  let basis;
  let label;
  let source = null;
  let alt = null;
  if (override && override > now) {
    end = override;
    basis = 'observed';
    label = 'set by hand in statusline-week-reset';
    source = 'statusline-week-reset';
    if (newest && newest.weekReset > now && Math.abs(newest.weekReset - override) > NEAR) alt = { end: newest.weekReset, label: 'the status line\'s reading' };
  } else if (newest && newest.weekReset > now) {
    end = newest.weekReset;
    basis = 'observed';
    label = 'from the status line\'s reading';
    source = 'rate-limits.jsonl';
  } else {
    const known = Math.max(newest?.weekReset || 0, ...readings.map((r) => r.weekReset || 0), override || 0);
    if (known) {
      end = known + (Math.floor((now - known) / WEEK) + 1) * WEEK;
      basis = 'estimated';
      label = `rolled forward by whole weeks from the reset of ${dayText(known, true)} ${clockText(known)}`;
      source = known === override ? 'statusline-week-reset' : 'rate-limits.jsonl';
    } else {
      end = nextMonday(now);
      basis = 'assumed';
      label = 'no reset time is known, so Monday 12:00 AM is assumed';
    }
  }
  // Only a reset a reading carried marks where a week began: a hand-set reset that has passed
  // may be on an old schedule (Anthropic moves the reset), and would cut a short week.
  const prevs = readings.map((r) => r.weekReset).filter((r) => r && r < end - NEAR);
  const prev = prevs.length ? Math.max(...prevs) : null;
  const start = prev !== null && prev > end - WEEK - HOUR ? prev : end - WEEK;
  const byTime = !readings.some((r) => r.weekReset && Math.abs(r.weekReset - end) <= NEAR);
  return { start, end, basis, label, source, alt, byTime };
}

/** Pace: the share used against the share of the window gone. Within ±2 points is on pace. */
export function paceOf({ pct, start, end, now }) {
  const elapsed = Math.min(1, Math.max(0, (now - start) / Math.max(1, end - start)));
  const evenPct = elapsed * 100;
  if (pct === null || pct === undefined) return { elapsed, evenPct, points: null, ratio: null, word: null };
  const points = pct - evenPct;
  return { elapsed, evenPct, points, ratio: evenPct > 0 ? pct / evenPct : null, word: Math.abs(points) <= 2 ? 'on pace' : points > 0 ? 'ahead' : 'behind' };
}

/**
 * The burn rate in percentage points an hour over the last 24 h of readings, or since the week's
 * start when the week is younger. It needs two readings, a span of an hour at least, and a
 * reading at or before the span's start; else null, and the caller takes the week's average
 * instead. A few busy hours of history would otherwise stand for the whole week.
 * { pctPerHour, from, to }.
 */
export function rateOf(series, { now, start = -Infinity, spanMs = DAY } = {}) {
  if (!series || series.length < 2) return null;
  const from = Math.max(now - spanMs, start);
  if (now - from < HOUR || series[0][0] > from) return null;
  const a = valueAt(series, from);
  const b = valueAt(series, now);
  if (a === null || b === null) return null;
  return { pctPerHour: (b - a) / ((now - from) / HOUR), from, to: now };
}

/** Where the rate lands at the reset, and when it would reach 100 % if it would: { atReset, runsOutAt }. */
export function projectionOf({ pct, rate, end, now }) {
  if (pct === null || pct === undefined || !rate || !Number.isFinite(rate.pctPerHour)) return { atReset: null, runsOutAt: null };
  const r = Math.max(0, rate.pctPerHour);
  const atReset = pct + r * Math.max(0, end - now) / HOUR;
  const runsOutAt = pct >= 100 ? now : atReset >= 100 && r > 0 ? now + ((100 - pct) / r) * HOUR : null;
  return { atReset, runsOutAt };
}

/**
 * A transcript's kind from its path under the projects folder and, for a main transcript, its
 * line's entrypoint: claude-desktop is the desktop app, claude-vscode (or another editor's
 * extension) an IDE, and cli, sdk-cli or none a terminal.
 */
export function kindOf(relPath, line = null) {
  const parts = String(relPath).split(/[\\/]/).filter(Boolean);
  if (parts.length >= 6 && parts[2] === 'subagents' && parts[3] === 'workflows') return 'workflow';
  if (parts.length >= 4 && parts[2] === 'subagents') return 'subagent';
  const entry = typeof line?.entrypoint === 'string' ? line.entrypoint : '';
  if (entry === 'claude-desktop') return 'desktop';
  if (/vscode|jetbrains|cursor|windsurf|(^|-)ide(-|$)/i.test(entry)) return 'ide';
  return 'cli';
}

/**
 * The clients lane's code for a working folder, or null when it is not in the lane: the segment
 * after one named _clients or clients (case ignored), or, when roots are given, the segment
 * after one of those roots instead. Nothing more of the path is ever shown.
 */
export function clientCodeOf(cwd, roots = null) {
  if (!cwd) return null;
  const parts = String(cwd).split(/[\\/]+/).filter(Boolean);
  if (Array.isArray(roots) && roots.length) {
    const low = parts.map((p) => p.toLowerCase());
    for (const root of roots) {
      const rp = String(root).split(/[\\/]+/).filter(Boolean).map((p) => p.toLowerCase());
      if (rp.length && rp.length < parts.length && rp.every((p, i) => low[i] === p)) return parts[rp.length];
    }
    return null;
  }
  const i = parts.findIndex((p) => /^_?clients$/i.test(p));
  return i >= 0 && parts[i + 1] ? parts[i + 1] : null;
}

/* ---------- the service's side ---------- */

/**
 * The usage watch: readings, the token index and the views built from them. The index is kept in
 * stateDir/usage/index.json; with no stateDir it lives in memory only.
 */
export function createUsage({
  root,
  claudeDir = root ? path.dirname(root) : null,
  historyFile = claudeDir ? path.join(claudeDir, 'state', 'usage', 'rate-limits.jsonl') : null,
  overrideFile = claudeDir ? path.join(claudeDir, 'statusline-week-reset') : null,
  stateDir = null,
  health = createHealth(),
  hidden = () => [],
  horizonDays = HORIZON_DAYS,
  scanDelayMs = 5000,
  pauseMs = Number(process.env.AGENT_WATCH_READ_PAUSE ?? 4),
  now = () => Date.now(),
} = {}) {
  const horizonMs = horizonDays * DAY;
  const indexFile = stateDir ? path.join(stateDir, 'usage', 'index.json') : null;
  const configFile = stateDir ? path.join(stateDir, 'usage.json') : null;

  /* readings */
  let readings = [];
  let malformed = 0;
  const rst = { reset: () => { readings = []; malformed = 0; } };
  let historyExists = false;
  function readReadings() {
    if (!historyFile) return;
    try {
      fs.statSync(historyFile);
      historyExists = true;
    } catch {
      historyExists = false;
      return;
    }
    let added = false;
    readNew(historyFile, rst, (l) => {
      const r = parseReading(l);
      if (!r) {
        malformed++;
        health.malformed('usage');
        return;
      }
      readings.push(r);
      added = true;
    }, null, health, 'usage');
    if (added) {
      readings.sort((a, b) => a.t - b.t);
      const cut = now() - horizonMs;
      if (readings.length && readings[0].t < cut) readings = readings.filter((r) => r.t >= cut);
    }
  }

  /* the hand-set reset and usage.json, read again when they change */
  const cache = { override: { m: -1, v: null }, config: { m: -1, v: {} } };
  function override() {
    if (!overrideFile) return null;
    let m = 0;
    try {
      m = fs.statSync(overrideFile).mtimeMs;
    } catch { /* none */ }
    if (m === cache.override.m) return cache.override.v;
    let v = null;
    if (m) {
      try {
        const first = fs.readFileSync(overrideFile, 'utf8').split('\n')[0].replace(/\r$/, '').trim();
        v = /^\d+(\.\d+)?$/.test(first) ? msOf(Number(first)) : (Date.parse(first) || null);
      } catch { /* unreadable */ }
    }
    cache.override = { m, v };
    return v;
  }
  function config() {
    if (!configFile) return {};
    let m = 0;
    try {
      m = fs.statSync(configFile).mtimeMs;
    } catch { /* none */ }
    if (m === cache.config.m) return cache.config.v;
    let v = {};
    if (m) {
      try {
        const o = JSON.parse(fs.readFileSync(configFile, 'utf8'));
        v = {
          standby: typeof o?.standby === 'string' && o.standby.trim() ? o.standby.trim().slice(0, 200) : null,
          clientRoots: Array.isArray(o?.clientRoots) ? o.clientRoots.filter((x) => typeof x === 'string' && x).slice(0, 20) : null,
        };
      } catch (err) {
        health.malformed('usage', configFile, err);
      }
    }
    cache.config = { m, v };
    return v;
  }
  const standby = () => config().standby || STANDBY;

  /* the token index */
  let slugs = [];
  let models = [];
  const slugIdx = new Map();
  const modelIdx = new Map();
  const files = new Map();
  const dirs = new Map();
  let buckets = new Map();
  let ids = new Map();
  let lastReply = 0;
  let version = 0;
  let dirty = false;
  let lastSave = 0;
  let firstDone = false;
  let scanning = false;
  let lastLook = 0;
  let looking = null;
  let closing = false;
  let rebuilt = false;
  const index = (list, map, v) => {
    let i = map.get(v);
    if (i === undefined) {
      i = list.length;
      list.push(v);
      map.set(v, i);
    }
    return i;
  };

  function load() {
    if (!indexFile) return;
    let v;
    try {
      v = JSON.parse(fs.readFileSync(indexFile, 'utf8'));
    } catch (err) {
      if (err.code !== 'ENOENT') health.malformed('usage', indexFile, err);
      return;
    }
    if (!v || v.v !== INDEX_VERSION || v.horizonDays !== horizonDays) {
      rebuilt = true;
      return;
    }
    slugs = Array.isArray(v.slugs) ? v.slugs.map(String) : [];
    models = Array.isArray(v.models) ? v.models.map(String) : [];
    slugs.forEach((s, i) => slugIdx.set(s, i));
    models.forEach((m, i) => modelIdx.set(m, i));
    for (const [rel, f] of Object.entries(v.files || {})) {
      if (!Array.isArray(f)) continue;
      const [offset, lineNo, id, head] = f;
      files.set(rel, { rel, st: { offset: Number(offset) || 0, lineNo: Number(lineNo) || 0, id: id || null, head: head || null, carry: '' } });
    }
    for (const b of v.buckets || []) {
      if (!Array.isArray(b) || b.length < 9) continue;
      buckets.set(`${b[0]}|${b[1]}|${b[2]}|${b[3]}`, b.slice(4, 9).map(Number));
    }
    for (const [day, list] of Object.entries(v.ids || {})) ids.set(Number(day), new Set(list));
    lastReply = Number(v.lastReply) || 0;
  }

  function save() {
    if (!indexFile) return;
    const cut = now() - horizonMs;
    for (const [k] of buckets) if (Number(k.split('|')[0]) < hourStart(cut)) buckets.delete(k);
    for (const [day] of ids) if (day < localDayStart(cut) - DAY) ids.delete(day);
    const out = {
      v: INDEX_VERSION,
      horizonDays,
      savedAt: now(),
      lastReply,
      slugs,
      models,
      // A file last written before the horizon holds nothing the index keeps: it is left out (read
      // again from its start, should it ever grow, with every line before the horizon skipped).
      files: Object.fromEntries([...files.values()].filter((f) => f.st.offset && !(f.mt < cut)).map((f) => [f.rel, [resumeOffset(f.st), f.st.lineNo || 0, f.st.id || null, f.st.head || null]])),
      buckets: [...buckets].map(([k, v]) => {
        const [h, s, kind, m] = k.split('|');
        return [Number(h), Number(s), kind, Number(m), ...v];
      }),
      ids: Object.fromEntries([...ids].map(([d, set]) => [d, [...set]])),
    };
    try {
      fs.mkdirSync(path.dirname(indexFile), { recursive: true });
      const tmp = `${indexFile}.${process.pid}.tmp`;
      fs.writeFileSync(tmp, JSON.stringify(out));
      fs.renameSync(tmp, indexFile);
      lastSave = now();
      dirty = false;
    } catch (err) {
      health.fail('usage', indexFile, err);
    }
  }

  /** The byte offset of the first line not yet read whole: the carried partial line (and any bytes the decoder holds) are read again. */
  function resumeOffset(st) {
    const pend = st.decoder && st.decoder.lastNeed ? (st.decoder.lastTotal - st.decoder.lastNeed) : 0;
    return Math.max(0, (st.offset || 0) - Buffer.byteLength(st.carry || '') - (pend > 0 ? pend : 0));
  }

  const idsHas = (day, h, t) => {
    if (ids.get(day)?.has(h)) return true;
    // A copy a few minutes off the original near midnight must not land in the next day's set.
    if (t - day < 10 * 60000 && ids.get(localDayStart(day - 1))?.has(h)) return true;
    const next = nextLocalDay(t);
    if (next - t < 10 * 60000 && ids.get(next)?.has(h)) return true;
    return false;
  };
  const idsAdd = (day, h) => {
    let set = ids.get(day);
    if (!set) ids.set(day, (set = new Set()));
    set.add(h);
  };

  const FILTER = (l) => l.includes('"usage"') && l.includes('"assistant"');
  function ingest(f, l) {
    const o = parseLine(l, health, 'usage');
    // A reply Claude Code wrote itself (<synthetic>, an API error) is no reply of the model.
    if (!o || o.type !== 'assistant' || !o.message?.usage || o.message.model === '<synthetic>') return;
    const t = Date.parse(o.timestamp);
    if (!(t >= now() - horizonMs)) return;
    const id = o.message.id || o.requestId || null;
    const h = id ? idHash(id) : null;
    const day = localDayStart(t);
    // A reply already counted in another file (a resumed or forked session, a worktree's copy), or
    // before this file was read again from its start, is not counted twice. A later line of a
    // reply this file is still writing is in its seenUsage, and countUsage folds it as a delta.
    if (h !== null && idsHas(day, h, t) && !f.st.seenUsage?.has(id)) return;
    const d = countUsage(f.st, o);
    if (!d) return;
    if (h !== null) idsAdd(day, h);
    const kind = kindOf(f.rel, o);
    const model = index(models, modelIdx, String(o.message.model || 'unknown').slice(0, 80));
    const key = `${hourStart(t)}|${f.slug}|${kind}|${model}`;
    let b = buckets.get(key);
    if (!b) buckets.set(key, (b = [0, 0, 0, 0, 0]));
    b[0] += d.input;
    b[1] += d.cacheWrite;
    b[2] += d.cacheRead;
    b[3] += d.output;
    b[4] += d.replies;
    if (t > lastReply) lastReply = t;
    version++;
    dirty = true;
  }

  /** A folder's entries, listed again only when its modified time changed. */
  function entries(dir) {
    let m;
    try {
      m = fs.statSync(dir).mtimeMs;
    } catch {
      dirs.delete(dir);
      return [];
    }
    const hit = dirs.get(dir);
    if (hit && hit.m === m) return hit.list;
    let list = [];
    try {
      list = fs.readdirSync(dir, { withFileTypes: true }).map((d) => ({ name: d.name, dir: d.isDirectory() }));
    } catch (err) {
      health.fail('usage', dir, err);
    }
    dirs.set(dir, { m, list });
    return list;
  }

  /** Every transcript under root: main sessions, subagents and workflow agents; never a journal. */
  function tree() {
    const out = [];
    if (!root) return out;
    for (const p of entries(root)) {
      if (!p.dir || !SLUG.test(p.name)) continue;
      const pdir = path.join(root, p.name);
      for (const e of entries(pdir)) {
        if (!e.dir) {
          if (e.name.endsWith('.jsonl')) out.push(`${p.name}/${e.name}`);
          continue;
        }
        const sub = path.join(pdir, e.name, 'subagents');
        if (!dirs.has(sub) && !fs.existsSync(sub)) continue;
        for (const a of entries(sub)) {
          if (!a.dir && /^agent-[\w-]+\.jsonl$/.test(a.name)) out.push(`${p.name}/${e.name}/subagents/${a.name}`);
          else if (a.dir && a.name === 'workflows') {
            for (const w of entries(path.join(sub, 'workflows'))) {
              if (!w.dir || !/^wf_[\w-]+$/.test(w.name)) continue;
              for (const g of entries(path.join(sub, 'workflows', w.name))) {
                if (!g.dir && /^agent-[\w-]+\.jsonl$/.test(g.name)) out.push(`${p.name}/${e.name}/subagents/workflows/${w.name}/${g.name}`);
              }
            }
          }
        }
      }
    }
    return out;
  }

  const status = { files: 0, filesRead: 0, bytes: 0, bytesRead: 0 };
  /** One look at the transcripts: every file inside the horizon, oldest-born first, only the bytes it gained. */
  async function look() {
    const first = !firstDone;
    scanning = first;
    const cut = now() - horizonMs;
    const want = [];
    for (const rel of tree()) {
      const file = path.join(root, ...rel.split('/'));
      let s;
      try {
        s = fs.statSync(file);
      } catch {
        continue;
      }
      let f = files.get(rel);
      if (!f && s.mtimeMs < cut) continue;
      if (!f) {
        f = { rel, st: {} };
        files.set(rel, f);
      }
      if (f.slug === undefined) {
        f.slug = index(slugs, slugIdx, rel.split('/')[0]);
        f.st.reset = () => {
          f.st.usage = freshUsage();
          f.st.seenUsage = new Map();
        };
      }
      f.born = s.birthtimeMs || s.mtimeMs;
      f.size = s.size;
      f.mt = s.mtimeMs;
      want.push(f);
    }
    want.sort((a, b) => a.born - b.born);
    status.files = want.length;
    status.bytes = want.reduce((n, f) => n + f.size, 0);
    status.bytesRead = want.reduce((n, f) => n + Math.min(f.size, f.st.offset || 0), 0);
    status.filesRead = want.filter((f) => (f.st.offset || 0) >= f.size).length;
    for (const f of want) {
      if (closing) break;
      // Unchanged since the last read (same size and modified time): nothing to read.
      if (f.readAt === f.mt && f.readSize === f.size) continue;
      const before = f.st.offset || 0;
      const file = path.join(root, ...f.rel.split('/'));
      const onLine = (l) => ingest(f, l);
      if (first || f.size - before > BIG_READ) await readNewAsync(file, f.st, onLine, FILTER, health, 'usage', pauseMs);
      else readNew(file, f.st, onLine, FILTER, health, 'usage');
      f.readAt = f.mt;
      f.readSize = f.size;
      status.bytesRead += Math.max(0, (f.st.offset || 0) - before);
      // A file already read to its end was counted before the loop; only one finished now counts.
      if (before < f.size && (f.st.offset || 0) >= f.size) status.filesRead++;
      if (first && dirty && now() - lastSave > 60000) save();
    }
    lastLook = now();
    if (first && !closing) {
      firstDone = true;
      scanning = false;
      save();
    } else if (dirty && now() - lastSave > 60000) save();
  }
  function lookOnce() {
    if (!looking) {
      looking = look().catch((err) => health.fail('usage', root, err)).finally(() => {
        looking = null;
      });
    }
    return looking;
  }

  load();
  let scanTimer = null;
  if (root) {
    scanTimer = setTimeout(() => {
      scanTimer = null;
      if (!closing) lookOnce();
    }, scanDelayMs);
    scanTimer.unref?.();
  }

  /* names */
  const names = new Map();
  function projectOf(slug) {
    const hit = names.get(slug);
    if (hit && now() - hit.at < NAME_MS) return hit.v;
    // A worktree's sessions count to the project it belongs to, under the project's own key.
    const base = slug.replace(WORKTREE_SLUG, '');
    const seen = root ? cwdOf(path.join(root, slug)) : null;
    const cwd = seen ? String(seen).replace(WORKTREE_CWD, '') : null;
    const code = clientCodeOf(cwd, config().clientRoots);
    let v;
    if (code) v = { key: `client:${code}`, name: `client ${code}`, kind: 'client' };
    else if (!cwd && /(^|-)-?clients-/i.test(slug)) v = { key: 'client:project', name: 'client project', kind: 'client' };
    else v = { key: base, name: cwd ? folderName(cwd) : nameOf(base), kind: 'project' };
    names.set(slug, { at: now(), v });
    return v;
  }

  /* building the views */
  function windowNow(t = now()) {
    return weekWindow({ readings, override: override(), now: t });
  }
  const weekReadings = (win) => readings.filter((r) => memberOf(r, 'week', win));

  /** Tokens per bucket inside [from, to), as rows { hour, slug, kind, model, split, replies }. */
  function bucketsIn(from, to) {
    const lo = hourStart(from);
    const hi = hourStart(to);
    const out = [];
    for (const [k, v] of buckets) {
      const [h, s, kind, m] = k.split('|');
      const hour = Number(h);
      if (hour < lo || hour >= hi) continue;
      out.push({ hour, slug: Number(s), kind, model: Number(m), split: v.slice(0, 4), replies: v[4] });
    }
    return out;
  }
  const sumOf = (rows) => rows.reduce((a, r) => addTo(a, r.split), zero());

  /** The weeks: this one and up to n before it, oldest first, each contiguous with the next. */
  function weekList(cw, n) {
    const obs = [...new Set(readings.map((r) => r.weekReset).filter(Boolean))];
    const out = [{ start: cw.start, end: cw.end, boundary: cw.basis, current: true }];
    const oldestBucket = Math.min(...[...buckets.keys()].map((k) => Number(k.split('|')[0])), Infinity);
    const oldest = Math.min(oldestBucket, readings[0]?.t ?? Infinity);
    let cursor = cw.start;
    for (let i = 0; i < n; i++) {
      const end = cursor;
      if (end <= now() - horizonMs || end <= oldest) break;
      const seen = obs.some((r) => Math.abs(r - end) <= NEAR);
      const prevs = obs.filter((r) => r < end - NEAR);
      const prev = prevs.length ? Math.max(...prevs) : null;
      const start = prev !== null && prev > end - WEEK - HOUR ? prev : end - WEEK;
      out.unshift({ start, end, boundary: seen ? 'observed' : 'estimated', current: false });
      cursor = start;
    }
    return out;
  }

  /** Tokens per 1 %: the tokens between the window's first reading (or its start, when the history covers it) and its newest, over the points they moved. */
  function perPercentOf(win, series) {
    if (!series.length) return null;
    const newest = series[series.length - 1];
    const covered = readings.length && readings[0].t <= win.start;
    const from = covered ? win.start : series[0][0];
    const base = covered ? 0 : series[0][1];
    const pctSpan = newest[1] - base;
    if (!(pctSpan >= 2)) return { split: null, pctSpan: round1(pctSpan), from, to: newest[0], basis: 'estimated', enough: false };
    const split = sumOf(bucketsIn(from, newest[0] + HOUR));
    return { split, pctSpan: round1(pctSpan), from, to: newest[0], basis: 'estimated', enough: true };
  }

  /** The five-hour window now: { pct, at, start, end, level, basis, rate, projection, windows }. */
  function fiveOf(t, cw) {
    const wins = windowsOf(readings, 'five');
    const last = wins[wins.length - 1] || null;
    const inWeek = wins.filter((w) => w.end > cw.start && w.start < cw.end).map((w) => ({ start: w.start, end: w.end, peak: round1(w.peak), current: w === last && w.end > t }));
    if (!last) {
      const newest = readings.filter((r) => r.five !== null).at(-1);
      if (newest && t - newest.t < FIVE) return { pct: newest.five, at: newest.t, start: null, end: null, level: levelOf(newest.five), basis: 'observed', rate: null, projection: null, windows: inWeek, ended: false };
      // Why there is no figure: how many readings there are, since when, and how many carried one.
      const none = { readings: readings.length, withFive: readings.filter((r) => r.five !== null).length, since: readings.length ? readings[0].t : null, newestFive: newest ? newest.t : null };
      return { pct: null, at: null, start: null, end: null, level: 'unknown', basis: null, rate: null, projection: null, windows: inWeek, ended: false, none };
    }
    if (last.end <= t) return { pct: 0, at: null, start: null, end: last.end, level: 'ok', basis: 'assumed', rate: null, projection: null, windows: inWeek, ended: true, endedAt: last.end };
    const top = last.readings.reduce((m, r) => (r.five > m.five ? r : m), last.readings[0]);
    const pct = last.peak;
    // A five-hour window opens with its first message, so what it holds was used since its start.
    const hours = (t - last.start) / HOUR;
    const rate = hours >= 0.25 ? { pctPerHour: pct / hours } : null;
    let projection = null;
    if (rate) {
      const atReset = pct + rate.pctPerHour * (last.end - t) / HOUR;
      projection = { atReset: round1(Math.min(atReset, 999)), hitsAt: pct >= 100 ? (last.readings.find((r) => r.five >= 100)?.t ?? t) : atReset >= 100 && rate.pctPerHour > 0 ? t + ((100 - pct) / rate.pctPerHour) * HOUR : null, basis: 'estimated' };
    }
    return { pct, at: top.t, start: last.start, end: last.end, level: levelOf(pct), basis: 'observed', rate: rate ? { pctPerHour: round3(rate.pctPerHour) } : null, projection, windows: inWeek, ended: false };
  }

  const emptyReadings = () => {
    if (!historyExists) return 'no-file';
    if (!readings.some((r) => r.week !== null || r.five !== null)) return 'no-limits';
    return null;
  };

  /** The week's figures from its readings. */
  function weekFigures(win, t, current) {
    const own = weekReadings(win);
    const series = envelope(own, 'week');
    const newest = series[series.length - 1] || null;
    let pct = newest ? newest[1] : null;
    let pctBasis = newest ? 'observed' : null;
    let empty = emptyReadings();
    if (current && !newest && !empty) {
      pct = 0;
      pctBasis = 'assumed';
      empty = 'since-reset';
    }
    const thresholds = THRESHOLDS.map((at) => ({ at, crossedAt: own.find((r) => r.week !== null && r.week >= at)?.t ?? null }));
    return { own, series, newest, pct, pctBasis, empty, thresholds };
  }

  function brief() {
    readReadings();
    const t = now();
    const cw = windowNow(t);
    const wf = weekFigures(cw, t, true);
    const five = fiveOf(t, cw);
    return {
      week: { pct: wf.pct, at: wf.newest ? wf.newest[0] : null, end: cw.end, level: levelOf(wf.pct), basis: wf.pctBasis, boundary: cw.basis },
      five: { pct: five.pct, at: five.at, end: five.end, level: five.level, basis: five.basis },
      empty: wf.empty === 'since-reset' ? null : wf.empty,
      sinceReset: wf.empty === 'since-reset',
    };
  }

  function view({ week = null, weeks = 8 } = {}) {
    readReadings();
    const t = now();
    const cw = windowNow(t);
    const list = weekList(cw, Math.max(1, Math.min(12, weeks)));
    let win = list[list.length - 1];
    if (week !== null) {
      win = list.find((w) => w.end === week);
      if (!win) return { $status: 400, text: 'No such week.' };
    }
    const current = !!win.current;
    const wdef = current ? cw : { ...win, byTime: !readings.some((r) => r.weekReset && Math.abs(r.weekReset - win.end) <= NEAR) };
    const wf = weekFigures(wdef, t, current);
    const cfg = config();
    const histFile = tilde(historyFile);
    const pctWhy = wf.pctBasis === 'assumed'
      ? why('assumed', 'assumption that a new week starts at 0 %', 'assumed', [historyFile], 'No reading since the reset: 0 % is assumed until a session draws its status line', 'unavailable')
      : why('status-line', 'status line\'s reading', 'observed', [historyFile], 'Covers every Claude surface on the account: terminal, desktop app and cloud', wf.newest ? 'complete' : 'unavailable');
    const pace = current && wf.pct !== null ? paceOf({ pct: wf.pct, start: cw.start, end: cw.end, now: t }) : null;
    const rate = current ? rateOf(wf.series, { now: t, start: cw.start }) : null;
    const hoursIn = (t - cw.start) / HOUR;
    const weekRate = current && wf.pct !== null && hoursIn >= 1 ? { pctPerHour: round3(wf.pct / hoursIn) } : null;
    // The last 24 hours' rate; with less history, the week's average (it began at 0 at the reset).
    const useRate = rate || (weekRate ? { pctPerHour: weekRate.pctPerHour } : null);
    const ahead = current ? projectionOf({ pct: wf.pct, rate: useRate, end: cw.end, now: t }) : { atReset: null, runsOutAt: null };
    const daysLeft = (cw.end - t) / DAY;
    let today = null;
    if (current && wf.pct !== null) {
      const since = Math.max(localDayStart(t), cw.start);
      const before = valueAt(wf.series, since);
      let base = before;
      let basis = 'observed';
      if (before === null) {
        if (since === cw.start || !wf.series.length) base = 0;
        else {
          // No reading before midnight: the value then is estimated on the line from the window's start (0 %) to its first reading.
          const [ft, fv] = wf.series[0];
          base = ft > since ? fv * ((since - cw.start) / Math.max(1, ft - cw.start)) : fv;
          basis = 'estimated';
        }
      }
      today = { pct: round1(Math.max(0, wf.pct - base)), since, basis };
    }
    const spent = current && wf.pct !== null && wf.pct >= 100;

    /* tokens */
    const rows = bucketsIn(win.start, win.end);
    const total = sumOf(rows);
    const replies = rows.reduce((n, r) => n + r.replies, 0);
    const hourly = new Map();
    for (const r of rows) addTo(hourly.get(r.hour) || hourly.set(r.hour, zero()).get(r.hour), r.split);
    const days = [];
    for (let d = localDayStart(win.start); d < win.end; d = nextLocalDay(d)) days.push(d);
    const dayIdx = new Map(days.map((d, i) => [d, i]));
    const daily = days.map((d) => {
      const dEnd = nextLocalDay(d);
      const lo = Math.max(d, win.start);
      const hi = Math.min(dEnd, win.end, t);
      let pctDelta = null;
      if (wf.series.length && lo < hi) {
        const a = valueAt(wf.series, lo) ?? (lo <= win.start ? 0 : null);
        const b = valueAt(wf.series, hi);
        if (a !== null && b !== null) pctDelta = round1(b - a);
      }
      return { t: d, label: dayText(d), from: d < win.start ? win.start : null, to: dEnd > win.end ? win.end : null, future: d > t, models: {}, pctDelta };
    });
    const heatCells = new Map();
    for (const r of rows) {
      const di = dayIdx.get(localDayStart(r.hour));
      if (di === undefined) continue;
      const m = daily[di].models;
      addTo(m[r.model] || (m[r.model] = zero()), r.split);
      const key = `${di}|${new Date(r.hour).getHours()}`;
      addTo(heatCells.get(key) || heatCells.set(key, zero()).get(key), r.split);
    }
    const heat = { days: daily.map((d) => ({ t: d.t, label: d.label })), cells: [...heatCells].map(([k, s]) => [...k.split('|').map(Number), s]) };
    // The last four whole weeks before this one, by weekday and hour, as an average week.
    const prior = list.filter((w) => !w.current && w.end <= cw.start).slice(-4);
    const dows = [];
    for (let d = localDayStart(cw.start), i = 0; i < 7; d = nextLocalDay(d), i++) dows.push(new Date(d).getDay());
    const h4 = new Map();
    let counted = 0;
    for (const w of prior) {
      const wr = bucketsIn(w.start, w.end);
      counted++;
      for (const r of wr) {
        const row = dows.indexOf(new Date(r.hour).getDay());
        const key = `${row}|${new Date(r.hour).getHours()}`;
        addTo(h4.get(key) || h4.set(key, zero()).get(key), r.split);
      }
    }
    const heat4w = { days: dows.map((dow) => ({ dow, label: DOW[dow] })), cells: counted ? [...h4].map(([k, s]) => [...k.split('|').map(Number), s.map((x) => Math.round(x / counted))]) : [], weeks: counted };

    const modelList = models.map((id, index) => ({ index, id, slot: index < 4 ? index + 1 : 0 }));
    const byModelMap = new Map();
    const byKindMap = new Map();
    const bySlug = new Map();
    for (const r of rows) {
      addTo(byModelMap.get(r.model) || byModelMap.set(r.model, zero()).get(r.model), r.split);
      addTo(byKindMap.get(r.kind) || byKindMap.set(r.kind, zero()).get(r.kind), r.split);
      addTo(bySlug.get(r.slug) || bySlug.set(r.slug, zero()).get(r.slug), r.split);
    }
    const priv = new Set(hidden());
    const byName = new Map();
    const privSlugs = new Set();
    const privSplit = zero();
    for (const [si, split] of bySlug) {
      const slug = slugs[si];
      const base = slug.replace(WORKTREE_SLUG, '');
      // A private project's worktrees are private too, and the project is counted once.
      if (priv.has(slug) || priv.has(base)) {
        privSlugs.add(priv.has(base) ? base : slug);
        addTo(privSplit, split);
        continue;
      }
      const p = projectOf(slug);
      const e = byName.get(p.key) || byName.set(p.key, { key: p.key, name: p.name, kind: p.kind, split: zero() }).get(p.key);
      addTo(e.split, split);
    }
    const ranked = [...byName.values()].sort((a, b) => all(b.split) - all(a.split));
    const byProject = ranked.slice(0, TOP_PROJECTS);
    if (ranked.length > TOP_PROJECTS) {
      const rest = ranked.slice(TOP_PROJECTS);
      byProject.push({ key: 'other', name: `Other (${rest.length})`, kind: 'other', split: rest.reduce((a, r) => addTo(a, r.split), zero()) });
    }
    if (privSlugs.size) byProject.push({ key: 'private', name: `Private projects (${privSlugs.size})`, kind: 'private', split: privSplit });

    const tokensEmpty = !rows.length ? (firstDone ? 'none-in-window' : 'scanning') : null;
    const perPercent = current || wf.series.length ? perPercentOf(wdef, wf.series) : null;

    /* earlier weeks */
    const weekRows = list.map((w) => {
      const wd = w.current ? cw : { ...w, byTime: !readings.some((r) => r.weekReset && Math.abs(r.weekReset - w.end) <= NEAR) };
      const own = weekReadings(wd);
      const peak = own.length ? Math.max(...own.map((r) => r.week)) : null;
      // Tokens per 1 % the same way as the pace card's: over the points the readings saw it move.
      const wSeries = envelope(own, 'week');
      const per = wSeries.length ? perPercentOf(wd, wSeries) : null;
      const fivePeaks = windowsOf(readings, 'five').filter((x) => x.end > w.start && x.start < w.end).map((x) => x.peak);
      const split = sumOf(bucketsIn(w.start, w.end));
      const m = {};
      for (const r of bucketsIn(w.start, w.end)) addTo(m[r.model] || (m[r.model] = zero()), r.split);
      return { start: w.start, end: w.end, boundary: w.boundary, peak: round1(peak), peakBasis: peak === null ? null : 'observed', fivePeak: fivePeaks.length ? round1(Math.max(...fivePeaks)) : null, split, models: m, pctSpan: round1(peak), perPercent: per, current: !!w.current };
    });

    const lastReading = readings.length ? readings[readings.length - 1].t : null;
    const notes = [NOTE];
    const behind = current && lastReading && t - lastReading > 2 * HOUR && lastReply > lastReading;
    const oldestBucket = Math.min(...[...buckets.keys()].map((k) => Number(k.split('|')[0])), Infinity);
    return {
      now: t,
      stamp: `${readings.length}:${lastReading || 0}|${version}|${firstDone ? 1 : 0}|${win.end}`,
      current,
      week: {
        start: win.start,
        end: win.end,
        boundary: current ? { basis: cw.basis, label: cw.label, source: cw.source, alt: cw.alt } : { basis: win.boundary, label: win.boundary === 'observed' ? 'from the status line\'s readings' : 'a week back from the next one', source: null, alt: null },
        pct: wf.pct === null ? null : round1(wf.pct),
        at: wf.newest ? wf.newest[0] : null,
        level: levelOf(wf.pct),
        why: pctWhy,
        empty: wf.empty,
        elapsed: pace ? round3(pace.elapsed) : null,
        evenPct: pace ? round1(pace.evenPct) : null,
        pace: pace && pace.points !== null ? { points: round1(pace.points), ratio: round3(pace.ratio), word: pace.word, basis: wf.pctBasis === 'observed' ? 'observed' : 'assumed' } : null,
        rate: rate ? { pctPerHour: round3(rate.pctPerHour), from: rate.from, to: rate.to, basis: 'estimated', label: rate.from <= t - DAY + 60000 ? 'the last 24 h of readings' : `the readings since ${clockText(rate.from)}` } : null,
        weekRate,
        // A spent week has nothing left to project: the time it ran out is spentAt.
        projection: current && useRate && !spent ? { atReset: round1(ahead.atReset), runsOutAt: ahead.runsOutAt, basis: 'estimated', from: rate ? 'recent' : 'week', pctPerHour: round3(useRate.pctPerHour) } : null,
        allowance: current && wf.pct !== null && daysLeft > 0 ? { pctPerDay: round1(Math.max(0, 100 - wf.pct) / daysLeft), daysLeft: round3(daysLeft), basis: 'estimated' } : null,
        today,
        thresholds: wf.thresholds,
        series: wf.series.map(([a, b]) => [a, b]),
        stale: wf.series.stale || 0,
        historySince: readings.length ? readings[0].t : null,
        lastReading,
        behind: !!behind,
        standby: spent ? standby() : null,
        spentAt: spent ? wf.thresholds.find((x) => x.at === 100)?.crossedAt ?? null : null,
      },
      five: current ? fiveOf(t, cw) : null,
      tokens: {
        status: { scanning, partial: !firstDone, files: status.files, filesRead: status.filesRead, bytes: status.bytes, bytesRead: status.bytesRead, horizonStart: t - horizonMs, lastLook: lastLook || null, oldest: Number.isFinite(oldestBucket) ? oldestBucket : null, rebuilt },
        total,
        replies,
        hourly: [...hourly].sort((a, b) => a[0] - b[0]),
        daily,
        heat,
        heat4w,
        models: modelList,
        byProject,
        byModel: [...byModelMap].map(([index, split]) => ({ index, split })).sort((a, b) => all(b.split) - all(a.split)),
        byKind: KINDS.map((k) => ({ key: k, label: KIND_LABEL[k], split: byKindMap.get(k) || zero() })),
        lastReply: lastReply || null,
        empty: tokensEmpty,
        why: why('transcripts', 'Claude Code transcripts on this machine', 'observed', [root ? path.join(root, '*') : ''], 'Each reply counted once by its id across every file; desktop chats and cloud sessions are not in them', firstDone ? 'complete' : 'partial'),
      },
      perPercent,
      weeks: weekRows,
      empty: { readings: wf.empty, tokens: tokensEmpty },
      health: { readings: readings.length, malformed, stale: wf.series.stale || 0, file: histFile },
      notes,
      standbyText: standby(),
      clientRoots: !!cfg.clientRoots,
    };
  }

  /** Every threshold the current week crossed and a five-hour window at 100, as notices for the watch to offer. */
  function pending() {
    readReadings();
    const t = now();
    const cw = windowNow(t);
    const wf = weekFigures(cw, t, true);
    const out = [];
    const base = { kind: 'usage', project: null, projectName: 'Claude usage', runTitle: null, run: null, evidence: 'the status line\'s reading in rate-limits.jsonl', basis: 'observed' };
    for (const th of wf.thresholds) {
      if (!th.crossedAt) continue;
      const r = wf.own.find((x) => x.week !== null && x.week >= th.at);
      const resetAt = `${dayText(cw.end, true)} ${clockText(cw.end)}`;
      const text = th.at >= 100
        ? `Weekly allotment spent: ${standby().replace(/\.$/, '')} on ${resetAt}`
        : `Weekly usage passed ${th.at} % (${round1(r.week)} %), ${spanText(cw.end - r.t)} before the reset on ${dayText(cw.end)} ${clockText(cw.end)}`;
      out.push({ ...base, key: `usage|week|${cw.end}|${th.at}`, level: levelOf(th.at), at: r.t, text });
    }
    const wins = windowsOf(readings, 'five');
    const last = wins[wins.length - 1];
    if (last && last.end > t - DAY) {
      const hit = last.readings.find((r) => r.five >= 100);
      if (hit) out.push({ ...base, key: `usage|five|${last.end}|100`, level: 'spent', at: hit.t, text: `The five-hour limit is reached; it resets at ${clockText(last.end)}` });
    }
    return out;
  }

  return {
    /** Readings now, then one look at the transcripts when the last is over 15 s old; wait: true waits for a look under way (the first scan). */
    async refresh({ wait = false, force = false } = {}) {
      readReadings();
      if (closing || !root) return;
      if (scanTimer && (wait || force)) {
        clearTimeout(scanTimer);
        scanTimer = null;
      }
      if (looking) {
        if (wait) await looking;
        return;
      }
      if (!firstDone && !wait && !force && scanTimer) return;
      if (force || wait || !firstDone || now() - lastLook >= LOOK_MS) {
        const p = lookOnce();
        if (wait || firstDone) await p;
      }
    },
    brief,
    view,
    pending,
    save,
    get scanning() {
      return !firstDone;
    },
    async close() {
      closing = true;
      if (scanTimer) clearTimeout(scanTimer);
      if (looking) await looking;
      if (dirty || (firstDone && !lastSave)) save();
    },
  };
}

/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch Server (digiSpace Edition - v1.15)
 *     - File Name: server.mjs
 *     - Relative Path: lib/server.mjs
 *     - Artifact Type: library
 *     - Version: 1.15.0
 *     - Date: 12/15/2026
 *     - Update: Tuesday, December 15, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.15.0 (12/15/2026) — The Promises tab's routes: GET /api/promises and the verdict write
 *       behind the page's guard.
 *     - 1.14.0 (12/09/2026) [dendogg + Anthropic - Claude Opus 5.5] — The
 *       Usage tab: GET /api/usage (the week's readings, pace, projection and
 *       the token index, or an earlier week by ?week=<end>), usage in
 *       /api/state (readings only, for the masthead's Week meter), the usage
 *       thresholds offered to the watch on its tick (the first look learns),
 *       and the token index saved on close.
 *     - 1.13.1 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — A .ico
 *       in web/ is listed and served as image/vnd.microsoft.icon, for the
 *       page's size-matched icons.
 *     - 1.13.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — GET
 *       /api/workflow/agent (an agent's prompt and result),
 *       /api/workflow/script (a run's script) and /api/image (a tool call's
 *       image, sent with no-sniff and a same-origin resource policy), read
 *       on demand by ids only and refused to another site's Origin or a
 *       cross-site fetch. A route is handed the request as well as the URL.
 *     - 1.12.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] —
 *       Reviews: GET /api/reviews and /api/review, and the page's first
 *       writes, POST /api/review/answer, /handoff and /close, each refused
 *       unless it comes from the page's own origin, as JSON, with the token
 *       this start of the service made. /api/state carries reviews: how many
 *       wait, the newest change and the sessions that asked.
 *     - 1.11.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — Every
 *       Claude on the board and the rail: elsewhereOf() counts each
 *       project's sessions at work and their background commands, names them
 *       with their action, and counts a turn that ended in the last hour as
 *       news; a desktop chat in no project joins the "Claude desktop" group.
 *       A session whose run is going is left to the run's card. desktop:
 *       'auto' (or { logFile, dataDirs }) follows the desktop app, and
 *       /api/sessions takes a desktop chat's id.
 *     - 1.10.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — For
 *       the Live view's focus board, /api/state also carries the project's
 *       own work outside its runs (work: subagents and background commands
 *       running or ended since local midnight or twelve hours ago, whichever
 *       is earlier), every other project with work running or ended in the
 *       last hour (elsewhere), and the projects private.json in the state
 *       folder keeps off both (private).
 *     - 1.9.0 (11/16/2026) [dendogg + Anthropic - Claude Opus 5.5] —
 *       allowHosts: names a preview pane or port forward sends, answered
 *       on any port beside 127.0.0.1 and localhost on the service's own. A
 *       refused request is told the name it used and, should that be the
 *       user's own preview or forward, the flag that answers it; onRefused
 *       hears each name once.
 *     - 1.8.0 (11/16/2026) [dendogg + Anthropic - Claude Opus 5.5] — GET
 *       /api/sessions: every Claude Code session on the machine, the one in
 *       focus in full and, for the machine scope, everything at once, from
 *       sessions.mjs. A project with sessions but no workflow run yet can be
 *       asked for by its slug, so its views say it has none instead of
 *       showing another project's.
 *     - 1.7.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — GET
 *       /api/insights: the run in focus as series and the project's runs as
 *       trends, from insights.mjs.
 *     - 1.6.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] —
 *       Completion and profiling (R10, R09): /api/profile, and /api/handoff
 *       with the report downloaded as Markdown or JSON when format asks for
 *       it.
 *     - 1.5.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Tests,
 *       comparison and files (R06, R05, R08): /api/tests, /api/compare,
 *       /api/related, /api/files and /api/file; a run the archive has not
 *       read in full is compared from its transcripts read now.
 *     - 1.4.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Timeline
 *       and watchpoints (R04, R07): /api/timeline and /api/notices; the watch
 *       looks at every project every 15 s while the service runs; /api/state
 *       carries each project's attention.
 *     - 1.3.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] —
 *       Investigation (R01): /api/incidents and /api/investigate, for a run
 *       or the project's current one; an event id of the wrong form is
 *       refused with 400.
 *     - 1.2.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — The
 *       archive (R03): /api/archive pages every run of a project and
 *       /api/search searches them, from an index built in the background
 *       and kept in the state folder. The page's files are listed once at
 *       start from web/, so a new script needs no entry by hand; a path is
 *       still only ever looked up in that list.
 *     - 1.0.0 (11/14/2026) [dendogg + Anthropic - Claude Opus 5.5] — First
 *       version.
 *
 * ✒ Description:
 *     The HTTP side of agent-watch: serves the page in web/ and the JSON the
 *     page reads, on the loopback address only. It answers GET for the page,
 *     its files and the API; POST /api/stop, which needs the token the
 *     service was started with; and the page's answers to reviews, which
 *     need the page's own origin and the token handed to the page.
 *
 * ✒ Key Features:
 *     - Listens on 127.0.0.1 only; a request whose Host is not this address
 *       and port is refused, so another site cannot read it through a
 *       renamed host (DNS rebinding)
 *     - Static files from a list made once at start of what web/ holds,
 *       never by a path from the URL
 *     - /api/state: the live state, with the project's background work and
 *       the other projects' activity for the board; /api/archive and
 *       /api/search: every run
 *     - private.json in the state folder: projects kept off the Elsewhere
 *       rail, re-read when it changes
 *     - The Claude desktop app followed when started with desktop: 'auto'
 *       (the command line does): its Code sessions and its chats' work here
 *     - Only a slug that names a project and a run id of the wf_ form are
 *       taken from a query
 *     - The archive is built in the background, throttled, at most once a
 *       minute per project, starting a few seconds after the service
 *     - /api/stop compares its token in constant time and closes the server
 *     - Reviews: /api/reviews lists them with the page's write token, and the
 *       three writes check Origin, Sec-Fetch-Site, the JSON type, the token
 *       (in constant time) and a 64 KB body before touching a review
 *     - An agent's prompt and result, a run's script and a tool call's image
 *       only on demand, by ids, never by a path, and never to another site
 *     - /api/usage: the weekly allotment watch (usage.mjs), its token index
 *       built in the background a few seconds after the start and kept in
 *       the state folder
 *     - Every response no-store but an image found by its id; errors as
 *       plain text, never a stack
 *
 * ✒ Usage Instructions:
 *     import { startServer } from './lib/server.mjs';
 *     const s = await startServer({ port: 4300, root, token, stateDir });
 *     s.url; await s.close();
 *
 * ✒ Examples:
 *     GET  /api/state?project=<slug>[&run=wf_...]   { runs, ..., work, elsewhere, private, reviews }
 *     GET  /api/archive?project=<slug>&offset=0&limit=25[&status=killed]
 *     GET  /api/search?project=<slug>&q=file:shader.js
 *     GET  /api/sessions[?session=<uuid>&lane=all|main|<agent>&scope=machine&from=&to=]
 *     GET  /api/health          { ok, version, pid, started, project }
 *     GET  /api/usage[?week=<end ms>][&weeks=8]   { week, five, tokens, weeks, empty, ... }
 *     GET  /api/workflow/agent?project=<slug>&run=wf_...&agent=<id>
 *                               { prompt, request, framed, result, failed, last }
 *     GET  /api/workflow/script?project=<slug>&run=wf_...   { text, from, note }
 *     GET  /api/image?session=<id>[&run=wf_...][&agent=<id>]&use=<tool-use id>
 *     POST /api/stop            header X-Agent-Watch-Token: <token>
 *     GET  /api/reviews         { reviews, token }
 *     GET  /api/review?id=<id>  { review, token }
 *     POST /api/review/answer   { id, item, answer: { pick, note } }, with
 *                               Origin, JSON and X-Agent-Watch-Write: <token>
 *     POST /api/review/handoff  { id }      POST /api/review/close  { id }
 *
 * ✒ Other Important Information:
 *     - Dependencies: Node.js 20+ (node:http, node:crypto); collect.mjs,
 *       archive.mjs, read.mjs, sessions.mjs, desktop.mjs, reviews.mjs,
 *       workflow-detail.mjs, images.mjs
 *     - Compatible platforms: Windows 11, macOS, Linux
 *     - Security: the transcripts it reports hold prompts and tool output;
 *       nothing is reachable from another machine
 * ----------------------------------------------------------------------------
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { createCollector, SLUG, RUN_ID } from './collect.mjs';
import { createArchive } from './archive.mjs';
import { createHealth } from './read.mjs';
import { incidents, investigate } from './investigate.mjs';
import { timeline } from './timeline.mjs';
import { createWatch } from './watch.mjs';
import { casesOf, regression, compare, related, entryFromBundle } from './compare.mjs';
import { fileMap, history } from './files.mjs';
import { runInsights, projectTrends } from './insights.mjs';
import { profile } from './profile.mjs';
import { loadCriteria, evaluate, report } from './handoff.mjs';
import { createPromises, PromiseError } from './promises.mjs';
import { createSessions, SESSION_ID, LANE_ID } from './sessions.mjs';
import { createDesktop, desktopPaths, DESKTOP_GROUP, DESKTOP_ID } from './desktop.mjs';
import { excerpt } from './evidence.mjs';
import { createReviews, validId, ReviewError, LIMITS as REVIEW_LIMITS } from './reviews.mjs';
import { agentDetail, scriptOf } from './workflow-detail.mjs';
import { findImage, transcriptFor, USE_ID } from './images.mjs';
import { createUsage } from './usage.mjs';

const WEB = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'web');
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/vnd.microsoft.icon',
};

/** The page's files, listed once: URL path -> [file, type]. */
export function webFiles(dir = WEB) {
  const out = { '/': [path.join(dir, 'index.html'), TYPES['.html']] };
  const walk = (d, rel) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (e.name.startsWith('.')) continue;
      const p = path.join(d, e.name);
      const r = `${rel}/${e.name}`;
      if (e.isDirectory()) walk(p, r);
      else if (TYPES[path.extname(e.name)] && /^[\w./-]+$/.test(r)) out[r] = [p, TYPES[path.extname(e.name)]];
    }
  };
  walk(dir, '');
  return out;
}

const EVENT_ID = /^(?:[\w-]{1,64}#\d{1,7}|(?:log|reported):[^\n]{1,200})$/;
/** The fields of a run a view's heading needs. */
const brief = (r) => ({ id: r.id, title: r.title, name: r.name, status: r.status, why: r.why, started: r.started, ended: r.ended, last: r.last, branch: r.branch, agents: r.agents.map((a) => ({ id: a.id, label: a.label, phase: a.phase, status: a.status })), phases: r.phases });

/** Where the board's Done lane starts: local midnight, or twelve hours ago when that is earlier. */
export function doneSince(now = Date.now()) {
  const midnight = new Date(now);
  midnight.setHours(0, 0, 0, 0);
  return Math.min(midnight.getTime(), now - 12 * 3600 * 1000);
}

/** A project's name for the rail: what the watch or the project list calls it, else its folder's or its slug's last part. */
const nameFor = (slug, attention, projects, cwd) => attention?.[slug]?.name || projects?.find((p) => p.slug === slug)?.name
  || (cwd ? String(cwd).split(/[\\/]/).filter(Boolean).pop() : null) || slug.split('-').filter(Boolean).pop() || slug;

/**
 * Every project but the one shown with work running now, or work that ended in the last hour:
 * its workflow runs going (from the watch), its subagents going, its sessions working (a
 * terminal session in a turn, the desktop app's Code tab, or a desktop chat working through the
 * app's bridge) and their background commands still running, the names of what is running, and
 * when its newest work ended, a session's turn included. A desktop chat whose folders are in no
 * Claude project joins the "Claude desktop" group. A project in hidden never appears.
 */
export function elsewhereOf({ shown = null, agents = [], sessions = [], attention = null, projects = [], hidden = [], now = Date.now(), recentMs = 3600 * 1000 } = {}) {
  const out = {};
  const skip = (slug) => !slug || slug === shown || hidden.includes(slug);
  const cwds = new Map(sessions.filter((x) => x.cwd && x.via !== 'bridge').map((x) => [x.slug, x.cwd]));
  const entry = (slug) => {
    out[slug] ||= { name: slug === DESKTOP_GROUP ? 'Claude desktop' : nameFor(slug, attention, projects, cwds.get(slug)), runs: 0, agents: 0, sessions: 0, shells: 0, live: [], working: [], ended: null, group: slug === DESKTOP_GROUP };
    return out[slug];
  };
  const ended = (e, at) => {
    e.ended = Math.max(e.ended || 0, at);
  };
  for (const [slug, a] of Object.entries(attention || {})) {
    if (skip(slug)) continue;
    if (a.running > 0) {
      const e = entry(slug);
      e.runs = a.running;
      e.live.push(...(a.live || []));
    }
    if (a.ended && now - a.ended < recentMs) ended(entry(slug), a.ended);
  }
  for (const a of agents) {
    if (skip(a.slug)) continue;
    if (a.status === 'running') {
      const e = entry(a.slug);
      e.agents++;
      if (e.live.length < 6) e.live.push(a.label);
    } else if (a.ended && now - a.ended < recentMs) ended(entry(a.slug), a.ended);
  }
  for (const s of sessions) {
    if (skip(s.slug)) continue;
    if (s.state === 'working') {
      const e = entry(s.slug);
      e.sessions++;
      const name = s.name || (s.source === 'desktop' ? 'Claude desktop' : `session ${String(s.id).slice(0, 8)}`);
      const title = s.title || s.lastPrompt ? excerpt(s.title || s.lastPrompt, 48) : null;
      if (e.working.length < 4) e.working.push({ id: s.id, name, source: s.source || 'cli', via: s.via || 'terminal', title, action: s.action?.text || null, tool: s.action?.tool || null, since: s.turnStart || null, lastChange: s.lastChange || null });
    } else if (s.lastTurnEnd && now - s.lastTurnEnd < recentMs) ended(entry(s.slug), s.lastTurnEnd);
    if (s.open && s.bgRunning > 0) entry(s.slug).shells += s.bgRunning;
  }
  // What is working leads the names: a session working, then the runs and agents.
  for (const e of Object.values(out)) e.live = [...e.working.map((w) => `${w.name} working${w.title ? ` · ${w.title}` : ''}`), ...e.live].slice(0, 8);
  return out;
}

const same = (a, b) => {
  const x = Buffer.from(String(a || ''));
  const y = Buffer.from(String(b || ''));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};
const int = (v, d, lo, hi) => {
  const n = Number(v);
  return Number.isInteger(n) && n >= lo && n <= hi ? n : d;
};

/**
 * Starts the service. Resolves to { url, port, close, archive } once it
 * listens; port 0 takes a free one. onStop is called after /api/stop closes it.
 */
export function startServer({ port = 4300, root, project = null, token = null, version = '0.0.0', onStop = null, stateDir = null, indexDelayMs = 3000, watch = true, rules = {}, watchMs = 15000, registryDir = null, sessionOpts = {}, allowHosts = [], onRefused = null, desktop = null, usage: usageOpts = {} } = {}) {
  const health = createHealth();
  const collector = createCollector({ root, health });
  // The Claude desktop app: found where it keeps its log and data ('auto'), given ({ logFile, dataDirs }), or not watched.
  const desk = desktop === 'auto' ? createDesktop({ ...desktopPaths(), projectsRoot: root, health })
    : desktop && typeof desktop === 'object' ? createDesktop({ projectsRoot: root, health, ...desktop }) : null;
  const sessions = createSessions({ root, collector, health, registryDir, desktop: desk, ...sessionOpts });
  const archive = createArchive({ dir: stateDir ? path.join(stateDir, 'archive') : null, collector, health });
  const watcher = watch ? createWatch({ collector, file: stateDir ? path.join(stateDir, 'notices.json') : null, rules }) : null;
  // Reviews: a session's questions for the person at the page, one file each in the state folder.
  const reviews = createReviews({ dir: stateDir ? path.join(stateDir, 'reviews') : null, health });
  // Promises: a catalog of closing sentences a Stop hook flagged, and the page's verdicts on them.
  const promises = createPromises({ dir: stateDir ? path.join(stateDir, 'promises') : null, health });
  // The Usage tab: the status line's readings and an index of every transcript's tokens.
  const usage = createUsage({ root, stateDir, health, hidden: () => privateProjects(), ...usageOpts });
  let usageSeeded = false;
  // The page's writes carry this token, made fresh at each start and never written to disk.
  const writeToken = crypto.randomBytes(24).toString('base64url');
  const files = webFiles();
  const started = Date.now();
  const lastRefresh = new Map();
  const timers = new Set();
  let closing = false;
  let actual = port;
  let watchTimer = null;
  let watching = false;
  async function watchTick() {
    if (!watcher || watching || closing) return;
    watching = true;
    try {
      await watcher.tick();
    } catch (err) {
      health.fail('watch', null, err);
    }
    try {
      // The readings, then the transcripts' new bytes; each threshold crossed is offered to the
      // watch, and the first look only learns where things stand.
      await usage.refresh();
      for (const n of usage.pending()) watcher.offer(n, { learn: !usageSeeded });
      usageSeeded = true;
    } catch (err) {
      health.fail('usage', null, err);
    } finally {
      watching = false;
    }
  }
  if (watcher) {
    const first = setTimeout(watchTick, Math.min(2000, watchMs));
    first.unref();
    timers.add(first);
    watchTimer = setInterval(watchTick, watchMs);
    watchTimer.unref();
  }

  /** Builds or brings up to date a project's archive, at most once a minute. */
  function scheduleIndex(slug, delay = 0) {
    if (!slug || closing) return;
    const last = lastRefresh.get(slug) || 0;
    if (Date.now() - last < 60000) return;
    lastRefresh.set(slug, Date.now());
    const t = setTimeout(() => {
      timers.delete(t);
      if (!closing) archive.refresh(slug).catch(() => {});
    }, delay);
    t.unref();
    timers.add(t);
  }
  const extraFor = (slug, id) => {
    const e = archive.entry(slug, id);
    return e?.args ? { args: Object.fromEntries(Object.entries(e.args).filter(([, v]) => v !== undefined)) } : null;
  };
  const slugOf = (url) => {
    const asked = url.searchParams.get('project') || project;
    // A project folder with sessions but no workflow run yet counts too: its views then say it has none.
    if (asked && SLUG.test(asked) && (collector.projects().some((p) => p.slug === asked) || fs.existsSync(path.join(root, asked)))) return asked;
    return collector.projects()[0]?.slug || null;
  };

  // Projects kept off the Elsewhere rail, its notices and Follow activity, such as a client's:
  // private.json in the state folder, { "projects": ["<slug>", ...] }, read again when it changes.
  const privateFile = stateDir ? path.join(stateDir, 'private.json') : null;
  let privateCache = { m: -1, value: [] };
  function privateProjects() {
    if (!privateFile) return [];
    let m = 0;
    try {
      m = fs.statSync(privateFile).mtimeMs;
    } catch { /* none kept private */ }
    if (m === privateCache.m) return privateCache.value;
    let value = [];
    if (m) {
      try {
        const v = JSON.parse(fs.readFileSync(privateFile, 'utf8'));
        const list = Array.isArray(v) ? v : Array.isArray(v?.projects) ? v.projects : [];
        value = list.filter((x) => typeof x === 'string' && SLUG.test(x)).slice(0, 200);
      } catch (err) {
        health.malformed('private', privateFile, err);
      }
    }
    privateCache = { m, value };
    return value;
  }

  /** The board's extras for the project shown: its own work outside its runs, and the other projects' activity. */
  async function boardOf(shown, projects, attention, runs = []) {
    const t = Date.now();
    const since = doneSince(t);
    const hidden = privateProjects();
    try {
      const act = await sessions.activity({ since });
      // A session with a workflow run going is shown by the run's card, not a card of its own.
      const busy = new Set(runs.filter((r) => r.status === 'running').map((r) => r.session));
      const work = shown ? await sessions.projectWork(shown, { since, busy }) : { since, items: [], why: null };
      return { work, elsewhere: elsewhereOf({ shown, agents: act.agents, sessions: act.sessions, attention, projects, hidden, now: t }), private: hidden };
    } catch (err) {
      health.fail('board', null, err);
      return { work: { since, items: [], why: null }, elsewhere: {}, private: hidden };
    }
  }

  const routes = {
    '/api/health': () => ({ ok: true, version, pid: process.pid, started, project }),
    '/api/projects': () => collector.projects(),
    '/api/state': async (url) => {
      const slug = slugOf(url);
      const state = await collector.state(slug, url.searchParams.get('run'), extraFor);
      scheduleIndex(state.project?.slug, indexDelayMs);
      const attention = watcher ? watcher.attention() : null;
      const board = await boardOf(state.project?.slug || null, state.projects, attention, state.runs);
      return { version, ...state, archive: state.project ? archive.status(state.project.slug) : null, attention, latestNotice: watcher ? watcher.all()[0]?.at || null : null, watching: !!watcher, ...board, reviews: reviewPulse(), usage: usage.brief() };
    },
    '/api/usage': async (url) => {
      const w = url.searchParams.get('week');
      if (w !== null && !/^\d{1,15}$/.test(w)) return { $status: 400, text: 'No such week.' };
      await usage.refresh();
      return usage.view({ week: w === null ? null : Number(w), weeks: int(url.searchParams.get('weeks'), 8, 1, 12) });
    },
    '/api/timeline': async (url) => {
      const b = await bundleOf(url);
      if (!b) return null;
      const kinds = String(url.searchParams.get('kinds') || '').split(',').filter((k) => /^(say|tool|read|edit|test|commit|error)$/.test(k));
      const num = (k) => {
        const v = Number(url.searchParams.get(k));
        return url.searchParams.has(k) && Number.isFinite(v) ? v : null;
      };
      return timeline(b, { from: num('from'), to: num('to'), limit: int(url.searchParams.get('limit'), 1500, 1, 5000), kinds: kinds.length ? kinds : null });
    },
    '/api/notices': (url) => {
      if (!watcher) return { watching: false, notices: [], attention: {}, rules: null, now: Date.now() };
      const since = Number(url.searchParams.get('since')) || 0;
      return { watching: true, notices: watcher.since(since, { limit: int(url.searchParams.get('limit'), 100, 1, 200) }), attention: watcher.attention(), rules: watcher.rules, now: Date.now() };
    },
    '/api/archive': (url) => {
      const slug = slugOf(url);
      if (!slug) return { total: 0, rows: [], status: null };
      scheduleIndex(slug);
      const status = url.searchParams.get('status');
      return { ...archive.list(slug, { offset: int(url.searchParams.get('offset'), 0, 0, 1e6), limit: int(url.searchParams.get('limit'), 25, 1, 200), status: /^[a-z]{3,20}$/.test(status || '') ? status : null }), status: archive.status(slug) };
    },
    '/api/search': (url) => {
      const slug = slugOf(url);
      if (!slug) return { q: '', total: 0, rows: [] };
      const q = String(url.searchParams.get('q') || '').slice(0, 300);
      return { ...archive.search(slug, q, { limit: int(url.searchParams.get('limit'), 50, 1, 200) }), status: archive.status(slug) };
    },
    '/api/incidents': async (url) => {
      const b = await bundleOf(url);
      if (!b) return null;
      const list = incidents(b);
      return { run: brief(b.run), incidents: list, counts: { total: list.length, unresolved: list.filter((i) => !i.recovered).length, recovered: list.filter((i) => i.recovered).length } };
    },
    '/api/investigate': async (url) => {
      const ev = String(url.searchParams.get('event') || '');
      if (!EVENT_ID.test(ev)) return { $status: 400, text: 'An event id looks like <agent>#<n>, log:<name> or reported:<name>.' };
      const b = await bundleOf(url);
      if (!b) return null;
      const d = investigate(b, ev);
      return d ? { run: brief(b.run), ...d } : null;
    },
  };

  // The Sessions view: every Claude Code session on the machine, not only workflow runs.
  routes['/api/sessions'] = (url) => {
    const p = url.searchParams;
    const id = p.get('session');
    const lane = p.get('lane') || 'all';
    const at = (k) => {
      const v = Number(p.get(k));
      return p.has(k) && Number.isFinite(v) && v > 0 ? v : null;
    };
    return sessions.view({ session: SESSION_ID.test(id || '') || DESKTOP_ID.test(id || '') ? id : null, lane: LANE_ID.test(lane) ? lane : 'all', scope: p.get('scope') === 'machine' ? 'machine' : 'session', from: at('from'), to: at('to'), closed: p.get('closed') !== '0' });
  };

  Object.assign(routes, {
    '/api/tests': async (url) => {
      const b = await bundleOf(url);
      if (!b) return null;
      const slug = slugOf(url);
      const r = regression({ id: b.run.id, name: b.run.name, started: b.run.started, cases: casesOf(b) }, archive.entries(slug));
      return { run: brief(b.run), ...r, archive: archive.status(slug) };
    },
    '/api/compare': async (url) => {
      const slug = slugOf(url);
      const a = url.searchParams.get('a');
      const bId = url.searchParams.get('b');
      if (!RUN_ID.test(a || '') || !RUN_ID.test(bId || '')) return { $status: 400, text: 'Compare needs two run ids, a and b, of the wf_ form.' };
      const [ea, eb] = await Promise.all([entryOf(slug, a), entryOf(slug, bId)]);
      if (!ea || !eb) return null;
      return compare(ea, eb);
    },
    '/api/related': async (url) => {
      const slug = slugOf(url);
      const b = await bundleOf(url);
      if (!b) return null;
      const e = await entryOf(slug, b.run.id);
      return { run: brief(b.run), related: related(e, archive.entries(slug)), archive: archive.status(slug), note: 'Each suggestion is inferred from what the runs share; none is a claim that one run continued another.' };
    },
    '/api/files': async (url) => {
      const b = await bundleOf(url);
      if (!b) return null;
      return { run: brief(b.run), ...fileMap(b) };
    },
    '/api/file': async (url) => {
      const p = String(url.searchParams.get('path') || '');
      if (!p || p.length > 500 || /[\x00-\x1f]/.test(p)) return { $status: 400, text: 'A path is up to 500 characters, with no control characters.' };
      const b = await bundleOf(url);
      if (!b) return null;
      return { run: brief(b.run), path: p, events: history(b, p) };
    },
  });

  // A workflow agent's prompt and result, a run's script and a tool call's image: read only when
  // the page opens one, never in the polled state, and only by ids, never by a path. Another
  // site's request (its Origin, or a cross-site fetch such as an <img> on its page) is refused.
  const foreign = (req) => {
    const site = req?.headers?.['sec-fetch-site'];
    if (site && site !== 'same-origin' && site !== 'none') return true;
    const o = req?.headers?.origin;
    if (!o) return false;
    try {
      return new URL(String(o)).host.toLowerCase() !== String(req.headers.host || '').toLowerCase();
    } catch {
      return true;
    }
  };
  const refusedSite = { $status: 403, text: 'Wrong origin: this is read by the page from its own address only.' };
  const dotted = (url) => /^\.+$/.test(url.searchParams.get('project') || '');
  Object.assign(routes, {
    '/api/workflow/agent': (url, req) => {
      if (foreign(req)) return refusedSite;
      if (dotted(url)) return { $status: 400, text: 'A project is named by its folder\'s slug.' };
      const slug = slugOf(url);
      const rn = slug ? collector.findRun(slug, url.searchParams.get('run')) : null;
      if (!rn) return null;
      return agentDetail({ root, rn, id: url.searchParams.get('agent'), journal: collector.journal(rn.dir) });
    },
    '/api/workflow/script': (url, req) => {
      if (foreign(req)) return refusedSite;
      if (dotted(url)) return { $status: 400, text: 'A project is named by its folder\'s slug.' };
      const slug = slugOf(url);
      const rn = slug ? collector.findRun(slug, url.searchParams.get('run')) : null;
      if (!rn) return null;
      const call = collector.callOf(rn);
      return scriptOf({ root, rn, rec: collector.recordOf(rn).rec, call, started: call?.t || null });
    },
    '/api/image': (url, req) => {
      if (foreign(req)) return refusedSite;
      const p = url.searchParams;
      const use = p.get('use') || '';
      if (!USE_ID.test(use)) return { $status: 400, text: 'A tool call is named by its tool-use id.' };
      const file = transcriptFor({ root, session: p.get('session'), agent: p.get('agent') || null, run: p.get('run') || null });
      const img = file ? findImage({ file, use }) : null;
      if (!img) return { $status: 404, text: 'No image for that tool call.' };
      return { $bytes: img.bytes, type: img.type };
    },
  });

  const criteriaDir = stateDir ? path.join(stateDir, 'criteria') : null;
  Object.assign(routes, {
    '/api/profile': async (url) => {
      const b = await bundleOf(url);
      return b ? profile(b) : null;
    },
    // The Insights view: the run in focus as series, and the project's runs as trends.
    '/api/insights': async (url) => {
      const slug = slugOf(url);
      const b = await bundleOf(url);
      return {
        run: b ? runInsights(b, fileMap(b).files) : null,
        project: slug ? projectTrends(archive.entries(slug)) : null,
        archive: slug ? archive.status(slug) : null,
      };
    },
    '/api/handoff': async (url) => {
      const b = await bundleOf(url);
      if (!b) return null;
      const crit = loadCriteria(criteriaDir, b.run.name);
      const extras = { incidents: incidents(b), cases: casesOf(b), files: fileMap(b).files };
      const ev = evaluate(b, crit.criteria, extras);
      const format = url.searchParams.get('format');
      const day = new Date().toISOString().slice(0, 10);
      if (format === 'md') return { $download: report(b, crit, ev, extras, 'md'), type: 'text/markdown; charset=utf-8', name: `handoff-${b.run.id}-${day}.md` };
      if (format === 'json') return { $download: JSON.stringify(report(b, crit, ev, extras, 'json'), null, 2), type: 'application/json', name: `handoff-${b.run.id}-${day}.json` };
      return { run: brief(b.run), criteria: { source: crit.source, path: crit.path, error: crit.error || null, list: crit.criteria }, results: ev, satisfied: ev.filter((x) => x.state === 'satisfied').length, preview: report(b, crit, ev, extras, 'md') };
    },
  });

  /* ---------- reviews: the page's one kind of write ---------- */

  /** The reviews' pulse for /api/state; a review folder that cannot be read is no reason to fail the state. */
  function reviewPulse() {
    try {
      return reviews.pulse();
    } catch (err) {
      health.fail('review', reviews.dir, err);
      return { waiting: 0, handedOff: 0, latest: 0, count: 0, sessions: {}, open: [] };
    }
  }
  const projectName = (slug) => (slug ? collector.projects().find((p) => p.slug === slug)?.name || null : null);
  Object.assign(routes, {
    // The Promises tab: counts over the catalog, the filtered items, and the write token.
    '/api/promises': (url) => ({
      ...promises.list({ why: url.searchParams.get('why') || '', verdict: url.searchParams.get('verdict') || '', limit: url.searchParams.get('limit') || 300 }),
      token: writeToken,
    }),
    // Every review, open first, and the token the page's writes carry.
    '/api/reviews': () => ({ reviews: reviews.list(true).map((r) => ({ ...r, projectName: r.projectName || projectName(r.project) })), token: writeToken, now: Date.now() }),
    '/api/review': (url) => {
      const id = url.searchParams.get('id');
      if (!validId(id)) return { $status: 400, text: 'A review id looks like 2026-11-19-1205-a-slug.' };
      const r = reviews.get(id);
      if (!r) return { $status: 404, text: 'No such review.' };
      return { review: { ...r, projectName: r.projectName || projectName(r.project) }, token: writeToken, now: Date.now() };
    },
  });
  const writes = {
    '/api/review/answer': (b) => reviews.answer(b.id, b.item, { pick: b.answer?.pick ?? null, note: b.answer?.note ?? '' }),
    '/api/review/handoff': (b) => reviews.handOff(b.id),
    '/api/review/close': (b) => reviews.close(b.id),
    '/api/promises/verdict': (b) => promises.mark(b),
  };

  /**
   * A write from the page: from its own origin (a request another site makes carries that
   * site's Origin), as JSON (which another site cannot send without a preflight this service
   * never answers), with the token this start handed the page. Then one review action.
   */
  async function pageWrite(req, res, host, pathname) {
    const reply = (code, body) => {
      res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer' });
      res.end(JSON.stringify(body));
    };
    // A refused request's body is drained unread, so its sender gets the answer, not a reset.
    const refuse = (code, error, why) => {
      req.resume();
      reply(code, { ok: false, code: why, error });
    };
    let origin = null;
    try {
      origin = new URL(String(req.headers.origin || ''));
    } catch { /* none, or not an address */ }
    if (!origin || !/^https?:$/.test(origin.protocol) || origin.host.toLowerCase() !== host.toLowerCase()) {
      return refuse(403, 'Wrong origin: the page writes from its own address only.', 'origin');
    }
    const site = req.headers['sec-fetch-site'];
    if (site && site !== 'same-origin') return refuse(403, 'Wrong origin: the request came from another site.', 'origin');
    if (!/^application\/json\b/i.test(String(req.headers['content-type'] || ''))) return refuse(415, 'Send the write as application/json.', 'type');
    if (!same(req.headers['x-agent-watch-write'], writeToken)) return refuse(403, 'Wrong or missing write token: the service restarted. Reload the page.', 'token');
    if (Number(req.headers['content-length']) > REVIEW_LIMITS.body) return refuse(413, `A write is ${REVIEW_LIMITS.body} bytes at most.`, 'size');
    let size = 0;
    const chunks = [];
    const text = await new Promise((resolve) => {
      req.on('data', (d) => {
        size += d.length;
        if (size <= REVIEW_LIMITS.body) chunks.push(d);
      });
      req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
      req.on('error', () => resolve(null));
    });
    if (text === null) return undefined;
    if (size > REVIEW_LIMITS.body) return refuse(413, `A write is ${REVIEW_LIMITS.body} bytes at most.`, 'size');
    let b;
    try {
      b = JSON.parse(text);
    } catch {
      return refuse(400, 'The write is not valid JSON.', 'json');
    }
    if (pathname === '/api/promises/verdict') {
      try {
        return reply(200, { ok: true, item: writes[pathname](b) });
      } catch (err) {
        if (err instanceof PromiseError) return reply(err.status, { ok: false, code: err.code, error: err.message });
        health.fail('promises', promises.dir, err);
        return refuse(500, short(err?.message || err), 'io');
      }
    }
    if (!b || typeof b !== 'object' || !validId(b.id)) return refuse(400, 'A write names its review by id.', 'id');
    if (pathname === '/api/review/answer' && (typeof b.item !== 'string' || !/^[\w.-]{1,64}$/.test(b.item))) return refuse(400, 'An answer names its item by id.', 'item');
    if (!reviews.dir) return refuse(503, 'This service keeps no state folder, so it holds no reviews.', 'state');
    try {
      const r = writes[pathname](b);
      return reply(200, { ok: true, review: { ...r, projectName: r.projectName || projectName(r.project) } });
    } catch (err) {
      if (err instanceof ReviewError) return reply(err.status, { ok: false, code: err.code, error: err.message, items: err.items || undefined });
      health.fail('review', reviews.dir, err);
      return refuse(500, short(err?.message || err), 'io');
    }
  }

  /** A run as the archive keeps it, or read now when the archive has not read it in full. */
  async function entryOf(slug, id) {
    const e = archive.entry(slug, id);
    if (e?.deep && !e.live) return e;
    const b = await collector.runBundle(slug, id, extraFor(slug, id));
    return b ? entryFromBundle(b) : null;
  }

  /** One run's bundle: the run asked for, else the project's current run. */
  async function bundleOf(url) {
    const slug = slugOf(url);
    if (!slug) return null;
    let id = url.searchParams.get('run');
    if (!id) {
      const st = await collector.state(slug, null, extraFor);
      id = st.focus;
    }
    return id ? collector.runBundle(slug, id, extraFor(slug, id)) : null;
  }

  const allowed = new Set(allowHosts.map((h) => String(h).toLowerCase()));
  const refused = new Set();
  /** 127.0.0.1 or localhost on the service's own port, or a name it was started to answer, on any port. */
  const hostOk = (host) => host === `127.0.0.1:${actual}` || host === `localhost:${actual}` || (allowed.size > 0 && allowed.has(hostName(host)));

  const server = http.createServer(async (req, res) => {
    const send = (code, body, type = 'text/plain; charset=utf-8') => {
      res.writeHead(code, {
        'Content-Type': type,
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'no-referrer',
      });
      res.end(body);
    };
    const host = String(req.headers.host || '');
    if (!hostOk(host)) {
      const name = hostName(host);
      if (name && !refused.has(name) && refused.size < 20) {
        refused.add(name);
        onRefused?.(name);
      }
      return send(403, name
        ? `Wrong host: ${name}. agent-watch answers 127.0.0.1 and localhost on its own port. If ${name} is your own preview or port forward, start agent-watch with --allow-host ${name}.`
        : 'Wrong host.');
    }
    const url = new URL(req.url, `http://${host}`);
    try {
      if (req.method === 'POST' && url.pathname === '/api/stop') {
        if (!token || !same(req.headers['x-agent-watch-token'], token)) return send(403, 'Wrong token.');
        send(200, '{"ok":true}', 'application/json');
        setTimeout(() => {
          close().then(() => onStop?.());
        }, 50);
        return undefined;
      }
      if (req.method === 'POST' && writes[url.pathname]) return await pageWrite(req, res, host, url.pathname);
      if (req.method !== 'GET' && req.method !== 'HEAD') return send(405, 'GET only.');
      const file = files[url.pathname];
      if (file) return send(200, fs.readFileSync(file[0]), file[1]);
      const route = routes[url.pathname];
      if (route) {
        const run = url.searchParams.get('run');
        if (run && !RUN_ID.test(run)) return send(400, 'A run id looks like wf_ followed by letters, digits and dashes.');
        const body = await route(url, req);
        if (body === null || body === undefined) return send(404, 'No such run in this project.');
        if (body.$status) return send(body.$status, body.text);
        if (body.$bytes) {
          // An image found by its tool call's id: the same bytes for as long as the id exists, and
          // for this page only.
          res.writeHead(200, { 'Content-Type': body.type, 'Cache-Control': 'private, max-age=600', 'X-Content-Type-Options': 'nosniff', 'Cross-Origin-Resource-Policy': 'same-origin', 'Content-Security-Policy': 'default-src \'none\'', 'Referrer-Policy': 'no-referrer' });
          return res.end(body.$bytes);
        }
        if (body && body.$download) {
          res.writeHead(200, { 'Content-Type': body.type, 'Content-Disposition': `attachment; filename="${body.name}"`, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
          return res.end(body.$download);
        }
        return send(200, JSON.stringify(body), 'application/json');
      }
      return send(404, 'Not found.');
    } catch (err) {
      return send(500, short(err?.message || err));
    }
  });
  const close = () => new Promise((resolve) => {
    closing = true;
    for (const t of timers) clearTimeout(t);
    clearInterval(watchTimer);
    watcher?.flush();
    collector.close();
    server.closeAllConnections?.();
    // The token index is saved before the server lets go, so the next start resumes from it.
    usage.close().catch(() => {}).then(() => server.close(() => resolve()));
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', () => {
      actual = server.address().port;
      if (project) scheduleIndex(project, indexDelayMs);
      resolve({ url: `http://127.0.0.1:${actual}/`, port: actual, close, archive, collector, sessions, routes, watcher, watchTick, usage });
    });
  });
}

const short = (s) => String(s).split('\n')[0].slice(0, 200);

/** The name in a Host header, lower-cased and without its port; null when it is not a host name. */
export function hostName(host) {
  const m = /^(?:\[([0-9a-f:.]+)\]|([a-z0-9._-]+))(?::\d{1,5})?$/i.exec(String(host || ''));
  return m ? (m[1] || m[2]).toLowerCase() : null;
}

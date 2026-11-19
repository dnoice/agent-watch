/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch Board Model (dd1 Tools Edition - v1.1)
 *     - File Name: board-model.js
 *     - Relative Path: web/board-model.js
 *     - Artifact Type: javascript
 *     - Version: 1.1.1
 *     - Date: 11/19/2026
 *     - Update: Thursday, November 19, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.1.1 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — A run
 *       or command saved as "killed" reads stopped (statusWord, statusNote)
 *       and is no failure on Done; one its session closed on reads
 *       unfinished; continuedBy() finds the run of the same session that
 *       carried a stopped one on.
 *     - 1.1.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — A session
 *       at work is a Live card of kind session: its title, action, the turn's
 *       clock and tokens, or a desktop chat's last change. liveIn(), Elsewhere
 *       and the picker count working sessions and their commands; Follow
 *       activity never moves to the Claude desktop group.
 *     - 1.0.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — First
 *       version, for the Live view's focus board: a run's identity line,
 *       the Live, Up next and Done lanes, the Elsewhere rail, what Follow
 *       activity follows, and the project picker's labels.
 *
 * ✒ Description:
 *     The focus board's data, worked out from one /api/state answer with no
 *     drawing: what is live in the project shown, what comes next, what has
 *     finished, and what is happening in the other projects. It touches no
 *     page, so the suite tests it in Node.
 *
 * ✒ Key Features:
 *     - identityLine(): a run told apart from others of the same workflow by
 *       its distinct agent labels in order, cut with "+N", else its short id
 *     - boardOf(): the three lanes and their counts, each card with what the
 *       page draws (phase, agents going, latest action, tokens, quiet)
 *     - Background commands with no word for half an hour folded into one
 *       line rather than a card each
 *     - elsewhereOf(): the other projects with work going or just ended,
 *       live first, private projects left out
 *     - followTarget(): the project Follow activity shows, staying put while
 *       its work goes on
 *     - pickerLabel(): a project's name, its runs and a live marker
 *     - sessionKind(): a terminal session, a desktop session or a desktop
 *       chat, in words
 *     - statusWord() and statusNote(): "killed" shown as stopped, an agent
 *       its session closed on as unfinished, with what was saved in the
 *       tooltip; continuedBy(): the run of the same session that carried a
 *       stopped one on within five minutes
 *
 * ✒ Usage Instructions:
 *     import { boardOf, identityLine } from './board-model.js';
 *     const b = boardOf(state, Date.now());   // { live, next, done, counts, folded }
 *
 * ✒ Examples:
 *     identityLine(['build:P2b', 'review:P2b'], 'wf_1384104d-e84')   // 'build:P2b · review:P2b'
 *     identityLine([], 'wf_1384104d-e84')                            // '1384104d-e84'
 *     pickerLabel({ name: 'Desktop', runs: 9 }, true)                // 'Desktop · 9 runs · ● live'
 *     statusWord('killed')                                           // 'stopped'
 *     continuedBy(stoppedRun, state.runs)                            // the next run, or null
 *
 * ✒ Other Important Information:
 *     - Dependencies: none; the shapes of /api/state's runs, work, elsewhere,
 *       attention and private
 *     - Compatible platforms: current evergreen browsers and Node.js 20+
 * ----------------------------------------------------------------------------
 */

/** An agent with nothing written for this long reads as quiet, as the service marks it. */
export const QUIET_MS = 5 * 60 * 1000;
/** A background command with no word for this long is folded into one line. */
export const LONG_MS = 30 * 60 * 1000;
/** The Elsewhere rail keeps a project whose work ended this recently. */
export const RECENT_MS = 60 * 60 * 1000;

// A run the lead stopped is saved as "killed" and is no failure, so it is not among these.
const BAD = new Set(['failed', 'unfinished', 'stopped', 'error']);

/** A run id without its wf_ prefix: the short form people read. */
export const shortId = (id) => String(id || '').replace(/^wf_/, '');

/**
 * Claude Code saves a run or command the lead stopped as "killed", which reads like a crash, so
 * the page says stopped; an agent or command still going when its session closed, which the
 * service calls stopped, never finished, so the page says unfinished, as for a run.
 */
const STATUS_WORDS = { killed: 'stopped', stopped: 'unfinished' };
const STATUS_NOTES = {
  killed: 'Claude Code saved this as "killed": it was stopped before it finished, which is not a failure.',
  stopped: 'It was still going when its session closed, so it never finished.',
};
/** A status in the words the page shows; any other status as Claude Code wrote it. */
export const statusWord = (status) => STATUS_WORDS[status] || status || '';
/** For a status shown in other words, what it was saved as and what it means; else ''. */
export const statusNote = (status) => STATUS_NOTES[status] || '';

/** A later run of the same session that starts within this long of a stopped run's end continues it. */
export const CONTINUE_MS = 5 * 60 * 1000;

/**
 * The run that carried on a stopped one: the first run of the same session to start after it
 * ended (a minute's overlap allowed, for how the record rounds) and within CONTINUE_MS of that
 * end. null when the run was not stopped or nothing followed it.
 */
export function continuedBy(run, runs) {
  if (!run || run.status !== 'killed' || !run.session) return null;
  const end = run.ended || run.last || run.started;
  if (!Number.isFinite(end)) return null;
  const after = (runs || []).filter((r) => r && r.id !== run.id && r.session === run.session && r.started > (run.started || 0)
    && r.started >= end - 60000 && r.started - end <= CONTINUE_MS);
  return after.sort((a, b) => a.started - b.started)[0] || null;
}

/**
 * A run's identity: its distinct agent labels in the order they started ("build:P2b ·
 * review:P2b"), a step run again counted once, as many as fit in maxChars and at most max, the
 * rest as "+N"; with no agents, its short id.
 */
export function identityLine(labels, id = '', { max = 3, maxChars = 44 } = {}) {
  const distinct = [];
  for (const l of labels || []) {
    const v = String(l ?? '').replace(/\s+#\d+$/, '').trim();
    if (v && !distinct.includes(v)) distinct.push(v);
  }
  if (!distinct.length) return shortId(id);
  const shown = [];
  for (const v of distinct) {
    if (shown.length >= max) break;
    if (shown.length && [...shown, v].join(' · ').length > maxChars) break;
    shown.push(v);
  }
  const rest = distinct.length - shown.length;
  return `${shown.join(' · ')}${rest ? ` +${rest}` : ''}`;
}

/** Where Done starts when the service does not say: local midnight, or twelve hours ago when that is earlier. */
export function doneSince(now = Date.now()) {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  return Math.min(d.getTime(), now - 12 * 3600 * 1000);
}

/** Whether Done reaches back past midnight, so the board says "in the last 12 h" rather than "today". */
export const doneWord = (since, now = Date.now()) => {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  return since >= d.getTime() ? 'today' : 'in the last 12 h';
};

const newest = (list) => list.filter(Boolean).sort((a, b) => (b.t || 0) - (a.t || 0))[0] || null;

/** One card for a running workflow run. */
function runCard(r, now) {
  const going = r.agents.filter((a) => a.status === 'running');
  const at = r.phases.findIndex((p) => p.state === 'active');
  const idx = at >= 0 ? at : r.phases.findIndex((p) => p.state === 'pending');
  const latest = newest(going.map((a) => (a.latest ? { ...a.latest, agent: a.label } : null)));
  const last = Math.max(0, ...going.map((a) => a.last || 0)) || r.last || r.started;
  const quiet = going.length > 0 ? going.every((a) => a.quiet || now - (a.last || 0) > QUIET_MS) : now - last > QUIET_MS;
  return {
    kind: 'run',
    key: `run:${r.id}`,
    id: r.id,
    name: r.name || r.title || shortId(r.id),
    title: r.title && r.title !== r.name && r.title !== r.id ? r.title : null,
    identity: identityLine(r.agents.map((a) => a.label), r.id),
    phase: idx >= 0 ? { title: r.phases[idx].title, index: idx + 1, of: r.phases.length, waiting: at < 0 } : null,
    agents: going.map((a) => ({ label: a.label, quiet: !!a.quiet })),
    started: r.started,
    last,
    latest,
    tokens: r.totals?.tokens ?? null,
    tokensKind: r.totals?.tokensKind || null,
    quiet,
    status: r.status,
  };
}

/** What kind of Claude a session is, in words: a terminal session, the desktop app's Code tab, or a desktop chat. */
export function sessionKind(source, via) {
  if (via === 'bridge') return 'desktop chat';
  return source === 'desktop' ? 'desktop session' : 'terminal session';
}

/** One card for a session at work with no workflow run going: its name, title, action, turn clock and tokens. */
function sessionCard(it, now) {
  const bridge = it.via === 'bridge';
  return {
    kind: 'session',
    key: `session:${it.session}`,
    id: it.id,
    session: it.session,
    source: it.source || 'cli',
    via: it.via || 'terminal',
    name: it.label,
    title: it.title || null,
    identity: [sessionKind(it.source, it.via), bridge ? "through the app's bridge" : `session ${String(it.session || '').slice(0, 8)}`].join(' · '),
    phase: null,
    agents: [],
    started: it.started,
    last: it.last || null,
    latest: it.latest ? { ...it.latest } : null,
    lastChange: it.lastChange || null,
    tokens: bridge ? null : it.outTokens ?? null,
    tokensKind: bridge ? null : 'turn',
    quiet: !!it.quiet || (it.last ? now - it.last > QUIET_MS : false),
    status: it.status,
  };
}

/** One card for a running subagent or background command of the project's sessions. */
function itemCard(it, now) {
  if (it.kind === 'session') return sessionCard(it, now);
  const agent = it.kind === 'agent';
  const kindWord = agent ? (it.background ? 'background agent' : 'agent') : it.kind === 'shell' ? 'background command' : 'background task';
  return {
    kind: it.kind,
    key: `${it.kind}:${it.session}:${it.id}`,
    id: it.id,
    session: it.session,
    name: it.label,
    title: null,
    identity: [kindWord, agent ? it.type : null, `session ${String(it.session || '').slice(0, 8)}`].filter(Boolean).join(' · '),
    phase: null,
    agents: [],
    started: it.started,
    last: it.last || null,
    latest: it.latest ? { ...it.latest } : null,
    tokens: agent ? it.outTokens ?? null : null,
    tokensKind: agent ? 'output' : null,
    quiet: agent ? !!it.quiet || (it.last ? now - it.last > QUIET_MS : false) : !!it.quiet,
    status: it.status,
  };
}

/**
 * The board for the project shown: what is live, what comes next, what is done since the
 * service's Done boundary, and the counts for the line above the lanes.
 */
export function boardOf(s, now = Date.now()) {
  const runs = s?.runs || [];
  const items = s?.work?.items || [];
  const since = s?.work?.since ?? doneSince(now);
  const live = [];
  const folded = [];
  for (const r of runs.filter((x) => x.status === 'running').sort((a, b) => (b.started || 0) - (a.started || 0))) live.push(runCard(r, now));
  const going = items.filter((x) => x.status === 'running').sort((a, b) => (b.started || 0) - (a.started || 0));
  for (const it of going) {
    // A command that has said nothing for half an hour (or never says) is not news: one line for them all.
    const silent = it.kind !== 'agent' && now - (it.last || it.started || now) > LONG_MS;
    if (silent) folded.push(itemCard(it, now));
    else live.push(itemCard(it, now));
  }
  const next = [];
  for (const r of runs.filter((x) => x.status === 'running').sort((a, b) => (b.started || 0) - (a.started || 0))) {
    const steps = r.phases.map((p, i) => ({ title: p.title, detail: p.detail || '', index: i + 1, of: r.phases.length, state: p.state })).filter((p) => p.state === 'pending');
    const waiting = r.agents.filter((a) => a.status === 'running' && !a.latest).map((a) => a.label);
    if (steps.length || waiting.length) next.push({ key: `run:${r.id}`, id: r.id, name: r.name || r.title || shortId(r.id), identity: identityLine(r.agents.map((a) => a.label), r.id), steps, waiting });
  }
  const idle = going.filter((it) => it.kind === 'agent' && !it.latest).map((it) => it.label);
  if (idle.length) next.push({ key: 'agents', id: null, name: 'Background agents', identity: '', steps: [], waiting: idle });
  const done = [];
  for (const r of runs) {
    if (r.status === 'running' || r.status === 'starting') continue;
    const ended = r.ended || r.last || r.started;
    if (!(ended >= since)) continue;
    done.push({ kind: 'run', key: `run:${r.id}`, id: r.id, name: r.name || r.title || shortId(r.id), title: r.title && r.title !== r.name && r.title !== r.id ? r.title : null, identity: identityLine(r.agents.map((a) => a.label), r.id), status: r.status, bad: BAD.has(r.status), ended, took: ended - (r.started || ended), agents: r.agents.length });
  }
  for (const it of items) {
    if (it.kind === 'session' || it.status === 'running' || !(it.ended >= since)) continue;
    const c = itemCard(it, now);
    done.push({ kind: it.kind, key: c.key, id: it.id, session: it.session, name: it.label, title: null, identity: c.identity, status: it.status, bad: BAD.has(it.status), ended: it.ended, took: it.started ? it.ended - it.started : null, agents: null, summary: it.summary || null });
  }
  done.sort((a, b) => b.ended - a.ended);
  const upNext = next.reduce((n, g) => n + g.steps.length + g.waiting.length, 0);
  return { since, live, folded, next, done, counts: { live: live.length + folded.length, next: upNext, done: done.length } };
}

/** How much is live in a project, as far as one state answer can say. */
export function liveIn(s, slug) {
  if (!slug) return 0;
  if (slug === s?.project?.slug) return (s.runs || []).filter((r) => r.status === 'running').length + (s.work?.items || []).filter((x) => x.status === 'running').length;
  const e = s?.elsewhere?.[slug];
  if (e) return liveOf(e);
  return s?.attention?.[slug]?.running || 0;
}

/** How much is live in another project's rail entry: its runs, agents, working sessions and background commands. */
export const liveOf = (e) => (e?.runs || 0) + (e?.agents || 0) + (e?.sessions || 0) + (e?.shells || 0);

/**
 * The other projects for the Elsewhere rail: those with work going (most first), then those
 * whose work ended in the last hour (latest first). A private project never appears.
 */
export function elsewhereOf(s, now = Date.now()) {
  const hidden = new Set(s?.private || []);
  const out = [];
  for (const [slug, e] of Object.entries(s?.elsewhere || {})) {
    if (hidden.has(slug) || slug === s?.project?.slug) continue;
    const live = liveOf(e);
    const recent = e.ended && now - e.ended < RECENT_MS;
    if (!live && !recent) continue;
    out.push({ slug, name: e.name || slug, live, runs: e.runs || 0, agents: e.agents || 0, sessions: e.sessions || 0, shells: e.shells || 0, titles: e.live || [], working: e.working || [], group: !!e.group, ended: e.ended || null });
  }
  return out.sort((a, b) => (b.live - a.live) || ((b.ended || 0) - (a.ended || 0)));
}

/**
 * The project Follow activity shows: the one followed now while its work goes on; else the live
 * project whose runs moved last; else the project with the newest run. Never a private one.
 */
export function followTarget(s, current = null) {
  const hidden = new Set(s?.private || []);
  const projects = (s?.projects || []).filter((p) => !hidden.has(p.slug));
  if (current && !hidden.has(current) && liveIn(s, current) > 0) return current;
  const lastOf = (slug) => projects.find((p) => p.slug === slug)?.last || 0;
  const live = new Set();
  if (s?.project?.slug && !hidden.has(s.project.slug) && liveIn(s, s.project.slug) > 0) live.add(s.project.slug);
  // The "Claude desktop" group gathers chats in no project: there is no project to move to.
  for (const [slug, e] of Object.entries(s?.elsewhere || {})) if (!hidden.has(slug) && !e.group && liveIn(s, slug) > 0) live.add(slug);
  for (const [slug, a] of Object.entries(s?.attention || {})) if (!hidden.has(slug) && a.running > 0) live.add(slug);
  if (live.size) return [...live].sort((a, b) => lastOf(b) - lastOf(a))[0];
  return projects[0]?.slug || current || null;
}

/** A project in the picker: its name, its runs, and a marker while something is live in it. */
export function pickerLabel(p, live = false) {
  const runs = Number(p?.runs) || 0;
  return `${p?.name || p?.slug || '?'} · ${runs} ${runs === 1 ? 'run' : 'runs'}${live ? ' · ● live' : ''}`;
}

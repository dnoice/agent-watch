/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch Page Script (digiSpace Edition - v1.19)
 *     - File Name: app.js
 *     - Relative Path: web/app.js
 *     - Artifact Type: javascript
 *     - Version: 1.19.0
 *     - Date: 12/15/2026
 *     - Update: Tuesday, December 15, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.19.0 (12/15/2026) — The Promises view is registered, with #promises as its short address.
 *     - 1.18.2 (12/14/2026) — The masthead's tiers are tested on its one-row layout, and again
 *       whenever any part changes size, so it returns to one row when a pill goes away.
 *     - 1.18.1 (12/14/2026) — The masthead is marked while its machine group has wrapped to a row of
 *       its own, so the styles can spread that row across the page.
 *     - 1.18.0 (12/12/2026) — Beside the run's status, whether its work was
 *       checked: its last test run passed, failed, said neither, or none ran.
 *     - 1.17.0 (12/09/2026) [dendogg + Anthropic - Claude Opus 5.5] — The
 *       Usage view joins the views (#view=usage, and #usage as its short
 *       address); the masthead's Week meter follows every state answer and
 *       opens it; the page carries the view's name (data-view) so a view
 *       can widen the column; #theme=parchment or sentinel in the address
 *       shows that theme without keeping it, for screenshots.
 *     - 1.16.1 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — The
 *       Agent card's out tokens say each reply is counted once.
 *     - 1.16.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — The
 *       Agents card under the run (workflow.js) with its Script button, and
 *       a tool call's image opened in its Activity row (shots.js).
 *     - 1.15.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — The
 *       Reviews view joins the views, its pill and tab count follow every
 *       state answer, a review's own address #reviews/<id> is read and
 *       written, and the Sessions view can ask whether a session's review
 *       waits.
 *     Earlier entries: see CHANGELOG.md
 *
 * ✒ Description:
 *     Polls /api/state and draws it, and switches between the page's views.
 *     Live opens on the focus board (what is live, next and done in the
 *     project), then the run in focus with its phase rail, its agents'
 *     actions, the side cards and the latest runs; the other views each draw
 *     one question about a run or about every run. The project is kept in
 *     the address and this browser, the theme in this browser, and the view,
 *     run and agent in the address.
 *
 * ✒ Key Features:
 *     - Polls every 2.5 s while the page is visible, and not at all while
 *       it is hidden; a failed poll says so in the header and the status bar
 *     - A newer poll cancels an older one, whose answer is dropped
 *     - Every text from a transcript goes in as text, never as HTML
 *     - The Agents card under the run, and a tool call's image opened in
 *       its own row, both fetched only when opened
 *     - The clock of a running run ticks each second between polls, on the
 *       page's one clock
 *     - The address holds the project, the view and the run:
 *       #project=<slug>, #view=archive, #run=wf_...; the Sessions view adds
 *       the session, lane and scope; a review is #reviews/<id>; #usage is
 *       the Usage view
 *     - A project chosen is pinned: the page never moves to another by
 *       itself; Follow activity is the one choice that moves
 *     - Dates month/day/year, times on the 12-hour clock
 *
 * ✒ Other Important Information:
 *     - Dependencies: index.html's elements, core.js, board.js,
 *       board-model.js, reviews-model.js, workflow.js, shots.js, the views'
 *       modules, the server's
 *       /api/state
 *     - Compatible platforms: current evergreen browsers
 * ----------------------------------------------------------------------------
 */

import { $, el, fill, icon, when, clock, span, ago, num, gb, tokens, whyText, sourceOf, store, api } from './core.js';
import { createBoard } from './board.js';
import { followTarget, pickerLabel, liveIn, identityLine, checkedOf } from './board-model.js';
import { createArchiveView } from './archive.js';
import { createInvestigateView } from './investigate.js';
import { createTimelineView } from './timeline.js';
import { createNotices } from './notices.js';
import { createTestsView } from './tests.js';
import { createFilesView } from './files.js';
import { createCompareView } from './compare.js';
import { createProfileView } from './profile.js';
import { createInsightsView } from './insights.js';
import { createHandoffView } from './handoff.js';
import { createPromisesView } from './promises.js';
import { createSessionsView } from './sessions.js';
import { createReviewsView } from './reviews.js';
import { routeOf } from './reviews-model.js';
import { createWorkflowView } from './workflow.js';
import { createShots } from './shots.js';
import { createUsageView } from './usage.js';
import { resetText, clockText } from './usage-model.js';

const POLL_MS = 2500;
/** The project menu's first choice, and its value in the address and the store. */
const FOLLOW = 'follow';
const SLUG = /^[\w.-]{1,200}$/;
const kept = store.get('project');

const ui = {
  // A project chosen is pinned; Follow activity is the one choice that moves on its own.
  follow: kept === FOLLOW,
  project: kept && kept !== FOLLOW && SLUG.test(kept) ? kept : null,
  followed: null,
  run: null,
  agent: null,
  view: 'live',
  params: new URLSearchParams(),
  state: null,
  lastOk: 0,
  timer: null,
  feedKey: '',
  feedAgent: null,
  feedSeen: null,
};

/* ---------- the address: #view=...&run=...&agent=... ---------- */

function readHash() {
  // A review's own address, #reviews/<id>, as the review command prints it.
  const review = routeOf(location.hash);
  // #usage and #promises are their views' short addresses, as #reviews is the Reviews view's.
  const sm = /^#(usage|promises)(?=&|$)/.exec(location.hash);
  const short = sm ? `view=${sm[1]}${location.hash.slice(sm[0].length)}` : null;
  const p = review ? new URLSearchParams(review.id ? { view: 'reviews', review: review.id } : { view: 'reviews' }) : new URLSearchParams(short ?? location.hash.slice(1));
  ui.params = p;
  // A theme named in the address is shown, not kept: a screenshot can ask for either.
  const theme = p.get('theme');
  if (theme === 'parchment' || theme === 'sentinel') applyTheme(theme);
  const pj = p.get('project');
  if (pj === FOLLOW) ui.follow = true;
  else if (pj && SLUG.test(pj)) {
    ui.follow = false;
    ui.project = pj;
  }
  ui.view = views[p.get('view')] ? p.get('view') : 'live';
  const run = p.get('run');
  ui.run = /^wf_[\w-]{4,64}$/.test(run || '') ? run : null;
  ui.agent = p.get('agent') || null;
}
function writeHash(replace = false) {
  if (ui.view === 'reviews') {
    const id = ui.params.get('review');
    const h = `#reviews${id ? `/${id}` : ''}`;
    if (h !== location.hash) history[replace ? 'replaceState' : 'pushState'](null, '', h);
    return;
  }
  const p = new URLSearchParams();
  if (ui.follow) p.set('project', FOLLOW);
  else if (ui.project) p.set('project', ui.project);
  if (ui.view !== 'live') p.set('view', ui.view);
  if (ui.run) p.set('run', ui.run);
  if (ui.agent) p.set('agent', ui.agent);
  for (const [k, v] of ui.params) if (!['project', 'view', 'run', 'agent'].includes(k) && v) p.set(k, v);
  const h = p.toString() ? `#${p}` : '';
  if (h === location.hash || (!h && !location.hash)) return;
  if (replace) history.replaceState(null, '', h || location.pathname);
  else history.pushState(null, '', h || location.pathname);
}

/** Opens a view, optionally on a run, keeping or replacing extra parameters. */
function go(view, { run = ui.run, agent = null, params = {}, replace = false } = {}) {
  const runChanged = run !== ui.run;
  ui.view = views[view] ? view : 'live';
  ui.run = run;
  ui.agent = agent;
  ui.params = new URLSearchParams(params);
  if (runChanged) ui.feedKey = '';
  writeHash(replace);
  showView();
  if (runChanged || view === 'live') poll();
}

/* ---------- theme ---------- */

function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  const b = $('theme');
  b.replaceChildren(icon(t === 'sentinel' ? 'sun' : 'moon'));
  b.setAttribute('aria-label', t === 'sentinel' ? 'Switch to Parchment' : 'Switch to Sentinel');
}
const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
applyTheme(store.get('theme') || (prefersDark ? 'sentinel' : 'parchment'));
$('theme').addEventListener('click', () => {
  const t = document.documentElement.dataset.theme === 'sentinel' ? 'parchment' : 'sentinel';
  store.set('theme', t);
  applyTheme(t);
});

/* ---------- polling ---------- */

/** The project to ask for: the one pinned, or the one Follow activity follows now. */
const asked = () => (ui.follow ? ui.followed : ui.project);

async function poll() {
  try {
    const body = await api('state', '/api/state', { project: asked(), run: ui.run });
    if (body === undefined) return;
    ui.state = body;
    ui.lastOk = Date.now();
    $('foot-error').textContent = '';
    if (ui.follow) {
      // Follow activity: move when the work moves, and stay while it goes on where it is.
      const target = followTarget(body, ui.followed || body.project?.slug || null);
      // Asked for already and answered with another (a project gone from disk): stay with the answer.
      if (target && target !== body.project?.slug && target !== asked()) {
        ui.followed = target;
        ui.run = null;
        ui.agent = null;
        ui.feedKey = '';
        writeHash(true);
        poll();
        return;
      }
      ui.followed = body.project?.slug || null;
    } else if (!ui.project && body.project?.slug) {
      // Nothing chosen yet: the service's own project is shown, and the page stays on it.
      ui.project = body.project.slug;
      writeHash(true);
    }
    draw();
  } catch (err) {
    $('pulse').className = 'pulse is-error';
    $('pulse-text').textContent = 'Not answering';
    $('pulse').title = ui.lastOk ? `The service has not answered since ${clock(ui.lastOk)}; retrying every ${POLL_MS / 1000} s` : `The service has not answered; retrying every ${POLL_MS / 1000} s`;
    $('foot-error').textContent = `${err.message || err}. Retrying every ${POLL_MS / 1000} s.`;
  }
}
function schedule() {
  clearTimeout(ui.timer);
  if (document.hidden) return;
  ui.timer = setTimeout(async () => {
    await poll();
    schedule();
  }, POLL_MS);
}
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) poll().then(schedule);
  else clearTimeout(ui.timer);
});

/* ---------- drawing ---------- */

function draw() {
  const s = ui.state;
  notices.onState(s);
  reviews.pulse(s);
  drawHeader(s);
  drawFoot(s);
  const v = views[ui.view];
  v.onState?.(s);
  // The Elsewhere rail and its pill in the masthead follow the state whatever view is open.
  if (ui.view !== 'live') board.rail(s);
}

function drawFoot(s) {
  $('foot-version').textContent = `agent-watch ${s.version || ''}`;
  $('foot-paths').textContent = [s.project?.cwd, s.logDir].filter(Boolean).join('   ·   ');
  const h = s.health;
  if (h) {
    const bad = h.failureCount + h.malformedCount;
    const fh = $('foot-health');
    const a = s.archive;
    fh.textContent = `${num(h.readCount)} reads${bad ? `, ${num(bad)} skipped` : ''}${h.newest ? `, newest source ${ago(h.newest)}` : ''}${a ? `   ·   archive ${num(a.indexed)} of ${num(a.total)}${a.building ? ', indexing' : ''}` : ''}`;
    fh.className = bad ? 'foot-health is-bad' : 'foot-health';
    fh.title = bad ? h.recent.slice(-5).map((r) => `${r.what} ${r.kind}: ${r.reason || ''} ${r.file || ''}`.trim()).join('\n') : 'Every source read cleanly.';
  }
}

function drawHeader(s) {
  const sel = $('project');
  const want = s.project?.slug || '';
  // Each project: its name, its runs, and a live marker while something runs in it. A private
  // project keeps its place in the menu but raises no marker.
  const hidden = new Set(s.private || []);
  const label = (p) => pickerLabel(p, !hidden.has(p.slug) && liveIn(s, p.slug) > 0);
  const followLabel = ui.follow && s.project ? `Follow activity · ${s.project.name}` : 'Follow activity';
  const opts = `${followLabel};${s.projects.map((p) => `${p.slug}|${label(p)}`).join(';')}`;
  if (sel.dataset.opts !== opts) {
    fill(sel, el('option', { value: FOLLOW, text: followLabel }), s.projects.map((p) => el('option', { value: p.slug, text: label(p) })));
    sel.dataset.opts = opts;
  }
  const value = ui.follow ? FOLLOW : want;
  if (sel.value !== value) sel.value = value;
  sel.title = ui.follow ? `Following activity: now ${s.project?.name || 'no project'}` : `Pinned to ${s.project?.name || 'no project'}`;
  $('pulse').className = 'pulse is-live';
  $('pulse-text').textContent = 'Live';
  $('pulse-time').textContent = clock(s.now);
  $('pulse').title = `Last answer at ${clock(s.now)}; polling every ${POLL_MS / 1000} s while the page is in view`;
  const m = s.machine;
  $('cpu').textContent = `${m.cpu}%`;
  $('cpu-bar').style.width = `${m.cpu}%`;
  $('cpu-bar').classList.toggle('is-high', m.cpu >= 85);
  const used = m.memTotal - m.memFree;
  const pct = Math.round((used / m.memTotal) * 100);
  $('mem').textContent = `${gb(m.memFree)} free`;
  $('mem-bar').style.width = `${pct}%`;
  $('mem-bar').classList.toggle('is-high', pct >= 85);
  drawUsageMeter(s.usage);
  const run = s.runs.find((r) => r.id === s.focus);
  $('views-run').textContent = run ? run.title : '';
  $('views-run').title = run ? `${run.id}, ${run.status}` : '';
}

/** The masthead's Week meter: the weekly percentage from the status line's newest reading. */
function drawUsageMeter(u) {
  const w = u?.week;
  const bar = $('usage-bar');
  const meter = $('usage-meter');
  if (!w || w.pct === null || w.pct === undefined) {
    $('usage-value').textContent = '-';
    bar.style.width = '0%';
    bar.classList.remove('is-high', 'is-critical');
    meter.title = `${u?.empty === 'no-limits' ? 'Claude Code sent no usage limits yet.' : 'No usage reading yet.'} Open Usage.`;
    return;
  }
  const pct = Math.max(0, Math.min(100, w.pct));
  $('usage-value').textContent = `${Math.floor(w.pct)}%`;
  bar.style.width = `${pct}%`;
  bar.classList.toggle('is-high', w.pct >= 75 && w.pct < 90);
  bar.classList.toggle('is-critical', w.pct >= 90);
  meter.title = u.sinceReset
    ? `No reading since the reset: 0 % is assumed. Resets ${resetText(w.end)}. Open Usage.`
    : `${w.pct} % of the weekly allotment used, as of ${clockText(w.at)}; resets ${resetText(w.end)}. Open Usage.`;
}
$('usage-meter').addEventListener('click', () => go('usage', { run: ui.run }));

/* ---------- the Live view ---------- */

const live = {
  panel: 'view-live',
  onState(s) {
    const run = s.runs.find((r) => r.id === s.focus) || null;
    board.draw(s);
    drawRun(run, s);
    workflow.draw(run, s);
    drawActivity(run);
    drawBranch(s, run);
    drawTests(s);
    drawRuns(s);
  },
};

function drawRun(run, s) {
  if (!run) {
    $('run-workflow').textContent = s.project ? s.project.name : 'No project';
    $('run-title').textContent = 'No workflow run yet';
    // Not running a workflow is not the same as not working: the Sessions view shows everything else.
    fill($('run-desc'), 'Runs appear here as soon as a workflow starts in this project. ', el('button', { type: 'button', class: 'link-btn plain', onclick: () => go('sessions') }, icon('terminal-window'), 'See what Claude is doing in Sessions'));
    $('run-status').textContent = '-';
    $('run-status').className = 'status-pill';
    $('run-checked').hidden = true;
    $('run-facts').replaceChildren();
    $('run-why').textContent = '';
    $('rail').replaceChildren();
    return;
  }
  // The project is named in the masthead; the eyebrow names the workflow this run is of.
  $('run-workflow').textContent = run.name || 'Workflow run';
  $('run-title').textContent = run.title;
  $('run-desc').textContent = run.description || '';
  const pillEl = $('run-status');
  pillEl.className = `status-pill is-${run.status}${run.why?.basis === 'inferred' ? ' is-inferred' : ''}`;
  pillEl.replaceChildren(...[run.status === 'running' ? icon('circle-notch') : null, run.status].filter(Boolean));
  pillEl.title = whyText(run.why);
  if (run.status === 'running') pillEl.firstChild.classList.add('spin');
  // Ended is not checked: beside the status, what the run's last test run said.
  const chk = checkedOf(run.outcomes);
  const chkEl = $('run-checked');
  chkEl.hidden = !chk;
  if (chk) Object.assign(chkEl, { className: `badge ${chk.cls}`.trim(), textContent: chk.text, title: chk.tip });
  const t = run.totals || {};
  const o = run.outcomes;
  const facts = [
    ['Run', run.id],
    run.branch ? ['Branch', run.base ? `${run.branch}  ←  ${run.base}` : run.branch] : null,
    ['Started', when(run.started), run.resumed ? `Resumed at ${when(run.resumed)}; Claude Code saved that as the run's start.` : null],
    ['Elapsed', null],
    ['Agents', `${run.agents.filter((a) => a.status === 'done').length} of ${run.agents.length} done`],
    ['Tool calls', t.toolCalls === null || t.toolCalls === undefined ? 'not read yet' : `${num(t.toolCalls)}${o?.toolsFailed ? `, ${num(o.toolsFailed)} failed` : ''}`, whyText(t.why)],
    [t.tokensKind === 'total' ? 'Tokens, total' : 'Tokens, output', t.tokens === null || t.tokens === undefined ? 'not read yet' : tokens(t.tokens), whyText(t.why)],
    o && o.commits ? ['Commits', `${num(o.commitsConfirmed)} confirmed of ${num(o.commits)} tried`, 'A commit counts as confirmed when git\'s own summary line came back in the tool result.'] : null,
    o && o.tests ? ['Test runs', `${num(o.testsPassed)} passed, ${num(o.testsFailed)} failed${o.testsUnknown ? `, ${num(o.testsUnknown)} unread` : ''}`, 'From each test command\'s output, read by the adapters for the house suites, TAP, pytest, Jest and Mocha.'] : null,
  ].filter(Boolean);
  // A figure too long for one grid cell (the branch with its base, the test tally) takes two.
  // The elapsed figure counts on the page's one clock; an ended run's stops at its end.
  const end = run.status === 'running' ? null : (run.ended || run.last);
  const elapsed = { id: 'elapsed', 'data-tick-from': String(run.started || ''), 'data-tick-to': end ? String(end) : null, text: span((end || Date.now()) - run.started) };
  $('run-facts').replaceChildren(...facts.map(([k, v, tip]) => el('div', { title: tip || null, class: v && v.length > 18 ? 'is-wide' : null }, el('dt', { text: k }), el('dd', k === 'Elapsed' ? elapsed : { text: v }))));
  const w = run.why;
  $('run-why').replaceChildren(...(w ? [icon(w.basis === 'inferred' ? 'question' : 'info'), `Status ${sourceOf(w)}: ${w.note}${/[.!?]$/.test(w.note || '') ? '' : '.'}`] : []));
  $('rail').replaceChildren(...run.phases.map((p) => {
    const own = run.agents.filter((a) => p.agents.includes(a.id));
    const meta = own.length ? `${own.map((a) => a.label).join(', ')} · ${span((p.state === 'active' ? Date.now() : p.end) - p.start)}` : '';
    const glyph = { done: 'check', active: 'circle-notch', stopped: 'stop', pending: 'circle' }[p.state] || 'circle';
    const dot = el('span', { class: 'step-dot' }, icon(glyph, p.state === 'done' ? 'ph-fill' : 'ph'));
    if (p.state === 'active') dot.firstChild.classList.add('spin');
    const title = p.start
      ? el('button', { type: 'button', class: 'step-title as-link', title: 'Show this phase on the timeline', onclick: () => go('timeline', { run: run.id, params: { at: String(p.start) } }), text: p.title })
      : el('p', { class: 'step-title', text: p.title });
    return el('li', { class: `step is-${p.state}`, 'aria-current': p.state === 'active' ? 'step' : null },
      dot, title, el('p', { class: 'step-detail', text: p.detail || '' }), el('p', { class: 'step-meta', text: meta }));
  }));
}

const KIND_ICON = { say: 'chat-teardrop-text', tool: 'terminal-window', read: 'magnifying-glass', edit: 'pencil-simple-line', test: 'flask', commit: 'git-commit', error: 'warning-octagon' };
const STATUS_ICON = { ok: 'check', error: 'x', pending: 'dots-three' };
/** A feed event that is a failure Investigate can open: an error, a failed call, a failing test or commit. */
const failed = (e) => (e.kind === 'error' && e.of) || (e.kind !== 'error' && (e.status === 'error' || e.outcome === 'failed'));
const statusTip = (e) => {
  if (e.status === 'pending') return 'No result yet';
  const out = e.outcome && e.outcome !== 'ok' ? `, ${e.outcome}` : '';
  return `${e.status === 'ok' ? 'Came back ok' : 'Came back as an error'}${out}${e.ms !== null && e.ms !== undefined ? `, after ${span(e.ms)}` : ''}`;
};

function drawActivity(run) {
  const tabs = $('agent-tabs');
  const feed = $('feed');
  if (!run) {
    tabs.replaceChildren();
    feed.replaceChildren();
    $('activity-count').textContent = '';
    $('feed-empty').hidden = false;
    drawAgent(null);
    return;
  }
  const running = run.agents.find((a) => a.status === 'running');
  const agent = run.agents.find((a) => a.id === ui.agent) || running || run.agents[run.agents.length - 1] || null;
  tabs.replaceChildren(...run.agents.map((a) => el('button', {
    class: 'agent-tab', role: 'tab', type: 'button', 'aria-selected': String(a === agent),
    title: `${a.label}: ${a.status}${a.quiet ? ', quiet for over five minutes' : ''}`,
    onclick: () => {
      ui.agent = a.id;
      writeHash(true);
      draw();
    },
  }, a.status === 'running' ? el('span', { class: `live${a.quiet ? ' is-quiet' : ''}` }) : icon(a.status === 'done' ? 'check' : 'stop'), a.label)));
  const done = run.agents.filter((a) => a.status === 'done').length;
  const going = run.agents.filter((a) => a.status === 'running').length;
  $('activity-count').textContent = `${run.agents.length} ${run.agents.length === 1 ? 'agent' : 'agents'} · ${done} done${going ? ` · ${going} running` : ''}`;
  const items = (agent?.feed || []).slice().reverse();
  const key = `${agent?.id}:${items.length}:${items[0]?.t}:${items[0]?.text}:${items.map((e) => e.status || '').join('')}`;
  if (key !== ui.feedKey) {
    // New means not shown at the last redraw of this same agent; a first draw flashes nothing.
    const seen = ui.feedAgent === agent?.id ? ui.feedSeen : null;
    ui.feedKey = key;
    ui.feedAgent = agent?.id;
    ui.feedSeen = new Set(items.map((e) => e.id));
    const src = (e) => (run.session && e.use ? `/api/image?${new URLSearchParams({ session: run.session, run: run.id, agent: agent.id, use: e.use })}` : null);
    feed.replaceChildren(...items.map((e) => shots.wire(el('li', { class: `ev is-${e.kind}${e.status ? ` st-${e.status}` : ''}${e.outcome ? ` oc-${e.outcome}` : ''}${seen && !seen.has(e.id) ? ' is-new' : ''}` },
      el('span', { class: 'ev-icon' }, icon(KIND_ICON[e.kind] || 'dot')),
      el('div', { class: 'ev-text' }, e.tool && e.kind !== 'say' ? el('span', { class: 'ev-tool', text: e.tool }) : null, e.text),
      el('span', { class: 'ev-side' },
        e.status ? el('span', { class: `ev-status is-${e.status}`, title: statusTip(e) }, icon(STATUS_ICON[e.status] || 'dot'), e.ms !== null && e.ms !== undefined ? el('span', { text: span(e.ms) }) : null) : null,
        el('time', { class: 'ev-time', text: clock(e.t), title: `${when(e.t)}${e.line ? ` · transcript line ${e.line}` : ''}` }),
        failed(e) ? el('button', {
          type: 'button', class: 'link-btn', title: 'Open this failure in Investigate',
          onclick: () => go('investigate', { run: ui.state?.focus || ui.run, params: { event: e.of || e.id } }),
        }, icon('magnifying-glass-plus'), 'Investigate') : null)), e, src(e))));
  }
  $('feed-empty').hidden = items.length > 0;
  $('feed-empty').textContent = agent && !agent.stats ? 'This agent\'s actions are read when its run is chosen.' : 'Nothing yet. The agent\'s actions appear here as it works.';
  drawAgent(agent);
}

function drawAgent(a) {
  $('agent-name').textContent = a ? `${a.label} · ${a.status}${a.status === 'running' ? `, active ${ago(a.last)}` : ''}` : '';
  $('agent-name').title = a ? `${whyText(a.why)}${a.model ? ` Model: ${a.model}.` : ''}` : '';
  const st = a?.stats;
  const stat = (label, v, bad, tip) => el('div', { class: `stat${bad ? ' is-bad' : ''}`, title: tip || null }, el('b', { text: v }), el('span', { text: label }));
  $('agent-stats').replaceChildren(...(st ? [
    stat('tool calls', num(st.tools), false, `${num(st.toolsOk)} came back ok, ${num(st.toolsFailed)} as errors, ${num(st.toolsOpen)} still open`),
    stat('test runs', st.tests ? `${num(st.testsPassed)}/${num(st.tests)}` : '0', st.testsFailed > 0, `${num(st.tests)} test commands: ${num(st.testsPassed)} passed, ${num(st.testsFailed)} failed, ${num(st.testsUnknown)} with output no adapter could read`),
    stat('commits', st.commits ? `${num(st.commitsConfirmed)}/${num(st.commits)}` : '0', st.commitsFailed > 0, `${num(st.commits)} tried, ${num(st.commitsConfirmed)} confirmed by git's summary line, ${num(st.commitsFailed)} failed or had nothing to commit`),
    stat('errors', num(st.errors), st.errors > 0, 'Tool results marked as errors'),
    stat('out tokens', tokens(st.outTokens), false, 'Output tokens only, each reply counted once, summed from the transcript'),
    stat('log', `${(st.bytes / 1048576).toFixed(1)} MB`, false, `The transcript's size; ${num(st.events)} events read`),
  ] : []));
  const by = st ? Object.entries(st.byTool).sort((x, y) => y[1] - x[1]).slice(0, 7) : [];
  const max = by[0]?.[1] || 1;
  $('agent-tools').replaceChildren(...by.map(([k, v]) => el('div', { class: 'tool-row' },
    el('span', { text: k }), el('span', { class: 'bar' }, el('span', { width: `${Math.round((v / max) * 100)}%` })), el('b', { text: num(v) }))));
  const r = a?.result;
  const lines = [];
  if (r?.summary) lines.push(el('p', { text: r.summary }));
  if (r?.commits?.length) lines.push(el('p', {}, el('b', { text: `${r.commits.length} commits. ` }), r.commits[0]));
  if (r?.findings !== undefined) lines.push(el('p', { text: `${r.findings} findings: ${Object.entries(r.severity || {}).map(([k, v]) => `${v} ${k}`).join(', ') || 'none'}` }));
  if (r?.risks !== undefined) lines.push(el('p', { text: `${r.risks} risks named for the builder.` }));
  if (r?.problems !== undefined) lines.push(el('p', { text: `${r.problems} problems reported${r.unverified ? `, ${r.unverified} things unverified` : ''}.` }));
  if (r?.tests) lines.push(el('p', { text: `Tests it reported: ${r.tests.passed} passed, ${r.tests.failed} failed${r.tests.other ? `, ${r.tests.other} other` : ''}.` }));
  if (r?.npmTest) lines.push(el('p', { text: `npm test: ${r.npmTest}` }));
  if (r?.uiCheck) lines.push(el('p', { text: `ui-check: ${r.uiCheck}` }));
  $('agent-result').replaceChildren(...lines);
}

function commitRows(list, emptyText) {
  if (!list?.length) return [el('li', { class: 'empty', text: emptyText })];
  return list.map((c) => el('li', {}, el('code', { text: c.hash }), el('span', {}, c.subject, el('time', { text: when(c.at) }))));
}

function drawBranch(s, run) {
  $('branch-name').textContent = run?.branch || s.git?.head || '';
  $('branch-commits').replaceChildren(...commitRows(s.git?.branch, run?.branch ? 'No commits on the branch yet.' : 'This run names no branch.'));
  $('trunk-label').textContent = s.git?.trunkRef || 'main';
  $('main-commits').replaceChildren(...commitRows(s.git?.main?.slice(0, 6), 'No repository found for this project.'));
}

function drawTests(s) {
  $('ports').replaceChildren(...(s.ports || []).map((p) => el('span', { class: 'port', title: `pid ${p.pid}`, text: `:${p.port}` })));
  const note = $('logs-why');
  note.textContent = s.logsUnattributed ? 'Not tied to this run: it names no scratch folder, so these are the newest Claude scratchpad\'s logs.' : '';
  note.title = whyText(s.logsWhy);
  const logs = s.logs || [];
  if (!logs.length) {
    $('logs').replaceChildren(el('li', { class: 'empty', text: s.logsUnattributed ? 'No test logs found.' : 'No test logs in the run\'s scratch folder yet.' }));
    return;
  }
  $('logs').replaceChildren(...logs.map((l) => {
    const bad = l.verdict === 'failed' || l.fails.length > 0;
    return el('li', {},
      el('div', { class: 'log-name' }, el('span', { text: l.name }), el('time', { text: ago(l.mtime) })),
      el('span', { class: `tally${l.tally ? (bad ? ' is-bad' : '') : ' is-none'}`, text: l.tally || (l.section ? `running: ${l.section}` : 'no tally yet'), title: l.outcome ? `Read as ${l.outcome.format} output${l.partial ? ', from the last 32 KB' : ''}` : 'No adapter recognised this log yet' }),
      ...l.fails.map((f) => el('p', { class: 'fail', text: f, title: f })));
  }));
}

function drawRuns(s) {
  $('runs-count').textContent = s.total > s.runs.length - (s.older ? 1 : 0) ? `the ${s.runs.length - (s.older ? 1 : 0)} newest of ${s.total}` : `${s.runs.length} shown`;
  $('runs').replaceChildren(...s.runs.map((r) => el('tr', {
    'aria-current': String(r.id === s.focus),
    tabindex: '0',
    class: r.id === s.older ? 'is-older' : null,
    title: r.id === s.current ? 'The live run' : r.id === s.older ? 'An older run, opened from the archive' : 'Show this run',
    onclick: () => choose(r.id === s.current ? null : r.id),
    onkeydown: (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        choose(r.id === s.current ? null : r.id);
      }
    },
  },
  el('td', {}, el('span', { class: 'run-title', text: r.title }), el('span', { class: 'run-ident', text: identityLine(r.agents.map((a) => a.label), r.id), title: 'The run\'s agents, in the order they started' }), el('span', { class: 'run-id', text: r.id })),
  el('td', { class: 'mono', text: r.name || '-' }),
  el('td', {}, el('span', { class: `status-pill is-${r.status}${r.why?.basis === 'inferred' ? ' is-inferred' : ''}`, text: r.status, title: whyText(r.why) })),
  el('td', { class: 'mono', text: when(r.started) }),
  el('td', r.status === 'running' ? { class: 'num', 'data-tick-from': String(r.started), text: span(Date.now() - r.started) } : { class: 'num', text: span((r.ended || r.last) - r.started) }),
  el('td', { class: 'num', text: String(r.agents.length) }),
  el('td', { class: 'num', text: r.totals?.tokens === null || r.totals?.tokens === undefined ? '-' : tokens(r.totals.tokens), title: r.totals?.tokensKind === 'output' ? 'Output tokens' : 'Total tokens' }))));
}

function choose(runId) {
  go('live', { run: runId });
}

/** Pins the page to a project: chosen in the menu, by Switch, a notice or a run opened from Sessions. */
function pin(slug) {
  if (!slug || !SLUG.test(slug)) return;
  ui.follow = false;
  ui.followed = null;
  ui.project = slug;
  store.set('project', slug);
  board.seen(slug);
  ui.feedKey = '';
}

$('project').addEventListener('change', (e) => {
  const value = e.target.value;
  if (value === FOLLOW) {
    ui.follow = true;
    ui.followed = ui.state?.project?.slug || null;
    store.set('project', FOLLOW);
    ui.feedKey = '';
  } else pin(value);
  go(ui.view, { run: null });
});
$('open-archive').addEventListener('click', () => go('archive'));

/* ---------- views ---------- */

/** Opens a run in the Live view of its own project, which may not be the project chosen now. */
function openRun(slug, run) {
  if (slug && slug !== asked()) pin(slug);
  go('live', { run });
}

const ctx = {
  ui,
  go,
  poll: () => poll(),
  state: () => ui.state,
  openRun,
  pin: (slug) => {
    pin(slug);
    go('live', { run: null });
  },
  setProject: pin,
  // A board card's run: shown in the detail, or the live run followed again when it is the live one.
  choose: (id) => choose(id === ui.state?.current ? null : id),
};
// A tool call's image opens inline in its row, here and in Sessions.
const shots = createShots();
ctx.shots = shots;
const board = createBoard(ctx);
const notices = createNotices(ctx);
const reviews = createReviewsView(ctx);
// A session's card in Sessions says when that session's review waits on the person here.
ctx.reviewsWaiting = (session) => reviews.waitingFor(session);
// The run's agents by phase, each opening on its prompt and result, and the run's script.
const workflow = createWorkflowView({
  project: () => ui.state?.project?.slug || asked(),
  shots,
  onAgent: (id) => {
    ui.agent = id;
    writeHash(true);
    draw();
    $('activity-title').scrollIntoView?.({ block: 'start', behavior: 'smooth' });
  },
});
$('wf-script-btn').addEventListener('click', () => workflow.toggleScript());
const views = {
  live,
  sessions: createSessionsView(ctx),
  reviews,
  usage: createUsageView(ctx),
  promises: createPromisesView(ctx),
  insights: createInsightsView(ctx),
  archive: createArchiveView(ctx),
  investigate: createInvestigateView(ctx),
  timeline: createTimelineView(ctx),
  tests: createTestsView(ctx),
  files: createFilesView(ctx),
  compare: createCompareView(ctx),
  profile: createProfileView(ctx),
  handoff: createHandoffView(ctx),
};

function showView() {
  for (const [name, v] of Object.entries(views)) {
    const panel = $(v.panel);
    const on = name === ui.view;
    panel.hidden = !on;
    if (on) v.show?.(ui.params);
    else v.hide?.();
  }
  for (const b of document.querySelectorAll('#views [data-view]')) b.setAttribute('aria-current', b.dataset.view === ui.view ? 'page' : 'false');
  // The view's name on the page, so the stylesheet can widen the column for one view.
  document.documentElement.dataset.view = ui.view;
  if (ui.state) draw();
}

for (const b of document.querySelectorAll('#views [data-view]')) {
  b.addEventListener('click', () => go(b.dataset.view, { run: ui.run }));
}
window.addEventListener('hashchange', () => {
  const before = `${ui.run}|${asked()}|${ui.follow}`;
  readHash();
  showView();
  if (before !== `${ui.run}|${asked()}|${ui.follow}`) poll();
});

/* ---------- the name and its line ---------- */

/**
 * Sets the line under the name to the name's measured width, so the two sit flush at both edges
 * whatever the fonts render at; the line's words and arrowheads spread evenly across it. A line
 * wider than the name at its natural size is made smaller to fit. Run again once the web fonts
 * have loaded, since they change both widths.
 */
function fitBrand() {
  const name = document.querySelector('.brand h1');
  const line = $('brand-sub');
  if (!name || !line) return;
  line.style.width = '';
  line.style.fontSize = '';
  const want = name.getBoundingClientRect().width;
  const have = line.getBoundingClientRect().width;
  if (!want || !have) return;
  if (have > want) line.style.fontSize = `${parseFloat(getComputedStyle(line).fontSize) * (want / have)}px`;
  line.style.width = `${want}px`;
}
fitBrand();
document.fonts?.ready.then(fitBrand);

/** The masthead's height, so a section scrolled to stops below it rather than under it. */
function mastheadHeight() {
  const h = document.querySelector('.masthead')?.getBoundingClientRect().height || 0;
  document.documentElement.style.setProperty('--masthead-h', `${Math.round(h)}px`);
}
mastheadHeight();
window.addEventListener('resize', mastheadHeight);
document.fonts?.ready.then(mastheadHeight);

/**
 * Marks the masthead as two tiers when its parts no longer fit one row: the buttons then stay
 * on the top row and the meters take a full-width row beneath. The test is made on the one-row
 * layout, with the mark taken off and the layout read before the next paint, so the mark's own
 * layout never decides whether it stays. A ResizeObserver sees the row change when a pill
 * appears or the window narrows.
 */
function markMastheadWrap() {
  const row = document.querySelector('.top-inner');
  const brand = row?.querySelector('.brand');
  if (!brand) return;
  row.classList.remove('is-wrapped');
  const b = brand.getBoundingClientRect();
  const mid = b.top + b.height / 2;
  const wrapped = ['.top-right', '.top-actions'].some((sel) => {
    const el = row.querySelector(sel);
    return el && el.getBoundingClientRect().top > mid;
  });
  row.classList.toggle('is-wrapped', wrapped);
  mastheadHeight();
}
markMastheadWrap();
// Each part is watched as well as the row: once the row is two tiers, a pill that goes away or a
// shorter project name leaves the row's height as it was, so only the part's own size shows it.
if (window.ResizeObserver) {
  const watchMast = new ResizeObserver(markMastheadWrap);
  const mast = document.querySelector('.top-inner');
  [mast, ...mast.children].forEach((part) => watchMast.observe(part));
}
document.fonts?.ready.then(markMastheadWrap);

readHash();
showView();
poll().then(schedule);

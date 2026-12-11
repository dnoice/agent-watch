/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch Notices (digiSpace Edition - v1.2)
 *     - File Name: notices.js
 *     - Relative Path: web/notices.js
 *     - Artifact Type: javascript
 *     - Version: 1.2.0
 *     - Date: 12/09/2026
 *     - Update: Wednesday, December 9, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.2.0 (12/09/2026) [dendogg + Anthropic - Claude Opus 5.5] — Usage
 *       notices (the week passing 50, 75, 90 and 100 %, the five-hour limit
 *       reached) in a group of their own that opens the Usage view; a
 *       notice's line joins only the parts it has, so one with no run reads
 *       no "null"; a choice of kinds saved before a group existed turns the
 *       new group on (notices.groupsKnown).
 *     - 1.1.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — A
 *       project kept private (private.json in the state folder) raises no
 *       notice in the bell or on the desktop unless it is the project
 *       chosen; a notice's project is pinned through the page, so it stays
 *       chosen.
 *     - 1.0.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — First
 *       version, for the audit's watchpoint stage (R07): the service's
 *       notices behind a bell in the header, unread ones counted, each one
 *       a link to its evidence, and desktop notices only when asked for.
 *
 * ✒ Description:
 *     The page's side of the watchpoints: the notices the service raised
 *     for every project, newest first, under a bell that counts the unread.
 *     Choosing a notice opens its run, and its failure in Investigate. A
 *     project kept private shows none unless it is the one chosen.
 *
 * ✒ Key Features:
 *     - Unread counted against the last time the list was marked read,
 *       kept in this browser
 *     - Kinds shown chosen in the panel: run finished or ended, errors,
 *       failing tests, quiet agents, usage thresholds
 *     - Desktop notices only after the button asks the browser and it says
 *       yes; then new notices are checked every 15 s even while the tab is
 *       hidden, and clicking one brings the page to it
 *     - A notice says how it was known: observed, or inferred from
 *       inactivity
 *
 * ✒ Other Important Information:
 *     - Dependencies: core.js; the server's /api/notices
 *     - Compatible platforms: current evergreen browsers; desktop notices
 *       need the browser's permission
 * ----------------------------------------------------------------------------
 */

import { $, el, fill, icon, when, ago, store, api } from './core.js';

const KIND = {
  'run-finished': { icon: 'flag-checkered', label: 'Run finished', group: 'finished' },
  'run-ended': { icon: 'stop-circle', label: 'Run ended', group: 'finished' },
  error: { icon: 'warning-octagon', label: 'Error', group: 'errors' },
  'test-failed': { icon: 'flask', label: 'Tests failed', group: 'tests' },
  quiet: { icon: 'hourglass-medium', label: 'Quiet agent', group: 'quiet' },
  usage: { icon: 'chart-donut', label: 'Usage', group: 'usage' },
};
const GROUPS = [['finished', 'Runs finishing'], ['errors', 'Errors'], ['tests', 'Failing tests'], ['quiet', 'Quiet agents'], ['usage', 'Usage thresholds']];

/** The kinds chosen: a choice saved before a group existed keeps it on, since it was never turned off. */
function chosenGroups() {
  const saved = JSON.parse(store.get('notices.groups') || 'null');
  if (!saved) return new Set(GROUPS.map((g) => g[0]));
  // Choices saved before 1.18.0 knew the first four groups only.
  const known = new Set(JSON.parse(store.get('notices.groupsKnown') || 'null') || ['finished', 'errors', 'tests', 'quiet']);
  const out = new Set(saved);
  for (const [g] of GROUPS) if (!known.has(g)) out.add(g);
  return out;
}
/** A notice's line: its project, its run and how long ago, leaving out what it does not have. */
export const metaOf = (n, agoText) => [n.projectName || n.project, n.runTitle, agoText].filter(Boolean).join(' · ');

export function createNotices(ctx) {
  let list = [];
  let latestSeen = Number(store.get('notices.read')) || 0;
  let lastFetched = 0;
  let open = false;
  let hiddenTimer = null;
  const groups = chosenGroups();
  const shownKind = (n) => groups.has(KIND[n.kind]?.group || 'errors');
  const notify = () => store.get('notices.desktop') === 'on' && typeof Notification !== 'undefined' && Notification.permission === 'granted';
  // A private project's notices stay out unless it is the project chosen.
  const visible = (n) => {
    const s = ctx.state();
    return !n.project || !(s?.private || []).includes(n.project) || n.project === s?.project?.slug;
  };
  const shown = (n) => shownKind(n) && visible(n);

  function unread() {
    return list.filter((n) => n.at > latestSeen && shown(n));
  }

  function drawBell() {
    const n = unread().length;
    const b = $('bell-count');
    b.textContent = n ? String(n > 99 ? '99+' : n) : '';
    b.hidden = !n;
    $('bell').title = n ? `${n} unread notices` : 'Notices';
    $('bell').classList.toggle('has-unread', n > 0);
  }

  function goTo(n) {
    open = false;
    $('notices').hidden = true;
    $('bell').setAttribute('aria-expanded', 'false');
    if (n.kind === 'usage') return ctx.go('usage', { run: ctx.ui?.run || null });
    if (n.project && n.project !== ctx.state()?.project?.slug) ctx.setProject(n.project);
    if ((n.kind === 'error' || n.kind === 'test-failed') && n.event) ctx.go('investigate', { run: n.run, params: { event: n.event } });
    else ctx.go('live', { run: n.run, agent: n.agent || null });
  }

  function drawPanel() {
    const items = list.filter(shown);
    fill($('notices-list'), items.length ? items.map((n) => el('li', {},
      el('button', { type: 'button', class: `notice${n.at > latestSeen ? ' is-unread' : ''} n-${n.kind}`, onclick: () => goTo(n) },
        el('span', { class: 'notice-icon' }, icon(KIND[n.kind]?.icon || 'bell')),
        el('span', { class: 'notice-body' },
          el('span', { class: 'notice-text', text: n.text }),
          el('span', { class: 'notice-meta', text: `${metaOf(n, ago(n.at))}${n.basis === 'inferred' ? ' · inferred' : ''}`, title: `${when(n.at)}. Known from the ${n.evidence || 'service'}.` }))))) : [el('li', { class: 'empty', text: list.length ? 'No notices of the kinds chosen.' : 'Nothing yet. Notices appear when a run finishes, a call fails, tests fail, an agent goes quiet or the weekly usage passes a threshold.' })]);
    fill($('notices-kinds'), GROUPS.map(([g, label]) => el('label', { class: 'check' },
      el('input', { type: 'checkbox', checked: groups.has(g), onchange: (e) => {
        if (e.target.checked) groups.add(g);
        else groups.delete(g);
        store.set('notices.groups', JSON.stringify([...groups]));
        store.set('notices.groupsKnown', JSON.stringify(GROUPS.map((x) => x[0])));
        drawPanel();
        drawBell();
      } }), label)));
    const d = $('notices-desktop');
    if (typeof Notification === 'undefined') {
      d.disabled = true;
      d.textContent = 'Desktop notices: not in this browser';
    } else {
      d.disabled = Notification.permission === 'denied';
      d.textContent = Notification.permission === 'denied' ? 'Desktop notices: blocked in the browser' : notify() ? 'Desktop notices: on' : 'Desktop notices: off';
      d.setAttribute('aria-pressed', String(notify()));
    }
  }

  async function fetchNotices() {
    const body = await api('notices', '/api/notices', { limit: 100 });
    if (!body) return;
    const fresh = body.notices.filter((n) => n.at > lastFetched);
    const first = !lastFetched;
    list = body.notices;
    lastFetched = Math.max(lastFetched, ...list.map((n) => n.at), 1);
    if (!first && notify()) {
      for (const n of fresh.filter(shown).slice(0, 5)) {
        try {
          const note = new Notification(`Agent Watch · ${KIND[n.kind]?.label || 'Notice'}`, { body: `${n.text}\n${metaOf(n, null)}`, tag: n.id });
          note.onclick = () => {
            window.focus();
            goTo(n);
            note.close();
          };
        } catch { /* the browser refused */ }
      }
    }
    $('notices-off').hidden = body.watching !== false;
    drawBell();
    if (open) drawPanel();
  }

  $('bell').addEventListener('click', () => {
    open = !open;
    $('notices').hidden = !open;
    $('bell').setAttribute('aria-expanded', String(open));
    if (open) {
      drawPanel();
      fetchNotices();
    }
  });
  $('notices-read').addEventListener('click', () => {
    latestSeen = Date.now();
    store.set('notices.read', String(latestSeen));
    drawPanel();
    drawBell();
  });
  $('notices-desktop').addEventListener('click', async () => {
    if (typeof Notification === 'undefined') return;
    if (notify()) store.set('notices.desktop', 'off');
    else {
      const p = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission();
      store.set('notices.desktop', p === 'granted' ? 'on' : 'off');
    }
    drawPanel();
    watchHidden();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) $('bell').click();
  });

  /** While the tab is hidden, check every 15 s, but only for desktop notices the person asked for. */
  function watchHidden() {
    clearInterval(hiddenTimer);
    hiddenTimer = null;
    if (document.hidden && notify()) hiddenTimer = setInterval(fetchNotices, 15000);
  }
  document.addEventListener('visibilitychange', watchHidden);

  return {
    /** Called with each state: fetches when the service has something newer. */
    onState(s) {
      if (s.latestNotice && s.latestNotice > lastFetched) fetchNotices();
      else if (!lastFetched) fetchNotices();
      drawBell();
    },
    /** How many unread notices a project has. */
    unreadFor(slug) {
      return unread().filter((n) => n.project === slug).length;
    },
  };
}

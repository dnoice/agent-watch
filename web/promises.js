/**
 * ✒ Metadata
 *     - Title: Agent Watch Promises View (digiSpace Edition - v1.0)
 *     - File Name: promises.js
 *     - Relative Path: web/promises.js
 *     - Artifact Type: javascript
 *     - Version: 1.0.0
 *     - Date: 12/15/2026
 *     - Update: Tuesday, December 15, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.0.0 (12/15/2026) — First version: the Promises tab.
 *
 * ✒ Description:
 *     The Promises tab: every closing sentence in which a Claude session promised an
 *     action, as a Stop hook flagged it, newest first, with what the hook decided and a
 *     verdict to set on each: kept, broken or a false alarm. A verdict saves at once.
 *
 * ✒ Key Features:
 *     - Counts over the whole catalog: unsorted, kept, broken and false alarms
 *     - Filters by the hook's verdict and by verdict; Unsorted is the default
 *     - Three verdict buttons a row, the one set pressed; pressing it again clears it
 *     - The hook's hint and the session under each sentence, the time as MM/DD/YYYY
 *
 * ✒ Usage Instructions:
 *     import { createPromisesView } from './promises.js';
 *     const view = createPromisesView(ctx);
 *
 *     Examples:
 *         views.promises = createPromisesView(ctx);
 *
 * ✒ Other Important Information:
 *     - Dependencies: core.js; GET /api/promises and POST /api/promises/verdict
 *     - Compatible platforms: current Edge, Chrome and Firefox
 */
import { $, el, fill, num, when, empty } from './core.js';

const WHY = {
  promise: 'Promise', 'background-wait': 'Waited on work', 'user-gated': 'Handed to you',
  'event-gated': 'Tied to an event', 'legit-end': 'Offer or question', 'no-action': 'No action',
};
const VERDICT = [['kept', 'Kept', 'is-ok'], ['broken', 'Broken', 'is-bad'], ['false-alarm', 'False alarm', 'is-warn']];

export function createPromisesView() {
  const v = { why: '', verdict: 'unsorted', token: '', busy: false };

  async function getJson(pathname) {
    const r = await fetch(pathname, { cache: 'no-store' });
    if (!r.ok) throw new Error(`The service answered ${r.status}.`);
    return r.json();
  }

  async function post(body, retry = true) {
    const r = await fetch('/api/promises/verdict', {
      method: 'POST', cache: 'no-store',
      headers: { 'Content-Type': 'application/json', 'X-Agent-Watch-Write': v.token || '' },
      body: JSON.stringify(body),
    });
    let out;
    try {
      out = await r.json();
    } catch {
      out = { ok: false, error: `The service answered ${r.status}.` };
    }
    if (r.status === 403 && out.code === 'token' && retry) {
      await load();
      return post(body, false);
    }
    if (!r.ok || !out.ok) throw new Error(out.error || `The service answered ${r.status}.`);
    return out.item;
  }

  function filters(counts) {
    const whySel = el('select', { id: 'pr-why', 'aria-label': 'The hook\'s verdict' },
      el('option', { value: '', text: `Every kind (${num(counts.total)})` }),
      ...Object.entries(WHY).map(([k, label]) => el('option', { value: k, text: `${label} (${num(counts.byWhy[k] || 0)})`, selected: v.why === k })));
    const verdictSel = el('select', { id: 'pr-verdict', 'aria-label': 'Verdict' },
      el('option', { value: 'unsorted', text: `Unsorted (${num(counts.unsorted)})`, selected: v.verdict === 'unsorted' }),
      ...VERDICT.map(([k, label]) => el('option', { value: k, text: `${label} (${num(counts[k])})`, selected: v.verdict === k })),
      el('option', { value: '', text: 'Every verdict', selected: v.verdict === '' }));
    whySel.addEventListener('change', () => { v.why = whySel.value; load(); });
    verdictSel.addEventListener('change', () => { v.verdict = verdictSel.value; load(); });
    return el('div', { class: 'pr-filters' },
      el('label', { class: 'select-field is-compact' }, el('span', { text: 'Kind' }), whySel),
      el('label', { class: 'select-field is-compact' }, el('span', { text: 'Verdict' }), verdictSel));
  }

  function row(it) {
    const tr = el('tr', { class: 'is-plain', 'data-id': it.id });
    const buttons = VERDICT.map(([k, label, cls]) => {
      const b = el('button', { type: 'button', class: `btn pr-verdict ${cls}`, 'aria-pressed': String(it.verdict === k), text: label });
      b.addEventListener('click', async () => {
        if (v.busy) return;
        v.busy = true;
        const next = it.verdict === k ? 'clear' : k;
        try {
          const got = await post({ id: it.id, verdict: next });
          fill(tr, ...cells(got, buttonsFor(got)));
          it.verdict = got.verdict;
        } catch (err) {
          $('pr-status').textContent = err.message;
        } finally {
          v.busy = false;
        }
      });
      return b;
    });
    function buttonsFor(got) {
      buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(got.verdict === VERDICT[i][0])));
      return buttons;
    }
    fill(tr, ...cells(it, buttons));
    return tr;
  }

  function cells(it, buttons) {
    const t = Date.parse(it.ts);
    return [
      el('td', { class: 'pr-when', text: when(t) }),
      el('td', {}, el('span', { class: `badge ${it.decision === 'block' ? 'is-warn' : ''}`, text: WHY[it.why] || it.why }),
        el('div', { class: 'muted pr-decision', text: it.decision === 'block' ? 'held open' : 'allowed' })),
      el('td', { class: 'pr-sentence' }, el('p', { text: it.sentence }),
        it.hint ? el('p', { class: 'muted', text: it.hint }) : null,
        it.session ? el('p', { class: 'muted pr-session', text: `Session ${it.session.slice(0, 8)}` }) : null),
      el('td', { class: 'pr-actions' }, el('div', { class: 'pr-buttons', role: 'group', 'aria-label': 'Verdict' }, ...buttons)),
    ];
  }

  async function load() {
    let d;
    try {
      d = await getJson(`/api/promises?${new URLSearchParams({ why: v.why, verdict: v.verdict, limit: 300 })}`);
    } catch (err) {
      fill($('pr-body'), empty(err.message));
      return;
    }
    v.token = d.token || '';
    if (!d.available) {
      $('pr-count').textContent = '';
      fill($('pr-body'), el('div', { class: 'callout is-warn' },
        el('span', {}, 'No promise catalog yet. A producer writes ', el('code', { text: 'catalog.json' }),
          ' to this service\'s state folder, under ', el('code', { text: 'promises' }), '; the README describes its shape.')));
      return;
    }
    const c = d.counts;
    $('pr-count').textContent = `${num(c.total)} promises · ${num(c.unsorted)} unsorted · ${num(c.kept)} kept · ${num(c.broken)} broken · ${num(c['false-alarm'])} false alarms`;
    const rows = d.items.map(row);
    fill($('pr-body'),
      el('p', { class: 'hint', text: 'Each closing sentence in which a session promised an action, as its Stop hook flagged it. Set a verdict as you check it: it saves at once, and pressing it again clears it.' }),
      filters(c),
      el('p', { class: 'muted', id: 'pr-status', role: 'status', text: d.matched > d.items.length ? `Showing the newest ${num(d.items.length)} of ${num(d.matched)}.` : `${num(d.matched)} shown.` }),
      rows.length ? el('div', { class: 'table-wrap' }, el('table', { class: 'pr-table' },
        el('thead', {}, el('tr', {}, el('th', { scope: 'col', text: 'When' }), el('th', { scope: 'col', text: 'Hook' }), el('th', { scope: 'col', text: 'Promise' }), el('th', { scope: 'col', text: 'Verdict' }))),
        el('tbody', {}, ...rows))) : empty('Nothing matches these filters.'));
  }

  return { panel: 'view-promises', show: load, onState() { /* fetched when the view opens */ } };
}

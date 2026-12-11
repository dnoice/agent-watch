/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch Agents Card (digiSpace Edition - v1.1)
 *     - File Name: workflow.js
 *     - Relative Path: web/workflow.js
 *     - Artifact Type: javascript
 *     - Version: 1.1.0
 *     - Date: 11/19/2026
 *     - Update: Thursday, November 19, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.1.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — Context
 *       and Used side by side: on each row (Used's split on hover and in the
 *       opened row), each phase's Used, and both totals in the head.
 *     - 1.0.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — First
 *       version: the run's agents by phase with model, tokens and time, each
 *       opening on its prompt and result, and the run's script.
 *
 * ✒ Description:
 *     The Live view's Agents card: a workflow run's agents grouped by phase in
 *     the script's order, each with its status, model, tokens and time, and
 *     the run's agents done, time and tokens in the card's head. A row opens
 *     on the prompt the agent was given and its result, and the head's Script
 *     button shows the run's orchestration script; both are fetched only when
 *     opened.
 *
 * ✒ Key Features:
 *     - Phases in the script's order, those not started too, each with its
 *       agents done of all
 *     - Each agent: done, running (its time ticking), failed or stopped; its
 *       model's short name; its Context, as Claude Code counts it, and its
 *       Used, with the split on hover; its time
 *     - Each phase's Used, and the run's Context and Used in the head
 *     - A row opens on its prompt in full, preformatted and wrapped, with a
 *       Copy button, the user request the harness relayed, and its result:
 *       structured output as indented JSON, or its final text
 *     - An agent without a result shows what it said last
 *     - The images its tool calls involve, each opening inline
 *     - Show its actions in Activity, one click from its row
 *     - Opened rows stay open as the page polls; a row is fetched again only
 *       when its agent's status changes
 *     - The Script button loads the run's script once per run
 *
 * ✒ Usage Instructions:
 *     const wf = createWorkflowView({ project: () => slug, shots, onAgent });
 *     wf.draw(run, state);   // after each poll
 *
 * ✒ Examples:
 *     wf.draw(null, state)   // hides the card when the project has no run
 *
 * ✒ Other Important Information:
 *     - Dependencies: core.js, workflow-model.js, shots.js; index.html's
 *       wf-card; the service's /api/workflow/agent, /api/workflow/script and
 *       /api/image
 *     - Compatible platforms: current evergreen browsers
 * ----------------------------------------------------------------------------
 */

import { $, el, fill, icon, span, tokens, num, clock, when, api } from './core.js';
import { detailOf } from './workflow-model.js';

const MARK = {
  done: ['check', 'is-ok', 'done'],
  running: ['circle-notch', 'is-ok', 'running'],
  failed: ['x', 'is-error', 'failed'],
  stopped: ['stop', '', 'stopped with its run'],
};

/** A Copy button for a block of text. */
function copyButton(text, what) {
  const b = el('button', { type: 'button', class: 'btn', title: `Copy ${what} to the clipboard` }, icon('copy'), 'Copy');
  b.addEventListener('click', async (ev) => {
    ev.stopPropagation?.();
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch { /* the browser refused */ }
    b.replaceChildren(icon(ok ? 'check' : 'warning'), ok ? 'Copied' : 'Copy refused');
    setTimeout(() => b.replaceChildren(icon('copy'), 'Copy'), 1600);
  });
  return b;
}

/** Tokens as the page writes them, and past a billion in B. */
const big = (n) => (n >= 1e9 ? `${(n / 1e9).toFixed(2)} B` : tokens(n));

/** Used's split for a tooltip or a line: input, cache read, cache write and output. */
const splitText = (u) => (u ? `${tokens(u.input)} input, ${big(u.cacheRead)} cache read, ${big(u.cacheWrite)} cache write, ${big(u.output)} output, over ${num(u.replies)} ${u.replies === 1 ? 'reply' : 'replies'}` : '');

/** An opened row's tokens line: its Context and its Used with the split. */
const tokenText = (a) => [a.tokens !== null ? `Context ${tokens(a.tokens)}: how full its memory was at its last step.` : null, a.used !== null ? `Used ${big(a.used)}: ${splitText(a.split)}.` : null].filter(Boolean).join(' ');

const head = (title, note, text, what) => el('div', { class: 'wf-more-head' }, el('b', { text: title }), note ? el('span', { class: 'muted', text: note }) : null, text ? copyButton(text, what) : null);

export function createWorkflowView({ project, shots = null, onAgent = null }) {
  const opened = new Set();
  const panels = new Map();
  const loaded = new Map();
  const lines = new Map();
  const script = { run: null, open: false, body: null };
  let drawn = '';
  let thead = null;

  const imageSrc = (run, agentId, e) => `/api/image?${new URLSearchParams({ session: run.session, run: run.id, agent: agentId, use: e.use })}`;

  function detailNodes(run, a, d, feed) {
    const out = [];
    if (a.tokens !== null || a.used !== null) {
      out.push(head('Tokens', null, null));
      // Kept, so a running agent's figures follow the poll while its row is open.
      const line = el('p', { class: 'muted', text: tokenText(a) });
      lines.set(`${run.id}:${a.id}`, line);
      out.push(line);
    }
    if (d.prompt) {
      out.push(head('Prompt', `${num(d.prompt.length)} characters${d.framed ? ', as the workflow script wrote it' : ''}${d.at ? ` · ${when(d.at)}` : ''}`, d.prompt, 'the prompt'));
      out.push(el('pre', { class: 'out wf-text', text: d.prompt }));
    } else out.push(el('p', { class: 'empty', text: 'No prompt found at the head of its transcript.' }));
    if (d.request) out.push(el('details', {}, el('summary', { text: 'The user request the harness relayed with it' }), el('pre', { class: 'out', text: d.request })));
    if (d.result) {
      out.push(head('Result', d.result.kind === 'structured' ? 'structured output' : 'final text', d.result.text, 'the result'));
      out.push(el('pre', { class: 'out wf-text', text: d.result.text }));
    } else {
      const why = d.failed ? 'No result: Claude Code\'s journal says it failed.' : a.status === 'running' ? 'No result yet: it is still working.' : 'No result: it stopped with its run.';
      out.push(head('Result', null, null));
      out.push(el('p', { class: 'empty', text: why }));
      if (d.last?.text) {
        out.push(head('What it said last', d.last.t ? clock(d.last.t) : null, d.last.text, 'what it said last'));
        out.push(el('pre', { class: 'out wf-text', text: d.last.text }));
      }
    }
    const shotsOf = (feed || []).filter((e) => e.img && e.use);
    if (shotsOf.length && shots) {
      out.push(head('Images', `${shotsOf.length} of its latest tool calls`, null));
      out.push(el('ol', { class: 'feed wf-shots' }, shotsOf.slice().reverse().map((e) => shots.wire(el('li', { class: `ev is-${e.kind}` },
        el('span', { class: 'ev-icon' }, icon('image')),
        el('div', { class: 'ev-text' }, e.tool ? el('span', { class: 'ev-tool', text: e.tool }) : null, e.text),
        el('span', { class: 'ev-side' }, el('time', { class: 'ev-time', text: clock(e.t), title: when(e.t) }))), e, imageSrc(run, a.id, e)))));
    }
    if (onAgent) out.push(el('p', {}, el('button', { type: 'button', class: 'link-btn plain', onclick: () => onAgent(a.id) }, icon('pulse'), 'Show its actions in Activity')));
    return out;
  }

  async function load(run, a, td, feed) {
    const k = `${run.id}:${a.id}:${a.status}`;
    let d = loaded.get(k);
    if (!d) {
      td.replaceChildren(el('p', { class: 'empty', text: 'Reading its prompt and result…' }));
      try {
        d = await api(`wf-agent-${a.id}`, '/api/workflow/agent', { project: project(), run: run.id, agent: a.id });
      } catch (err) {
        td.replaceChildren(el('p', { class: 'empty', text: `Its prompt could not be read: ${err.message || err}` }));
        return;
      }
      if (d === undefined) return;
      loaded.set(k, d);
    }
    td.replaceChildren(...detailNodes(run, a, d, feed));
  }

  /** The row under an agent's that holds its prompt and result; kept while it stays open. */
  function panelOf(run, a, feed) {
    const k = `${run.id}:${a.id}`;
    let p = panels.get(k);
    if (p && p.status === a.status) return p.tr;
    const td = el('td', { colspan: '2' });
    const tr = el('tr', { class: 'is-plain wf-more', id: `wf-more-${a.id}` }, td);
    panels.set(k, { tr, status: a.status });
    load(run, a, td, feed);
    return tr;
  }

  function flip(run, a) {
    const k = `${run.id}:${a.id}`;
    if (opened.has(k)) {
      opened.delete(k);
      panels.delete(k);
    } else opened.add(k);
    drawn = '';
    view.draw(run, view.last);
  }

  function rowsOf(run, a, feed) {
    const k = `${run.id}:${a.id}`;
    const isOpen = opened.has(k);
    const [ic, cls, word] = MARK[a.status] || MARK.stopped;
    const mark = el('span', { class: `ev-status ${cls}`, title: word }, icon(ic));
    if (a.status === 'running') mark.firstChild.classList.add('spin');
    const btn = el('button', { type: 'button', class: 'link-btn plain', 'aria-expanded': String(isOpen), 'aria-controls': `wf-more-${a.id}`, title: isOpen ? 'Hide its prompt and result' : 'Show its prompt and result' }, icon(isOpen ? 'caret-down' : 'caret-right'));
    btn.addEventListener('click', (ev) => {
      ev.stopPropagation?.();
      flip(run, a);
    });
    const meta = [a.model || 'model not read yet', a.tokens === null ? 'tokens not read yet' : `${tokens(a.tokens)} context`, a.used === null ? null : `${big(a.used)} used`, a.status === 'done' ? null : word].filter(Boolean).join(' · ');
    const took = a.status === 'running' && a.started
      ? el('td', { class: 'num', 'data-tick-from': String(a.started), text: span(a.ms) })
      : el('td', { class: 'num', text: span(a.ms) });
    const tr = el('tr', { class: `wf-row is-${a.status}`, title: a.modelId ? `${a.label}: ${word}. Model ${a.modelId}.` : `${a.label}: ${word}` },
      el('td', {}, el('span', { class: 'wf-agent' }, btn, mark, el('b', { class: 'mono', text: a.label })), el('span', { class: 'run-ident wf-meta', text: meta, title: a.used === null ? null : `Used ${big(a.used)}: ${splitText(a.split)}` })),
      took);
    tr.addEventListener('click', (ev) => {
      if (ev.target?.closest?.('button, a, pre, details')) return;
      flip(run, a);
    });
    if (isOpen) {
      const line = lines.get(k);
      if (line && line.textContent !== tokenText(a)) line.textContent = tokenText(a);
    }
    return isOpen ? [tr, panelOf(run, a, feed)] : [tr];
  }

  function drawHead(run, h) {
    const time = el('span', { 'data-tick-from': h.started ? String(h.started) : null, 'data-tick-to': h.end ? String(h.end) : null, text: span(h.ms) });
    const tok = h.tokens === null ? 'tokens not read yet' : `${big(h.tokens)} context`;
    fill($('wf-sum'), `${num(h.done)} of ${num(h.total)} agents done · `, time, ` · ${tok}${h.used === null ? '' : ` · ${big(h.used)} used`}`);
    $('wf-sum').title = [
      h.tokensFrom === 'agents' ? 'Context: each agent\'s memory at its last step (input, cache written and cache read of its newest reply), summed; Claude Code counts a run so.'
        : h.tokensFrom === 'record' ? 'Context: the run\'s total as Claude Code saved it.' : 'The run\'s transcripts are read when it is chosen.',
      h.used === null ? null : 'Used: everything the agents went through, every reply\'s input, cache read, cache write and output, each reply counted once.',
    ].filter(Boolean).join(' ');
  }

  async function drawScript(run) {
    const box = $('wf-script');
    const btn = $('wf-script-btn');
    if (script.run !== run.id) {
      script.run = run.id;
      script.open = false;
      script.body = null;
    }
    btn.setAttribute('aria-expanded', String(script.open));
    box.hidden = !script.open;
    if (!script.open) return;
    if (script.body) {
      if (box.firstChild !== script.body[0]) fill(box, script.body);
      return;
    }
    fill(box, el('p', { class: 'empty', text: 'Reading the script…' }));
    try {
      const d = await api('wf-script', '/api/workflow/script', { project: project(), run: run.id });
      if (d === undefined || script.run !== run.id) return;
      script.body = d.text
        ? [head(d.name || 'Script', d.note, d.text, 'the script'), el('pre', { class: 'out wf-text', text: d.text })]
        : [el('p', { class: 'empty', text: d.note || 'No script found for this run.' })];
      fill(box, script.body);
    } catch (err) {
      fill(box, el('p', { class: 'empty', text: `The script could not be read: ${err.message || err}` }));
    }
  }

  const view = {
    last: null,
    draw(run, s) {
      view.last = s;
      const card = $('wf-card');
      if (!card) return;
      if (!run) {
        card.hidden = true;
        drawn = '';
        return;
      }
      card.hidden = false;
      const d = detailOf(run, s?.now || Date.now());
      drawHead(run, d.head);
      drawScript(run);
      // Redrawn only when an agent, its status, tokens or model changes, or a row opens or
      // closes; a running agent's time ticks on the page's one clock in between.
      const sig = JSON.stringify([run.id, [...opened], d.phases.map((p) => [p.title, p.done, p.total, p.agents.map((a) => [a.id, a.status, a.tokens, a.used, a.model, a.status === 'running' ? 0 : a.ms])])]);
      if (sig === drawn) return;
      drawn = sig;
      const table = $('wf-table');
      thead = thead || table.querySelector('thead');
      const feedOf = new Map(run.agents.map((a) => [a.id, a.feed]));
      fill(table, thead, d.phases.map((p) => el('tbody', {},
        el('tr', { class: 'is-plain wf-phase' }, el('th', { colspan: '2', title: p.detail || null }, el('b', { text: p.title }), p.total ? ` · ${num(p.done)} of ${num(p.total)} done${p.used === null ? '' : ` · ${big(p.used)} used`}` : ' · not started')),
        p.agents.flatMap((a) => rowsOf(run, a, feedOf.get(a.id))))));
    },
    toggleScript() {
      script.open = !script.open;
      const run = view.last?.runs?.find((r) => r.id === script.run);
      if (run) drawScript(run);
    },
  };
  return view;
}

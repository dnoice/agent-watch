/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch Focus Board (digiSpace Edition - v1.2)
 *     - File Name: board.js
 *     - Relative Path: web/board.js
 *     - Artifact Type: javascript
 *     - Version: 1.2.0
 *     - Date: 12/12/2026
 *     - Update: Saturday, December 12, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.2.0 (12/12/2026) — Agents with nothing written for over an hour
 *       leave the Live lane and its count for one line that links to Sessions.
 *     - 1.1.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — Session
 *       cards, the desktop's icon for the app's sessions and a ticking last
 *       change for a chat; the rail names a working session's action, and the
 *       Claude desktop group opens in Sessions rather than switching.
 *     - 1.0.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — First
 *       version: the focus board at the top of the Live view, the Elsewhere
 *       rail and the Activity elsewhere pill.
 *
 * ✒ Description:
 *     Draws the top of the Live view for the project shown: Live, Up next
 *     and Done as three lanes under a line that names the project and counts
 *     them, and beside it the Elsewhere rail of other projects with work
 *     going. What each lane holds is worked out in board-model.js; this file
 *     only draws it and wires the clicks.
 *
 * ✒ Key Features:
 *     - A card per running run, agent or background command: its elapsed
 *       clock ticking each second, its output tokens rising with a brief
 *       highlight as they grow, its phase, agents and latest action, and a
 *       live dot that dims to "quiet 6 min" when nothing has moved
 *     - A card per session at work with no run going: its name, title,
 *       action, the turn's clock and tokens; a desktop chat's last change
 *       counting up
 *     - A run's card shows it in the detail below and scrolls there; an
 *       agent's, a command's or a session's opens it in Sessions
 *     - Up next: each live run's phases still to come, in order
 *     - Done: since midnight or the last twelve hours, newest first, failures
 *       marked, eight shown and the rest one click away; Earlier opens the
 *       Archive
 *     - Elsewhere: other projects with work going or just ended, a Switch
 *       button each, a project that starts something marked new with a
 *       pill in the header until it is looked at; it never switches by itself
 *     - Lanes are lists under headings; the counts are announced politely;
 *       keyboard focus survives each redraw
 *
 * ✒ Other Important Information:
 *     - Dependencies: core.js, board-model.js; index.html's board, rail and
 *       pill elements
 *     - Compatible platforms: current evergreen browsers
 * ----------------------------------------------------------------------------
 */

import { $, el, fill, icon, clock, span, tokens, num, agoShort } from './core.js';
import { boardOf, elsewhereOf, doneWord } from './board-model.js';

const DONE_SHOWN = 8;
const KIND_ICON = { run: 'tree-structure', agent: 'robot', shell: 'terminal', task: 'gear-six', session: 'terminal-window' };
/** A card's icon: a session of the desktop app shows the desktop. */
const iconOf = (c) => (c.kind === 'session' && c.source === 'desktop' ? 'desktop' : KIND_ICON[c.kind] || 'dot');
const PILL_CLASS = { done: 'completed', stopped: 'unfinished', error: 'failed' };

export function createBoard(ctx) {
  const v = {
    tokens: new Map(),
    liveBefore: null,
    fresh: new Set(),
    doneAll: false,
    data: null,
  };

  /** Redraws a list while keeping keyboard focus on the same item, found again by its data-key. */
  function keepFocus(node, redraw) {
    const key = document.activeElement && node.contains(document.activeElement) ? document.activeElement.dataset.key : null;
    redraw();
    if (key) node.querySelector(`[data-key="${CSS.escape(key)}"]`)?.focus();
  }

  const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  /** A run's card shows it below: the run chosen, then the detail scrolled to. */
  function showRun(c) {
    ctx.choose(c.id);
    const hero = $('run-title')?.closest('.hero');
    if (hero) requestAnimationFrame(() => hero.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' }));
  }
  function openInSessions(c) {
    const params = { session: c.session };
    if (c.kind === 'agent') params.lane = c.id;
    ctx.go('sessions', { params });
  }

  /* ---------- Live ---------- */

  function liveCard(c, s, now) {
    const shown = c.kind === 'run' && c.id === s.focus;
    const before = v.tokens.get(c.key);
    const grown = c.tokens !== null && before !== undefined && c.tokens > before;
    if (c.tokens !== null) v.tokens.set(c.key, c.tokens);
    const quietFor = c.last ? now - c.last : 0;
    const latest = c.latest;
    const what = latest ? [latest.tool && latest.kind !== 'say' ? el('span', { class: 'lc-tool', text: latest.tool }) : null, latest.kind === 'say' ? `said: ${latest.text}` : latest.text] : null;
    return el('li', {}, el('button', {
      type: 'button',
      class: `lcard is-${c.kind}${c.quiet ? ' is-quiet' : ''}${shown ? ' is-current' : ''}`,
      'data-key': c.key,
      'aria-pressed': c.kind === 'run' ? String(shown) : null,
      title: c.kind === 'run' ? (shown ? 'Shown in the detail below' : 'Show this run in the detail below') : 'Open in Sessions',
      onclick: () => (c.kind === 'run' ? showRun(c) : openInSessions(c)),
    },
    el('span', { class: 'lc-top' },
      el('span', { class: 'lc-dot', 'aria-hidden': 'true' }),
      icon(iconOf(c), 'ph-duotone lc-kind'),
      el('span', { class: 'lc-name', text: c.name, title: c.name }),
      el('span', { class: 'lc-clock', title: `Started ${clock(c.started)}`, 'data-tick-from': String(c.started || ''), text: c.started ? span(now - c.started) : '-' })),
    el('span', { class: 'lc-ident', text: c.title ? `${c.title} · ${c.identity}` : c.identity }),
    c.phase || c.agents.length ? el('span', { class: 'lc-row' },
      c.phase ? el('span', { class: 'lc-phase' }, icon('flag-banner'), `${c.phase.title} · ${c.phase.index} of ${c.phase.of}${c.phase.waiting ? ', next' : ''}`) : null,
      c.agents.map((a) => el('span', { class: `lc-agent${a.quiet ? ' is-quiet' : ''}`, text: a.label }))) : null,
    el('span', { class: 'lc-last' },
      latest ? el('time', { class: 'lc-ago', 'data-tick-from': String(latest.t || ''), 'data-tick-format': 'ago', title: clock(latest.t), text: `${agoShort(now - latest.t)} ago` }) : null,
      what ? el('span', { class: 'lc-what' }, what) : el('span', { class: 'lc-what is-none', text: c.kind === 'shell' ? 'A background command: its output goes to its own file.' : c.kind === 'session' ? 'Working; no action read yet.' : 'Nothing done yet.' })),
    el('span', { class: 'lc-foot' },
      c.tokens !== null ? el('span', { class: `lc-tokens${grown ? ' is-grown' : ''}`, title: c.tokensKind === 'total' ? 'Total tokens, from the saved record' : c.tokensKind === 'turn' ? 'Output tokens in this turn, summed from the transcript' : 'Output tokens, summed from the transcripts' }, el('b', { text: tokens(c.tokens) }), c.tokensKind === 'total' ? ' tokens' : c.tokensKind === 'turn' ? ' out this turn' : ' out') : null,
      c.lastChange ? el('span', { class: 'lc-change', title: `Its last save to this machine, at ${clock(c.lastChange)}`, 'data-tick-from': String(c.lastChange), 'data-tick-format': 'change', text: `last change ${agoShort(now - c.lastChange)} ago` }) : null,
      el('span', { class: 'lc-state' }, c.quiet
        ? el('span', { 'data-tick-from': String(c.last || ''), 'data-tick-format': 'quiet', text: `quiet ${agoShort(quietFor)}` })
        : el('span', { text: 'live' })),
      shown ? el('span', { class: 'lc-shown' }, icon('arrow-down'), 'shown below') : null)));
  }

  function drawLive(b, s, now) {
    const list = $('lane-live');
    const items = b.live.map((c) => liveCard(c, s, now));
    if (b.folded.length) {
      items.push(el('li', { class: 'lane-fold' }, el('button', {
        type: 'button', class: 'link-btn plain', 'data-key': 'fold',
        onclick: () => ctx.go('sessions', { params: { session: b.folded[0].session } }),
      }, icon('terminal'), `${b.folded.length} background ${b.folded.length === 1 ? 'command' : 'commands'} with no word for over 30 min. See them in Sessions`)));
    }
    // Agents silent for over an hour have likely stopped: one line, not counted as live.
    if (b.stalled.length) {
      items.push(el('li', { class: 'lane-fold' }, el('button', {
        type: 'button', class: 'link-btn plain', 'data-key': 'stalled',
        onclick: () => ctx.go('sessions', { params: { session: b.stalled[0].session } }),
      }, icon('robot'), `${b.stalled.length} ${b.stalled.length === 1 ? 'agent' : 'agents'} with nothing written for over an hour, not counted as live. See them in Sessions`)));
    }
    if (!items.length) {
      const away = elsewhereOf(s, now).filter((e) => e.live > 0).length;
      items.push(el('li', { class: 'lane-empty' }, el('p', { class: 'empty', text: `Nothing is running in ${s.project?.name || 'this project'} right now.` }),
        away ? el('p', { class: 'lane-hint', text: `Work is going on in ${away === 1 ? 'one other project' : `${away} other projects`}: see Elsewhere.` }) : null));
    }
    keepFocus(list, () => fill(list, items));
  }

  /* ---------- Up next ---------- */

  function drawNext(b) {
    const list = $('lane-next');
    if (!b.next.length) {
      fill(list, el('li', { class: 'lane-empty' }, el('p', { class: 'empty', text: 'Nothing queued. A running run\'s phases still to come are listed here, in order.' })));
      return;
    }
    fill(list, b.next.map((g) => el('li', { class: 'next-group' },
      el('p', { class: 'next-head' }, el('span', { class: 'next-name', text: g.name }), g.identity ? el('span', { class: 'lc-ident', text: g.identity }) : null),
      g.steps.length ? el('ol', { class: 'next-steps' }, g.steps.map((p) => el('li', { class: 'next-step' },
        el('span', { class: 'next-n', text: `${p.index} of ${p.of}` }),
        el('span', { class: 'next-body' }, el('b', { text: p.title }), p.detail ? el('span', { class: 'next-detail', text: p.detail }) : null)))) : null,
      g.waiting.length ? el('p', { class: 'next-wait' }, icon('hourglass-medium'), `Started, no action yet: ${g.waiting.join(', ')}`) : null)));
  }

  /* ---------- Done ---------- */

  function doneCard(d) {
    const pill = PILL_CLASS[d.status] || d.status;
    const meta = [d.took !== null && d.took >= 0 ? span(d.took) : null, d.agents ? `${num(d.agents)} ${d.agents === 1 ? 'agent' : 'agents'}` : null].filter(Boolean).join(' · ');
    const ident = d.title ? `${d.title} · ${d.identity}` : d.identity;
    return el('li', {}, el('button', {
      type: 'button',
      class: `dcard is-${d.kind}${d.bad ? ' is-bad' : ''}`,
      'data-key': d.key,
      title: d.kind === 'run' ? 'Show this run in the detail below' : d.summary || 'Open in Sessions',
      onclick: () => (d.kind === 'run' ? showRun(d) : openInSessions(d)),
    },
    el('span', { class: 'dc-top' },
      el('span', { class: `status-pill is-${pill}`, text: d.status }),
      el('span', { class: 'dc-name', text: d.name, title: d.name }),
      el('time', { class: 'dc-when', title: `Ended ${clock(d.ended)}`, text: clock(d.ended).replace(/:\d\d (?=[AP]M)/, ' ') })),
    el('span', { class: 'dc-bottom' },
      el('span', { class: 'dc-ident', text: ident, title: ident }),
      meta ? el('span', { class: 'dc-meta', title: d.took !== null ? 'How long it took, and its agents' : null, text: meta }) : null)));
  }

  function drawDone(b, s, now) {
    const list = $('lane-done');
    const word = doneWord(b.since, now);
    if (!b.done.length) {
      keepFocus(list, () => fill(list, el('li', { class: 'lane-empty' }, el('p', { class: 'empty', text: `Nothing has finished in ${s.project?.name || 'this project'} ${word}.` }))));
    } else {
      const shown = v.doneAll ? b.done : b.done.slice(0, DONE_SHOWN);
      keepFocus(list, () => fill(list, shown.map(doneCard)));
    }
    const more = $('done-more');
    more.hidden = b.done.length <= DONE_SHOWN;
    more.textContent = v.doneAll ? 'Show the newest eight' : `Show all ${b.done.length}`;
    more.setAttribute('aria-expanded', String(v.doneAll));
  }

  /* ---------- Elsewhere ---------- */

  /** The action a project's first working session has under way, as one quiet line. */
  function actOf(e) {
    const w = e.working.find((x) => x.action) || null;
    if (!w) return null;
    // A desktop chat says when it last changed a file here, as the Sessions view does.
    const change = w.via === 'bridge' && w.lastChange ? ` · last change ${agoShort(Date.now() - w.lastChange)} ago` : '';
    const text = `${w.name}: ${w.tool ? `${w.tool} ` : ''}${w.action}${change}`;
    return el('span', { class: 'else-act', title: text, text });
  }

  function drawElsewhere(s, now) {
    const list = elsewhereOf(s, now);
    const liveNow = new Map(list.map((e) => [e.slug, e.live]));
    // A project that had nothing going and now has something is new, until it is looked at.
    if (v.liveBefore) {
      for (const e of list) if (e.live > 0 && !(v.liveBefore.get(e.slug) > 0)) v.fresh.add(e.slug);
    }
    for (const slug of [...v.fresh]) if (!(liveNow.get(slug) > 0)) v.fresh.delete(slug);
    v.liveBefore = liveNow;
    const live = list.filter((e) => e.live > 0).length;
    $('else-count').textContent = list.length ? `${live ? `${live} live` : ''}${live && list.length > live ? ' · ' : ''}${list.length > live ? `${list.length - live} just done` : ''}` : '';
    const node = $('else-list');
    keepFocus(node, () => fill(node, list.length ? list.map((e) => el('li', { class: `else-item${e.live ? ' is-live' : ''}${v.fresh.has(e.slug) ? ' is-new' : ''}` },
      el('span', { class: 'else-dot', 'aria-hidden': 'true' }),
      el('span', { class: 'else-body' },
        el('span', { class: 'else-name' }, el('b', { text: e.name }), v.fresh.has(e.slug) ? el('span', { class: 'else-new', text: 'new' }) : null),
        el('span', { class: 'else-what', title: e.titles.join('\n') || null, text: e.live
          ? `${e.live} live${e.titles.length ? ` · ${e.titles.slice(0, 2).join(', ')}${e.titles.length > 2 ? ` +${e.titles.length - 2}` : ''}` : ''}`
          : `done ${agoShort(now - e.ended)} ago` }),
        actOf(e)),
      e.group
        // Chats in no project: there is no project to switch to, so the button opens them in Sessions.
        ? el('button', { type: 'button', class: 'btn else-switch', 'data-key': e.slug, 'aria-label': `Open ${e.name} in Sessions`, onclick: () => {
          v.fresh.delete(e.slug);
          ctx.go('sessions', { params: e.working[0] ? { session: e.working[0].id } : {} });
        } }, icon('terminal-window'), 'Open')
        : el('button', { type: 'button', class: 'btn else-switch', 'data-key': e.slug, 'aria-label': `Switch to ${e.name}`, onclick: () => {
          v.fresh.delete(e.slug);
          ctx.pin(e.slug);
          window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' });
        } }, icon('arrow-square-in'), 'Switch')))
      : el('li', { class: 'else-none', text: 'Nothing running in other projects, and nothing finished there in the last hour.' })));
    drawPill(list);
  }

  function drawPill(list) {
    const fresh = list.filter((e) => v.fresh.has(e.slug));
    const pill = $('elsewhere-pill');
    pill.hidden = !fresh.length;
    if (fresh.length) {
      fill(pill, el('span', { class: 'else-pill-dot', 'aria-hidden': 'true' }), `Activity elsewhere: ${fresh[0].name}${fresh.length > 1 ? ` +${fresh.length - 1}` : ''}`);
      pill.title = `${fresh.map((e) => e.name).join(', ')} started something. Show the Elsewhere list.`;
    }
  }

  $('elsewhere-pill').addEventListener('click', () => {
    v.fresh.clear();
    $('elsewhere-pill').hidden = true;
    const go = () => {
      const rail = $('elsewhere');
      rail.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' });
      rail.querySelector('.else-switch')?.focus({ preventScroll: true });
      if (v.data) drawElsewhere(v.data, Date.now());
    };
    if (ctx.ui.view !== 'live') {
      ctx.go('live');
      requestAnimationFrame(go);
    } else go();
  });
  $('done-more').addEventListener('click', () => {
    v.doneAll = !v.doneAll;
    if (v.data) drawDone(boardOf(v.data, Date.now()), v.data, Date.now());
  });
  $('done-earlier').addEventListener('click', () => ctx.go('archive'));

  return {
    /** Draws the board and the rail from one state answer. */
    draw(s) {
      v.data = s;
      const now = Date.now();
      const b = boardOf(s, now);
      $('board-project').textContent = s.project?.name || 'No project';
      $('board-project').title = s.project?.cwd || '';
      const mode = $('board-mode');
      fill(mode, icon(ctx.ui.follow ? 'crosshair-simple' : 'push-pin'), ctx.ui.follow ? 'Following activity' : 'Pinned');
      mode.title = ctx.ui.follow ? 'Follow activity: the page moves to whichever project has work going. Choose a project in the menu to stay on it.' : 'Chosen in the Project menu: the page stays on this project until another is chosen.';
      const counts = `${b.counts.live} live · ${b.counts.next} up next · ${b.counts.done} done ${doneWord(b.since, now)}`;
      if ($('board-counts').textContent !== counts) $('board-counts').textContent = counts;
      $('lane-live-count').textContent = b.counts.live ? String(b.counts.live) : '';
      $('lane-next-count').textContent = b.counts.next ? String(b.counts.next) : '';
      $('lane-done-count').textContent = b.counts.done ? String(b.counts.done) : '';
      drawLive(b, s, now);
      drawNext(b);
      drawDone(b, s, now);
      drawElsewhere(s, now);
    },
    /** Marks a project's activity seen: it was switched to. */
    seen(slug) {
      v.fresh.delete(slug);
    },
    /** Elsewhere and the pill also follow the state while another view is open. */
    rail(s) {
      v.data = s;
      drawElsewhere(s, Date.now());
    },
  };
}

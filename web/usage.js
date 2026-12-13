/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch Usage View (digiSpace Edition - v1.2)
 *     - File Name: usage.js
 *     - Relative Path: web/usage.js
 *     - Artifact Type: javascript
 *     - Version: 1.2.0
 *     - Date: 12/11/2026
 *     - Update: Friday, December 11, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.2.0 (12/11/2026) — No five-hour card when no reading carried a five-hour figure,
 *       as on a plan whose status line sends none, or for a past week without one; the
 *       card returns with the first figure. The week's burn chart keeps its Table choice
 *       under one key whichever week it shows. Hour by day turns below a 480 px card, not 560,
 *       so a half-width card keeps the hours across.
 *     - 1.1.0 (12/09/2026) [dendogg + Anthropic - Claude Opus 5.5] — Review
 *       fixes: a spent week's own tiles (ran out, back, none left) and no
 *       projection on the burn chart; the projection capped at 100 %; the
 *       breakdowns ahead of the charts; one tokens per 1 % on the page; the
 *       gauge's key, plain level line and room for its labels; the status
 *       row's times filled at once; the five-hour card's cause.
 *     - 1.0.0 (12/09/2026) [dendogg + Anthropic - Claude Opus 5.5] — First
 *       version, the Usage tab Dennis asked for on 12/09/2026: the weekly
 *       allotment's gauge, pace and projection, the five-hour window, the
 *       week's burn against even pace, tokens by day, hour, project, model,
 *       kind and type, and the earlier weeks.
 *
 * ✒ Description:
 *     The Usage tab: how much of the week's allotment is used, how fast it
 *     goes, where it lands at the reset and where the tokens went. The
 *     percentages are the status line's readings (every Claude surface on
 *     the account); the tokens are this machine's Claude Code transcripts.
 *     Every figure carries its basis (observed, estimated, assumed) with
 *     its source on hover.
 *
 * ✒ Key Features:
 *     - A status row: the week's end and its basis, the last reading, the
 *       measure (all tokens, without cache reads, output) for every token
 *       figure, and the transcripts read
 *     - The week gauge, pace tiles and the five-hour card, their countdowns
 *       ticking on the page's one clock; once the week is spent, when it ran
 *       out and when it comes back in place of a projection
 *     - The breakdowns by project, model, kind and token type straight under
 *       them, ahead of the charts
 *     - The burn chart (used, even pace, projection) over tokens per hour,
 *       tokens per day by model, hour by day (this week or an average of
 *       the last four), and the breakdowns
 *     - Earlier weeks: highest reading and tokens per week; one opens that
 *       week, and the status row brings this week back
 *     - Loads when shown and every 15 s while shown and in view; redraws
 *       only when a reading or a reply arrived or a choice changed
 *
 * ✒ Usage Instructions:
 *     import { createUsageView } from './usage.js';
 *     views.usage = createUsageView(ctx);
 *
 * ✒ Other Important Information:
 *     - Dependencies: core.js, chart.js, usage-model.js; /api/usage
 *     - Compatible platforms: current evergreen browsers
 *     - Every string goes in as text; positions and widths through the
 *       CSSOM; colours through classes
 * ----------------------------------------------------------------------------
 */

import { $, el, fill, icon, num, whyText, api, onTick, store, how, agoShort } from './core.js';
import { chartCard, columns, hbars, vizTable, compact, arcGauge, gaugeGeometry, gaugePad, lines, heatmap, meterList } from './chart.js';
import * as M from './usage-model.js';

const LOAD_MS = 15000;
const HOUR = 3600000;
const KIND_WORD = { cli: 'Terminal sessions', ide: 'IDE sessions', desktop: 'Desktop Code', subagent: 'Subagents', workflow: 'Workflow agents' };
// The gauge card's line under its title: the level in words, so the colour is never alone.
const LEVEL_LINE = { ok: 'Within the allotment', high: 'High: 75 % or more used', critical: 'Critical: 90 % or more used', unknown: 'No reading yet' };
/** An hour of the day as the heatmap's table heads it: 12a, 1a ... 11p. */
const hourShort = (h) => (h === 0 ? '12a' : h === 12 ? '12p' : h < 12 ? `${h}a` : `${h - 12}p`);

const EMPTY = {
  'no-file': 'No usage reading yet. The status line keeps them from version 1.12.0 of statusline-command.sh; the first appears the next time a Claude Code session in a terminal draws its status line.',
  'no-limits': 'Claude Code sent no usage limits. It sends them only on a subscription, after a session\'s first reply.',
  rate: 'Needs two readings at least an hour apart.',
  tokens: 'No Claude Code reply on this machine this week. Desktop chats and cloud sessions count toward the percentage but leave no transcript here.',
};

/** A basis chip: its word, and its source as the title. */
function chip(basis, why = null, extra = '') {
  if (!basis) return null;
  return el('span', { class: `us-basis is-${basis}`, title: why ? (typeof why === 'string' ? why : whyText(why)) : M.BASIS_WORD[basis], text: `${M.BASIS_WORD[basis] || basis}${extra}` });
}

/** A card in the grid, headed like the charts' cards. */
function card(area, title, iconName, sub = null, ...body) {
  return el('section', { class: `viz-card us-card us-a-${area} us-${area}-card` },
    el('header', { class: 'viz-head' }, el('div', {}, el('h4', { class: 'viz-title' }, icon(iconName, 'ph-duotone'), title), sub ? el('p', { class: 'viz-sub', text: sub }) : null)),
    ...body);
}

/** A chart card placed in the grid. */
function placed(area, iconName, c) {
  c.classList.add('us-card', `us-a-${area}`);
  c.querySelector('.viz-title')?.prepend(icon(iconName, 'ph-duotone'));
  return c;
}

// A tile: its label, the value (words, not a figure, set smaller), the line under it (text, or
// nodes such as a ticking countdown) and its basis.
const tile = (label, value, sub, { tone = null, basis = null, why = null } = {}) => el('div', { class: `kpi us-kpi${tone ? ` is-${tone}` : ''}` },
  el('span', { class: 'kpi-label', text: label }),
  el('b', { class: `kpi-value${/^[≈\d.\s%-]*$/.test(value) || value.length < 9 ? '' : ' is-words'}`, text: value }),
  sub ? el('span', { class: 'kpi-sub' }, sub) : null,
  basis ? el('span', { class: 'us-kpi-foot' }, chip(basis, why)) : null);

/** Tokens per 1 % under the measure from a perPercent record, or null until it is enough. */
const perOf = (pp, amt) => (pp && pp.enough && pp.split && pp.pctSpan ? amt(pp.split) / pp.pctSpan : null);
const PER_WHY = 'Estimated: the tokens over the points the percentage moved while readings were kept (from the week\'s start at 0 % when the readings reach back to it). It reads low when desktop chats or cloud sessions were busy: they count toward the percentage but leave no transcript here.';
/** A short day and time: Wed 8:22 AM. */
const shortWhen = (t) => `${M.dayText(t).slice(0, 3)} ${M.clockText(t)}`;

export function createUsageView(ctx) {
  let data = null;
  let measure = M.measureOf(store.get('usage.measure')).key;
  let heat4w = false;
  let week = null;
  let timer = null;
  let shown = false;
  let drawnKey = '';
  let stopTick = null;
  let failed = false;
  // Ticking texts: elements with an end time and a format, updated each second.
  let ticking = [];
  let srMinute = -1;

  const mw = () => M.measureOf(measure).words;
  const amt = (split) => M.amount(split, measure);

  /* ---------- loading ---------- */

  async function load() {
    try {
      const body = await api('usage', '/api/usage', { week: week ?? null, weeks: 8 });
      if (body === undefined) return;
      data = body;
      failed = false;
      draw();
    } catch (err) {
      failed = true;
      if (week !== null && /No such week/.test(String(err.message))) {
        week = null;
        ctx.go('usage', { params: paramsNow(), replace: true });
        return;
      }
      drawFailure(err);
    }
  }
  function schedule() {
    clearTimeout(timer);
    if (!shown || document.hidden) return;
    timer = setTimeout(async () => {
      await load();
      schedule();
    }, LOAD_MS);
  }
  document.addEventListener('visibilitychange', () => {
    if (!shown) return;
    if (document.hidden) clearTimeout(timer);
    else load().then(schedule);
  });

  function paramsNow() {
    const p = {};
    if (measure !== 'all') p.measure = measure;
    if (heat4w) p.heat = '4w';
    if (week !== null) p.week = String(week);
    return p;
  }
  /** Keeps a choice in the address without reloading the view. */
  function remember() {
    ctx.ui.params = new URLSearchParams(paramsNow());
    const p = new URLSearchParams();
    if (ctx.ui.follow) p.set('project', 'follow');
    else if (ctx.ui.project) p.set('project', ctx.ui.project);
    p.set('view', 'usage');
    for (const [k, v] of Object.entries(paramsNow())) p.set(k, v);
    history.replaceState(null, '', `#${p}`);
  }

  /* ---------- the status row ---------- */

  for (const b of document.querySelectorAll('#us-measure button')) {
    b.addEventListener('click', () => {
      measure = M.measureOf(b.dataset.measure).key;
      store.set('usage.measure', measure === 'all' ? null : measure);
      remember();
      draw(true);
    });
  }
  $('us-back').addEventListener('click', () => {
    week = null;
    remember();
    load();
  });

  function drawStatus() {
    const d = data;
    const w = d.week;
    for (const b of document.querySelectorAll('#us-measure button')) b.setAttribute('aria-pressed', String(b.dataset.measure === measure));
    $('us-back').hidden = d.current;
    const b = w.boundary || {};
    const parts = [];
    parts.push(el('span', { class: 'us-ends' }, icon('arrows-clockwise'),
      el('b', { text: `${d.current ? 'Week ends' : 'Week ended'} ${M.resetText(w.end)}` }),
      chip(b.basis, b.basis === 'assumed' ? 'No reset time is known: no reading carries one and statusline-week-reset is missing. Monday 12:00 AM is assumed.' : `The reset time is ${b.label || 'known'}.${b.alt ? ` The status line's reading says ${M.resetText(b.alt.end)}.` : ''}`)));
    if (!d.current) parts.push(el('span', { text: `from ${M.resetText(w.start)}` }));
    if (w.lastReading) {
      parts.push(el('span', {}, `last reading ${M.clockText(w.lastReading)}${new Date(w.lastReading).toDateString() !== new Date().toDateString() ? ` ${M.dayText(w.lastReading)}` : ''}, `,
        // Filled now, not on the next tick, so the row never shows a blank on a reload.
        el('span', { 'data-tick-from': String(w.lastReading), 'data-tick-format': 'ago', text: `${agoShort(Date.now() - w.lastReading)} ago` })));
    }
    if (w.historySince) parts.push(el('span', { text: `history since ${M.dateText(w.historySince)}` }));
    fill($('us-line'), parts.flatMap((p, i) => [i ? el('span', { class: 'us-dot', 'aria-hidden': 'true', text: '·' }) : null, p]));

    const st = d.tokens.status;
    if (st.partial) {
      const share = st.bytes ? st.bytesRead / st.bytes : 0;
      fill($('us-scan'),
        el('span', { class: 'us-scan-bar', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(Math.round(share * 100)), 'aria-label': 'Transcripts read' },
          el('span', { width: `${Math.min(100, share * 100).toFixed(1)}%` })),
        el('span', { text: `Reading transcripts: ${num(st.filesRead)} of ${num(st.files)} files (${(st.bytesRead / 1e9).toFixed(1)} of ${(st.bytes / 1e9).toFixed(1)} GB)` }));
    } else {
      fill($('us-scan'), el('span', { title: whyText(d.tokens.why) },
        icon('files'), ` Transcripts: ${num(st.files)} files, ${(st.bytes / 1e9).toFixed(1)} GB, read `,
        st.lastLook ? el('span', { 'data-tick-from': String(st.lastLook), 'data-tick-format': 'ago', text: `${agoShort(Date.now() - st.lastLook)} ago` }) : 'not yet'));
    }
    const warns = [];
    if (failed) warns.push('The service did not answer; retrying.');
    if (w.behind) warns.push(`Claude Code has replied since the last reading at ${M.clockText(w.lastReading)}; the percentage may be behind.`);
    if (d.health.malformed) warns.push(`${num(d.health.malformed)} ${d.health.malformed === 1 ? 'line' : 'lines'} of rate-limits.jsonl could not be read and ${d.health.malformed === 1 ? 'was' : 'were'} skipped.`);
    fill($('us-alert'), warns.map((t) => el('p', { class: 'why is-warn', text: t })));
  }

  function drawFailure() {
    fill($('us-alert'), el('p', { class: 'why is-warn', text: 'The service did not answer; retrying.' }));
    $('us-grid').classList.add('is-stale');
    if (!data) fill($('us-line'), el('span', { text: 'Waiting for the service.' }));
  }

  /* ---------- banners ---------- */

  function drawBanners() {
    const d = data;
    const out = [];
    if (d.current && d.week.pct !== null && d.week.pct >= 100) {
      // One sentence of running text (the paragraph is a block, the chip inline in it), so no gap
      // lands before a full stop; times read day first, as everywhere on the page.
      out.push(el('div', { class: 'us-banner is-spent', role: 'status' }, icon('battery-warning', 'ph-duotone'),
        el('p', {}, el('b', { text: 'Weekly allotment spent' }),
          d.week.spentAt ? ` at ${M.dayText(d.week.spentAt)} ${M.clockText(d.week.spentAt)} ` : ' ', chip('observed', d.week.why), '. ',
          `${(d.week.standby || d.standbyText || '').replace(/\s*until the reset\.?$/i, ' until the reset')}: ${M.resetText(d.week.end)}, in `,
          el('span', { class: 'us-tick', 'data-until': String(d.week.end), text: M.countdown(d.week.end - Date.now()) }), '.')));
    } else if (d.current && d.five && d.five.pct !== null && d.five.pct >= 100 && d.five.end) {
      out.push(el('div', { class: 'us-banner is-five', role: 'status' }, icon('clock-countdown', 'ph-duotone'),
        el('p', {}, el('b', { text: 'Five-hour limit reached.' }), ` It resets at ${M.clockText(d.five.end)}, in `,
          el('span', { class: 'us-tick', 'data-until': String(d.five.end), text: M.countdown(d.five.end - Date.now()) }), '.')));
    }
    fill($('us-banners'), out);
  }

  /* ---------- the week gauge ---------- */

  function gaugeSize() {
    const vw = window.innerWidth;
    return vw < 600 ? Math.min(280, Math.max(220, vw - 110)) : vw < 1100 ? 240 : vw < 3000 ? 260 : 300;
  }

  function gaugeCard() {
    const d = data;
    const w = d.week;
    const pct = w.pct;
    const even = d.current ? w.evenPct : null;
    // On a phone the dial and the room its even-pace label needs must fit the card: the dial gives way.
    let size = gaugeSize();
    const room = window.innerWidth < 600 ? window.innerWidth - 72 : Infinity;
    while (size > 180 && size + 2 * gaugePad(size, even) > room) size -= 10;
    const pad = gaugePad(size, even);
    const projected = d.current && w.projection ? w.projection.atReset : null;
    const label = pct === null ? 'No weekly reading.'
      : `${M.pctText(pct)} of ${d.current ? 'this' : 'that'} week's allotment used${d.current && w.evenPct !== null ? `; even pace ${Math.round(w.evenPct)} percent` : ''}; ${d.current ? 'resets' : 'reset'} ${M.resetWords(w.end)}`;
    const svg = arcGauge({ size, pct, even, projected, level: w.level, label: label.replace(/ %/g, ' percent') });
    const g = gaugeGeometry(size);
    const figText = pct === null ? '-' : M.pctText(pct);
    const fig = el('div', { class: 'us-dial-centre' },
      el('b', { class: 'us-figure', text: figText }),
      el('span', { class: 'us-figure-cap', text: pct === null ? 'no reading' : w.level === 'spent' ? 'spent' : d.current ? 'of this week\'s allotment' : 'highest reading that week' }),
      pct !== null ? el('span', { class: 'us-figure-at' }, chip(w.pct === 0 && w.empty === 'since-reset' ? 'assumed' : 'observed', w.why), w.at ? ` ${M.clockText(w.at)}` : null) : null);
    // The figure fits inside the band: its width in ems (digits about 0.58, % 0.85, the rest 0.3)
    // kept to three quarters of the inner diameter, and never over 0.17 of the dial.
    const inner = 2 * (g.r - g.band / 2);
    const ems = [...figText].reduce((n, ch) => n + (/\d/.test(ch) ? 0.58 : ch === '%' ? 0.85 : 0.3), 0);
    fig.style.fontSize = `${Math.round(Math.min(size * 0.17, (inner * 0.74) / Math.max(1, ems)))}px`;
    fig.style.top = `${Math.round(g.cy)}px`;
    const dial = el('div', { class: `us-dial is-${w.level}`, width: `${size + 2 * pad}px` }, svg, fig);
    const lines2 = [];
    if (d.current) {
      lines2.push(el('p', { class: 'us-countdown' },
        el('span', { 'aria-hidden': 'true' }, 'resets in ', el('b', { class: 'us-tick', 'data-until': String(w.end), text: M.countdown(w.end - Date.now()) })),
        el('span', { class: 'sr-only', id: null, 'data-sr-until': String(w.end), text: `resets in ${M.countdown(w.end - Date.now()).replace(/ \d+ s$/, '')}` })));
    } else lines2.push(el('p', { class: 'us-countdown', text: 'ended' }));
    lines2.push(el('p', { class: 'us-reset' }, el('span', { text: M.resetText(w.end) }), chip(w.boundary?.basis, w.boundary?.label ? `The reset time is ${w.boundary.label}.` : null)));
    // The dashed arc's key, whenever the dial draws it.
    if (projected !== null && pct !== null && projected > pct + 0.2) {
      const out = w.projection.runsOutAt && w.projection.runsOutAt < w.end ? w.projection.runsOutAt : null;
      lines2.push(el('p', { class: 'us-proj-key' }, el('span', { class: `us-dash-key is-${w.level}`, 'aria-hidden': 'true' }),
        out ? `dashed: at this rate it runs out ≈ ${M.dayText(out)} ${M.clockText(out)}` : `dashed: ≈ ${M.pctText(projected)} at the reset, at this rate`));
    }
    // The thresholds: one crossed reads its time, one not yet crossed its figure alone, dimmed.
    lines2.push(el('div', { class: 'us-thresholds-row' }, el('span', { class: 'us-control-label', text: 'Thresholds' }),
      el('ul', { class: 'us-thresholds', 'aria-label': 'Thresholds, with the time each was crossed' }, (w.thresholds || []).map((t) => el('li', { class: t.crossedAt ? 'is-crossed' : null, title: t.crossedAt ? `Crossed ${M.resetWords(t.crossedAt)}` : 'Not crossed yet' },
        el('b', { text: `${t.at} %` }), t.crossedAt ? ` ${M.dayText(t.crossedAt)} ${M.clockText(t.crossedAt)}` : el('span', { class: 'sr-only', text: ' not crossed yet' }))))));
    const why = [];
    if (w.empty === 'no-file' || w.empty === 'no-limits') why.push(el('p', { class: 'empty', text: EMPTY[w.empty] }));
    else if (w.empty === 'since-reset') why.push(el('p', { class: 'empty', text: `No reading since the reset at ${M.dayText(w.start)} ${M.clockText(w.start)}: 0 % is assumed until a session draws its status line.` }));
    const sub = !d.current ? 'an earlier week' : w.level === 'spent' ? `Spent. ${(w.standby || d.standbyText || '').trim()}` : LEVEL_LINE[w.level] || LEVEL_LINE.unknown;
    return card('gauge', d.current ? 'This week\'s allotment' : `The week of ${M.rangeText(w.start, w.end)}`, 'gauge', sub,
      el('div', { class: 'us-gauge-wrap' }, dial, el('div', { class: 'us-gauge-text' }, ...lines2, ...why)));
  }

  /* ---------- pace tiles ---------- */

  function paceCard() {
    const d = data;
    const w = d.week;
    if (!d.current) {
      const row = d.weeks.find((x) => x.end === w.end);
      const per = perOf(row?.perPercent, amt);
      return card('pace', 'That week', 'trend-up', 'Pace and projection belong to the current week',
        el('div', { class: 'kpis' },
          tile('Highest reading', M.pctText(w.pct), 'the highest the status line read that week', { basis: w.pct === null ? null : 'observed', why: w.why }),
          tile('Tokens', compact(amt(d.tokens.total)), mw(), { basis: 'observed', why: d.tokens.why }),
          tile('Tokens per 1 %', per ? M.approx(compact(per), 'estimated') : '-', per ? `${mw()}, over the ${M.pctText(row.perPercent.pctSpan)} the readings saw it move` : 'needs the readings to see the percentage move 2 points', { basis: per ? 'estimated' : null, why: PER_WHY }),
          tile('Replies', num(d.tokens.replies), 'each reply once, by its id', { basis: 'observed', why: d.tokens.why })));
    }
    const p = w.pace;
    const r = w.projection;
    const rateWords = r ? (r.from === 'recent' ? `at ${w.rate?.label === 'the last 24 h of readings' ? 'the last 24 h\'s' : 'the recent'} rate, ${r.pctPerHour.toFixed(2)} % an hour` : `at the week's average, ${r.pctPerHour.toFixed(2)} % an hour`) : EMPTY.rate;
    // Only a time still ahead is a run-out time; at 100 % the week ran out at spentAt.
    const runsOut = r && r.runsOutAt && r.runsOutAt > d.now ? r.runsOutAt : null;
    const per = perOf(d.perPercent, amt);
    const left = per && w.pct !== null ? Math.max(0, 100 - w.pct) * per : null;
    const noPct = w.pct === null;
    const spent = !noPct && w.pct >= 100;
    const paceTile = tile('Pace', noPct ? '-' : M.paceText(p), noPct ? 'no reading' : `${M.pctText(w.pct)} used, ${M.pctText(w.evenPct)} of the week gone`, { tone: p && p.word === 'ahead' ? 'bad' : p && p.word === 'behind' ? 'ok' : null, basis: p ? p.basis : null, why: w.why });
    const todayTile = tile('Today', w.today ? M.pctText(w.today.pct) : '-', w.today ? (w.today.since === w.start ? 'since the reset' : 'since midnight') : 'no reading', { basis: w.today ? w.today.basis : null, why: w.today?.basis === 'estimated' ? 'Estimated: no reading before midnight, so the value then lies on the line from the reset (0 %) to the first reading.' : w.why });
    const perTile = tile('Tokens per 1 %', per ? M.approx(compact(per), 'estimated') : '-', per ? `${mw()}, over the ${M.pctText(d.perPercent.pctSpan)} the readings saw it move${spent ? '' : `; ${M.approx(compact(left), 'estimated')} left`}` : 'needs the readings to see the percentage move 2 points', { basis: per ? 'estimated' : null, why: PER_WHY });
    if (spent) {
      // The week is spent: when it ran out (observed) and when it comes back, not a projection.
      const back = el('span', {}, 'in ', el('span', { 'data-until': String(w.end), text: M.countdown(w.end - Date.now()) }), `, ${M.dayText(w.end)}`);
      return card('pace', 'Pace and projection', 'trend-up', 'The week is spent: when it ran out and when it comes back',
        el('div', { class: 'kpis' },
          paceTile,
          tile('Ran out', w.spentAt ? shortWhen(w.spentAt) : 'spent', w.spentAt ? `${M.dayText(w.spentAt)}, the first reading of 100 %` : 'the week reads 100 %', { tone: 'bad', basis: 'observed', why: w.why }),
          tile('Back', shortWhen(w.end), back, { basis: w.boundary?.basis || null, why: w.boundary?.label ? `The reset time is ${w.boundary.label}.` : null }),
          tile('Allowance', 'none left', (w.standby || d.standbyText || '').trim() || 'until the reset', { tone: 'bad', basis: 'observed', why: w.why }),
          todayTile,
          perTile));
    }
    // A projection past 100 % lands on 100 % at the reset: it runs out first, at runsOut.
    const over = r && r.atReset >= 100;
    return card('pace', 'Pace and projection', 'trend-up', 'Against an even week, and where the rate lands at the reset',
      el('div', { class: 'kpis' },
        paceTile,
        tile('At the reset', r ? M.approx(M.pctText(Math.min(100, r.atReset)), 'estimated') : '-', over ? `capped: it runs out before the reset, ${rateWords}` : rateWords, { tone: over ? 'bad' : null, basis: r ? 'estimated' : null, why: 'Estimated: the weekly percentage plus the rate times the hours left, at most 100 %.' }),
        tile('Runs out', runsOut ? M.approx(shortWhen(runsOut), 'estimated') : r ? 'not before the reset' : '-', runsOut ? `${M.dayText(runsOut)}, at that rate` : r ? 'at that rate' : EMPTY.rate, { tone: runsOut ? 'bad' : null, basis: r ? 'estimated' : null, why: 'Estimated: when the projection reaches 100 %, at the same rate.' }),
        tile('Allowance', w.allowance ? M.approx(`${w.allowance.pctPerDay.toFixed(1)} % a day`, 'estimated') : '-', w.allowance ? `to land on 100 % at the reset, ${w.allowance.daysLeft.toFixed(1)} days left` : 'no reading', { basis: w.allowance ? 'estimated' : null, why: 'Estimated: what is left, spread evenly over the days to the reset.' }),
        todayTile,
        perTile));
  }

  /* ---------- five-hour ---------- */

  function fiveCard() {
    const d = data;
    if (!d.current || !d.five) {
      const row = d.weeks.find((x) => x.end === d.week.end);
      // A past week with no five-hour reading has nothing to show: no card.
      if (!row || row.fivePeak === null) return null;
      return card('five', 'Five-hour window', 'clock-countdown', null,
        el('p', { class: 'empty', text: row && row.fivePeak !== null ? `The five-hour window belongs to now. That week's highest five-hour reading was ${M.pctText(row.fivePeak)}.` : 'The five-hour window belongs to now; that week has no five-hour reading.' }));
    }
    const f = d.five;
    const body = [];
    if (f.pct === null) {
      // One message, naming the cause: no history, or readings that carried no five-hour figure.
      const n = f.none || {};
      // Readings came, and not one carried a five-hour figure: this plan's status line sends
      // none, so the card would only ever say so. It comes back with the first figure.
      if (!d.empty.readings && n.readings && !n.withFive && !n.newestFive && !(f.windows || []).length) return null;
      let text = 'No five-hour reading yet.';
      if (d.empty.readings) text = EMPTY[d.empty.readings];
      else if (n.readings && !n.withFive) text = `The ${num(n.readings)} ${n.readings === 1 ? 'reading' : 'readings'} since ${M.dayText(n.since)} ${M.clockText(n.since)} carried no five-hour figure: Claude Code's status line sent none with ${n.readings === 1 ? 'it' : 'them'}. It shows here when one comes.`;
      else if (n.newestFive) text = `No five-hour window is open: the last five-hour figure came at ${M.dayText(n.newestFive)} ${M.clockText(n.newestFive)}, over five hours ago. A new window opens with the next message.`;
      body.push(el('p', { class: 'empty', text }));
    } else {
      body.push(el('p', { class: 'us-five-figure' }, el('b', { text: M.pctText(f.pct) }), el('span', { class: `us-level is-${f.level}`, text: f.ended ? 'window ended' : M.LEVEL_WORD[f.level] }), chip(f.basis, f.basis === 'assumed' ? 'Assumed: the window ended, and a new one starts with the next message.' : data.week.why)));
      body.push(el('div', { class: `us-meter is-${f.level}`, role: 'img', 'aria-label': `${M.pctText(f.pct)} of the five-hour limit` }, el('span', { width: `${Math.min(100, f.pct)}%` })));
      if (f.ended) body.push(el('p', { class: 'us-five-line', text: `The window ended at ${M.clockText(f.endedAt)}. A new one starts with the next message.` }));
      else if (f.end) {
        body.push(el('p', { class: 'us-five-line' }, `resets ${M.clockText(f.end)}, in `, el('b', { class: 'us-tick', 'data-until': String(f.end), text: M.countdown(f.end - Date.now()) })));
        // A projection only while the window has room left; at 100 % the figure above says it.
        if (f.projection && f.pct < 100) {
          body.push(el('p', { class: 'us-five-line' }, f.projection.hitsAt ? M.approx(`reaches 100 % at ${M.clockText(f.projection.hitsAt)}`, 'estimated') : M.approx(`${M.pctText(Math.min(100, f.projection.atReset))} at its reset`, 'estimated'), ' ', chip('estimated', 'Estimated: the window\'s percentage over the hours since it opened, carried to its reset.')));
        }
      }
    }
    const wins = f.windows || [];
    // No window this week: the message above says why, and an empty strip would only repeat it.
    if (!wins.length) return card('five', 'Five-hour window', 'clock-countdown', 'The short limit, for every Claude surface', ...body);
    const rows = wins.map((w) => ({ t: w.start, label: `${M.dayText(w.start)} ${M.clockText(w.start)} to ${M.clockText(w.end)}`, values: w.current ? { now: w.peak } : { past: w.peak } }));
    const series = [{ key: 'past', label: 'earlier windows', cls: 'open' }, { key: 'now', label: 'this window', cls: 'v1' }];
    const strip = chartCard({
      title: 'Windows this week',
      sub: 'Each five-hour window by its highest reading',
      legendItems: series,
      empty: rows.length ? null : 'No five-hour window this week yet.',
      render: (wd, tip) => columns({ width: wd, height: 110, series, rows, tip, time: { from: d.week.start, to: d.week.end, step: 5 * HOUR }, fmt: (v) => `${Math.round(v)}`, tipTitle: (r) => r.label, label: 'Five-hour windows this week by their highest reading' }),
      table: () => vizTable(['Window', 'Highest reading'], wins.map((w) => [`${M.dayText(w.start)} ${M.clockText(w.start)} to ${M.clockText(w.end)}`, M.pctText(w.peak)])),
    });
    strip.classList.add('us-inner');
    return card('five', 'Five-hour window', 'clock-countdown', 'The short limit, for every Claude surface', ...body, strip);
  }

  /* ---------- the burn chart ---------- */

  function burnCard() {
    const d = data;
    const w = d.week;
    const series = w.series || [];
    const hourly = new Map((d.tokens.hourly || []).map(([t, s]) => [t, s]));
    const now = d.now;
    const val = (t) => {
      let v = null;
      for (const [pt, pv] of series) {
        if (pt > t) break;
        v = pv;
      }
      return v;
    };
    const spent = d.current && w.pct !== null && w.pct >= 100;
    // A projection only while the week has room left and its end lies ahead of now.
    const proj = d.current && !spent && w.projection && w.pct !== null && !(w.projection.runsOutAt && w.projection.runsOutAt <= now) ? w.projection : null;
    const projEnd = proj ? (proj.runsOutAt && proj.runsOutAt < w.end ? [proj.runsOutAt, 100] : [w.end, Math.min(100, proj.atReset)]) : null;
    const projText = proj ? (proj.runsOutAt && proj.runsOutAt < w.end ? `≈ runs out ${M.dayText(proj.runsOutAt)} ${M.clockText(proj.runsOutAt)}` : `≈ ${M.pctText(Math.min(100, proj.atReset))} at the reset`) : null;
    const legendItems = [{ label: 'used (highest reading so far)', cls: 'v1', shape: 'line' }, { label: 'even pace', cls: 'open', shape: 'line' }];
    if (proj) legendItems.push({ label: 'projection', cls: 'v1', shape: 'dash' });
    const hourRows = [];
    for (let t = Math.floor(w.start / HOUR) * HOUR; t < w.end; t += HOUR) {
      const s = hourly.get(t);
      if (s) hourRows.push({ t, values: { n: amt(s) } });
    }
    let note = null;
    if (w.empty === 'no-file' || w.empty === 'no-limits') note = EMPTY[w.empty];
    else if (w.historySince && w.historySince > w.start) note = `The readings begin at ${M.dateText(w.historySince)} ${M.clockText(w.historySince)}; nothing is drawn before them.`;
    const c = chartCard({
      title: d.current ? 'How the week is going' : 'How that week went',
      key: 'usage-week-burn',
      sub: `The weekly percentage against an even week; under it, ${mw()} per hour on this machine`,
      legendItems,
      note,
      render: (wd, tip) => {
        // At most 280 high, so the week and the cards under it share a screen; less on a narrow card.
        const h = wd >= 1100 ? 280 : wd >= 700 ? 260 : wd >= 500 ? 240 : 210;
        const pts = series.map(([t, v]) => [t, v]);
        const even = [[w.start, 0], [w.end, 100]];
        const marks = [];
        for (const th of w.thresholds || []) if (th.crossedAt && th.at < 100) marks.push({ t: th.crossedAt, v: val(th.crossedAt) ?? th.at, cls: 'v1' });
        if (spent && w.spentAt) {
          // Spent: one observed mark where it ran out, and no projection.
          marks.push({ t: w.spentAt, v: 100, cls: 'v1', big: true, label: `spent ${M.clockText(w.spentAt)}`, below: true });
        } else if (d.current && w.pct !== null && pts.length) {
          // The now label goes under its dot when even pace or the projection would run through it above.
          marks.push({ t: now, v: w.pct, cls: 'v1', big: true, label: `${M.pctText(w.pct)} now`, avoid: projEnd ? [even, [[now, w.pct], projEnd]] : even });
        }
        const sers = [
          { key: 'even', label: 'even pace', cls: 'open', points: even, thin: true },
          { key: 'used', label: 'used', cls: 'v1', points: pts, step: true, area: true, end: d.current ? now : w.end },
        ];
        if (projEnd) sers.push({ key: 'proj', label: 'projection', cls: 'v1', points: [[now, w.pct], projEnd], dashed: true, endLabel: wd >= 500 ? projText : null });
        const top = lines({
          // The 90 % line's label sits at its left end, where even pace is still near 0.
          width: wd, height: h, from: w.start, to: w.end, series: sers, refs: [{ y: 90, label: 'critical, 90 %', at: 'start' }], marks, now: d.current ? now : null, nowSide: projEnd ? 'before' : 'after', tip,
          fmt: (v) => `${v} %`,
          label: `The weekly percentage over the week${w.pct !== null ? `, ${M.pctText(w.pct)}` : ''}, against even pace`,
          tipAt: (t) => {
            const rows = [];
            const u = t <= (d.current ? now : w.end) ? val(t) : null;
            if (u !== null) rows.push({ cls: 'v1', value: M.pctText(u), label: 'used' });
            rows.push({ cls: 'open', value: M.pctText(((t - w.start) / (w.end - w.start)) * 100), label: 'even pace' });
            if (projEnd && t > now) {
              const [et, ev] = projEnd;
              const pv = t >= et ? ev : w.pct + ((ev - w.pct) * (t - now)) / Math.max(1, et - now);
              rows.push({ cls: 'v1', value: M.approx(M.pctText(pv), 'estimated'), label: 'projected' });
            }
            // An hour still to come has no tokens to count, not zero.
            const hr = Math.floor(t / HOUR) * HOUR;
            if (!(d.current && hr > now)) {
              const s = hourly.get(hr);
              rows.push({ value: compact(s ? amt(s) : 0), label: `${mw()} that hour` });
            }
            return { title: `${M.dayText(t)} ${M.clockText(t)}`, rows };
          },
        });
        const bottom = columns({
          width: wd, height: 110, series: [{ key: 'n', label: mw(), cls: 'v1' }], rows: hourRows, tip, time: { from: w.start, to: w.end, step: HOUR },
          tipTitle: (r) => `${M.dayText(r.t)} ${M.clockText(r.t)} to ${M.clockText(r.t + HOUR)}`, label: `${mw()} per hour`,
        });
        // The hours share the line chart's x scale; its own time labels would only repeat the dates above.
        bottom.querySelector('.viz-xaxis')?.replaceChildren();
        return el('div', { class: 'us-burn' }, top, el('p', { class: 'us-burn-sub', text: `Tokens per hour, ${mw()}` }), bottom);
      },
      table: () => {
        const rows = [];
        for (let t = Math.floor(w.start / HOUR) * HOUR; t < Math.min(w.end, d.current ? now + HOUR : w.end); t += HOUR) {
          const s = hourly.get(t);
          const u = val(t + HOUR - 1);
          if (u === null && !s) continue;
          rows.push([`${M.dayText(t)} ${M.clockText(t)}`, u === null ? '-' : M.pctText(u), M.pctText(((t - w.start) / (w.end - w.start)) * 100), compact(s ? amt(s) : 0)]);
        }
        return vizTable(['Hour', 'Used', 'Even pace', `Tokens (${mw()})`], rows);
      },
    });
    return placed('burn', 'chart-line-up', c);
  }

  /* ---------- tokens per day by model ---------- */

  function dailyCard() {
    const d = data;
    const t = d.tokens;
    const present = new Set();
    for (const day of t.daily) for (const k of Object.keys(day.models)) present.add(Number(k));
    const series = M.modelSeries(t.models, [...present]);
    const rows = t.daily.map((day) => ({
      t: day.t, label: day.label, short: day.label, values: M.modelValues(t.models, day.models, measure), day,
    }));
    const partial = t.daily.filter((x) => x.from || x.to);
    const note = partial.length ? `The first and last days are partial: ${partial.map((x) => (x.from ? `${x.label} from ${M.clockText(x.from)}` : `${x.label} to ${M.clockText(x.to)}`)).join(', ')}.` : null;
    const c = chartCard({
      title: 'Tokens per day, by model',
      sub: `${M.measureOf(measure).label} on this machine, each local day the week touches`,
      legendItems: series,
      note,
      empty: d.empty.tokens === 'none-in-window' ? EMPTY.tokens : null,
      render: (wd, tip) => columns({
        width: wd, height: 230, series, rows, tip, label: `${mw()} per day by model`,
        tipTitle: (r) => `${r.label}${r.day.from ? `, from ${M.clockText(r.day.from)}` : ''}${r.day.to ? `, to ${M.clockText(r.day.to)}` : ''}${r.day.pctDelta !== null ? ` · ${r.day.pctDelta >= 0 ? '+' : ''}${M.pctText(r.day.pctDelta)} of the week` : ''}`,
      }),
      table: () => vizTable(['Day', ...series.map((s) => s.label), 'All models', 'Weekly % change', 'Per 1 %'], rows.map((r) => {
        const total = Object.values(r.values).reduce((a, b) => a + b, 0);
        const dp = r.day.pctDelta;
        return [r.label, ...series.map((s) => compact(r.values[s.key] || 0)), compact(total), dp === null ? '-' : M.pctText(dp), dp !== null && dp >= 1 ? M.approx(compact(total / dp), 'estimated') : '-'];
      })),
    });
    return placed('daily', 'chart-bar', c);
  }

  /* ---------- hour by day ---------- */

  function heatCard() {
    const d = data;
    const h = heat4w ? d.tokens.heat4w : d.tokens.heat;
    const vals = new Map((h.cells || []).map(([r, c, s]) => [`${r}|${c}`, s]));
    const now = d.now;
    const rows = h.days.map((day, ri) => {
      const cells = [];
      for (let c = 0; c < 24; c++) {
        if (!heat4w) {
          const t0 = new Date(day.t);
          t0.setHours(c, 0, 0, 0);
          const t = t0.getTime();
          // Hours outside the week or still to come draw nothing.
          if (t + HOUR <= d.week.start || t >= d.week.end || t > now) {
            cells.push(null);
            continue;
          }
        }
        const s = vals.get(`${ri}|${c}`);
        cells.push(s ? amt(s) : 0);
      }
      return { label: day.label, short: (day.label || '').slice(0, 3), cells, day };
    });
    const all = rows.flatMap((r) => r.cells.filter((v) => v !== null));
    const bins = M.heatBins(all);
    let nowCell = null;
    if (!heat4w && d.current) {
      const nd = new Date(now);
      const day = new Date(now);
      day.setHours(0, 0, 0, 0);
      const ri = h.days.findIndex((x) => x.t === day.getTime());
      if (ri >= 0) nowCell = { row: ri, col: nd.getHours() };
    }
    // The legend: none, then each bin with its range in the measure.
    const ranges = [];
    if (bins.length) {
      ranges.push({ text: `up to ${compact(bins[0])}`, v: bins[0] });
      for (let i = 1; i < bins.length; i++) ranges.push({ text: `${compact(bins[i - 1])} to ${compact(bins[i])}`, v: bins[i] });
      ranges.push({ text: `over ${compact(bins[bins.length - 1])}`, v: bins[bins.length - 1] + 1 });
    }
    const swatches = [el('li', {}, el('span', { class: 'viz-key viz-heat-key viz-heat-0', 'aria-hidden': 'true' }), 'none'),
      ...ranges.map((r) => el('li', {}, el('span', { class: `viz-key viz-heat-key viz-heat-${M.binOf(r.v, bins)}`, 'aria-hidden': 'true' }), r.text))];
    const seg = el('div', { class: 'seg us-seg', role: 'group', 'aria-label': 'Which weeks' },
      el('button', { type: 'button', 'aria-pressed': String(!heat4w), onclick: () => { heat4w = false; remember(); draw(true); } }, 'This week'),
      el('button', { type: 'button', 'aria-pressed': String(heat4w), disabled: !d.tokens.heat4w.weeks, title: d.tokens.heat4w.weeks ? null : 'No earlier week in the index yet', onclick: () => { heat4w = true; remember(); draw(true); } }, heat4w ? `Last ${d.tokens.heat4w.weeks} ${d.tokens.heat4w.weeks === 1 ? 'week' : 'weeks'}` : 'Last 4 weeks'));
    const c = chartCard({
      title: 'Hour by day',
      sub: heat4w ? `An average week of the last ${d.tokens.heat4w.weeks || 4}, ${mw()} by weekday and hour` : `${M.measureOf(measure).label} by local day and hour`,
      empty: all.some((v) => v > 0) ? null : heat4w ? 'No earlier week in the index yet.' : EMPTY.tokens,
      render: (wd, tip) => {
        // Hours across while a cell keeps 17 px; turned, days across, only on a phone-width card.
        const turned = wd < 480;
        return el('div', { class: 'us-heat' }, heatmap({
          width: wd, rows, cols: 24, bins, binOf: M.binOf, turned, now: nowCell, tip, label: `${mw()} by day and hour`,
          cellTip: (ri, ci) => {
            const r = rows[ri];
            const s = vals.get(`${ri}|${ci}`);
            const hr = (x) => M.clockText(new Date(2026, 0, 1, x % 24).getTime()).replace(':00', '');
            return {
              title: `${r.label}, ${hr(ci)} to ${hr(ci + 1)}${heat4w ? ' (average week)' : ''}`,
              rows: [{ cls: 'v1', value: compact(r.cells[ci] || 0), label: mw() }, ...(s ? M.TYPES.map((name, i) => ({ value: compact(s[i]), label: name.toLowerCase() })) : [])],
            };
          },
        }));
      },
      table: () => vizTable(['Day', ...Array.from({ length: 24 }, (_, i) => hourShort(i))], rows.map((r) => [r.label, ...r.cells.map((v) => (v === null ? '' : compact(v)))])),
    });
    // The bins' legend and the week switch sit under the title, above what they scope.
    const head = c.querySelector('.viz-head');
    head.after(el('div', { class: 'us-heat-controls' }, seg, el('ul', { class: 'viz-legend us-heat-legend', 'aria-label': 'Bins' }, swatches)));
    return placed('heat', 'grid-four', c);
  }

  /* ---------- breakdowns ---------- */

  function projCard() {
    const t = data.tokens;
    const rows = t.byProject.map((p) => ({ label: p.name, full: p.kind === 'private' ? `${p.name}: kept private, folded into one row` : p.name, values: { n: amt(p.split) }, kind: p.kind }));
    const fixed = rows.filter((r) => r.kind === 'other' || r.kind === 'private');
    const ranked = rows.filter((r) => r.kind !== 'other' && r.kind !== 'private').sort((a, b) => b.values.n - a.values.n);
    const list = [...ranked, ...fixed].filter((r) => r.values.n > 0 || r.kind === 'private');
    const total = list.reduce((s, r) => s + r.values.n, 0);
    const c = chartCard({
      title: 'By project',
      sub: `${M.measureOf(measure).label}; the clients lane by its code only`,
      empty: list.length ? null : data.empty.tokens === 'scanning' ? 'Reading the transcripts.' : EMPTY.tokens,
      render: (wd, tip) => hbars({ width: wd, series: [{ key: 'n', label: mw(), cls: 'v1' }], rows: list, tip, labelWidth: 180, label: `${mw()} by project` }),
      table: () => vizTable(['Project', 'Tokens', 'Share'], list.map((r) => [r.label, compact(r.values.n), total ? `${((r.values.n / total) * 100).toFixed(1)} %` : '-'])),
    });
    return placed('proj', 'folders', c);
  }

  function modelCard() {
    const t = data.tokens;
    const bySlot = new Map();
    for (const m of t.byModel) {
      const slot = M.slotOf(t.models, m.index);
      const key = slot ? `m${m.index}` : 'other';
      const e = bySlot.get(key) || { key, label: slot ? M.modelLabel(t.models.find((x) => x.index === m.index)?.id) : 'Other models', cls: M.slotCls(slot), slot: slot || 9, n: 0 };
      e.n += amt(m.split);
      bySlot.set(key, e);
    }
    const list = [...bySlot.values()].filter((e) => e.n > 0).sort((a, b) => b.n - a.n);
    const series = list.map((e) => ({ key: e.key, label: e.label, cls: e.cls }));
    const rows = list.map((e) => ({ label: e.label, values: { [e.key]: e.n } }));
    const total = list.reduce((s, e) => s + e.n, 0);
    const c = chartCard({
      title: 'By model',
      sub: `${M.measureOf(measure).label}; each model keeps its colour week to week`,
      empty: list.length ? null : EMPTY.tokens,
      render: (wd, tip) => hbars({ width: wd, series, rows, tip, labelWidth: 130, label: `${mw()} by model` }),
      table: () => vizTable(['Model', 'Tokens', 'Share'], list.map((e) => [e.label, compact(e.n), total ? `${((e.n / total) * 100).toFixed(1)} %` : '-'])),
    });
    return placed('model', 'cpu', c);
  }

  function kindCard() {
    const t = data.tokens;
    const rows = t.byKind.map((k) => ({ label: KIND_WORD[k.key] || k.label, values: { n: amt(k.split) } }));
    const total = rows.reduce((s, r) => s + r.values.n, 0);
    const c = chartCard({
      title: 'By kind',
      sub: `${M.measureOf(measure).label}: who did the work`,
      empty: total ? null : EMPTY.tokens,
      render: (wd, tip) => hbars({ width: wd, series: [{ key: 'n', label: mw(), cls: 'v1' }], rows, tip, labelWidth: 140, label: `${mw()} by kind` }),
      table: () => vizTable(['Kind', 'Tokens', 'Share'], rows.map((r) => [r.label, compact(r.values.n), total ? `${((r.values.n / total) * 100).toFixed(1)} %` : '-'])),
    });
    return placed('kind', 'users-three', c);
  }

  function typeCard() {
    const s = data.tokens.total;
    const total = s.reduce((a, b) => a + b, 0);
    const inMeasure = new Set(M.measureOf(measure).types);
    const rows = M.TYPES.map((label, i) => ({ label, value: s[i], share: total ? s[i] / total : 0, note: inMeasure.has(i) && measure !== 'all' ? 'in the measure' : null, dim: !inMeasure.has(i) })).sort((a, b) => b.value - a.value);
    return card('type', 'By token type', 'stack', 'Every type, whatever the measure; shares of all tokens',
      total ? el('div', { class: 'table-wrap' }, meterList({ rows })) : el('p', { class: 'empty', text: EMPTY.tokens }),
      total ? el('p', { class: 'viz-note', text: 'Most of it is cache read: every turn reads the context again.' }) : null);
  }

  /* ---------- earlier weeks ---------- */

  function weeksCard() {
    const d = data;
    const t = d.tokens;
    const weeks = d.weeks;
    const earlier = weeks.filter((w) => !w.current);
    const open = (w) => {
      if (w.current) week = null;
      else week = w.end;
      remember();
      load();
    };
    const peakSeries = [{ key: 'past', label: 'earlier weeks', cls: 'open' }, { key: 'now', label: 'this week', cls: 'v1' }];
    const peakRows = weeks.map((w) => ({ label: M.rangeText(w.start, w.end), short: M.rangeText(w.start, w.end).replace(' to ', '–'), values: w.peak === null ? {} : w.current ? { now: w.peak } : { past: w.peak }, w }));
    const present = new Set();
    for (const w of weeks) for (const k of Object.keys(w.models || {})) present.add(Number(k));
    const mSeries = M.modelSeries(t.models, [...present]);
    const tokRows = weeks.map((w) => ({ label: M.rangeText(w.start, w.end), short: M.rangeText(w.start, w.end).replace(' to ', '–'), values: M.modelValues(t.models, w.models, measure), w }));
    const peaks = chartCard({
      title: 'Highest reading per week',
      sub: 'The highest the status line read in each week',
      legendItems: peakSeries,
      empty: weeks.some((w) => w.peak !== null) ? null : 'No week has a reading yet.',
      render: (wd, tip) => columns({ width: wd, height: 200, series: peakSeries, rows: peakRows, tip, fmt: (v) => `${Math.round(v)}`, label: 'Highest weekly reading per week', tipTitle: (r) => `${r.label}${r.w.current ? ' (this week)' : ''}`, onPick: (r) => open(r.w), labelLast: true }),
      table: () => vizTable(['Week', 'Highest reading'], peakRows.map((r) => [r.label, r.w.peak === null ? 'no reading' : M.pctText(r.w.peak)])),
    });
    const toks = chartCard({
      title: 'Tokens per week, by model',
      sub: `${M.measureOf(measure).label} on this machine`,
      legendItems: mSeries,
      empty: weeks.some((w) => (w.split || []).some(Boolean)) ? null : 'No tokens in the index yet.',
      render: (wd, tip) => columns({ width: wd, height: 200, series: mSeries, rows: tokRows, tip, label: `${mw()} per week by model`, tipTitle: (r) => `${r.label}${r.w.current ? ' (this week so far)' : ''}`, onPick: (r) => open(r.w), labelLast: true }),
      table: () => vizTable(['Week', ...mSeries.map((s) => s.label)], tokRows.map((r) => [r.label, ...mSeries.map((s) => compact(r.values[s.key] || 0))])),
    });
    peaks.classList.add('us-inner');
    toks.classList.add('us-inner');
    const shown = week;
    // The figures first, so a narrow card shows them before it scrolls; with the Output measure
    // the second token column is all tokens, not output twice.
    const second = measure === 'output' ? { head: 'All tokens', of: (w) => M.amount(w.split, 'all') } : { head: 'Output', of: (w) => w.split?.[3] || 0 };
    const heads = [
      { text: 'Week' }, { text: 'Highest', num: true }, { text: `Tokens (${M.measureOf(measure).label.toLowerCase()})`, num: true },
      { text: 'Per 1 %', num: true, title: 'Tokens per 1 %, estimated: the tokens over the points the percentage moved while readings were kept, as in Pace and projection' },
      { text: '5 h peak', num: true }, { text: second.head, num: true }, { text: 'Ended' }, { text: 'Boundary' },
    ];
    const table = el('div', { class: 'table-wrap us-weeks-table' }, el('table', {},
      el('thead', {}, el('tr', {}, heads.map((h) => el('th', { scope: 'col', class: h.num ? 'num' : null, title: h.title || null, text: h.text })))),
      el('tbody', {}, weeks.slice().reverse().map((w) => {
        const tokens = amt(w.split);
        const per = perOf(w.perPercent, amt);
        const isShown = (shown === null && w.current) || shown === w.end;
        return el('tr', { class: `is-plain${isShown ? ' is-shown' : ''}` },
          el('th', { scope: 'row' }, el('button', { type: 'button', class: 'us-week-link', 'aria-current': isShown ? 'true' : null, onclick: () => open(w), title: w.current ? 'Show this week' : 'Show that week' }, `${M.rangeText(w.start, w.end)}${w.current ? ' (this week)' : ''}`)),
          el('td', { class: 'num', text: w.peak === null ? 'no reading' : M.pctText(w.peak) }),
          el('td', { class: 'num', text: compact(tokens) }),
          el('td', { class: 'num', title: per ? PER_WHY : null, text: per ? M.approx(compact(per), 'estimated') : '-' }),
          el('td', { class: 'num', text: w.fivePeak === null ? '-' : M.pctText(w.fivePeak) }),
          el('td', { class: 'num', text: compact(second.of(w)) }),
          el('td', { text: w.current ? 'not yet' : M.resetText(w.end) }),
          el('td', {}, chip(w.boundary)));
      }))));
    const oldest = t.status.oldest;
    const note = earlier.length ? 'A column or a week opens that week; Back to this week, in the status row, returns.'
      : `Earlier weeks appear as the history grows.${d.week.historySince ? ` Readings began on ${M.dateText(d.week.historySince)}` : ''}${oldest ? `; transcripts reach back to ${M.dateText(oldest)}` : ''}.`;
    return card('weeks', 'Earlier weeks', 'calendar-dots', 'Each week from one reset to the next, oldest first in the charts',
      el('div', { class: 'us-weeks' }, peaks, toks, table), el('p', { class: 'viz-note', text: note }));
  }

  /* ---------- drawing ---------- */

  function draw(force = false) {
    if (!data || !shown) return;
    $('us-grid').classList.remove('is-stale');
    drawStatus();
    drawBanners();
    const key = `${data.stamp}|${measure}|${heat4w}|${week}|${gaugeSize()}`;
    if (!force && key === drawnKey) return;
    drawnKey = key;
    // In reading order: where the week stands, what is eating it, then how it went and the weeks before.
    const five = fiveCard();
    // Without the five-hour card the gauge takes its place, so the grid keeps no hole.
    $('us-grid').classList.toggle('no-five', !five);
    fill($('us-grid'), gaugeCard(), paceCard(), five, projCard(), modelCard(), kindCard(), typeCard(), burnCard(), dailyCard(), heatCard(), weeksCard());
    fill($('us-how'), how([
      'The percentages are the status line\'s readings: Claude Code sends them with every status line it draws, and statusline-command.sh keeps one line in ~/.claude/state/usage/rate-limits.jsonl each time a value changes.',
      'They cover every Claude surface on the account: this machine\'s terminals, the desktop app and cloud sessions.',
      'Inside a window usage only grows, so a lower reading from an idle session is stale and the highest reading so far is the value.',
      'The tokens are this machine\'s Claude Code transcripts, each reply counted once by its id across every file; desktop chats and cloud sessions leave no transcript here, and Claude Code\'s own small helper calls are not in them.',
      'Observed figures were read; estimated ones (written with ≈) are worked out from them; assumed ones stand in where nothing was read.',
      'Pace compares the share used with the share of the week gone: behind means room to spare, ahead means spending faster than an even week allows.',
      'Tokens per 1 % divides the tokens by the points the percentage moved while readings were kept, the same way in the pace card and the weeks table, so it reads low when desktop chats or cloud sessions were busy.',
      ...data.notes.filter((n) => !/^Desktop chats and cloud sessions/.test(n)),
    ].join(' '), 'How to read this'));
    collectTicks();
  }

  function collectTicks() {
    ticking = [...document.querySelectorAll('#view-usage [data-until]')];
    srMinute = -1;
  }

  function tick(now) {
    if (!shown) return;
    for (const n of ticking) n.textContent = M.countdown(Number(n.dataset.until) - now);
    const minute = Math.floor(now / 60000);
    if (minute !== srMinute) {
      srMinute = minute;
      for (const n of document.querySelectorAll('#view-usage [data-sr-until]')) n.textContent = `resets in ${M.countdown(Number(n.dataset.srUntil) - now).replace(/ \d+ s$/, '')}`;
    }
    // A countdown that reached zero: the window turned, so ask again.
    if (data && data.current && data.week.end <= now && !tick.asked) {
      tick.asked = true;
      load().finally(() => { tick.asked = false; });
    }
  }

  let lastSize = gaugeSize();
  window.addEventListener('resize', () => {
    if (!shown) return;
    const s = gaugeSize();
    if (s !== lastSize) {
      lastSize = s;
      draw(true);
    }
  });

  return {
    panel: 'view-usage',
    show(params) {
      const was = shown;
      shown = true;
      const m = params.get('measure');
      if (m) measure = M.measureOf(m).key;
      heat4w = params.get('heat') === '4w';
      const wk = params.get('week');
      const want = wk && /^\d{1,15}$/.test(wk) ? Number(wk) : null;
      const changed = want !== week;
      week = want;
      if (!stopTick) stopTick = onTick(tick);
      if (!was || changed || !data) load().then(schedule);
      else draw(true);
    },
    hide() {
      shown = false;
      clearTimeout(timer);
      stopTick?.();
      stopTick = null;
    },
    /** The masthead's Week meter is drawn by app.js; the view reloads on its own clock. */
    onState() { /* loaded when shown and every 15 s */ },
  };
}

/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch Charts (digiSpace Edition - v1.3)
 *     - File Name: chart.js
 *     - Relative Path: web/chart.js
 *     - Artifact Type: javascript
 *     - Version: 1.3.0
 *     - Date: 12/11/2026
 *     - Update: Friday, December 11, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.3.0 (12/11/2026) — A chart's Table or Chart choice is kept by its key (its
 *       title unless given one), across redraws, such as a change of weeks, and
 *       reloads: tableChosen() and chooseTable(). A turned heat map's day columns widen
 *       to 64 px, so it fills its card. hbars() widens its label column for longer labels, to
 *       40 % of the chart, and cuts a label still longer to fit (fitLabel), so none runs
 *       past its card.
 *     - 1.2.1 (12/11/2026) —
 *       timeTicks() steps down to 1, 2 and 5 s, so the Timeline zoomed to
 *       its five seconds has a time on its axis.
 *     - 1.2.0 (12/09/2026) [dendogg + Anthropic - Claude Opus 5.5] — The
 *       gauge takes side room for its even-pace label (gaugePad); heatmap
 *       cells grow to 60 px with the 12-hour clock on its axis
 *       (heatHourTicks); in lines(), a reference label at either end or past
 *       the now line, above or under its line, where least is in its way, a
 *       mark's label under its dot where a line or the now label would cross
 *       it, end and mark labels before their point near the right edge, and
 *       the now label before its line (nowSide); band labels counted back
 *       from the last, the last kept inside the chart.
 *     - 1.1.0 (12/09/2026) [dendogg + Anthropic - Claude Opus 5.5] — For the
 *       Usage tab: the arc gauge (track, fill, notches, the even-pace mark
 *       and the projection), a line chart over a time window with reference
 *       lines, a now line, end labels and a crosshair tooltip, the hour by
 *       day heatmap (turned to a column per day on a narrow card, arrow keys
 *       between cells) and a table of meters; their geometry (arcPath,
 *       gaugeGeometry, burnGeometry, dayTicks, heatLayout) pure and tested.
 *     Earlier entries: see CHANGELOG.md
 *
 * ✒ Description:
 *     The page's charts, drawn as SVG from plain series: stacked or single
 *     columns on a band or a time axis, ranked horizontal bars, a step area,
 *     lines over a time window, an arc gauge, an hour by day heatmap and a
 *     table of meters. Each sits in a card with its title, a legend for two or more
 *     series, a tooltip on hover and on keyboard focus, and a table view of
 *     the same numbers. Colours come from classes the stylesheet maps to the
 *     validated palette, so both themes are the stylesheet's business.
 *
 * ✒ Key Features:
 *     - Thin marks: columns and bars at most 24 px, a 4 px rounded data end
 *       square at the baseline, a 2 px surface gap between stacked parts
 *     - Hairline solid gridlines on clean ticks; compact figures on an axis
 *       that reaches ten thousand
 *     - Time ticks on whole minutes or hours, the date where a day changes
 *     - The hit target of a column is its whole band, full height; arrow keys
 *       move through the columns when the chart has focus
 *     - Every label goes in with textContent, never as markup
 *     - The gauge is a 240° arc, clockwise from -120° to 120° through
 *       twelve o'clock; its figure is laid over it in HTML
 *     - The heatmap's five steps of one hue are --heat-1 to --heat-5, set
 *       in each theme's block and validated against its chart surface
 *
 * ✒ Usage Instructions:
 *     import { chartCard, columns } from './chart.js';
 *     box.append(chartCard({ title, legend, render: (w, tip) => columns({ width: w, ... }), table }));
 *
 * ✒ Other Important Information:
 *     - Dependencies: core.js
 *     - Compatible platforms: current evergreen browsers
 *     - The page's policy refuses style attributes: positions go through the
 *       CSSOM and colours through classes
 * ----------------------------------------------------------------------------
 */

import { el, fill, icon, store } from './core.js';

const NS = 'http://www.w3.org/2000/svg';
const pad2 = (n) => String(n).padStart(2, '0');

/** An SVG element: attributes by setAttribute, `class`, `text` and on* handlers as el() takes them. */
export function S(tag, attrs = {}, ...kids) {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'text') n.textContent = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v === true ? '' : String(v));
  }
  for (const c of kids.flat()) if (c !== null && c !== undefined && c !== false) n.append(c);
  return n;
}

/** 1,284 / 12.9K / 2.3M: in full under ten thousand, compact from there. */
export function compact(n) {
  if (n === null || n === undefined || !Number.isFinite(n)) return '-';
  const a = Math.abs(n);
  // Trailing zeros go: 2M, not 2.00M; 2.5 h stays 2.5.
  const trim = (s) => s.replace(/\.0+(?=[KMB]?$)/, '').replace(/(\.\d*?[1-9])0+(?=[KMB]?$)/, '$1');
  if (a < 10000) return Number.isInteger(n) || a >= 100 ? Math.round(n).toLocaleString('en-US') : trim(n.toFixed(1));
  if (a < 1e6) return trim(`${(n / 1e3).toFixed(a < 1e5 ? 1 : 0)}K`);
  if (a < 1e9) return trim(`${(n / 1e6).toFixed(a < 1e7 ? 2 : 1)}M`);
  return trim(`${(n / 1e9).toFixed(1)}B`);
}

/** A clean top for an axis and its ticks: 0 and three or four round steps. */
export function ticksFor(max, count = 4, integer = true) {
  if (!(max > 0)) return { top: 1, ticks: [0, 1] };
  const raw = max / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  let step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) || 10 * mag;
  // A count never steps by a fraction: one commit is not four quarter-ticks.
  if (integer) step = Math.max(1, Math.ceil(step));
  const top = Math.ceil(max / step) * step;
  const ticks = [];
  for (let v = 0; v <= top + step / 2; v += step) ticks.push(Math.round(v * 1e6) / 1e6);
  return { top, ticks };
}

/** 8:30 PM, or 8:30:15 PM when the axis needs seconds. */
export function hm(t, seconds = false) {
  const d = new Date(t);
  let h = d.getHours();
  const ap = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${pad2(d.getMinutes())}${seconds ? `:${pad2(d.getSeconds())}` : ''} ${ap}`;
}
const md = (t) => {
  const d = new Date(t);
  return `${pad2(d.getMonth() + 1)}/${pad2(d.getDate())}`;
};

// Down to a second: the Timeline zooms to five seconds, and a window that short holds no tick
// ten seconds apart.
const TIME_STEPS = [1, 2, 5, 10, 15, 30, 60, 120, 300, 600, 900, 1800, 3600, 7200, 10800, 21600, 43200, 86400].map((s) => s * 1000);
/** Ticks on whole seconds, minutes or hours; a tick where the day changes carries the date. */
export function timeTicks(from, to, max = 6) {
  const span = Math.max(1, to - from);
  const step = TIME_STEPS.find((s) => span / s <= max) || 86400000 * Math.ceil(span / max / 86400000);
  const offset = new Date(from).getTimezoneOffset() * 60000;
  let t = Math.ceil((from - offset) / step) * step + offset;
  const out = [];
  let lastDay = new Date(from).toDateString();
  for (; t <= to; t += step) {
    const day = new Date(t).toDateString();
    out.push({ t, label: day !== lastDay ? `${md(t)} ${hm(t)}` : hm(t, step < 60000) });
    lastDay = day;
  }
  return out;
}

/** A rectangle with its data end rounded: up for a column, right for a bar. */
function endPath(x, y, w, h, r, dir) {
  if (w <= 0 || h <= 0) return '';
  if (dir === 'up') {
    const q = Math.min(r, w / 2, h);
    return `M${x},${y + h}V${y + q}Q${x},${y} ${x + q},${y}H${x + w - q}Q${x + w},${y} ${x + w},${y + q}V${y + h}Z`;
  }
  const q = Math.min(r, h / 2, w);
  return `M${x},${y}H${x + w - q}Q${x + w},${y} ${x + w},${y + q}V${y + h - q}Q${x + w},${y + h} ${x + w - q},${y + h}H${x}Z`;
}

/** The legend: a swatch beside each label, a short line for a line series. */
export function legend(items) {
  return el('ul', { class: 'viz-legend' }, items.map((it) => el('li', {},
    el('span', { class: `viz-key${it.shape ? ` is-${it.shape}` : ''} c-${it.cls}`, 'aria-hidden': 'true' }), it.label)));
}

/** A tooltip for a host: a title and rows, the value first and the series after it. */
export function tooltip(host) {
  const box = el('div', { class: 'viz-tip', role: 'tooltip', hidden: true });
  return {
    node: box,
    show(x, y, title, rows) {
      fill(box,
        title ? el('p', { class: 'viz-tip-title', text: title }) : null,
        ...rows.map((r) => el('p', { class: 'viz-tip-row' },
          r.cls ? el('span', { class: `viz-key is-line c-${r.cls}`, 'aria-hidden': 'true' }) : null,
          el('b', { text: r.value }), r.label ? el('span', { text: r.label }) : null)),
      );
      box.hidden = false;
      const hb = host.getBoundingClientRect();
      const w = box.offsetWidth;
      const h = box.offsetHeight;
      let left = x - hb.left + 14;
      if (left + w > hb.width - 4) left = x - hb.left - w - 14;
      let top = y - hb.top - h - 10;
      if (top < 4) top = y - hb.top + 16;
      box.style.left = `${Math.max(4, left)}px`;
      box.style.top = `${top}px`;
    },
    hide() {
      box.hidden = true;
    },
  };
}

/** Which charts show their table, by key, in the browser's storage under agent-watch.tables. */
function tableChoices() {
  try {
    const v = JSON.parse(store.get('tables') || '{}');
    return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  } catch {
    return {};
  }
}

/** Whether the chart with this key was last left showing its table. */
export function tableChosen(key) {
  return tableChoices()[key] === 1;
}

/** Keep a chart's choice: its table (on) or its chart (off, the default, so nothing is kept). */
export function chooseTable(key, on) {
  const c = tableChoices();
  if (on) c[key] = 1;
  else delete c[key];
  store.set('tables', Object.keys(c).length ? JSON.stringify(c) : null);
}

/**
 * A chart in its card: the title, an optional subtitle and legend, a note, and a toggle between the
 * chart and a table of the same numbers. render(width, tip) returns the SVG; it is drawn again when
 * the card's width changes. The toggle's choice is kept by key, the title unless one is given, so a
 * card built again, as when its weeks change, opens as it was left.
 */
export function chartCard({ title, key = null, sub = null, legendItems = null, note = null, render, table, wide = false, empty = null }) {
  const body = el('div', { class: 'viz-body' });
  const card = el('section', { class: `viz-card${wide ? ' is-wide' : ''}` });
  const tip = tooltip(card);
  const id = key || title;
  let asTable = !!table && tableChosen(id);
  let lastW = 0;
  const toggle = el('button', { type: 'button', class: 'viz-toggle', 'aria-pressed': 'false', title: 'Show these numbers as a table' });
  const label = () => {
    toggle.setAttribute('aria-pressed', String(asTable));
    toggle.replaceChildren(icon(asTable ? 'chart-bar' : 'table'), asTable ? 'Chart' : 'Table');
  };
  label();
  const draw = () => {
    if (empty) {
      fill(body, el('p', { class: 'empty', text: empty }));
      return;
    }
    if (asTable) {
      fill(body, el('div', { class: 'table-wrap viz-table' }, table()));
      return;
    }
    const w = Math.max(240, Math.floor(body.clientWidth || card.clientWidth || 600));
    lastW = w;
    fill(body, render(w, tip));
  };
  toggle.addEventListener('click', () => {
    asTable = !asTable;
    chooseTable(id, asTable);
    label();
    tip.hide();
    draw();
  });
  fill(card,
    tip.node,
    el('header', { class: 'viz-head' },
      el('div', {}, el('h4', { class: 'viz-title', text: title }), sub ? el('p', { class: 'viz-sub', text: sub }) : null),
      empty ? null : toggle),
    legendItems && legendItems.length > 1 && !empty ? legend(legendItems) : null,
    body,
    note ? el('p', { class: 'viz-note', text: note }) : null,
  );
  const ro = new ResizeObserver(() => {
    const w = Math.floor(body.clientWidth);
    if (!asTable && w && Math.abs(w - lastW) > 8) draw();
  });
  ro.observe(body);
  card.redraw = draw;
  queueMicrotask(draw);
  return card;
}

/** A plot frame: margins, y gridlines with their labels, and the baseline. */
function frame(width, height, top, { left = 46, right = 12, topPad = 10, bottom = 26, fmt = compact, integer = true } = {}) {
  const m = { left, right, top: topPad, bottom };
  const pw = Math.max(10, width - m.left - m.right);
  const ph = Math.max(10, height - m.top - m.bottom);
  const { top: max, ticks } = ticksFor(top, 4, integer);
  const y = (v) => m.top + ph - (v / max) * ph;
  const grid = S('g', { class: 'viz-gridlines' }, ticks.map((v) => S('g', {},
    S('line', { x1: m.left, x2: m.left + pw, y1: y(v), y2: y(v), class: v === 0 ? 'viz-base' : 'viz-gridline' }),
    S('text', { x: m.left - 8, y: y(v) + 4, 'text-anchor': 'end', class: 'viz-tick', text: fmt(v) }))));
  return { m, pw, ph, y, max, grid };
}

/**
 * Columns, stacked by series, on a band axis (rows in order) or a time axis (rows with t, and from,
 * to and step). Each row: { label?, t?, values: { key: n }, title? }.
 */
export function columns({ width, height = 200, series, rows, tip, time = null, bands = null, marker = null, fmt = compact, integer = true, tipTitle = null, onPick = null, label = 'Chart', labelLast = false }) {
  const totals = rows.map((r) => series.reduce((s, k) => s + (r.values[k.key] || 0), 0));
  const f = frame(width, height, Math.max(1, ...totals), { fmt, integer, topPad: bands && bands.length && time ? 34 : 10 });
  const n = rows.length;
  const band = f.pw / Math.max(1, time ? Math.ceil((time.to - time.from) / time.step) : n);
  const xOf = (r, i) => (time ? f.m.left + ((r.t - time.from) / (time.to - time.from)) * f.pw : f.m.left + i * band);
  const bw = Math.max(2, Math.min(24, band * 0.72));
  const marks = S('g', { class: 'viz-marks' });
  const hits = S('g', { class: 'viz-hits' });
  const svg = S('svg', { class: 'viz', width, height, viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': label, tabindex: '0' });
  let active = -1;
  const show = (i, cx, cy) => {
    if (i < 0 || i >= n) return;
    active = i;
    for (const g of marks.children) g.classList.toggle('is-dim', Number(g.dataset.i) !== i);
    const r = rows[i];
    const list = series.filter((s) => r.values[s.key]).map((s) => ({ cls: s.cls, value: fmt(r.values[s.key]), label: s.label }));
    if (marker && r.values[marker.key]) list.push({ cls: marker.cls, value: fmt(r.values[marker.key]), label: marker.label });
    tip.show(cx, cy, tipTitle ? tipTitle(r, i) : r.label, list.length ? list : [{ value: '0', label: 'nothing' }]);
  };
  const clear = () => {
    active = -1;
    for (const g of marks.children) g.classList.remove('is-dim');
    tip.hide();
  };
  rows.forEach((r, i) => {
    const x0 = xOf(r, i) + (band - bw) / 2;
    const g = S('g', { 'data-i': String(i) });
    let acc = 0;
    const present = series.filter((s) => r.values[s.key] > 0);
    present.forEach((s, k) => {
      const v = r.values[s.key];
      const yTop = f.y(acc + v);
      const yBot = f.y(acc);
      const gap = k > 0 ? 2 : 0; // the surface gap between stacked parts
      const h = Math.max(0, yBot - yTop - gap);
      const isTop = k === present.length - 1;
      g.append(S('path', { d: isTop ? endPath(x0, yTop, bw, h, 4, 'up') : `M${x0},${yTop}h${bw}v${h}h${-bw}Z`, class: `viz-mark c-${s.cls}` }));
      acc += v;
    });
    // A marker above the stack: a count of something that is not part of it, such as errors.
    if (marker && r.values[marker.key]) g.append(S('circle', { cx: x0 + bw / 2, cy: f.y(acc) - 9, r: 4, class: `viz-dot c-${marker.cls}` }));
    marks.append(g);
    hits.append(S('rect', {
      x: xOf(r, i), y: f.m.top, width: Math.max(band, 1), height: f.ph, class: `viz-hit${onPick ? ' is-pick' : ''}`,
      onpointermove: (e) => show(i, e.clientX, e.clientY),
      onpointerleave: clear,
      onclick: onPick ? () => onPick(r, i) : null,
    }));
  });
  // The x axis: time ticks, or a label under every few bands.
  const xAxis = S('g', { class: 'viz-xaxis' });
  if (time) {
    for (const tk of timeTicks(time.from, time.to, Math.max(2, Math.floor(f.pw / 110)))) {
      const x = f.m.left + ((tk.t - time.from) / (time.to - time.from)) * f.pw;
      xAxis.append(S('line', { x1: x, x2: x, y1: f.m.top + f.ph, y2: f.m.top + f.ph + 4, class: 'viz-base' }),
        S('text', { x, y: height - 6, 'text-anchor': 'middle', class: 'viz-tick', text: tk.label }));
    }
  } else {
    const every = Math.max(1, Math.ceil(n / Math.max(1, Math.floor(f.pw / 84))));
    rows.forEach((r, i) => {
      // labelLast counts back from the last band, so the newest (such as this week) always has its label.
      if ((labelLast ? n - 1 - i : i) % every) return;
      // A label that would run past the chart's right edge ends at it (10 px mono, ~6.2 px a character).
      const lx = f.m.left + i * band + band / 2;
      const text = r.short || r.label;
      const over = lx + (text.length * 6.2) / 2 > width - 2;
      xAxis.append(S('text', { x: over ? width - 2 : lx, y: height - 6, 'text-anchor': over ? 'end' : 'middle', class: 'viz-tick', text }));
    });
  }
  svg.addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End', 'Escape', 'Enter'].includes(e.key)) return;
    e.preventDefault();
    if (e.key === 'Escape') return clear();
    if (e.key === 'Enter' && onPick && active >= 0) return onPick(rows[active], active);
    const i = e.key === 'Home' || active < 0 ? 0 : e.key === 'End' ? n - 1 : Math.max(0, Math.min(n - 1, active + (e.key === 'ArrowLeft' ? -1 : 1)));
    const b = svg.getBoundingClientRect();
    show(i, b.left + ((xOf(rows[i], i) + band / 2) / width) * b.width, b.top + 20);
  });
  svg.addEventListener('blur', clear);
  // Phases (or any spans) in a strip above the plot, named where the name fits.
  const strip = S('g', { class: 'viz-bands' });
  if (bands && time) {
    for (const b of bands) {
      if (!b.from) continue;
      const x1 = f.m.left + ((Math.max(b.from, time.from) - time.from) / (time.to - time.from)) * f.pw;
      const x2 = f.m.left + ((Math.min(b.to || time.to, time.to) - time.from) / (time.to - time.from)) * f.pw;
      const w = Math.max(3, x2 - x1 - 2);
      const g = S('g', {}, S('title', { text: `${b.label}: ${hm(b.from)} to ${hm(b.to || time.to)}` }),
        S('rect', { x: x1, y: 6, width: w, height: 18, rx: 4, class: `viz-band is-${b.cls || 'done'}` }));
      if (w > b.label.length * 6.6 + 14) g.append(S('text', { x: x1 + 7, y: 19, class: 'viz-band-label', text: b.label }));
      strip.append(g);
    }
  }
  svg.append(f.grid, strip, marks, xAxis, hits);
  return svg;
}

/** The bar labels' 11 px JetBrains Mono, as Chromium draws one character. */
const LABEL_CH = 6.62;

/**
 * A label cut to fit max characters: a path keeps its end, where the file's name is, and any
 * other label its start and end, an ellipsis between. Pure.
 */
export function fitLabel(text, max) {
  const s = String(text ?? '');
  if (s.length <= max) return s;
  if (max < 2) return '\u2026';
  if (s.includes('/') || s.includes('\\')) return `\u2026${s.slice(s.length - (max - 1))}`;
  const head = Math.ceil((max - 1) / 2);
  return `${s.slice(0, head)}\u2026${s.slice(s.length - (max - 1 - head))}`;
}

/**
 * Ranked horizontal bars, one row each, stacked by series, the total at the tip. The label column
 * widens past labelWidth for longer labels, to 40 % of the chart, and a label longer still is cut
 * to fit, its whole text in the row's tooltip.
 */
export function hbars({ width, series, rows, tip, fmt = compact, labelWidth = 170, label = 'Chart', onPick = null }) {
  const rowH = 30;
  const height = rows.length * rowH + 8;
  const totals = rows.map((r) => series.reduce((s, k) => s + (r.values[k.key] || 0), 0));
  const max = Math.max(1, ...totals);
  const longest = Math.max(0, ...rows.map((r) => String(r.label ?? '').length));
  const left = Math.min(Math.max(labelWidth, Math.ceil(longest * LABEL_CH) + 14), Math.floor(width * 0.4));
  const fits = Math.max(1, Math.floor((left - 14) / LABEL_CH));
  const right = 64;
  const pw = Math.max(20, width - left - right);
  const svg = S('svg', { class: 'viz', width, height, viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': label });
  rows.forEach((r, i) => {
    const y = i * rowH + 6;
    const bh = 14;
    const g = S('g', { class: 'viz-row' });
    const name = S('text', { x: left - 10, y: y + bh - 2, 'text-anchor': 'end', class: 'viz-label', text: fitLabel(r.label, fits) });
    g.append(S('title', { text: r.full || r.label }), name);
    let acc = 0;
    const present = series.filter((s) => r.values[s.key] > 0);
    present.forEach((s, k) => {
      const v = r.values[s.key];
      const x = left + (acc / max) * pw + (k > 0 ? 2 : 0);
      const w = Math.max(0, (v / max) * pw - (k > 0 ? 2 : 0));
      g.append(S('path', { d: k === present.length - 1 ? endPath(x, y, w, bh, 4, 'right') : `M${x},${y}h${w}v${bh}h${-w}Z`, class: `viz-mark c-${s.cls}` }));
      acc += v;
    });
    g.append(S('text', { x: left + (acc / max) * pw + 8, y: y + bh - 2, class: 'viz-value', text: fmt(totals[i]) }));
    g.append(S('rect', {
      x: 0, y: y - 6, width, height: rowH, class: `viz-hit${onPick ? ' is-pick' : ''}`, tabindex: '0',
      onpointermove: (e) => tip.show(e.clientX, e.clientY, r.full || r.label, present.map((s) => ({ cls: s.cls, value: fmt(r.values[s.key]), label: s.label }))),
      onpointerleave: () => tip.hide(),
      onfocus: (e) => { const b = e.target.getBoundingClientRect(); tip.show(b.left + left, b.top, r.full || r.label, present.map((s) => ({ cls: s.cls, value: fmt(r.values[s.key]), label: s.label }))); },
      onblur: () => tip.hide(),
      onclick: onPick ? () => onPick(r, i) : null,
    }));
    svg.append(g);
  });
  return svg;
}

/** A step area over time for one series: a 2 px line and a wash beneath it. */
export function stepArea({ width, height = 160, points, from, to, tip, cls = 'v1', fmt = (v) => String(v), what = 'value', label = 'Chart' }) {
  // Headroom above the highest level, so one agent at a time does not fill the plot.
  const peak = Math.max(1, ...points.map((p) => p.n));
  const f = frame(width, height, peak + 1, { fmt: (v) => (Number.isInteger(v) ? String(v) : '') });
  const x = (t) => f.m.left + ((t - from) / Math.max(1, to - from)) * f.pw;
  let d = '';
  let prev = null;
  for (const p of points) {
    if (prev === null) d += `M${x(p.t)},${f.y(0)}V${f.y(p.n)}`;
    else d += `H${x(p.t)}V${f.y(p.n)}`;
    prev = p;
  }
  if (prev) d += `H${x(to)}`;
  const area = d ? `${d}V${f.y(0)}Z` : '';
  const svg = S('svg', { class: 'viz', width, height, viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': label });
  const xAxis = S('g', { class: 'viz-xaxis' });
  for (const tk of timeTicks(from, to, Math.max(2, Math.floor(f.pw / 110)))) {
    xAxis.append(S('text', { x: x(tk.t), y: height - 6, 'text-anchor': 'middle', class: 'viz-tick', text: tk.label }));
  }
  const cross = S('line', { class: 'viz-cross', y1: f.m.top, y2: f.m.top + f.ph, x1: 0, x2: 0, visibility: 'hidden' });
  const hit = S('rect', {
    x: f.m.left, y: f.m.top, width: f.pw, height: f.ph, class: 'viz-hit',
    onpointermove: (e) => {
      const b = svg.getBoundingClientRect();
      const px = ((e.clientX - b.left) / b.width) * width;
      const t = from + ((px - f.m.left) / f.pw) * (to - from);
      let p = points[0];
      for (const q of points) if (q.t <= t) p = q;
      cross.setAttribute('x1', px);
      cross.setAttribute('x2', px);
      cross.setAttribute('visibility', 'visible');
      tip.show(e.clientX, e.clientY, hm(t), [{ cls, value: fmt(p ? p.n : 0), label: what }]);
    },
    onpointerleave: () => {
      cross.setAttribute('visibility', 'hidden');
      tip.hide();
    },
  });
  svg.append(f.grid, S('path', { d: area, class: `viz-area c-${cls}` }), S('path', { d, class: `viz-line c-${cls}` }), xAxis, cross, hit);
  return svg;
}

/** A table of rows for a chart's table view: head labels and cell functions. */
export function vizTable(head, rows) {
  return el('table', {},
    el('thead', {}, el('tr', {}, head.map((h, i) => el('th', { scope: 'col', class: i ? 'num' : null, text: h })))),
    el('tbody', {}, rows.map((r) => el('tr', { class: 'is-plain' }, r.map((c, i) => el(i ? 'td' : 'th', { scope: i ? null : 'row', class: i ? 'num' : null, text: c }))))));
}

/* ---------- the Usage tab's charts (1.1.0) ---------- */

const DOW3 = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** A point on a circle, the angle in degrees clockwise from twelve o'clock. */
export function arcPoint(cx, cy, r, deg) {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.sin(a), cy - r * Math.cos(a)];
}

/** An SVG arc from one angle to another, clockwise, degrees from twelve o'clock; '' when it has no length. */
export function arcPath(cx, cy, r, fromDeg, toDeg) {
  if (!(toDeg > fromDeg)) return '';
  const span = Math.min(359.99, toDeg - fromDeg);
  const [x1, y1] = arcPoint(cx, cy, r, fromDeg);
  const [x2, y2] = arcPoint(cx, cy, r, fromDeg + span);
  const f = (n) => Math.round(n * 100) / 100;
  return `M${f(x1)},${f(y1)}A${f(r)},${f(r)} 0 ${span > 180 ? 1 : 0} 1 ${f(x2)},${f(y2)}`;
}

/** The gauge's geometry for a size: centre, radius, the band's width and the SVG's height. */
export function gaugeGeometry(size) {
  const band = size >= 260 ? 18 : 16;
  const r = size / 2 - band / 2 - 30;
  const cx = size / 2;
  const cy = size / 2;
  // The arc's ends sit at ±120°, half a radius under the centre; the labels need room below them.
  const height = Math.ceil(cy + r / 2 + band / 2 + 30);
  return { cx, cy, r, band, height, deg: (pct) => -120 + 240 * Math.max(0, Math.min(100, pct)) / 100 };
}

/** The even-pace label's text, anchor and spot for a gauge of a size. */
function evenLabel(size, even) {
  const g = gaugeGeometry(size);
  const d = g.deg(even);
  const [x, y] = arcPoint(g.cx, g.cy, g.r + g.band / 2 + 20, d);
  return { text: `even ${Math.round(even)} %`, x, y, anchor: d < -20 ? 'end' : d > 20 ? 'start' : 'middle' };
}

/**
 * The room the gauge needs on each side, in px, so its even-pace label stays inside the SVG (and
 * the card): 0 when the label fits, else what it overhangs, the same on both sides so the dial
 * stays centred. Pure; the label is 10 px mono, about 6.2 px a character.
 */
export function gaugePad(size, even = null) {
  if (even === null || even === undefined || !Number.isFinite(even)) return 0;
  const L = evenLabel(size, even);
  const w = L.text.length * 6.2 + 2;
  const left = L.anchor === 'end' ? L.x - w : L.anchor === 'middle' ? L.x - w / 2 : L.x;
  const right = L.anchor === 'start' ? L.x + w : L.anchor === 'middle' ? L.x + w / 2 : L.x;
  const over = Math.max(0, -left, right - size);
  return over > 0 ? Math.ceil(over) + 2 : 0;
}

/**
 * A 240° gauge open at the bottom: the track in the level's lighter step, the fill to pct in the
 * level's colour, a tick at even pace, the projection as a dashed arc on the band's centre line,
 * and notches at the thresholds. The figure in the middle is the page's own HTML, laid over it.
 * The SVG is gaugePad() wider on each side than size when the even-pace label needs the room.
 */
export function arcGauge({ size = 300, pct = null, even = null, projected = null, thresholds = [50, 75, 90], level = 'unknown', label = 'Gauge' }) {
  const g = gaugeGeometry(size);
  const pad = gaugePad(size, even);
  const svg = S('svg', { class: `viz us-gauge is-${level}`, width: size + 2 * pad, height: g.height, viewBox: `${-pad} 0 ${size + 2 * pad} ${g.height}`, role: 'img', 'aria-label': label });
  svg.append(S('path', { d: arcPath(g.cx, g.cy, g.r, -120, 120), class: 'us-arc-track', 'stroke-width': g.band }));
  if (pct !== null && pct > 0) svg.append(S('path', { d: arcPath(g.cx, g.cy, g.r, -120, g.deg(pct)), class: 'us-arc-fill', 'stroke-width': g.band }));
  const outer = g.r + g.band / 2;
  for (const th of thresholds) {
    const [x1, y1] = arcPoint(g.cx, g.cy, outer + 3, g.deg(th));
    const [x2, y2] = arcPoint(g.cx, g.cy, outer + 9, g.deg(th));
    svg.append(S('line', { x1, y1, x2, y2, class: 'us-notch' }));
    // A threshold's number gives way to the even-pace label when the two would touch.
    if (even !== null && Math.abs(even - th) < 8) continue;
    const [tx, ty] = arcPoint(g.cx, g.cy, outer + 19, g.deg(th));
    svg.append(S('text', { x: tx, y: ty + 4, 'text-anchor': 'middle', class: 'viz-tick', text: String(th) }));
  }
  if (projected !== null && pct !== null && projected > pct + 0.2) {
    const to = Math.min(100, projected);
    svg.append(S('path', { d: arcPath(g.cx, g.cy, g.r, g.deg(pct), g.deg(to)), class: 'us-arc-proj' }));
    if (projected >= 100) {
      const [dx, dy] = arcPoint(g.cx, g.cy, g.r, g.deg(100));
      svg.append(S('circle', { cx: dx, cy: dy, r: 4, class: 'us-arc-dot' }));
    }
  }
  if (even !== null) {
    const [x1, y1] = arcPoint(g.cx, g.cy, g.r - g.band / 2, g.deg(even));
    const [x2, y2] = arcPoint(g.cx, g.cy, outer + 6, g.deg(even));
    svg.append(S('line', { x1, y1, x2, y2, class: 'us-even' }));
    const L = evenLabel(size, even);
    svg.append(S('text', { x: L.x, y: L.y + 4, 'text-anchor': L.anchor, class: 'us-even-label', text: L.text }));
  }
  return svg;
}

/** The burn chart's plot box and scales: pure, for the chart and the tests. */
export function burnGeometry({ width, height, from, to, yMax = 100, margin = {} }) {
  const m = { left: 46, right: 12, top: 12, bottom: 26, ...margin };
  const pw = Math.max(10, width - m.left - m.right);
  const ph = Math.max(10, height - m.top - m.bottom);
  const x = (t) => m.left + ((t - from) / Math.max(1, to - from)) * pw;
  const y = (v) => m.top + ph - (Math.max(0, Math.min(yMax, v)) / yMax) * ph;
  const tAt = (px) => from + ((px - m.left) / pw) * (to - from);
  return { m, pw, ph, x, y, tAt };
}

/** Ticks at local midnights labelled Sat 12/05, every day or every few days as the width allows; noons too when there is room. */
export function dayTicks(from, to, max = 7) {
  const out = [];
  const d = new Date(from);
  d.setHours(0, 0, 0, 0);
  const days = [];
  for (; d.getTime() <= to; d.setDate(d.getDate() + 1)) if (d.getTime() >= from) days.push(d.getTime());
  const every = Math.max(1, Math.ceil(days.length / Math.max(1, max)));
  days.forEach((t, i) => {
    if (i % every) return;
    const dd = new Date(t);
    out.push({ t, label: `${DOW3[dd.getDay()]} ${pad2(dd.getMonth() + 1)}/${pad2(dd.getDate())}`, major: true });
  });
  if (max >= days.length * 2 + 2) {
    for (const t of days) {
      const noon = t + 12 * 3600000;
      if (noon > from && noon < to) out.push({ t: noon, label: '12 PM', major: false });
    }
    const before = new Date(from);
    before.setHours(12, 0, 0, 0);
    if (before.getTime() > from && before.getTime() < (days[0] ?? to) && !out.some((o) => o.t === before.getTime())) out.push({ t: before.getTime(), label: '12 PM', major: false });
  }
  return out.sort((a, b) => a.t - b.t);
}

/**
 * Lines over time on one y scale from 0 to yMax: step or straight, solid, thin or dashed, with a
 * wash under the area series; hairlines at refs, dots at marks, a now line (its label after it, or
 * before it with nowSide: 'before'), and a crosshair whose
 * tooltip comes from tipAt(t) → { title, rows }. Arrow keys move the crosshair an hour.
 */
export function lines({ width, height = 300, from, to, yMax = 100, yTicks = [0, 25, 50, 75, 100], series = [], refs = [], marks = [], now = null, nowSide = 'after', tip, tipAt = null, snapMs = 600000, fmt = (v) => `${v}`, label = 'Chart' }) {
  const g = burnGeometry({ width, height, from, to, yMax });
  const svg = S('svg', { class: 'viz', width, height, viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': label, tabindex: '0' });
  const grid = S('g', { class: 'viz-gridlines' }, yTicks.map((v) => S('g', {},
    S('line', { x1: g.m.left, x2: g.m.left + g.pw, y1: g.y(v), y2: g.y(v), class: v === 0 ? 'viz-base' : 'viz-gridline' }),
    S('text', { x: g.m.left - 8, y: g.y(v) + 4, 'text-anchor': 'end', class: 'viz-tick', text: fmt(v) }))));
  const xAxis = S('g', { class: 'viz-xaxis' });
  for (const tk of dayTicks(from, to, Math.max(2, Math.floor(g.pw / 96)))) {
    const x = g.x(tk.t);
    xAxis.append(S('line', { x1: x, x2: x, y1: g.m.top + g.ph, y2: g.m.top + g.ph + (tk.major ? 5 : 3), class: 'viz-base' }));
    if (tk.major) xAxis.append(S('text', { x: Math.max(g.m.left + 4, Math.min(width - 30, x)), y: height - 6, 'text-anchor': 'middle', class: 'viz-tick', text: tk.label }));
  }
  // Where labels go: boxes are [left, top, right, bottom] in pixels, and segments [[x, y], [x, y]].
  const nowX = now !== null && now > from && now < to ? g.x(now) : null;
  const nowBox = nowX === null ? null : nowSide === 'before' ? [nowX - 26, g.m.top - 1, nowX - 4, g.m.top + 10] : [nowX + 4, g.m.top - 1, nowX + 26, g.m.top + 10];
  const hitBox = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
  const hitSeg = ([[x0, y0], [x1, y1]], b) => {
    if (Math.abs(x1 - x0) < 0.5) return x0 >= b[0] && x0 <= b[2] && Math.max(y0, y1) >= b[1] && Math.min(y0, y1) <= b[3];
    const a = Math.max(b[0], Math.min(x0, x1));
    const z = Math.min(b[2], Math.max(x0, x1));
    if (a > z) return false;
    const yAt = (x) => y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
    return Math.max(yAt(a), yAt(z)) >= b[1] && Math.min(yAt(a), yAt(z)) <= b[3];
  };
  const px = ([t, v]) => [g.x(Math.max(from, Math.min(to, t))), g.y(v)];
  const labelBoxes = nowBox ? [nowBox] : [];
  const segments = [];
  const lineG = S('g', {});
  for (const s of series) {
    const pts = (s.points || []).filter((p) => p && Number.isFinite(p[0]) && Number.isFinite(p[1]));
    if (!pts.length) continue;
    let d = '';
    pts.forEach(([t, v], i) => {
      const x = g.x(Math.max(from, Math.min(to, t)));
      if (!i) d += `M${x},${g.y(v)}`;
      else if (s.step) d += `H${x}V${g.y(v)}`;
      else d += `L${x},${g.y(v)}`;
      if (i && s.step) segments.push([px(pts[i - 1]), px([t, pts[i - 1][1]])], [px([t, pts[i - 1][1]]), px([t, v])]);
      else if (i) segments.push([px(pts[i - 1]), px([t, v])]);
    });
    if (s.end !== null && s.end !== undefined && s.step) {
      d += `H${g.x(Math.min(to, s.end))}`;
      const [t, v] = pts[pts.length - 1];
      segments.push([px([t, v]), px([s.end, v])]);
    }
    if (s.area) lineG.append(S('path', { d: `${d}V${g.y(0)}H${g.x(Math.max(from, pts[0][0]))}Z`, class: `viz-area c-${s.cls}` }));
    lineG.append(S('path', { d, class: `viz-line c-${s.cls}${s.dashed ? ' is-dashed' : ''}${s.thin ? ' is-thin' : ''}` }));
    if (s.endLabel) {
      const [t, v] = pts[pts.length - 1];
      const x = g.x(Math.min(to, t));
      // Turned to end at its point when it would run past the plot: 11 px mono, ~6.8 px a character.
      const lw = s.endLabel.length * 6.8;
      const anchor = x + 6 + lw > g.m.left + g.pw ? 'end' : 'start';
      const lx = anchor === 'end' ? x - 6 - lw : x + 6;
      labelBoxes.push([lx, g.y(v) - 19, lx + lw, g.y(v) - 4]);
      lineG.append(S('text', { x: anchor === 'end' ? x - 6 : x + 6, y: g.y(v) - 8, 'text-anchor': anchor, class: 'viz-end-label', text: s.endLabel }));
    }
  }
  const markG = S('g', {});
  for (const mk of marks) {
    if (!Number.isFinite(mk.t) || !Number.isFinite(mk.v)) continue;
    const x = g.x(Math.max(from, Math.min(to, mk.t)));
    const y = g.y(mk.v);
    markG.append(S('circle', { cx: x, cy: y, r: mk.big ? 4 : 3.5, class: `viz-dot c-${mk.cls}` }));
    labelBoxes.push([x - 5, y - 5, x + 5, y + 5]);
    if (mk.label) {
      // The label sits after its dot, or before it when it would run past the plot; above it, or
      // under it when a segment in mk.avoid ([[t, v], [t, v]], or a list of them) would run through
      // it there, or the now line's label would meet it: 11 px mono, about 6.8 px a character.
      const lw = mk.label.length * 6.8;
      const anchor = x + 8 + lw > g.m.left + g.pw ? 'end' : 'start';
      const xa = anchor === 'end' ? x - 8 - lw : x + 8;
      const above = [xa, y - 21, xa + lw, y - 3];
      const segs = !Array.isArray(mk.avoid) ? [] : Array.isArray(mk.avoid[0]?.[0]) ? mk.avoid : [mk.avoid];
      const crosses = segs.some((seg) => Array.isArray(seg) && seg.length === 2 && hitSeg([px(seg[0]), px(seg[1])], above));
      const below = mk.below || crosses || (nowBox !== null && hitBox(above, nowBox));
      labelBoxes.push(below ? [xa, y + 6, xa + lw, y + 21] : [xa, y - 19, xa + lw, y - 4]);
      markG.append(S('text', { x: anchor === 'end' ? x - 8 : x + 8, y: below ? y + 18 : y - 8, 'text-anchor': anchor, class: 'viz-end-label', text: mk.label }));
    }
  }
  const refG = S('g', {});
  for (const r of refs) {
    const ry = g.y(r.y);
    refG.append(S('line', { x1: g.m.left, x2: g.m.left + g.pw, y1: ry, y2: ry, class: 'viz-ref' }));
    if (!r.label) continue;
    // A reference's label at the plot's right end, or its left with at: 'start' (where a rising line
    // is still low), above its line. Where something is in the way it tries, in turn, just past
    // the now line and its label, just before them and the other end, then the same under the line,
    // and takes the place with the least in the way: another label or a dot (the worst), the now
    // line, then a line crossing it. 10 px mono, ~6.2 px a character.
    const lw = r.label.length * 6.2;
    const startX = g.m.left + 4;
    const endX = g.m.left + g.pw - 4 - lw;
    const xs = [r.at === 'start' ? startX : endX];
    if (nowBox) xs.push(Math.max(nowX + 4, nowBox[2]) + 2, Math.min(nowX - 4, nowBox[0]) - 2 - lw);
    xs.push(r.at === 'start' ? endX : startX);
    const nowStrip = nowX === null ? null : [nowX - 2, g.m.top, nowX + 2, g.m.top + g.ph];
    let best = null;
    [ry - 4, ry + 12].forEach((base, bi) => xs.forEach((lx, i) => {
      if (lx < g.m.left + 2 || lx + lw > g.m.left + g.pw + 1) return;
      const box = [lx, base - 9, lx + lw, base + 2];
      const cost = labelBoxes.filter((b) => hitBox(box, b)).length * 100 + (nowStrip && hitBox(box, nowStrip) ? 50 : 0)
        + segments.filter((sg) => hitSeg(sg, box)).length * 10 + bi + i * 0.1;
      if (!best || cost < best.cost) best = { cost, lx, base, box };
    }));
    if (!best) best = { lx: xs[0], base: ry - 4, box: [xs[0], ry - 13, xs[0] + lw, ry - 2] };
    labelBoxes.push(best.box);
    refG.append(S('text', { x: best.lx, y: best.base, 'text-anchor': 'start', class: 'viz-ref-label', text: r.label }));
  }
  const nowG = S('g', {});
  if (now !== null && now > from && now < to) {
    const x = g.x(now);
    nowG.append(S('line', { x1: x, x2: x, y1: g.m.top, y2: g.m.top + g.ph, class: 'viz-now' }),
      // The now label after its line, or before it with nowSide: 'before' (where a line rises from now).
      S('text', { x: nowSide === 'before' ? x - 4 : x + 4, y: g.m.top + 9, 'text-anchor': nowSide === 'before' ? 'end' : 'start', class: 'viz-now-label', text: 'now' }));
  }
  const cross = S('line', { class: 'viz-cross', y1: g.m.top, y2: g.m.top + g.ph, x1: 0, x2: 0, visibility: 'hidden' });
  let at = null;
  const showAt = (t, cx, cy) => {
    if (!tipAt || !tip) return;
    at = Math.max(from, Math.min(to, Math.round(t / snapMs) * snapMs));
    const x = g.x(at);
    cross.setAttribute('x1', x);
    cross.setAttribute('x2', x);
    cross.setAttribute('visibility', 'visible');
    const r = tipAt(at);
    if (r) tip.show(cx, cy, r.title, r.rows);
  };
  const clear = () => {
    at = null;
    cross.setAttribute('visibility', 'hidden');
    tip?.hide();
  };
  const hit = S('rect', {
    x: g.m.left, y: g.m.top, width: g.pw, height: g.ph, class: 'viz-hit',
    onpointermove: (e) => {
      const b = svg.getBoundingClientRect();
      showAt(g.tAt(((e.clientX - b.left) / b.width) * width), e.clientX, e.clientY);
    },
    onpointerleave: clear,
  });
  svg.addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End', 'Escape'].includes(e.key)) return;
    e.preventDefault();
    if (e.key === 'Escape') return clear();
    const base = at ?? (now !== null && now > from && now < to ? now : from);
    const t = e.key === 'Home' ? from : e.key === 'End' ? to : base + (e.key === 'ArrowLeft' ? -3600000 : 3600000);
    const b = svg.getBoundingClientRect();
    showAt(t, b.left + (g.x(Math.max(from, Math.min(to, t))) / width) * b.width, b.top + 30);
  });
  svg.addEventListener('blur', clear);
  svg.append(grid, refG, nowG, lineG, markG, xAxis, cross, hit);
  return svg;
}

/** The heatmap's cells: their size, pitch and the label room, across (days down) or turned (hours down). Pure. */
export function heatLayout({ width, rows, cols = 24, turned = false }) {
  if (!turned) {
    const labelW = 70;
    const top = 18;
    // The cells grow with the card to 60 px, rows a little taller past 40 px, so a wide card is filled.
    const px = Math.max(8, Math.min(60, Math.floor((width - labelW) / cols)));
    const py = px > 40 ? Math.round(24 + (px - 40) / 2) : 24;
    return { turned, labelW, top, px, py, cw: px - 2, ch: py - 2, width: labelW + px * cols, height: top + py * rows };
  }
  const labelW = 40;
  const top = 20;
  // Turned, the day columns widen with the card to 64 px, so the map fills it.
  const px = Math.max(10, Math.min(64, Math.floor((width - labelW) / Math.max(1, rows))));
  const py = 14;
  return { turned, labelW, top, px, py, cw: px - 2, ch: py - 2, width: labelW + px * rows, height: top + py * cols };
}

const HOUR_LABEL = (h) => (h === 0 ? '12 AM' : h === 12 ? '12 PM' : h < 12 ? `${h} AM` : `${h - 12} PM`);
// Where cells are narrow: 12a, 3a, ... 9p, still the page's 12-hour clock.
const HOUR_SHORT = (h) => (h === 0 ? '12a' : h === 12 ? '12p' : h < 12 ? `${h}a` : `${h - 12}p`);
/** The hour axis across: every hour from 48 px cells, every second from 30, else every third; 12a form under 18 px. Pure. */
export function heatHourTicks(px, cols = 24) {
  const step = px >= 48 ? 1 : px >= 30 ? 2 : 3;
  const out = [];
  for (let c = 0; c < cols; c += step) out.push({ col: c, label: px >= 18 ? HOUR_LABEL(c % 24) : HOUR_SHORT(c % 24) });
  return out;
}

/**
 * Hours by day: a row per day (or, turned, a column per day), a cell per hour in five bins of one
 * hue; zero draws the empty step, null nothing. cellTip(ri, ci) → { title, rows } for hover and
 * focus; arrow keys move between cells.
 */
export function heatmap({ width, rows, cols = 24, bins, binOf, turned = false, now = null, cellTip = null, tip = null, label = 'Heatmap' }) {
  const L = heatLayout({ width, rows: rows.length, cols, turned });
  const svg = S('svg', { class: 'viz viz-heat', width: L.width, height: L.height, viewBox: `0 0 ${L.width} ${L.height}`, role: 'img', 'aria-label': label, tabindex: '0' });
  const pos = (ri, ci) => (turned ? [L.labelW + ri * L.px, L.top + ci * L.py] : [L.labelW + ci * L.px, L.top + ri * L.py]);
  const axis = S('g', { class: 'viz-xaxis' });
  if (!turned) {
    for (const tk of heatHourTicks(L.px, cols)) axis.append(S('text', { x: L.labelW + tk.col * L.px + L.cw / 2, y: 12, 'text-anchor': 'middle', class: 'viz-tick', text: tk.label }));
    rows.forEach((r, ri) => axis.append(S('text', { x: L.labelW - 8, y: L.top + ri * L.py + L.ch / 2 + 4, 'text-anchor': 'end', class: 'viz-label', text: r.label })));
  } else {
    rows.forEach((r, ri) => axis.append(S('text', { x: L.labelW + ri * L.px + L.cw / 2, y: 13, 'text-anchor': 'middle', class: 'viz-tick', text: r.short || r.label })));
    for (let c = 0; c < cols; c += 3) axis.append(S('text', { x: L.labelW - 6, y: L.top + c * L.py + L.ch / 2 + 4, 'text-anchor': 'end', class: 'viz-tick', text: HOUR_LABEL(c) }));
  }
  const cells = S('g', {});
  const list = [];
  rows.forEach((r, ri) => {
    for (let ci = 0; ci < cols; ci++) {
      const v = r.cells[ci];
      if (v === null || v === undefined) continue;
      const [x, y] = pos(ri, ci);
      const isNow = now && now.row === ri && now.col === ci;
      const cell = S('rect', { x, y, width: L.cw, height: L.ch, rx: 2, class: `viz-heat-${binOf(v, bins)}${isNow ? ' is-now' : ''}`, 'data-ri': ri, 'data-ci': ci });
      cells.append(cell);
      list.push({ ri, ci, cell });
    }
  });
  let active = -1;
  const show = (k, cx, cy) => {
    const it = list[k];
    if (!it || !tip || !cellTip) return;
    active = k;
    for (const o of list) o.cell.classList.toggle('is-active', o === it);
    const t = cellTip(it.ri, it.ci);
    if (t) tip.show(cx, cy, t.title, t.rows);
  };
  const clear = () => {
    active = -1;
    for (const o of list) o.cell.classList.remove('is-active');
    tip?.hide();
  };
  cells.addEventListener('pointermove', (e) => {
    const c = e.target.closest?.('rect');
    if (!c) return;
    const k = list.findIndex((o) => o.cell === c);
    if (k >= 0) show(k, e.clientX, e.clientY);
  });
  cells.addEventListener('pointerleave', clear);
  svg.addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'Escape'].includes(e.key)) return;
    e.preventDefault();
    if (e.key === 'Escape') return clear();
    if (!list.length) return;
    let k = active < 0 ? 0 : active;
    if (e.key === 'Home') k = 0;
    else if (e.key === 'End') k = list.length - 1;
    else {
      const cur = list[k];
      const across = turned ? { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } : { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] };
      const [dr, dc] = across[e.key];
      const want = list.findIndex((o) => o.ri === cur.ri + dr && o.ci === cur.ci + dc);
      if (want >= 0) k = want;
    }
    const b = list[k].cell.getBoundingClientRect();
    show(k, b.left + b.width / 2, b.top);
  });
  svg.addEventListener('blur', clear);
  svg.append(axis, cells);
  return svg;
}

/** A list of meters as a table: a name, a thin bar of its share on a track, the amount and the share. */
export function meterList({ rows, fmt = compact }) {
  return el('table', { class: 'meter-list' },
    el('thead', {}, el('tr', {}, ['Type', 'Share', 'Tokens', '%'].map((h, i) => el('th', { scope: 'col', class: i >= 2 ? 'num' : null, text: h })))),
    el('tbody', {}, rows.map((r) => el('tr', { class: `is-plain${r.dim ? ' is-dim' : ''}` },
      el('th', { scope: 'row' }, el('span', { text: r.label }), r.note ? el('span', { class: 'meter-note', text: r.note }) : null),
      el('td', { class: 'meter-cell' }, el('span', { class: 'meter-track' }, el('span', { class: 'meter-fill', width: `${Math.max(0, Math.min(100, r.share * 100)).toFixed(2)}%` }))),
      el('td', { class: 'num', text: fmt(r.value) }),
      el('td', { class: 'num', text: `${(r.share * 100).toFixed(r.share > 0 && r.share < 0.001 ? 2 : 1)} %` })))));
}

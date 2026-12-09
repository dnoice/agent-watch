/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch Usage Model (dd1 Tools Edition - v1.0)
 *     - File Name: usage-model.js
 *     - Relative Path: web/usage-model.js
 *     - Artifact Type: javascript
 *     - Version: 1.0.0
 *     - Date: 12/09/2026
 *     - Update: Wednesday, December 9, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.0.0 (12/09/2026) [dendogg + Anthropic - Claude Opus 5.5] — First
 *       version, for the Usage tab: the three measures, the levels, the
 *       heatmap's bins, the countdown and reset texts, the model slots and
 *       the top-n fold.
 *
 * ✒ Description:
 *     What the Usage tab's numbers mean, apart from how they are drawn: a
 *     token split [input, cache write, cache read, output] under the measure
 *     chosen, the level a percentage draws in, the quantile bins of the hour
 *     by day heatmap, and the words for a countdown, a reset time and a
 *     model. No DOM, no I/O.
 *
 * ✒ Key Features:
 *     - MEASURES and amount(): all tokens, without cache reads, output
 *     - levelOf(): ok under 75, high to 90, critical to 100, spent at 100
 *     - heatBins() and binOf(): five bins at the 20th, 40th, 60th and 80th
 *       percentiles of the hours with tokens, so a few huge hours do not
 *       wash the rest out
 *     - countdown(): "2 d 06 h 14 min", "6 h 14 min", "42 min 09 s"
 *     - resetText(): "Sat 12/12/2026 1:30 PM"
 *     - slotOf(): a model keeps its colour slot week to week
 *     - foldTop(): the first n rows by the measure, then Other (n)
 *
 * ✒ Usage Instructions:
 *     import { amount, countdown, resetText } from './usage-model.js';
 *     amount([0, 1200, 340000, 900], 'nocache')   // 2100
 *
 * ✒ Other Important Information:
 *     - Dependencies: workflow-model.js (modelName); loads in the browser
 *       and in Node alike
 *     - Compatible platforms: current evergreen browsers, Node.js 20+
 * ----------------------------------------------------------------------------
 */

import { modelName } from './workflow-model.js';

/** The three ways to count tokens, over the same four types. */
export const MEASURES = [
  { key: 'all', label: 'All tokens', words: 'all tokens', types: [0, 1, 2, 3] },
  { key: 'nocache', label: 'Without cache reads', words: 'tokens without cache reads', types: [0, 1, 3] },
  { key: 'output', label: 'Output', words: 'output tokens', types: [3] },
];
export const TYPES = ['Input', 'Cache write', 'Cache read', 'Output'];
export const measureOf = (key) => MEASURES.find((m) => m.key === key) || MEASURES[0];

/** A split [input, cacheWrite, cacheRead, output] under a measure. */
export function amount(split, key = 'all') {
  if (!Array.isArray(split)) return 0;
  let n = 0;
  for (const i of measureOf(key).types) n += Number(split[i]) || 0;
  return n;
}

export const LEVELS = [{ at: 75, level: 'high' }, { at: 90, level: 'critical' }, { at: 100, level: 'spent' }];
/** The level a percentage draws in. */
export function levelOf(pct) {
  if (pct === null || pct === undefined || !Number.isFinite(pct)) return 'unknown';
  let level = 'ok';
  for (const l of LEVELS) if (pct >= l.at) level = l.level;
  return level;
}
/** The word that goes beside a level's colour, so colour is never alone. */
export const LEVEL_WORD = { ok: 'within the allotment', high: 'high', critical: 'critical', spent: 'spent', unknown: 'no reading' };

/** Four edges at the 20th, 40th, 60th and 80th percentiles of the values above zero. */
export function heatBins(values) {
  const v = values.filter((x) => x > 0).sort((a, b) => a - b);
  if (!v.length) return [];
  const at = (q) => v[Math.min(v.length - 1, Math.floor(q * v.length))];
  const edges = [at(0.2), at(0.4), at(0.6), at(0.8)];
  // Equal edges (few distinct values) collapse, so a bin is never empty by construction.
  return edges.filter((e, i) => i === 0 || e > edges[i - 1]);
}
/** A value's bin: 0 for none, 1 to 5 above zero by the edges. */
export function binOf(value, edges) {
  if (!(value > 0)) return 0;
  let b = 1;
  for (const e of edges) if (value > e) b++;
  // With fewer than four edges, the bins spread over 1 to 5.
  return edges.length >= 4 ? Math.min(5, b) : Math.min(5, Math.round(1 + ((b - 1) * 4) / Math.max(1, edges.length)));
}

const p2 = (n) => String(n).padStart(2, '0');
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DOW_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** Time left: "2 d 06 h 14 min", "6 h 14 min", "42 min 09 s"; "now" at or past zero. */
export function countdown(ms) {
  if (!Number.isFinite(ms)) return '-';
  if (ms <= 0) return 'now';
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  if (d) return `${d} d ${p2(h)} h ${p2(m)} min`;
  if (h) return `${h} h ${p2(m)} min`;
  return `${m} min ${p2(s % 60)} s`;
}
/** 1:30 PM */
export function clockText(t) {
  const d = new Date(t);
  const h = d.getHours();
  return `${h % 12 || 12}:${p2(d.getMinutes())} ${h >= 12 ? 'PM' : 'AM'}`;
}
/** Sat 12/12 */
export const dayText = (t) => {
  const d = new Date(t);
  return `${DOW[d.getDay()]} ${p2(d.getMonth() + 1)}/${p2(d.getDate())}`;
};
/** 12/12/2026 */
export const dateText = (t) => {
  const d = new Date(t);
  return `${p2(d.getMonth() + 1)}/${p2(d.getDate())}/${d.getFullYear()}`;
};
/** Sat 12/12/2026 1:30 PM */
export const resetText = (t) => (t ? `${DOW[new Date(t).getDay()]} ${dateText(t)} ${clockText(t)}` : '-');
/** Saturday 12/12/2026 at 1:30 PM, for a screen reader. */
export const resetWords = (t) => (t ? `${DOW_LONG[new Date(t).getDay()]} ${dateText(t)} at ${clockText(t)}` : 'unknown');
/** 12/05 to 12/12 */
export const rangeText = (from, to) => {
  const md = (t) => `${p2(new Date(t).getMonth() + 1)}/${p2(new Date(t).getDate())}`;
  return `${md(from)} to ${md(to)}`;
};
/** 41.2 % */
export const pctText = (v, digits = 1) => (v === null || v === undefined || !Number.isFinite(v) ? '-' : `${Number(v).toFixed(digits).replace(/\.0+$/, '')} %`);
/** A pace in points: "17.2 behind", "6.1 ahead", "on pace". */
export function paceText(p) {
  if (!p || p.points === null || p.points === undefined) return '-';
  if (p.word === 'on pace') return 'on pace';
  return `${Math.abs(p.points).toFixed(1)} ${p.word}`;
}

/** A model's colour slot: 1 to 4 for the first four models the index saw, else 0 (Other). */
export function slotOf(models, index) {
  const m = (models || []).find((x) => x.index === index);
  return m && m.slot >= 1 && m.slot <= 4 ? m.slot : 0;
}
/** The class a model's marks wear. */
export const slotCls = (slot) => (slot ? `s${slot}` : 'open');
/** A model id as people say it: claude-opus-5-5 reads Opus 5.5. */
export const modelLabel = (id) => modelName(id) || String(id || 'unknown');

/**
 * The series for a chart stacked by model: one per slot in use, then Other for the rest, in slot
 * order so a model keeps its place and its colour whichever models the week has.
 */
export function modelSeries(models, present) {
  const out = [];
  const has = new Set(present.map(Number));
  for (const m of models || []) if (m.slot && has.has(m.index)) out.push({ key: `m${m.index}`, label: modelLabel(m.id), cls: slotCls(m.slot), index: m.index });
  out.sort((a, b) => slotOf(models, a.index) - slotOf(models, b.index));
  if ((models || []).some((m) => !m.slot && has.has(m.index))) out.push({ key: 'other', label: 'Other models', cls: 'open', index: null });
  return out;
}
/** A { modelIndex: split } map as values for modelSeries under a measure. */
export function modelValues(models, byModel, measure) {
  const v = {};
  for (const [k, split] of Object.entries(byModel || {})) {
    const key = slotOf(models, Number(k)) ? `m${k}` : 'other';
    v[key] = (v[key] || 0) + amount(split, measure);
  }
  return v;
}

/** The first n rows by value, then one row "Other (k)" holding the rest; rows keep their extra fields. */
export function foldTop(rows, n, value = (r) => r.value) {
  const sorted = rows.slice().sort((a, b) => value(b) - value(a));
  if (sorted.length <= n) return sorted;
  const rest = sorted.slice(n);
  return [...sorted.slice(0, n), { key: 'other', name: `Other (${rest.length})`, kind: 'other', value: rest.reduce((s, r) => s + value(r), 0), rest }];
}

/** A provenance chip's text for a basis. */
export const BASIS_WORD = { observed: 'observed', estimated: 'estimated', assumed: 'assumed' };
/** An estimate is written with ≈ before it. */
export const approx = (text, basis) => (basis === 'estimated' && text !== '-' ? `≈ ${text}` : text);

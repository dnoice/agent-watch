/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch Reviews (dd1 Tools Edition - v1.0)
 *     - File Name: reviews.mjs
 *     - Relative Path: lib/reviews.mjs
 *     - Artifact Type: library
 *     - Version: 1.0.0
 *     - Date: 11/19/2026
 *     - Update: Thursday, November 19, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.0.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — First
 *       version: a review as one JSON file in the state folder, validated,
 *       written atomically under a lock, answered one item at a time, handed
 *       off with its open questions on their defaults, closed, and waited on.
 *
 * ✒ Description:
 *     Reviews: a Claude session's questions, approvals and checks for the
 *     person at the page, answered there and read back by the session. Each
 *     review is one file, reviews/<id>.json in the state folder, which the
 *     command line and the service both read and write, so a review can be
 *     posted and read whether or not the service is running.
 *
 * ✒ Key Features:
 *     - validate(): every field checked with a message naming where it is,
 *       sizes capped, exactly one default per question, links and depends
 *       checked; unknown fields dropped
 *     - create(): an id from the local date, time and a slug, never reused
 *     - Writes go to a temporary file, flushed, then renamed over the
 *       review, under a lock file so the page and the command line never
 *       lose each other's change
 *     - answer(): one item at a time, the latest write wins; open reviews
 *       only
 *     - handOff(): each open question takes its default and the record says
 *       which did; "something else" without its note refuses the hand-off
 *     - close(), list() with summaries, and a reader that refuses a file
 *       too large or malformed rather than guessing
 *     - waitFor(): resolves when a review leaves open, woken by fs.watch on
 *       the folder, with a check a minute as a backstop and a timeout
 *     - showText() and showJson(): the answers as a session reads them back
 *
 * ✒ Usage Instructions:
 *     import { createReviews, create, waitFor } from './lib/reviews.mjs';
 *     const r = create(dir, input, { project, session });
 *     const { state } = await waitFor(dir, r.id, { timeoutMs: 3600e3 });
 *
 * ✒ Examples:
 *     validate({ title: 'Hub layout', sections: [...] })  { ok, errors, review }
 *     answer(dir, id, 'columns', { pick: 'two', note: '' })
 *     handOff(dir, id)          the record, with handoff.defaulted
 *     list(dir)                 summaries, open first
 *
 * ✒ Other Important Information:
 *     - Dependencies: Node.js 20+ (node:fs, node:path, node:crypto);
 *       web/reviews-model.js for what an answer means
 *     - Compatible platforms: Windows 11, macOS, Linux
 *     - Limits: a review's input 256 KB, its file 1 MB, 20 sections, 100
 *       items, 12 options, a note 4000 characters
 *     - Security: text is stored and sent as text; the page never reads it
 *       as HTML
 * ----------------------------------------------------------------------------
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { validId, STATUSES, OTHER, OTHER_LABEL, picksOf, pickLabel, defaultOf, isAnswered, needsNote, itemsOf, effective, progress, progressText, sortReviews } from '../web/reviews-model.js';

export { validId, progress };

export const LIMITS = {
  input: 256 * 1024, file: 1024 * 1024, body: 64 * 1024,
  title: 200, summary: 4000, blurb: 2000, why: 2000, hint: 1000, detail: 4000, label: 200, optionDetail: 2000, note: 4000, link: 500,
  sections: 20, items: 100, options: 12, links: 12, depends: 12,
};
const SCHEMA = 1;
const ITEM_ID = /^[A-Za-z0-9][\w.-]{0,63}$/;
const OPTION_K = /^[A-Za-z0-9][\w.-]{0,39}$/;
const SLUG = /^[\w.-]{1,200}$/;
const SESSION = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const CONTROL = /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/;

/** A refusal with what the service answers (status) and what the command line exits with (code). */
export class ReviewError extends Error {
  constructor(code, message, status = 400, extra = {}) {
    super(message);
    this.code = code;
    this.status = status;
    Object.assign(this, extra);
  }
}

/* ---------- validation ---------- */

/** Checks a review as a session writes it; { ok, errors, review } with only the known fields kept. */
export function validate(input) {
  const errors = [];
  const text = (v, where, max, required = false) => {
    if (v === undefined || v === null || (v === '' && !required)) {
      if (required) errors.push(`${where} is required.`);
      return undefined;
    }
    if (typeof v !== 'string') {
      errors.push(`${where} must be text.`);
      return undefined;
    }
    const s = v.replace(/\r\n?/g, '\n');
    if (CONTROL.test(s)) errors.push(`${where} holds control characters.`);
    if (s.length > max) errors.push(`${where} is ${s.length} characters long; the most is ${max}.`);
    if (required && !s.trim()) errors.push(`${where} is required.`);
    return s;
  };
  const list = (v, where, max, min = 0) => {
    if (v === undefined || v === null) {
      if (min) errors.push(`${where} is required: a list of at least ${min}.`);
      return [];
    }
    if (!Array.isArray(v)) {
      errors.push(`${where} must be a list.`);
      return [];
    }
    if (v.length < min) errors.push(`${where} needs at least ${min}; it has ${v.length}.`);
    if (v.length > max) errors.push(`${where} has ${v.length}; the most is ${max}.`);
    return v.slice(0, max);
  };
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { ok: false, errors: ['A review is a JSON object with a title and sections.'], review: null };
  const review = {
    title: text(input.title, 'title', LIMITS.title, true),
    summary: text(input.summary, 'summary', LIMITS.summary),
    project: undefined,
    session: undefined,
    slug: undefined,
    sections: [],
  };
  if (input.project !== undefined && input.project !== null) {
    if (typeof input.project === 'string' && SLUG.test(input.project)) review.project = input.project;
    else errors.push('project must be a Claude project\'s folder name, such as C--work-my-project.');
  }
  if (input.session !== undefined && input.session !== null) {
    if (typeof input.session === 'string' && SESSION.test(input.session)) review.session = input.session.toLowerCase();
    else errors.push('session must be a Claude Code session id (a UUID).');
  }
  if (input.slug !== undefined && input.slug !== null) {
    if (typeof input.slug === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(input.slug) && input.slug.length <= 48) review.slug = input.slug;
    else errors.push('slug takes lower-case letters, digits and single dashes, 48 at most.');
  }
  const ids = new Set();
  let count = 0;
  const pending = [];
  list(input.sections, 'sections', LIMITS.sections, 1).forEach((sec, si) => {
    const at = `sections[${si}]`;
    if (!sec || typeof sec !== 'object' || Array.isArray(sec)) {
      errors.push(`${at} must be an object with a title and items.`);
      return;
    }
    const out = { title: text(sec.title, `${at}.title`, LIMITS.title, true), blurb: text(sec.blurb, `${at}.blurb`, LIMITS.blurb), items: [] };
    list(sec.items, `${at}.items`, LIMITS.items, 1).forEach((it, ii) => {
      const w = `${at}.items[${ii}]`;
      count++;
      if (!it || typeof it !== 'object' || Array.isArray(it)) {
        errors.push(`${w} must be an object with a kind and a title.`);
        return;
      }
      let id = it.id;
      if (id === undefined || id === null || id === '') id = `s${si + 1}-${ii + 1}`;
      if (typeof id !== 'string' || !ITEM_ID.test(id)) errors.push(`${w}.id takes letters, digits, dots, dashes and underscores, 64 at most.`);
      else if (ids.has(id)) errors.push(`${w}.id "${id}" is used twice; every item's id is its own.`);
      ids.add(id);
      const item = { id: String(id), kind: it.kind, title: text(it.title, `${w}.title`, LIMITS.title, true) };
      if (it.kind === 'question') {
        item.why = text(it.why, `${w}.why`, LIMITS.why, true);
        item.hint = text(it.hint, `${w}.hint`, LIMITS.hint);
        const keys = new Set();
        item.options = list(it.options, `${w}.options`, LIMITS.options, 2).map((o, oi) => {
          const ow = `${w}.options[${oi}]`;
          if (!o || typeof o !== 'object' || Array.isArray(o)) {
            errors.push(`${ow} must be an object with k and label.`);
            return { k: `o${oi}`, label: '' };
          }
          if (typeof o.k !== 'string' || !OPTION_K.test(o.k)) errors.push(`${ow}.k takes letters, digits, dots, dashes and underscores, 40 at most.`);
          else if (o.k === OTHER) errors.push(`${ow}.k cannot be "${OTHER}"; that is the question's own "${OTHER_LABEL}".`);
          else if (keys.has(o.k)) errors.push(`${ow}.k "${o.k}" is used twice in this question.`);
          keys.add(o.k);
          if (o.default !== undefined && typeof o.default !== 'boolean') errors.push(`${ow}.default must be true or false.`);
          return { k: String(o.k), label: text(o.label, `${ow}.label`, LIMITS.label, true), detail: text(o.detail, `${ow}.detail`, LIMITS.optionDetail), default: o.default === true };
        });
        const defaults = item.options.filter((o) => o.default).length;
        if (Array.isArray(it.options) && defaults !== 1) errors.push(`${w}.options: exactly one option is marked "default": true; ${defaults} are.`);
        if (it.other !== undefined && typeof it.other !== 'boolean') errors.push(`${w}.other must be true or false.`);
        item.other = it.other !== false;
      } else if (it.kind === 'approval') {
        item.detail = text(it.detail, `${w}.detail`, LIMITS.detail, true);
        item.depends = list(it.depends, `${w}.depends`, LIMITS.depends).map((d) => String(d));
        item.links = list(it.links, `${w}.links`, LIMITS.links).map((l, li) => {
          const s = text(l, `${w}.links[${li}]`, LIMITS.link, true) || '';
          if (/^https?:/i.test(s)) {
            try {
              new URL(s);
            } catch {
              errors.push(`${w}.links[${li}] starts like a web address but is not one.`);
            }
          }
          return s;
        });
        pending.push([w, item]);
      } else if (it.kind === 'check') {
        item.detail = text(it.detail, `${w}.detail`, LIMITS.detail);
      } else {
        errors.push(`${w}.kind must be question, approval or check${it.kind === undefined ? '' : `, not "${String(it.kind).slice(0, 30)}"`}.`);
      }
      out.items.push(clean(item));
    });
    review.sections.push(clean(out));
  });
  if (count > LIMITS.items) errors.push(`A review holds ${LIMITS.items} items at most; this one has ${count}.`);
  for (const [w, item] of pending) {
    for (const d of item.depends) {
      if (d === item.id) errors.push(`${w}.depends names the item itself.`);
      else if (!ids.has(d)) errors.push(`${w}.depends names "${d.slice(0, 64)}", which is no item in this review.`);
    }
  }
  return { ok: errors.length === 0, errors, review: errors.length ? null : clean(review) };
}

/** An object without its undefined fields, so the file holds only what was given. */
const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));

/* ---------- files ---------- */

const sleepSync = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
const fileOf = (dir, id) => path.join(dir, `${id}.json`);

/** Writes a file whole or not at all: a temporary file, flushed, then renamed over it. */
export function writeAtomic(file, text) {
  const tmp = `${file}.${process.pid}.${crypto.randomBytes(4).toString('hex')}.tmp`;
  const fd = fs.openSync(tmp, 'wx');
  try {
    fs.writeSync(fd, text);
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
  for (let i = 0; ; i++) {
    try {
      fs.renameSync(tmp, file);
      return;
    } catch (err) {
      // Windows refuses a rename while another process has the file open for a moment.
      if (i >= 20 || !['EPERM', 'EBUSY', 'EACCES'].includes(err.code)) {
        fs.rmSync(tmp, { force: true });
        throw err;
      }
      sleepSync(25);
    }
  }
}

/** Runs fn holding <id>.lock, so two writers never interleave; a lock older than 10 s is stale. */
function withLock(dir, id, fn) {
  const lock = path.join(dir, `${id}.lock`);
  for (let i = 0; ; i++) {
    try {
      fs.closeSync(fs.openSync(lock, 'wx'));
      break;
    } catch (err) {
      if (err.code !== 'EEXIST') throw err;
      try {
        if (Date.now() - fs.statSync(lock).mtimeMs > 10000) {
          fs.rmSync(lock, { force: true });
          continue;
        }
      } catch { /* gone already */ }
      if (i >= 100) throw new ReviewError('busy', 'Another writer is holding this review; try again in a moment.', 409);
      sleepSync(20);
    }
  }
  try {
    return fn();
  } finally {
    fs.rmSync(lock, { force: true });
  }
}

/** Keeps the answers that fit the review's items: a known pick or none, and a note of text. */
function answersOf(sections, raw) {
  const out = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const item of sections.flatMap((s) => s.items)) {
    const a = raw[item.id];
    if (!a || typeof a !== 'object') continue;
    const pick = typeof a.pick === 'string' && picksOf(item).includes(a.pick) ? a.pick : null;
    const note = typeof a.note === 'string' ? a.note.slice(0, LIMITS.note) : '';
    if (!pick && !note) continue;
    out[item.id] = clean({ pick, note, at: Number(a.at) || 0, defaulted: a.defaulted === true ? true : undefined });
  }
  return out;
}

/** Reads a review: the record, null when there is none, or a ReviewError when it is unreadable. */
export function read(dir, id) {
  if (!validId(id)) return null;
  const file = fileOf(dir, id);
  let text;
  try {
    const st = fs.statSync(file);
    if (st.size > LIMITS.file) throw new ReviewError('too-large', `Review ${id} is ${st.size} bytes; the most read is ${LIMITS.file}.`, 500);
    text = fs.readFileSync(file, 'utf8');
  } catch (err) {
    if (err.code === 'ENOENT') return null;
    throw err;
  }
  let o;
  try {
    o = JSON.parse(text.replace(/^﻿/, ''));
  } catch (err) {
    throw new ReviewError('malformed', `Review ${id} is not valid JSON: ${err.message}`, 500);
  }
  if (!o || o.schema !== SCHEMA || o.id !== id || !STATUSES.includes(o.status) || !Number.isFinite(o.createdAt)) {
    throw new ReviewError('malformed', `Review ${id} is not a review this version can read.`, 500);
  }
  // A file edited by hand is checked again, so the page never meets a shape it cannot draw.
  const v = validate({ title: o.title, summary: o.summary, project: o.project, session: o.session, sections: o.sections });
  if (!v.ok) throw new ReviewError('malformed', `Review ${id} no longer validates: ${v.errors[0]}`, 500);
  const h = o.handoff && typeof o.handoff === 'object' ? o.handoff : null;
  return clean({
    schema: SCHEMA,
    id,
    title: v.review.title,
    summary: v.review.summary,
    project: v.review.project || null,
    projectName: typeof o.projectName === 'string' ? o.projectName.slice(0, 200) : null,
    session: v.review.session || null,
    createdAt: o.createdAt,
    updatedAt: Number(o.updatedAt) || o.createdAt,
    status: o.status,
    sections: v.review.sections,
    answers: answersOf(v.review.sections, o.answers),
    handoff: h ? { at: Number(h.at) || 0, defaulted: Array.isArray(h.defaulted) ? h.defaulted.map(String) : [], unanswered: Array.isArray(h.unanswered) ? h.unanswered.map(String) : [] } : null,
    closedAt: Number(o.closedAt) || null,
  });
}

const store = (dir, r) => {
  const text = `${JSON.stringify(r, null, 2)}\n`;
  if (Buffer.byteLength(text) > LIMITS.file) throw new ReviewError('too-large', `The review would be over ${LIMITS.file} bytes; shorten its notes.`, 413);
  writeAtomic(fileOf(dir, r.id), text);
  return r;
};

/** A slug for an id from the title: lower-case words joined by dashes, 40 characters at most. */
export const slugOf = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '') || 'review';

/** The local date and time an id starts with: 2026-11-19-1205. */
function idStamp(ms) {
  const d = new Date(ms);
  const p = (x) => String(x).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`;
}

/**
 * Writes a new review from a session's input: validated, given an id that no review has, and
 * created whole (linked into place, so two at once can never take the same id).
 */
export function create(dir, input, { now = Date.now(), project = null, projectName = null, session = null } = {}) {
  const v = validate(input);
  if (!v.ok) throw new ReviewError('invalid', `The review does not validate:\n${v.errors.map((e) => `  - ${e}`).join('\n')}`, 400, { errors: v.errors });
  fs.mkdirSync(dir, { recursive: true });
  const base = `${idStamp(now)}-${v.review.slug || slugOf(v.review.title)}`;
  const record = clean({
    schema: SCHEMA,
    id: base,
    title: v.review.title,
    summary: v.review.summary,
    project: v.review.project || project || null,
    projectName: projectName || null,
    session: v.review.session || session || null,
    createdAt: now,
    updatedAt: now,
    status: 'open',
    sections: v.review.sections,
    answers: {},
    handoff: null,
    closedAt: null,
  });
  for (let n = 1; n < 1000; n++) {
    record.id = n === 1 ? base : `${base}-${n}`;
    const text = `${JSON.stringify(record, null, 2)}\n`;
    if (Buffer.byteLength(text) > LIMITS.file) throw new ReviewError('too-large', `The review would be over ${LIMITS.file} bytes.`, 413);
    const file = fileOf(dir, record.id);
    const tmp = `${file}.${process.pid}.${crypto.randomBytes(4).toString('hex')}.tmp`;
    fs.writeFileSync(tmp, text, { flag: 'wx' });
    try {
      fs.linkSync(tmp, file);
      return record;
    } catch (err) {
      if (err.code === 'EEXIST') continue;
      // A file system without hard links: take the id only while nothing holds it.
      if (fs.existsSync(file)) continue;
      fs.renameSync(tmp, file);
      return record;
    } finally {
      fs.rmSync(tmp, { force: true });
    }
  }
  throw new ReviewError('busy', 'No free id for this review; give it a slug of its own.', 409);
}

const must = (dir, id) => {
  const r = read(dir, id);
  if (!r) throw new ReviewError('missing', `No review ${id}. List them with: review list`, 404);
  return r;
};

/** Saves one item's answer, { pick, note }; the latest write wins. An open review only. */
export function answer(dir, id, itemId, value = {}, { now = Date.now() } = {}) {
  return withLock(dir, id, () => {
    const r = must(dir, id);
    if (r.status !== 'open') throw new ReviewError('not-open', `This review was ${r.status === 'closed' ? 'closed' : 'handed off'}; it takes no more answers.`, 409);
    const item = itemsOf(r).find((x) => x.id === itemId);
    if (!item) throw new ReviewError('no-item', `Review ${id} has no item ${String(itemId).slice(0, 64)}.`, 404);
    const pick = value.pick === undefined || value.pick === null || value.pick === '' ? null : value.pick;
    if (pick !== null && (typeof pick !== 'string' || !picksOf(item).includes(pick))) {
      throw new ReviewError('bad-pick', `${item.title}: the pick is one of ${picksOf(item).join(', ')}.`, 400);
    }
    const note = value.note === undefined || value.note === null ? '' : value.note;
    if (typeof note !== 'string' || CONTROL.test(note)) throw new ReviewError('bad-note', 'A note is text without control characters.', 400);
    if (note.length > LIMITS.note) throw new ReviewError('bad-note', `A note is ${LIMITS.note} characters at most; this one is ${note.length}.`, 400);
    if (!pick && !note) delete r.answers[item.id];
    else r.answers[item.id] = { pick, note: note.replace(/\r\n?/g, '\n'), at: now };
    r.updatedAt = now;
    return store(dir, r);
  });
}

/**
 * Hands a review back to its session: every question without an answer takes its default, and
 * the record lists those and the approvals and checks left without one. "Something else" chosen
 * without a note refuses it, naming the items, since the note is what says what instead.
 */
export function handOff(dir, id, { now = Date.now() } = {}) {
  return withLock(dir, id, () => {
    const r = must(dir, id);
    if (r.status !== 'open') throw new ReviewError('not-open', `This review was ${r.status === 'closed' ? 'closed' : 'handed off already'}.`, 409);
    const items = itemsOf(r);
    const short = items.filter((it) => needsNote(it, r.answers[it.id]));
    const titles = short.map((it) => it.title).join('; ');
    if (short.length) throw new ReviewError('needs-note', `"${OTHER_LABEL}" needs a note saying what: ${titles}${/[.?!]$/.test(titles) ? '' : '.'}`, 409, { items: short.map((it) => it.id) });
    const defaulted = [];
    const unanswered = [];
    for (const it of items) {
      const a = r.answers[it.id];
      if (isAnswered(it, a)) continue;
      if (it.kind === 'question') {
        r.answers[it.id] = { pick: defaultOf(it).k, note: a?.note || '', at: now, defaulted: true };
        defaulted.push(it.id);
      } else unanswered.push(it.id);
    }
    r.status = 'handed-off';
    r.handoff = { at: now, defaulted, unanswered };
    r.updatedAt = now;
    return store(dir, r);
  });
}

/** Closes a review: it leaves the list of those waiting, and takes no more answers. */
export function close(dir, id, { now = Date.now() } = {}) {
  return withLock(dir, id, () => {
    const r = must(dir, id);
    if (r.status === 'closed') return r;
    r.status = 'closed';
    r.closedAt = now;
    r.updatedAt = now;
    return store(dir, r);
  });
}

/** A review's row for a list: what it is, where it stands and its counts. */
export function summary(r) {
  const p = progress(r);
  return {
    id: r.id, title: r.title, summary: (r.summary || '').slice(0, 300), project: r.project, projectName: r.projectName || null, session: r.session,
    status: r.status, createdAt: r.createdAt, updatedAt: r.updatedAt, handedOffAt: r.handoff?.at || null, closedAt: r.closedAt || null,
    counts: { items: p.total, answered: p.answered, toDefault: p.toDefault.length, unanswered: p.unanswered.length, needsNote: p.needsNote.length, flagged: p.flagged },
  };
}

/** Every review in the folder as a summary, open first; unreadable files are reported, not guessed. */
export function list(dir, { onBad = null, cache = null } = {}) {
  let names = [];
  try {
    names = fs.readdirSync(dir);
  } catch {
    return [];
  }
  const out = [];
  const seen = new Set();
  for (const f of names) {
    const m = /^(.+)\.json$/.exec(f);
    if (!m || !validId(m[1])) continue;
    const id = m[1];
    seen.add(id);
    let st;
    try {
      st = fs.statSync(path.join(dir, f));
    } catch {
      continue;
    }
    const hit = cache?.get(id);
    if (hit && hit.m === st.mtimeMs && hit.size === st.size) {
      if (hit.summary) out.push(hit.summary);
      continue;
    }
    let s = null;
    try {
      const r = read(dir, id);
      s = r ? summary(r) : null;
    } catch (err) {
      onBad?.(path.join(dir, f), err);
    }
    cache?.set(id, { m: st.mtimeMs, size: st.size, summary: s });
    if (s) out.push(s);
  }
  if (cache) for (const id of cache.keys()) if (!seen.has(id)) cache.delete(id);
  return sortReviews(out);
}

/**
 * Waits for a review to leave open: { state: 'handed-off' | 'closed' | 'timeout' | 'missing',
 * review }. fs.watch on the folder wakes it (a rename replaces the file, so the folder is
 * watched, not the file), a look once a minute backs that up, and timeoutMs 0 waits for good.
 * Where fs.watch is not available it falls back to fs.watchFile every two seconds.
 */
export function waitFor(dir, id, { timeoutMs = 0, backstopMs = 60000 } = {}) {
  return new Promise((resolve) => {
    let done = false;
    let watcher = null;
    let polling = false;
    let timer = null;
    let backstop = null;
    let soon = null;
    const file = fileOf(dir, id);
    const finish = (state, review) => {
      if (done) return;
      done = true;
      try {
        watcher?.close();
      } catch { /* closed */ }
      if (polling) fs.unwatchFile(file);
      clearTimeout(timer);
      clearTimeout(soon);
      clearInterval(backstop);
      resolve({ state, review });
    };
    const look = () => {
      if (done) return;
      let r;
      try {
        r = read(dir, id);
      } catch {
        // Caught mid-replace on a busy disk: look again shortly.
        clearTimeout(soon);
        soon = setTimeout(look, 250);
        return;
      }
      if (!r) finish('missing', null);
      else if (r.status !== 'open') finish(r.status, r);
    };
    look();
    if (done) return;
    try {
      watcher = fs.watch(dir, (event, name) => {
        if (!name || String(name) === `${id}.json`) {
          clearTimeout(soon);
          soon = setTimeout(look, 40);
        }
      });
      watcher.on('error', () => {
        watcher = null;
        polling = true;
        fs.watchFile(file, { interval: 2000 }, look);
      });
    } catch {
      polling = true;
      fs.watchFile(file, { interval: 2000 }, look);
    }
    backstop = setInterval(look, backstopMs);
    if (timeoutMs > 0) {
      timer = setTimeout(() => {
        let r = null;
        try {
          r = read(dir, id);
        } catch { /* reported as it stood */ }
        if (r && r.status !== 'open') finish(r.status, r);
        else finish('timeout', r);
      }, timeoutMs);
    }
  });
}

/* ---------- read back ---------- */

const pad = (n) => String(n).padStart(2, '0');
/** MM/DD/YYYY h:mm AM, the house form for a time a person reads. */
export function when(ms) {
  if (!ms) return '-';
  const d = new Date(ms);
  const h = d.getHours() % 12 || 12;
  return `${pad(d.getMonth() + 1)}/${pad(d.getDate())}/${d.getFullYear()} ${h}:${pad(d.getMinutes())} ${d.getHours() >= 12 ? 'PM' : 'AM'}`;
}

/** Every item's answer as it stands, an open question's default applied: what a session acts on. */
export function answersView(r) {
  const out = {};
  for (const s of r.sections) {
    for (const it of s.items) {
      const a = r.answers[it.id];
      const e = effective(it, a);
      out[it.id] = { section: s.title, kind: it.kind, title: it.title, pick: e.pick, label: pickLabel(it, e.pick), source: e.source, note: a?.note || '', at: a?.at || null };
    }
  }
  return out;
}

/** The review as JSON for a session: its state, counts, the hand-off record and every answer. */
export function showJson(r) {
  return {
    id: r.id, title: r.title, status: r.status, project: r.project, session: r.session,
    createdAt: r.createdAt, updatedAt: r.updatedAt, handedOffAt: r.handoff?.at || null, closedAt: r.closedAt || null,
    defaulted: r.handoff?.defaulted || [], unanswered: r.handoff?.unanswered || [],
    progress: progressText(progress(r), r.status),
    answers: answersView(r),
  };
}

/** The review as text for a session's terminal: each item, its answer and where it came from. */
export function showText(r) {
  const lines = [];
  const p = progress(r);
  lines.push(`Review ${r.id}: ${r.title}`);
  const state = r.status === 'open' ? 'open, waiting on the person at the page'
    : r.status === 'handed-off' ? `handed off ${when(r.handoff?.at)}` : `closed ${when(r.closedAt)}${r.handoff ? `, handed off ${when(r.handoff.at)}` : ', never handed off'}`;
  lines.push(`Status: ${state}`);
  lines.push(`Project: ${r.projectName || r.project || '-'}${r.session ? ` · session ${r.session}` : ''}`);
  lines.push(`Progress: ${progressText(p, r.status)}`);
  if (r.handoff?.defaulted?.length) lines.push(`Took their defaults at hand-off: ${r.handoff.defaulted.join(', ')}`);
  const view = answersView(r);
  for (const s of r.sections) {
    lines.push('', `## ${s.title}`);
    for (const it of s.items) {
      const a = view[it.id];
      lines.push(`- [${it.kind}] ${it.id}: ${it.title}`);
      const src = a.source !== 'default' ? ''
        : r.status === 'open' ? ' (the default; it stands unless answered)'
          : r.handoff ? ' (the default, taken at hand-off)' : ' (the default; the review was closed unanswered)';
      lines.push(`  answer: ${a.pick ? `${a.pick} (${a.label})${src}` : '(no answer)'}`);
      if (a.note) lines.push(...a.note.split('\n').map((l, i) => `  ${i ? '      ' : 'note: '}${l}`));
    }
  }
  return lines.join('\n');
}

/* ---------- the service's side ---------- */

/**
 * The reviews as the service keeps them: the list read again at most once a second (each file
 * parsed only when it changes), what the page's state carries, and the writes the page makes.
 */
export function createReviews({ dir, health = null, ttlMs = 1000 } = {}) {
  const cache = new Map();
  let cached = null;
  let at = 0;
  const bad = (file, err) => health?.malformed('review', file, err);
  /** Every review's summary; fresh skips the one-second reuse the state poll gets. */
  const all = (fresh = false) => {
    if (!dir) return [];
    if (!fresh && cached && Date.now() - at < ttlMs) return cached;
    cached = list(dir, { cache, onBad: bad });
    at = Date.now();
    return cached;
  };
  const changed = (r) => {
    cached = null;
    return r;
  };
  return {
    dir,
    list: all,
    get: (id) => (dir ? read(dir, id) : null),
    /** What /api/state carries: how many wait on the person, the newest change, and who asked. */
    pulse() {
      const rows = all();
      const open = rows.filter((r) => r.status === 'open');
      const sessions = {};
      for (const r of open) if (r.session) sessions[r.session] = (sessions[r.session] || 0) + 1;
      return { waiting: open.length, handedOff: rows.filter((r) => r.status === 'handed-off').length, latest: rows.reduce((m, r) => Math.max(m, r.updatedAt || 0), 0), count: rows.length, sessions, open: open.slice(0, 5).map((r) => ({ id: r.id, title: r.title })) };
    },
    answer: (id, item, value) => changed(answer(dir, id, item, value)),
    handOff: (id) => changed(handOff(dir, id)),
    close: (id) => changed(close(dir, id)),
  };
}

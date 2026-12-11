/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch Reviews Model (digiSpace Edition - v1.0)
 *     - File Name: reviews-model.js
 *     - Relative Path: web/reviews-model.js
 *     - Artifact Type: javascript
 *     - Version: 1.0.0
 *     - Date: 11/19/2026
 *     - Update: Thursday, November 19, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.0.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — First
 *       version, for reviews: what an answer is, what counts as answered,
 *       the default a question takes, the progress line and the list's order.
 *
 * ✒ Description:
 *     What a review's answers mean, in one place for the service, the
 *     command line and the page: the picks each kind of item takes, when an
 *     item counts as answered, the default an open question takes at
 *     hand-off, and the counts behind the progress line. No DOM, no I/O.
 *
 * ✒ Key Features:
 *     - Three kinds of item: a question (its options, one the default, and
 *       "something else" with a note), an approval (approve, flag or defer)
 *       and a check (yes or no), each with a note
 *     - isAnswered(): a pick made; "something else" counts only with a note
 *     - effective(): the pick that stands, an open question's default
 *       included, and where it came from
 *     - progress() and progressText(): answered of all, the questions that
 *       will take their defaults, the items with no answer, flags
 *     - sortReviews(): open first, then handed off, then closed, newest first
 *     - REVIEW_ID and validId(): the one form a review's id takes
 *
 * ✒ Usage Instructions:
 *     import { progress, progressText, effective } from './reviews-model.js';
 *     const p = progress(review); line.textContent = progressText(p);
 *
 * ✒ Other Important Information:
 *     - Dependencies: none; loads in the browser and in Node alike
 *     - Compatible platforms: current evergreen browsers, Node.js 20+
 * ----------------------------------------------------------------------------
 */

/** A review's id: its local date and time, then a slug, such as 2026-11-19-1205-hub-layout. */
export const REVIEW_ID = /^\d{4}-\d{2}-\d{2}-\d{4}-[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const validId = (id) => typeof id === 'string' && id.length <= 80 && REVIEW_ID.test(id);

export const STATUSES = ['open', 'handed-off', 'closed'];
export const STATUS_TEXT = { open: 'waiting on you', 'handed-off': 'handed off', closed: 'closed' };

/** The picks an approval and a check take, each with its label. */
export const PICKS = {
  approval: [['approve', 'Approve'], ['flag', 'Flag'], ['defer', 'Defer']],
  check: [['yes', 'Yes'], ['no', 'No']],
};
/** A question's own answer when none of its options fits; it needs a note saying what. */
export const OTHER = 'other';
export const OTHER_LABEL = 'Something else';

/** The option a question marks as its default. */
export const defaultOf = (item) => (item?.options || []).find((o) => o.default) || null;

/** Every pick an item accepts. */
export function picksOf(item) {
  if (item.kind === 'question') return [...item.options.map((o) => o.k), ...(item.other === false ? [] : [OTHER])];
  return (PICKS[item.kind] || []).map(([k]) => k);
}

/** A pick in words: the option's label, Something else, Approve, Yes. */
export function pickLabel(item, pick) {
  if (!pick) return null;
  if (item.kind === 'question') return pick === OTHER ? OTHER_LABEL : item.options.find((o) => o.k === pick)?.label || pick;
  return (PICKS[item.kind] || []).find(([k]) => k === pick)?.[1] || pick;
}

const noted = (a) => !!String(a?.note || '').trim();
/** "Something else" chosen with no note yet: it blocks the hand-off until the note says what. */
export const needsNote = (item, a) => item.kind === 'question' && a?.pick === OTHER && !noted(a);
/** An item is answered once a pick is made; "something else" only once its note says what. */
export const isAnswered = (item, a) => !!a?.pick && !needsNote(item, a);

export const itemsOf = (review) => (review?.sections || []).flatMap((s) => s.items || []);

/**
 * The pick that stands for an item and where it came from: answered, the default (an open
 * question takes its default at hand-off, and one taken then is marked so), or none.
 */
export function effective(item, a) {
  if (isAnswered(item, a)) return { pick: a.pick, source: a.defaulted ? 'default' : 'answered' };
  if (item.kind === 'question') return { pick: defaultOf(item)?.k || null, source: 'default' };
  return { pick: null, source: 'none' };
}

/** Where a review stands, for its progress line and its row in the list. */
export function progress(review) {
  const answers = review?.answers || {};
  const out = { total: 0, answered: 0, questions: 0, defaulted: 0, toDefault: [], unanswered: [], needsNote: [], flagged: 0, deferred: 0 };
  for (const item of itemsOf(review)) {
    const a = answers[item.id];
    out.total++;
    if (item.kind === 'question') out.questions++;
    if (isAnswered(item, a)) {
      out.answered++;
      if (a.defaulted) out.defaulted++;
      if (a.pick === 'flag') out.flagged++;
      if (a.pick === 'defer') out.deferred++;
    } else if (needsNote(item, a)) out.needsNote.push(item.id);
    else if (item.kind === 'question') out.toDefault.push(item.id);
    else out.unanswered.push(item.id);
  }
  return out;
}

const n = (k, one, many) => `${k} ${k === 1 ? one : many}`;
/** The progress line: "5 of 9 answered · 2 questions take their defaults at hand-off · 1 flagged". */
export function progressText(p, status = 'open') {
  const parts = [`${p.answered} of ${p.total} answered`];
  if (p.defaulted) parts.push(`${n(p.defaulted, 'took its default', 'took their defaults')} at hand-off`);
  if (p.needsNote.length) parts.push(`${n(p.needsNote.length, '"something else" needs', '"something else" answers need')} a note`);
  if (p.toDefault.length) parts.push(status === 'open' ? `${n(p.toDefault.length, 'question takes its default', 'questions take their defaults')} at hand-off` : `${n(p.toDefault.length, 'question', 'questions')} on its default`);
  if (p.unanswered.length) parts.push(`${p.unanswered.length} with no answer`);
  if (p.flagged) parts.push(`${p.flagged} flagged`);
  if (p.deferred) parts.push(`${p.deferred} deferred`);
  return parts.join(' · ');
}

const ORDER = { open: 0, 'handed-off': 1, closed: 2 };
/** Open first, then handed off, then closed; newest first within each. */
export const sortReviews = (list) => list.slice().sort((a, b) => (ORDER[a.status] ?? 3) - (ORDER[b.status] ?? 3) || (b.createdAt || 0) - (a.createdAt || 0));

/** The address of a review: #reviews, or #reviews/<id>, whose id of the wrong form opens the
 *  list; null for any other address. */
export function routeOf(hash) {
  const m = /^#reviews(?:\/([^/]{0,200}))?$/.exec(String(hash || ''));
  if (!m) return null;
  return { id: m[1] && validId(m[1]) ? m[1] : null };
}

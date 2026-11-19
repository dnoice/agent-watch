/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch Reviews View (dd1 Tools Edition - v1.0)
 *     - File Name: reviews.js
 *     - Relative Path: web/reviews.js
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
 *       version: the Reviews view, its list and one review's questions,
 *       approvals and checks, saved as they are answered, the masthead pill
 *       and the count a session card shows.
 *
 * ✒ Description:
 *     The Reviews view: what Claude sessions on this machine have asked the
 *     person at the page to decide. The list shows every review, open first;
 *     a review shows its questions as option cards, its approvals and checks
 *     as segmented choices, each with a note, saves each answer as it is
 *     given, and hands the review back to the session that asked.
 *
 * ✒ Key Features:
 *     - A choice saves at once; a note saves 0.6 s after the typing stops
 *       and at once when the field is left, and anything unsaved is sent
 *       as the page closes
 *     - The progress line: answered of all, the questions that will take
 *       their defaults, flags; Accept remaining defaults; Hand off with a
 *       confirmation that names what is left
 *     - Changes made elsewhere arrive through the page's state poll; an
 *       item being answered here is never overwritten by an older copy
 *     - Native radio groups inside fieldsets, so arrow keys move between
 *       choices and a screen reader names each group
 *     - The masthead pill counts the reviews waiting and opens the list; a
 *       session's card says when its review waits
 *     - The address: #reviews and #reviews/<id>
 *     - Text from a review goes in as text, never as HTML
 *
 * ✒ Other Important Information:
 *     - Dependencies: core.js, reviews-model.js; the service's /api/reviews,
 *       /api/review and its review writes
 *     - Compatible platforms: current evergreen browsers
 * ----------------------------------------------------------------------------
 */

import { $, el, fill, icon, when } from './core.js';
import { progress, progressText, effective, pickLabel, defaultOf, needsNote, isAnswered, itemsOf, sortReviews, validId, OTHER, OTHER_LABEL, PICKS, STATUS_TEXT } from './reviews-model.js';

const SAVE_MS = 600;
const KIND = { question: ['question', 'Question'], approval: ['seal-check', 'Approval'], check: ['check-square', 'Check'] };
const PICK_ICON = { approve: 'check', flag: 'flag', defer: 'clock-countdown', yes: 'check', no: 'x' };
const short = (id) => String(id || '').slice(0, 8);
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
/** Titles joined into a sentence's end: a title that ends in its own mark takes no full stop. */
const listed = (titles) => {
  const s = titles.join('; ');
  return /[.?!]$/.test(s) ? s : `${s}.`;
};

export function createReviewsView(ctx) {
  const v = {
    on: false,
    id: null,
    list: [],
    listed: false,
    token: null,
    pulse: null,
    latest: 0,
    review: null,
    built: '',
    items: new Map(),
    sections: [],
    pending: new Map(),
    inflight: new Map(),
    dirty: new Set(),
    errors: new Map(),
    confirming: false,
    busy: false,
    message: '',
    back: null,
  };

  /* ---------- talking to the service ---------- */

  async function getJson(pathname) {
    const r = await fetch(pathname, { cache: 'no-store' });
    if (!r.ok) throw Object.assign(new Error((await r.text()) || `The service answered ${r.status}.`), { status: r.status });
    return r.json();
  }

  /** A write: JSON from this origin with the token the service handed this page. A restarted
   *  service made a new token, so a refusal for the token fetches it once and tries again. */
  async function post(pathname, body, { retry = true, keepalive = false } = {}) {
    const r = await fetch(pathname, {
      method: 'POST', cache: 'no-store', keepalive,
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
      await loadList(true);
      return post(pathname, body, { retry: false, keepalive });
    }
    if (!r.ok || !out.ok) throw Object.assign(new Error(out.error || `The service answered ${r.status}.`), { code: out.code, items: out.items, status: r.status });
    return out;
  }

  let listSeq = 0;
  async function loadList(quiet = false) {
    const seq = ++listSeq;
    try {
      const body = await getJson('/api/reviews');
      if (seq !== listSeq) return;
      v.list = sortReviews(body.reviews || []);
      v.token = body.token;
      v.message = '';
    } catch (err) {
      v.message = `The service did not answer: ${err.message}`;
    }
    v.listed = true;
    if (!quiet && v.on && !v.id) drawList();
  }

  let reviewSeq = 0;
  async function loadReview(id) {
    const seq = ++reviewSeq;
    try {
      const body = await getJson(`/api/review?id=${encodeURIComponent(id)}`);
      if (seq !== reviewSeq || v.id !== id) return;
      v.token = body.token;
      setReview(body.review);
    } catch (err) {
      if (seq !== reviewSeq || v.id !== id) return;
      if (v.review?.id === id) announce(`Could not refresh this review: ${err.message}`);
      else drawMissing(id, err);
    }
  }

  /* ---------- the list ---------- */

  function drawList() {
    $('rv-list-view').hidden = false;
    $('rv-review-view').hidden = true;
    document.title = 'Reviews · Agent Watch';
    const rows = v.list;
    const open = rows.filter((r) => r.status === 'open');
    const handed = rows.filter((r) => r.status === 'handed-off');
    const closed = rows.filter((r) => r.status === 'closed');
    $('rv-list-count').textContent = rows.length ? [open.length ? `${open.length} open` : 'none open', handed.length ? `${handed.length} handed off` : null, closed.length ? `${closed.length} closed` : null].filter(Boolean).join(' · ') : '';
    const keep = document.activeElement?.closest?.('#rv-list-view') ? document.activeElement.dataset.key : v.back;
    const row = (r) => {
      const pct = r.counts.items ? Math.round((r.counts.answered / r.counts.items) * 100) : 0;
      const at = r.status === 'open' ? `asked ${when(r.createdAt)}` : r.status === 'handed-off' ? `handed off ${when(r.handedOffAt)}` : `closed ${when(r.closedAt)}`;
      return el('li', {}, el('button', {
        type: 'button', class: `rv-row is-${r.status}`, 'data-key': r.id,
        onclick: () => ctx.go('reviews', { params: { review: r.id } }),
      },
      el('span', { class: 'rv-row-top' },
        el('b', { class: 'rv-row-title', text: r.title }),
        el('span', { class: `status-pill is-${r.status}`, text: STATUS_TEXT[r.status] || r.status })),
      r.summary ? el('span', { class: 'rv-row-sum', text: r.summary }) : null,
      el('span', { class: 'rv-row-meta' },
        el('span', { text: r.projectName || r.project || 'no project' }),
        el('span', { text: `${r.counts.answered} of ${r.counts.items} answered${r.counts.flagged ? ` · ${r.counts.flagged} flagged` : ''}` }),
        el('span', { text: at })),
      el('span', { class: 'rv-bar', 'aria-hidden': 'true' }, el('span', { width: `${pct}%` }))));
    };
    fill($('rv-list'), open.length || handed.length ? [...open, ...handed].map(row)
      : el('li', { class: 'empty rv-none', text: !v.listed ? 'Reading the reviews…' : v.message || (closed.length ? 'Nothing waits on you. Every review is closed.' : 'No reviews yet. A Claude session asks for decisions with: agent-watch review new <file.json>') }));
    $('rv-closed').hidden = !closed.length;
    $('rv-closed-sum').textContent = `Closed (${closed.length})`;
    fill($('rv-closed-list'), closed.map(row));
    if (keep) document.querySelector(`#rv-list-view [data-key="${CSS.escape(keep)}"]`)?.focus({ preventScroll: !v.back });
    v.back = null;
  }

  function drawMissing(id, err) {
    $('rv-list-view').hidden = true;
    $('rv-review-view').hidden = false;
    v.review = null;
    v.built = '';
    fill($('rv-review-view'), el('section', { class: 'card rv-head' },
      backLink(),
      el('h2', { class: 'rv-title', tabindex: '-1', text: err?.status === 404 ? 'No such review' : 'This review could not be read' }),
      el('p', { class: 'hero-desc', text: err?.status === 404 ? `There is no review ${id}. It may have been removed from the state folder.` : String(err?.message || err) })));
  }

  const backLink = () => el('button', { type: 'button', class: 'link-btn plain rv-back', onclick: () => {
    v.back = v.review?.id || v.id;
    ctx.go('reviews', { params: {} });
  } }, icon('arrow-left'), 'All reviews');

  /* ---------- one review ---------- */

  /** A review from the service: drawn anew when it is another review or its status changed, else
   *  brought up to date in place, never older than the copy shown. */
  function setReview(r, { own = false } = {}) {
    const key = `${r.id}|${r.status}`;
    if (v.review && v.review.id === r.id && (r.updatedAt || 0) < (v.review.updatedAt || 0)) return;
    v.review = r;
    if (key !== v.built) {
      build(r);
      return;
    }
    refresh(own);
  }

  function build(r) {
    v.built = `${r.id}|${r.status}`;
    v.items.clear();
    v.sections = [];
    v.confirming = false;
    $('rv-list-view').hidden = true;
    $('rv-review-view').hidden = false;
    document.title = `${r.title} · Reviews · Agent Watch`;
    const open = r.status === 'open';
    const head = el('section', { class: 'card rv-head', 'aria-labelledby': 'rv-title' },
      backLink(),
      el('div', { class: 'hero-head' },
        el('div', { class: 'hero-titles' },
          el('p', { class: 'eyebrow', text: `Review${r.projectName || r.project ? ` · ${r.projectName || r.project}` : ''}` }),
          el('h2', { id: 'rv-title', class: 'rv-title', tabindex: '-1', text: r.title }),
          r.summary ? el('p', { class: 'hero-desc rv-summary', text: r.summary }) : null),
        el('span', { class: `status-pill is-${r.status}`, text: STATUS_TEXT[r.status] || r.status })),
      el('p', { class: 'rv-meta' },
        el('span', { text: `Asked ${when(r.createdAt)}` }),
        r.session ? el('span', { title: r.session, text: `by session ${short(r.session)}` }) : null,
        el('span', { class: 'mono', text: r.id })));
    const sections = r.sections.map((s, si) => {
      const count = el('span', { class: 'muted rv-sec-count' });
      const items = s.items.map((it) => itemNode(it, r, open));
      v.sections.push({ s, count, node: null });
      const node = el('section', { class: 'card rv-section', 'aria-labelledby': `rv-sec-${si}` },
        el('div', { class: 'card-head' }, el('h3', { id: `rv-sec-${si}`, text: s.title }), count),
        s.blurb ? el('p', { class: 'rv-blurb', text: s.blurb }) : null,
        el('ol', { class: 'rv-items' }, items.map((n) => el('li', {}, n))));
      v.sections[si].node = node;
      return node;
    });
    fill($('rv-review-view'), head, el('div', { class: 'rv-body' }, el('div', { class: 'rv-sections' }, sections), dock(r)));
    refresh(true);
  }

  /** One item: a fieldset whose legend is its title, its choices as a native radio group, and its note. */
  function itemNode(it, r, open) {
    const name = `rv-${it.id}`;
    const a = r.answers[it.id];
    const state = el('span', { class: 'rv-state' });
    const saved = el('span', { class: 'rv-saved' });
    const noteLabel = el('span', { class: 'rv-note-label' });
    const note = el('textarea', { class: 'rv-note-input', rows: '2', maxlength: '4000', spellcheck: 'true' });
    note.value = a?.note || '';
    const radios = [];
    const radio = (value, checked) => {
      const input = el('input', { type: 'radio', name, value });
      input.checked = !!checked;
      radios.push(input);
      return input;
    };
    let choices;
    if (it.kind === 'question') {
      const def = defaultOf(it);
      choices = el('div', { class: 'rv-options' },
        it.options.map((o) => el('label', { class: `rv-opt${o.default ? ' is-default' : ''}` },
          radio(o.k, a?.pick === o.k),
          el('span', { class: 'rv-opt-body' },
            el('span', { class: 'rv-opt-label' }, el('b', { text: o.label }), o.default ? el('span', { class: 'badge is-info', text: 'Default' }) : null),
            o.detail ? el('span', { class: 'rv-opt-detail', text: o.detail }) : null))),
        it.other === false ? null : el('label', { class: 'rv-opt is-other' },
          radio(OTHER, a?.pick === OTHER),
          el('span', { class: 'rv-opt-body' },
            el('span', { class: 'rv-opt-label' }, el('b', { text: OTHER_LABEL })),
            el('span', { class: 'rv-opt-detail', text: `None of these; say what in the note.${def ? ` Unanswered, it takes ${def.label}.` : ''}` }))));
    } else {
      choices = el('div', { class: 'rv-seg' },
        PICKS[it.kind].map(([k, label]) => el('label', { class: `rv-seg-opt is-${k}` }, radio(k, a?.pick === k), el('span', {}, icon(PICK_ICON[k]), label))));
    }
    const clear = el('button', { type: 'button', class: 'link-btn plain rv-clear', onclick: () => {
      for (const x of radios) x.checked = false;
      note.value = '';
      changed(it.id, true);
    } }, icon('eraser'), 'Clear');
    const depends = (it.depends || []).length ? el('p', { class: 'rv-depends' }, 'Depends on ', it.depends.flatMap((d, i) => {
      const target = itemsOf(r).find((x) => x.id === d);
      return [i ? ', ' : null, el('button', { type: 'button', class: 'link-btn plain', title: 'Go to that item', onclick: () => jumpTo(d) }, target?.title || d)];
    })) : null;
    const links = (it.links || []).length ? el('ul', { class: 'rv-links' }, it.links.map((l) => el('li', {},
      /^https?:\/\//i.test(l) ? el('a', { href: l, target: '_blank', rel: 'noopener noreferrer' }, icon('arrow-square-out'), l) : el('code', { text: l })))) : null;
    const [glyph, kindLabel] = KIND[it.kind];
    const fs = el('fieldset', { class: `rv-item is-${it.kind}`, id: `rv-item-${it.id}`, 'data-item': it.id, disabled: !open },
      el('legend', { class: 'rv-legend' },
        el('span', { class: 'rv-kind', title: kindLabel }, icon(glyph, 'ph-duotone'), el('span', { class: 'sr-only', text: `${kindLabel}: ` })),
        el('span', { class: 'rv-item-title', text: it.title })),
      el('div', { class: 'rv-item-side' }, state, saved),
      it.why ? el('p', { class: 'rv-why', text: it.why }) : null,
      it.hint ? el('p', { class: 'rv-hint' }, icon('lightbulb'), it.hint) : null,
      it.detail ? el('p', { class: 'rv-detail', text: it.detail }) : null,
      depends,
      links,
      choices,
      open || a?.note ? el('div', { class: 'rv-note' }, el('label', { class: 'rv-note-field' }, noteLabel, note), open ? clear : null) : null);
    for (const x of radios) {
      x.addEventListener('change', () => changed(it.id, true));
    }
    note.addEventListener('input', () => changed(it.id, false));
    note.addEventListener('blur', () => {
      if (v.pending.has(it.id)) {
        clearTimeout(v.pending.get(it.id));
        v.pending.delete(it.id);
        send(it.id);
      }
    });
    v.items.set(it.id, { item: it, fs, radios, note, noteLabel, state, saved, clear });
    return fs;
  }

  /** What an item's controls hold now. */
  function controls(rec) {
    return { pick: rec.radios.find((x) => x.checked)?.value || null, note: rec.note.value };
  }

  /** An item's look from its controls: its state word, the note's label, and Clear. */
  function drawItem(rec, r) {
    const it = rec.item;
    const a = r.status === 'open' ? controls(rec) : r.answers[it.id] || null;
    const e = effective(it, a);
    let word;
    let cls;
    if (needsNote(it, a)) {
      word = 'needs a note';
      cls = 'is-needs';
    } else if (isAnswered(it, a) && !a.defaulted) {
      word = `answered: ${pickLabel(it, a.pick)}`;
      cls = a.pick === 'flag' || a.pick === 'no' ? 'is-flagged' : 'is-answered';
    } else if (e.source === 'default' && e.pick) {
      word = r.status === 'open' ? `default stands: ${pickLabel(it, e.pick)}` : r.handoff ? `took its default: ${pickLabel(it, e.pick)}` : `left on its default: ${pickLabel(it, e.pick)}`;
      cls = 'is-default';
    } else {
      word = 'no answer';
      cls = 'is-open';
    }
    rec.state.textContent = word;
    rec.fs.classList.remove('is-needs', 'is-answered', 'is-flagged', 'is-default', 'is-open');
    rec.fs.classList.add(cls);
    rec.noteLabel.textContent = r.status !== 'open' ? 'Note' : it.kind === 'question' && a?.pick === OTHER ? 'Say what instead (needed to hand off)' : a?.pick === 'flag' ? 'What needs changing (note)' : 'Note (optional)';
    rec.note.toggleAttribute('aria-required', it.kind === 'question' && a?.pick === OTHER);
    rec.clear.hidden = !a?.pick && !a?.note;
  }

  function setSaved(id, what, why = '') {
    const rec = v.items.get(id);
    if (!rec) return;
    rec.saved.className = `rv-saved is-${what}`;
    rec.saved.textContent = { pending: 'Not saved yet', saving: 'Saving…', saved: 'Saved', error: `Not saved: ${why}` }[what] || '';
    rec.saved.title = what === 'error' ? 'Change it again, or leave the field, to try again.' : '';
  }

  /** A choice or a note changed: redrawn at once, saved at once for a choice and after a pause for typing. */
  function changed(id, now) {
    const rec = v.items.get(id);
    if (!rec || !v.review) return;
    drawItem(rec, v.review);
    // A message about the hand-off is about the answers as they were; a change makes it stale.
    if (dk.message) dk.message.textContent = '';
    drawProgress();
    clearTimeout(v.pending.get(id));
    if (now) {
      v.pending.delete(id);
      send(id);
    } else {
      setSaved(id, 'pending');
      v.pending.set(id, setTimeout(() => {
        v.pending.delete(id);
        send(id);
      }, SAVE_MS));
    }
  }

  /** Saves one item, one request at a time per item; a change made meanwhile is sent after it. */
  function send(id, { keepalive = false } = {}) {
    if (v.inflight.has(id)) {
      v.dirty.add(id);
      return v.inflight.get(id);
    }
    const rec = v.items.get(id);
    if (!rec || !v.review || v.review.status !== 'open') return Promise.resolve();
    const reviewId = v.review.id;
    setSaved(id, 'saving');
    const p = post('/api/review/answer', { id: reviewId, item: id, answer: controls(rec) }, { keepalive })
      .then((out) => {
        if (v.review?.id !== reviewId) return;
        v.errors.delete(id);
        if (!v.dirty.has(id) && !v.pending.has(id)) setSaved(id, 'saved');
        setReview(out.review, { own: true });
      })
      .catch((err) => {
        v.errors.set(id, err.message);
        setSaved(id, 'error', err.message);
        announce(`Not saved: ${rec.item.title}. ${err.message}`);
        if (err.code === 'not-open') loadReview(reviewId);
      })
      .finally(() => {
        v.inflight.delete(id);
        if (v.dirty.delete(id)) send(id);
      });
    v.inflight.set(id, p);
    return p;
  }

  /** Sends everything not yet saved and waits for every save to come back. */
  async function settle({ keepalive = false } = {}) {
    for (let i = 0; i < 10 && (v.pending.size || v.inflight.size); i++) {
      const ids = [...v.pending.keys()];
      for (const id of ids) {
        clearTimeout(v.pending.get(id));
        v.pending.delete(id);
      }
      await Promise.all([...ids.map((id) => send(id, { keepalive })), ...v.inflight.values()]);
    }
  }

  /** The review brought up to date in place. An item being answered here keeps what is in its
   *  controls; the others take the service's copy, as another window may have answered them. */
  function refresh(own) {
    const r = v.review;
    if (!r) return;
    for (const rec of v.items.values()) {
      const id = rec.item.id;
      const busy = v.pending.has(id) || v.inflight.has(id) || rec.fs.contains(document.activeElement);
      if (!own && !busy && r.status === 'open') {
        const a = r.answers[id];
        for (const x of rec.radios) x.checked = x.value === a?.pick;
        if (rec.note.value !== (a?.note || '')) rec.note.value = a?.note || '';
      }
      drawItem(rec, r);
    }
    drawProgress();
  }

  function jumpTo(id) {
    const rec = v.items.get(id);
    if (!rec) return;
    rec.fs.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    (rec.radios.find((x) => x.checked) || rec.radios[0] || rec.note).focus({ preventScroll: true });
  }

  /* ---------- the dock: progress, defaults, hand-off ---------- */

  const dk = {};
  function dock(r) {
    dk.progress = el('p', { class: 'rv-progress', role: 'status' });
    dk.bar = el('span', { width: '0%' });
    dk.defaults = el('button', { type: 'button', class: 'btn', onclick: acceptDefaults }, icon('list-checks'), 'Accept remaining defaults');
    dk.handoff = el('button', { type: 'button', class: 'btn btn-primary', 'aria-expanded': 'false', onclick: askHandOff }, icon('paper-plane-tilt'), 'Hand off');
    dk.confirm = el('div', { class: 'rv-confirm', hidden: true, role: 'group', 'aria-label': 'Confirm the hand-off' });
    dk.message = el('p', { class: 'rv-message', role: 'alert' });
    dk.index = el('ol', { class: 'rv-index' });
    dk.indexKey = '';
    let body;
    if (r.status === 'open') {
      body = [el('div', { class: 'rv-actions' }, dk.defaults, dk.handoff), dk.confirm];
    } else {
      const h = r.handoff;
      body = [
        el('p', { class: 'rv-done' }, icon(r.status === 'closed' ? 'archive' : 'paper-plane-tilt', 'ph-duotone'),
          r.status === 'closed' ? `Closed ${when(r.closedAt)}${h ? `, handed off ${when(h.at)}` : ', never handed off'}.` : `Handed off ${when(h?.at)}. The session that asked reads the answers back.`),
        h?.defaulted?.length ? el('p', { class: 'rv-done-sub', text: `${plural(h.defaulted.length, 'question took its default', 'questions took their defaults')}: ${listed(h.defaulted.map(titleOf))}` }) : null,
        h?.unanswered?.length ? el('p', { class: 'rv-done-sub', text: `${plural(h.unanswered.length, 'item was', 'items were')} left with no answer: ${listed(h.unanswered.map(titleOf))}` }) : null,
        r.status === 'handed-off' ? el('div', { class: 'rv-actions' }, el('button', { type: 'button', class: 'btn', onclick: closeIt }, icon('archive'), 'Close it')) : null,
      ];
    }
    return el('aside', { class: 'card rv-dock', 'aria-label': 'Progress and hand-off' },
      dk.progress, el('span', { class: 'rv-bar', 'aria-hidden': 'true' }, dk.bar), ...body, dk.message,
      el('nav', { class: 'rv-nav', 'aria-label': 'Sections of this review' }, el('h4', { class: 'sub', text: 'Sections' }), dk.index));
  }

  const titleOf = (id) => itemsOf(v.review).find((x) => x.id === id)?.title || id;
  /** The review as the page holds it: the service's copy with this page's unsaved answers over it. */
  function current() {
    const r = v.review;
    if (r.status !== 'open') return r;
    const answers = { ...r.answers };
    for (const rec of v.items.values()) {
      const c = controls(rec);
      if (c.pick || c.note) answers[rec.item.id] = { ...answers[rec.item.id], ...c, defaulted: false };
      else delete answers[rec.item.id];
    }
    return { ...r, answers };
  }

  function drawProgress() {
    const r = v.review;
    if (!r || !dk.progress) return;
    const now = current();
    const p = progress(now);
    dk.progress.textContent = progressText(p, r.status);
    dk.bar.style.width = `${p.total ? Math.round((p.answered / p.total) * 100) : 0}%`;
    if (r.status === 'open') {
      dk.defaults.disabled = !p.toDefault.length;
      dk.defaults.title = p.toDefault.length ? `Choose the default for ${plural(p.toDefault.length, 'question', 'questions')} left open` : 'Every question has an answer';
      if (v.confirming) drawConfirm(p);
    }
    const counts = v.sections.map(({ s, count }) => {
      const sp = progress({ sections: [s], answers: now.answers });
      count.textContent = `${sp.answered} of ${sp.total} answered`;
      return sp;
    });
    // The index is redrawn only when a count in it changes, so a button focused in it keeps focus.
    const key = counts.map((sp) => `${sp.answered}/${sp.total}`).join(',');
    if (dk.indexKey !== key) {
      dk.indexKey = key;
      fill(dk.index, v.sections.map(({ s, node }, i) => el('li', {}, el('button', { type: 'button', class: 'link-btn plain rv-index-btn', onclick: () => {
        node.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        node.querySelector('h3')?.setAttribute('tabindex', '-1');
        node.querySelector('h3')?.focus({ preventScroll: true });
      } }, el('span', { text: s.title }), el('span', { class: `rv-index-n${counts[i].answered === counts[i].total ? ' is-done' : ''}`, text: `${counts[i].answered} of ${counts[i].total}` })))));
    }
    $('rv-review-view').querySelector('.rv-head .status-pill')?.setAttribute('title', progressText(p, r.status));
  }

  function acceptDefaults() {
    let n = 0;
    for (const rec of v.items.values()) {
      const it = rec.item;
      if (it.kind !== 'question' || isAnswered(it, controls(rec)) || needsNote(it, controls(rec))) continue;
      const def = defaultOf(it);
      for (const x of rec.radios) x.checked = x.value === def.k;
      changed(it.id, true);
      n++;
    }
    announce(n ? `${plural(n, 'default', 'defaults')} chosen and saved.` : 'Every question already has an answer.');
  }

  function askHandOff() {
    const p = progress(current());
    dk.message.textContent = '';
    if (p.needsNote.length) {
      dk.message.textContent = `"${OTHER_LABEL}" needs a note saying what: ${listed(p.needsNote.map(titleOf))}`;
      v.items.get(p.needsNote[0])?.note.focus();
      return;
    }
    v.confirming = true;
    dk.handoff.setAttribute('aria-expanded', 'true');
    drawConfirm(p);
    dk.confirm.querySelector('.btn-primary')?.focus();
  }

  function drawConfirm(p) {
    const lines = [];
    if (p.toDefault.length) lines.push(`${plural(p.toDefault.length, 'question takes its default', 'questions take their defaults')}: ${p.toDefault.map((id) => {
      const it = v.items.get(id)?.item;
      return it ? `${it.title} (${defaultOf(it)?.label})` : id;
    }).join('; ')}.`);
    if (p.unanswered.length) lines.push(`${plural(p.unanswered.length, 'approval or check goes', 'approvals and checks go')} back with no answer: ${listed(p.unanswered.map(titleOf))}`);
    if (!lines.length) lines.push('Every item has an answer.');
    dk.confirm.hidden = false;
    fill(dk.confirm,
      el('p', { class: 'rv-confirm-head', text: 'Hand this review back? The session that asked is told you are done and reads every answer.' }),
      lines.map((t) => el('p', { class: 'rv-confirm-line', text: t })),
      el('div', { class: 'rv-actions' },
        el('button', { type: 'button', class: 'btn btn-primary', disabled: v.busy, onclick: doHandOff }, icon('paper-plane-tilt'), v.busy ? 'Handing off…' : 'Hand off now'),
        el('button', { type: 'button', class: 'btn', disabled: v.busy, onclick: cancelHandOff }, 'Keep answering')));
  }

  function cancelHandOff() {
    v.confirming = false;
    dk.confirm.hidden = true;
    dk.handoff.setAttribute('aria-expanded', 'false');
    dk.handoff.focus();
  }

  async function doHandOff() {
    if (v.busy || !v.review) return;
    v.busy = true;
    drawConfirm(progress(current()));
    const id = v.review.id;
    try {
      await settle();
      if (v.errors.size) throw new Error(`Some answers did not save: ${listed([...v.errors.keys()].map(titleOf))}`);
      const out = await post('/api/review/handoff', { id });
      v.busy = false;
      setReview(out.review);
      announce('Handed off. The session that asked can read your answers now.');
      $('rv-title')?.focus();
      ctx.poll();
    } catch (err) {
      v.busy = false;
      v.confirming = false;
      if (dk.confirm) dk.confirm.hidden = true;
      dk.handoff?.setAttribute('aria-expanded', 'false');
      if (dk.message) dk.message.textContent = err.message;
      if (err.items?.length) v.items.get(err.items[0])?.note.focus();
      if (err.code === 'not-open') loadReview(id);
    }
  }

  async function closeIt() {
    if (!v.review) return;
    try {
      const out = await post('/api/review/close', { id: v.review.id });
      setReview(out.review);
      announce('Closed.');
      ctx.poll();
    } catch (err) {
      if (dk.message) dk.message.textContent = err.message;
    }
  }

  function announce(text) {
    const n = $('reviews-live');
    n.textContent = '';
    requestAnimationFrame(() => {
      n.textContent = text;
    });
  }

  /* ---------- the masthead pill and the tab ---------- */

  function drawPill() {
    const p = v.pulse;
    const n = p?.waiting || 0;
    const pill = $('review-pill');
    pill.hidden = !n;
    if (n) {
      fill(pill, icon('list-checks', 'ph-duotone'), n === 1 ? '1 review waits on you' : `${n} reviews wait on you`);
      pill.title = `${(p.open || []).map((r) => r.title).join('\n')}\nOpen the Reviews list.`;
    }
    const tab = $('reviews-tab-count');
    tab.hidden = !n;
    tab.textContent = n ? String(n) : '';
  }

  $('review-pill').addEventListener('click', () => ctx.go('reviews', { params: {} }));
  // Anything typed and not yet saved goes out as the page closes or is hidden.
  window.addEventListener('pagehide', () => {
    settle({ keepalive: true });
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) settle({ keepalive: true });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && v.confirming && !v.busy) cancelHandOff();
  });

  return {
    panel: 'view-reviews',
    show(params) {
      v.on = true;
      const id = params?.get('review');
      const want = validId(id || '') ? id : null;
      const moved = want !== v.id;
      v.id = want;
      if (!want) {
        drawList();
        loadList();
        return;
      }
      if (moved || !v.review || v.review.id !== want) {
        v.review = null;
        v.built = '';
        $('rv-list-view').hidden = true;
        $('rv-review-view').hidden = false;
        fill($('rv-review-view'), el('section', { class: 'card rv-head' }, backLink(), el('p', { class: 'empty', text: 'Opening the review…' })));
        loadReview(want).then(() => {
          if (v.review?.id === want) $('rv-title')?.focus({ preventScroll: true });
        });
      }
    },
    hide() {
      v.on = false;
      settle();
      document.title = 'Agent Watch';
    },
    /** Each state answer: the pill and the tab, and the list or review again when a review changed. */
    pulse(s) {
      if (!s?.reviews) return;
      v.pulse = s.reviews;
      drawPill();
      if (s.reviews.latest !== v.latest) {
        v.latest = s.reviews.latest;
        if (v.on && v.id) loadReview(v.id);
        else if (v.on) loadList();
      }
    },
    /** How many open reviews a session asked for, for its card in Sessions. */
    waitingFor(session) {
      return (session && v.pulse?.sessions?.[String(session).toLowerCase()]) || 0;
    },
  };
}

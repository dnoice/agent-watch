/**
 * ✒ Metadata
 *     - Title: Agent Watch Promises (digiSpace Edition - v1.0)
 *     - File Name: promises.mjs
 *     - Relative Path: lib/promises.mjs
 *     - Artifact Type: javascript
 *     - Version: 1.0.0
 *     - Date: 12/15/2026
 *     - Update: Tuesday, December 15, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.0.0 (12/15/2026) — First version: the Promises tab's catalog and verdicts.
 *
 * ✒ Description:
 *     The Promises tab reads a catalog of closing sentences in which a Claude session
 *     promised an action, as a Stop hook that watches for unkept promises records them,
 *     and keeps a verdict for each: kept, broken or a false alarm of the hook's. A
 *     producer outside this service writes the catalog; this module only reads it, and
 *     appends the verdicts the page sets to a file of their own, which a rebuild of the
 *     catalog never touches.
 *
 * ✒ Key Features:
 *     - <state>/promises/catalog.json: { made, tool, records, count, items: [{ id, ts,
 *       decision, why, sentence, match, session, cwd, hint }] }, read again when it changes
 *     - <state>/promises/verdicts.jsonl: one { id, verdict, by, note, at } per line, the
 *       latest per id standing; a verdict of "clear" takes one back
 *     - Filters by the hook's verdict, by verdict and a limit, newest first, and counts
 *     - A verdict is refused for an id the catalog does not hold, and checked in shape
 *
 * ✒ Usage Instructions:
 *     const promises = createPromises({ dir: path.join(stateDir, 'promises'), health });
 *     promises.list({ why: 'promise', verdict: 'unsorted', limit: 200 });
 *     promises.mark({ id: '0123456789ab', verdict: 'kept', note: '' });
 *
 *     Examples:
 *         GET  /api/promises?verdict=unsorted&limit=200
 *         POST /api/promises/verdict  { "id": "0123456789ab", "verdict": "broken" }
 *
 * ✒ Other Important Information:
 *     - Dependencies: Node 20 or later, node:fs and node:path only
 *     - Without a catalog the tab says so and how one is written; nothing else changes
 *     - Compatible platforms: Windows 11, macOS, Linux
 */
import fs from 'node:fs';
import path from 'node:path';

export const VERDICTS = ['kept', 'broken', 'false-alarm'];
const ID = /^[0-9a-f]{12}$/;
const NOTE_MAX = 500;

export class PromiseError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export function createPromises({ dir = null, health = null } = {}) {
  const catalogFile = dir ? path.join(dir, 'catalog.json') : null;
  const verdictFile = dir ? path.join(dir, 'verdicts.jsonl') : null;
  let cache = { key: '', data: null };

  /** The catalog, read again only when its size or time changes; null when there is none. */
  function catalog() {
    if (!catalogFile) return null;
    let st;
    try {
      st = fs.statSync(catalogFile);
    } catch {
      cache = { key: '', data: null };
      return null;
    }
    const key = `${st.size}:${st.mtimeMs}`;
    if (key !== cache.key) {
      try {
        const data = JSON.parse(fs.readFileSync(catalogFile, 'utf8'));
        cache = { key, data: data && Array.isArray(data.items) ? data : null };
      } catch (err) {
        // A catalog caught mid-write is read again on the next request; the last one stands.
        health?.fail?.('promises', catalogFile, err);
      }
    }
    return cache.data;
  }

  /** The latest verdict per id. */
  function verdicts() {
    const out = new Map();
    let text = '';
    try {
      text = fs.readFileSync(verdictFile, 'utf8');
    } catch {
      return out;
    }
    for (const line of text.split('\n')) {
      let v;
      try {
        v = JSON.parse(line);
      } catch {
        continue;
      }
      if (!v || typeof v.id !== 'string') continue;
      if (v.verdict === 'clear') out.delete(v.id);
      else if (VERDICTS.includes(v.verdict)) out.set(v.id, v);
    }
    return out;
  }

  function joined(item, vs) {
    const v = vs.get(item.id);
    return {
      id: item.id, ts: item.ts, decision: item.decision, why: item.why, sentence: item.sentence,
      match: item.match || '', session: item.session || '', cwd: item.cwd || '', hint: item.hint || '',
      verdict: v ? v.verdict : null, note: v?.note || '', verdictBy: v?.by || '', verdictAt: v?.at || '',
    };
  }

  /** The tab's data: counts over the whole catalog, then the filtered items, newest first. */
  function list({ why = '', verdict = '', limit = 300 } = {}) {
    const cat = catalog();
    if (!cat) return { available: false, dir };
    const vs = verdicts();
    const all = cat.items.map((it) => joined(it, vs));
    const counts = { total: all.length, unsorted: 0, kept: 0, broken: 0, 'false-alarm': 0, byWhy: {} };
    for (const r of all) {
      counts[r.verdict || 'unsorted'] += 1;
      counts.byWhy[r.why] = (counts.byWhy[r.why] || 0) + 1;
    }
    let items = all;
    if (why) items = items.filter((r) => r.why === why);
    if (verdict === 'unsorted') items = items.filter((r) => !r.verdict);
    else if (verdict) items = items.filter((r) => r.verdict === verdict);
    items.sort((a, b) => (a.ts < b.ts ? 1 : a.ts > b.ts ? -1 : 0));
    const shown = items.slice(0, Math.max(1, Math.min(Number(limit) || 300, 2000)));
    return { available: true, made: cat.made || '', tool: cat.tool || '', records: cat.records || 0, counts, matched: items.length, items: shown };
  }

  /** A verdict from the page: checked, appended, and the item as it now stands. */
  function mark(b) {
    if (!dir) throw new PromiseError(503, 'state', 'This service keeps no state folder, so it holds no promises.');
    if (!b || typeof b.id !== 'string' || !ID.test(b.id)) throw new PromiseError(400, 'id', 'A verdict names its promise by its 12-character id.');
    if (b.verdict !== 'clear' && !VERDICTS.includes(b.verdict)) throw new PromiseError(400, 'verdict', 'A verdict is kept, broken, false-alarm or clear.');
    const note = typeof b.note === 'string' ? b.note.trim() : '';
    if (note.length > NOTE_MAX) throw new PromiseError(400, 'note', `A note is ${NOTE_MAX} characters at most.`);
    const cat = catalog();
    const item = cat?.items.find((it) => it.id === b.id);
    if (!item) throw new PromiseError(404, 'unknown', 'The catalog holds no promise with that id; reload the tab.');
    const line = { id: b.id, verdict: b.verdict, by: 'owner', note, at: new Date().toISOString() };
    fs.mkdirSync(dir, { recursive: true });
    fs.appendFileSync(verdictFile, `${JSON.stringify(line)}\n`, 'utf8');
    return joined(item, verdicts());
  }

  return { dir, list, mark };
}

/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch Workflow Model (digiSpace Edition - v1.1)
 *     - File Name: workflow-model.js
 *     - Relative Path: web/workflow-model.js
 *     - Artifact Type: javascript
 *     - Version: 1.1.0
 *     - Date: 11/19/2026
 *     - Update: Thursday, November 19, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.1.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — Used
 *       beside Context: each agent's used tokens and their split, each
 *       phase's and the run's sums.
 *     - 1.0.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — First
 *       version: a workflow run's agents, phases and header as Claude Code's
 *       own workflow view counts them.
 *
 * ✒ Description:
 *     What the Agents card shows for a workflow run, worked out from the
 *     state the service sends: each agent's model by its short name, its
 *     tokens and how long it took, each phase's agents done of all, and the
 *     run's agents done, time and tokens. No DOM, so the suite runs it in
 *     Node and the service shares the model names.
 *
 * ✒ Key Features:
 *     - modelName: claude-opus-5-5 reads Opus 5.5, for any Opus, Sonnet,
 *       Haiku or Fable id, the dated, the older claude-3-5-sonnet form, and
 *       Bedrock's and Vertex's spellings; anything else as it was written
 *     - An agent's Context, as Claude Code counts it: what its newest turn
 *       read (input, cache written and cache read), how full its memory was
 *     - Its Used: every reply's input, cache written, cache read and output,
 *       each reply counted once, with the split; each phase's and the run's
 *       sums
 *     - Its time: start to its last line, or to now while it runs
 *     - Its status: done, running, failed, or stopped with its run
 *     - Phases in the script's order, those not started included, each with
 *       its agents done of all
 *     - The run's header: agents done of all, its time, and its tokens summed
 *       the same way, or its saved record's total until its transcripts are
 *       read
 *
 * ✒ Usage Instructions:
 *     import { modelName, detailOf } from './workflow-model.js';
 *     const d = detailOf(run, Date.now());   // { head, phases }
 *
 * ✒ Examples:
 *     modelName('claude-opus-5-5')                 // 'Opus 5.5'
 *     modelName('claude-sonnet-4-5-20250929')      // 'Sonnet 4.5'
 *     modelName('claude-3-5-haiku-20241022')       // 'Haiku 3.5'
 *     modelName('us.anthropic.claude-opus-4-1-20250805-v1:0')   // 'Opus 4.1'
 *     modelName('inherit')                         // 'inherit'
 *
 * ✒ Other Important Information:
 *     - Dependencies: none
 *     - Compatible platforms: current evergreen browsers; Node.js 20+
 * ----------------------------------------------------------------------------
 */

const FAMILIES = ['opus', 'sonnet', 'haiku', 'fable'];
const VER = /^\d{1,2}$/;

/** A model id's short name, such as Opus 5.5; an id of no known family comes back as written. */
export function modelName(id) {
  if (typeof id !== 'string' || !id.trim()) return '';
  const raw = id.trim();
  // Context-window suffixes, Bedrock's region and vendor prefixes and version tail, Vertex's @date.
  const s = raw.toLowerCase().replace(/\[[^\]]*\]$/, '').replace(/^.*?claude-/, '').replace(/[@:].*$/, '').replace(/-v\d+$/, '');
  const parts = s.split(/[-_.]/);
  const f = parts.findIndex((p) => FAMILIES.includes(p));
  if (f < 0) return raw;
  let ver = [];
  for (let i = f + 1; i < parts.length && ver.length < 2 && VER.test(parts[i]); i++) ver.push(parts[i]);
  // The older form puts the version before the family: claude-3-5-sonnet.
  if (!ver.length) {
    for (let i = f - 1; i >= 0 && VER.test(parts[i]); i--) ver.unshift(parts[i]);
    ver = ver.slice(-2);
  }
  const name = parts[f][0].toUpperCase() + parts[f].slice(1);
  return ver.length ? `${name} ${ver.join('.')}` : name;
}

/** Claude Code's count of an agent's tokens: the context its newest turn read. Null until read. */
export const agentTokens = (a) => (a?.stats && Number.isFinite(a.stats.ctxTokens) ? a.stats.ctxTokens : null);

/**
 * What an agent went through: every reply's input, cache written, cache read and output, each
 * reply counted once. Null until its transcript is read.
 */
export const agentUsed = (a) => (a?.stats && Number.isFinite(a.stats.usedTokens) ? a.stats.usedTokens : null);

/** The sum of a list's figures, or null when any is unknown. */
const sumOf = (list) => (list.length && list.every((n) => n !== null) ? list.reduce((s, n) => s + n, 0) : null);

/** How long an agent took, or has taken so far while it runs. */
export function agentMs(a, now = Date.now()) {
  if (!a?.started) return null;
  const end = a.status === 'running' ? now : a.last || a.started;
  return Math.max(0, end - a.started);
}

/** Each phase in the script's order, those not started too: its agents, and how many are done. */
export function phasesOf(run) {
  const byId = new Map((run?.agents || []).map((a) => [a.id, a]));
  return (run?.phases || []).map((p) => {
    const agents = (p.agents || []).map((id) => byId.get(id)).filter(Boolean);
    return { title: p.title, detail: p.detail || '', state: p.state, declared: p.declared !== false, done: agents.filter((a) => a.status === 'done').length, total: agents.length, used: sumOf(agents.map(agentUsed)), agents };
  });
}

/**
 * The run's header: agents done of all, its time, and its tokens. Tokens are summed from the
 * agents' counts once every transcript is read (as Claude Code's record sums them); until then
 * a saved record's total stands, and with neither they are unknown.
 */
export function headOf(run, now = Date.now()) {
  const agents = run?.agents || [];
  const counts = agents.map(agentTokens);
  const all = agents.length > 0 && counts.every((n) => n !== null);
  const recorded = run?.totals?.tokensKind === 'total' ? run.totals.tokens : null;
  const end = run?.status === 'running' ? null : run?.ended || run?.last || null;
  return {
    done: agents.filter((a) => a.status === 'done').length,
    total: agents.length,
    running: agents.filter((a) => a.status === 'running').length,
    started: run?.started || null,
    end,
    ms: run?.started ? Math.max(0, (end || now) - run.started) : null,
    tokens: all ? counts.reduce((s, n) => s + n, 0) : recorded,
    tokensFrom: all ? 'agents' : recorded !== null ? 'record' : null,
    // Everything the agents went through, summed once every transcript is read; no record keeps it.
    used: sumOf(agents.map(agentUsed)),
  };
}

/** Everything the Agents card draws for a run. */
export function detailOf(run, now = Date.now()) {
  const phases = phasesOf(run);
  // An agent whose phase the script does not name still gets a place, after the rest.
  const placed = new Set(phases.flatMap((p) => p.agents.map((a) => a.id)));
  const loose = (run?.agents || []).filter((a) => !placed.has(a.id));
  if (loose.length) phases.push({ title: 'Other', detail: '', state: null, declared: false, done: loose.filter((a) => a.status === 'done').length, total: loose.length, used: sumOf(loose.map(agentUsed)), agents: loose });
  return {
    head: headOf(run, now),
    phases: phases.map((p) => ({ ...p, agents: p.agents.map((a) => ({ id: a.id, label: a.label, phase: a.phase, status: a.status, quiet: !!a.quiet, model: modelName(a.model), modelId: a.model || '', tokens: agentTokens(a), used: agentUsed(a), split: a.stats?.used || null, started: a.started, last: a.last, ms: agentMs(a, now) })) })),
  };
}

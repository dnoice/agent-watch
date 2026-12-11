#!/usr/bin/env node
/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch Demo World (dd1 Tools Edition - v1.0)
 *     - File Name: demo-world.mjs
 *     - Relative Path: docs/screenshots/demo-world.mjs
 *     - Artifact Type: javascript
 *     - Version: 1.0.1
 *     - Date: 12/11/2026
 *     - Update: Friday, December 11, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.0.1 (12/11/2026) [dendogg + Anthropic - Claude Opus 5.5] — From
 *       the PR review of 1.18.3: pids.json is written as each placeholder
 *       starts, and a build that stops part way (an error or a signal)
 *       stops the placeholders it started; the run's port range is in the
 *       printed summary, for capture.mjs to check; a comment that named a
 *       keepAlive this script never had now says how the desktop log stays
 *       current.
 *     - 1.0.0 (12/10/2026) [dendogg + Anthropic - Claude Opus 5.5] — The
 *       invented home folder the README's screenshots are taken from.
 *
 * ✒ Description:
 *     Builds an invented home folder (a ~/.claude, the desktop app's files
 *     and agent-watch's state folder) for the README's screenshots, so the
 *     page can be shown at work without a real machine's projects, prompts,
 *     names or paths. Every project, prompt, commit, review and reading in
 *     it is made up; capture.mjs runs it, and it can be run alone to look
 *     around the page by hand.
 *
 * ✒ Key Features:
 *     - Six projects: one with a workflow running (four agents across four
 *       phases, a git branch with commits, unit and end-to-end test logs)
 *       and nine earlier runs; a project in a client folder; one in
 *       private.json; one at work in the desktop app
 *     - Three open terminal sessions held by placeholder processes, so the
 *       session registry reads them as live; their pids in pids.json,
 *       written as each starts; a build that fails stops them
 *     - A main session with turns, a background command, a subagent and a
 *       cost record; another session waiting on a review
 *     - An open review with two of four questions answered, and one
 *       handed off
 *     - Five weeks of replies across models, kinds and projects, and the
 *       status line's readings, for the Usage tab
 *     - Notices, completion criteria for the workflow, and a desktop app
 *       log whose heartbeat is current
 *     - STRESS=1 gives every name its long form, for checking the layout
 *       for text that runs past its box
 *     - Seeded, so two worlds built at the same moment are the same
 *
 * ✒ Usage Instructions:
 *     node docs/screenshots/demo-world.mjs <home>
 *     To look around it by hand, let capture.mjs serve it: --keep leaves
 *     the server up, in the environment it builds (isolatedEnv), which
 *     moves the desktop app's folders, the temp folder and git's config
 *     into <home> too. A server started with only HOME=<home> still reads
 *     XDG_CONFIG_HOME, TMPDIR and AGENT_WATCH_STATE from the shell, and
 *     with them this machine's own files. Stop the placeholder processes
 *     after: kill $(node -p "require('<home>/pids.json').join(' ')")
 *
 * ✒ Examples:
 *     TZ=America/Chicago node docs/screenshots/demo-world.mjs /tmp/demo
 *     STRESS=1 node docs/screenshots/demo-world.mjs /tmp/demo-long
 *     node docs/screenshots/capture.mjs --home /tmp/demo --only now --keep
 *
 * ✒ Other Important Information:
 *     - Dependencies: Node 20 or newer, git; lib/reviews.mjs from this
 *       repository
 *     - Compatible platforms: Linux (the desktop app's files are written
 *       where Linux keeps them); macOS without the desktop session
 *     - Safety: <home> is emptied first, so it must be a new folder or one
 *       this script made (it leaves a .agent-watch-demo mark); any other
 *       folder is refused
 *     - Times are the moment it runs, in the TZ given
 * ----------------------------------------------------------------------------
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync, spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const reviewsLib = await import(pathToFileURL(path.join(REPO, 'lib', 'reviews.mjs')).href);

if (!process.argv[2]) {
  console.error('Usage: node docs/screenshots/demo-world.mjs <home>   (a new folder: it is emptied first)');
  process.exit(2);
}
const OUT = path.resolve(process.argv[2]);
// The folder becomes a whole home folder and is emptied first, so only a new or empty folder, or
// one this script built (its mark is there), is taken.
const MARK = path.join(OUT, '.agent-watch-demo');
if (fs.existsSync(OUT) && fs.readdirSync(OUT).length && !fs.existsSync(MARK)) {
  console.error(`${OUT} is not empty and was not made by this script; give a new folder.`);
  process.exit(2);
}
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(MARK, 'Built by agent-watch docs/screenshots/demo-world.mjs; safe to delete.\n');
const HOME = OUT;
const CLAUDE = path.join(HOME, '.claude');
const ROOT = path.join(CLAUDE, 'projects');
const STATE = path.join(HOME, '.local', 'state', 'agent-watch');
const NOW = Date.now();
const MIN = 60000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

/* ---------- small helpers ---------- */

let seed = 20261210;
const rnd = () => {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648;
};
const pick = (a) => a[Math.floor(rnd() * a.length)];
const between = (lo, hi) => Math.round(lo + rnd() * (hi - lo));
const hex = (n) => Array.from({ length: n }, () => '0123456789abcdef'[Math.floor(rnd() * 16)]).join('');
const uuid = () => `${hex(8)}-${hex(4)}-4${hex(3)}-${'89ab'[Math.floor(rnd() * 4)]}${hex(3)}-${hex(12)}`;
const iso = (t) => new Date(t).toISOString();
const write = (p, s) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, s);
};
const jl = (rows) => rows.map((r) => JSON.stringify(r)).join('\n') + (rows.length ? '\n' : '');
const touch = (p, t) => fs.utimesSync(p, new Date(t), new Date(t));
const slugFor = (cwd) => cwd.replace(/[^A-Za-z0-9]/g, '-');
const at = (h, m = 0, dayOffset = 0) => {
  const d = new Date(NOW + dayOffset * DAY);
  d.setHours(h, m, 0, 0);
  return d.getTime();
};

/* ---------- projects ---------- */

const CODE = path.join(HOME, 'code');
const STRESS = !!process.env.STRESS;
const L = (short, long) => (STRESS ? long : short);
const P = {
  orbital: { cwd: path.join(CODE, L('orbital', 'orbital-mobile-client-environment')), name: L('orbital', 'orbital-mobile-client-environment') },
  lumen: { cwd: path.join(CODE, L('lumen-docs', 'lumen-documentation-site-generator')), name: L('lumen-docs', 'lumen-documentation-site-generator') },
  atlas: { cwd: path.join(CODE, L('atlas-api', 'atlas-public-api-gateway-service')), name: L('atlas-api', 'atlas-public-api-gateway-service') },
  pixel: { cwd: path.join(CODE, L('pixel-forge', 'pixel-forge-sprite-pipeline-tools')), name: L('pixel-forge', 'pixel-forge-sprite-pipeline-tools') },
  client: { cwd: path.join(CODE, '_clients', 'northwind', 'portal'), name: 'portal' },
  tax: { cwd: path.join(CODE, 'tax-tools'), name: 'tax-tools' },
};
for (const p of Object.values(P)) {
  p.slug = slugFor(p.cwd);
  p.dir = path.join(ROOT, p.slug);
  fs.mkdirSync(p.cwd, { recursive: true });
  fs.mkdirSync(p.dir, { recursive: true });
}

/* ---------- git: the orbital repository ---------- */

const gitEnv = { ...process.env, GIT_AUTHOR_NAME: 'Orbital Dev', GIT_AUTHOR_EMAIL: 'dev@orbital.example', GIT_COMMITTER_NAME: 'Orbital Dev', GIT_COMMITTER_EMAIL: 'dev@orbital.example', GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_SYSTEM: '/dev/null' };
const git = (cwd, args, t = null) => execFileSync('git', args, { cwd, env: t ? { ...gitEnv, GIT_AUTHOR_DATE: iso(t), GIT_COMMITTER_DATE: iso(t) } : gitEnv, encoding: 'utf8' }).trim();
function commitFile(cwd, file, text, subject, t) {
  write(path.join(cwd, file), text);
  git(cwd, ['add', '-A']);
  git(cwd, ['commit', '-q', '-m', subject], t);
  return git(cwd, ['rev-parse', '--short=7', 'HEAD']);
}
const ORB = P.orbital.cwd;
git(ORB, ['init', '-q', '-b', 'main']);
const mainCommits = [
  ['README.md', '# orbital\n', 'Initial project layout', -9],
  ['src/app.ts', 'export {};\n', 'App shell with routing and the settings tab', -8],
  ['src/push/settings.ts', 'export {};\n', 'Push notification settings screen', -1.2],
  ['CHANGELOG.md', '# 4.2\n', 'Release notes for 4.2', -0.25],
  ['package.json', '{"name":"orbital"}\n', 'Bump the image cache and the date picker', -0.15],
];
for (const [f, txt, s, d] of mainCommits) commitFile(ORB, f, txt, s, NOW + d * DAY);
const BASE = git(ORB, ['rev-parse', '--short=7', 'HEAD']);
git(ORB, ['checkout', '-q', '-b', 'feat/offline-sync']);
const RUN_START = NOW - 47 * MIN;
const hSpec = commitFile(ORB, 'docs/sync-spec.md', '# Offline sync\n', 'Offline sync spec: record shape, queue and conflict rules', RUN_START + 11 * MIN);
const hStore = commitFile(ORB, 'src/sync/store.ts', 'export {};\n', 'Local store with versioned records and its tests', RUN_START + 32 * MIN);
const hStore2 = commitFile(ORB, 'src/sync/store.test.ts', 'export {};\n', 'Store: reads back after a restart', RUN_START + 33 * MIN);

/* ---------- transcripts ---------- */

class Tx {
  constructor({ t, cwd, session, entrypoint = 'cli', branch = 'main', model = 'claude-opus-5-5', ctx = 18000 }) {
    Object.assign(this, { t, cwd, session, entrypoint, branch, model, ctx });
    this.rows = [];
    this.last = null;
  }
  base(type, extra = {}) {
    const u = uuid();
    const row = { parentUuid: this.last, isSidechain: false, userType: 'external', cwd: this.cwd, sessionId: this.session, version: '2.3.4', gitBranch: this.branch, entrypoint: this.entrypoint, type, uuid: u, timestamp: iso(this.t), ...extra };
    this.last = u;
    this.rows.push(row);
    return row;
  }
  wait(ms) {
    this.t += ms;
    return this;
  }
  meta(row) {
    this.rows.push({ ...row, sessionId: this.session });
    return this;
  }
  prompt(text) {
    this.base('user', { message: { role: 'user', content: text } });
    return this;
  }
  reply(content, { out = between(180, 1400), model = this.model, stop = 'tool_use' } = {}) {
    this.ctx += between(600, 2600);
    const usage = { input_tokens: between(2, 14), cache_creation_input_tokens: between(400, 4200), cache_read_input_tokens: this.ctx, output_tokens: out };
    this.base('assistant', { requestId: `req_${hex(24)}`, message: { id: `msg_${hex(24)}`, type: 'message', role: 'assistant', model, content, stop_reason: stop, usage } });
    return this;
  }
  say(text, opts = {}) {
    return this.reply([{ type: 'text', text }], { stop: 'end_turn', ...opts });
  }
  think(text) {
    return this.reply([{ type: 'text', text }], { stop: 'tool_use' });
  }
  tool(name, input, result, { error = false, ms = between(1500, 9000), gap = between(4000, 20000) * (this.pace || 1), out } = {}) {
    const id = `toolu_${hex(24)}`;
    this.reply([{ type: 'tool_use', id, name, input }], { out });
    this.wait(ms);
    this.base('user', { message: { role: 'user', content: [{ type: 'tool_result', tool_use_id: id, content: typeof result === 'string' ? result : JSON.stringify(result), is_error: error }] }, toolUseResult: {} });
    this.wait(gap);
    return id;
  }
  open(name, input) {
    const id = `toolu_${hex(24)}`;
    this.reply([{ type: 'tool_use', id, name, input }]);
    return id;
  }
  turnEnd(start, messages = 20) {
    this.base('system', { subtype: 'turn_duration', durationMs: this.t - start, messageCount: messages });
    return this;
  }
  save(file, mtime = this.t) {
    write(file, jl(this.rows));
    touch(file, Math.min(mtime, NOW));
    return file;
  }
}

/* ---------- house test output ---------- */

const testOut = (cases) => {
  const lines = cases.map(([n, r, why]) => (r === 'passed' ? `  ok   ${n}` : ` FAIL  ${n}${why ? ` — ${why}` : ''}`));
  const p = cases.filter((c) => c[1] === 'passed').length;
  return `${lines.join('\n')}\n\n${p} passed, ${cases.length - p} failed`;
};
const CASES = ['store writes a versioned record', 'store reads back after a restart', 'queue retries with backoff', 'queue drops after five attempts', 'conflicts: last writer wins per field', 'conflicts: merges disjoint edits', 'sync resumes after going offline', 'auth refreshes an expired token', 'settings persist the quiet hours', 'images evict the oldest first'];

/* ---------- workflow script ---------- */

const SCRIPT_DIR = path.join(CLAUDE, 'workflow-scripts');
const SHIP_META = {
  name: 'ship-feature',
  description: 'Design, build, review and fix one feature on its own branch, each phase gated on the last',
  phases: [
    { title: 'Design', detail: 'data model and protocol, written as a spec' },
    { title: 'Build', detail: 'the parts in parallel, each with its tests' },
    { title: 'Review', detail: 'fresh code review and visual review, in parallel' },
    { title: 'Fix', detail: 'apply the confirmed findings, retest, commit' },
  ],
};
const scriptText = (m) => `export const meta = ${JSON.stringify(m, null, 2).replace(/"(\w+)":/g, '$1:')}

// The orchestration: one design agent, the build agents in parallel, then review and fix.
const spec = await agent(\`Design \${args.title}: write the spec to docs/\`, { label: 'design:' + args.slug, phase: 'Design' })
const parts = await parallel(args.parts.map((p) =>
  agent(\`Build \${p} from the spec, with its tests; commit when green\`, { label: 'build:' + p, phase: 'Build' })))
const reviews = await parallel([
  agent('Review the branch diff for correctness', { label: 'review:code', phase: 'Review' }),
  agent('Review the screens at three widths', { label: 'review:visual', phase: 'Review' }),
])
await agent('Apply the confirmed findings, retest and commit', { label: 'fix', phase: 'Fix' })
`;
const SHIP_SCRIPT = path.join(SCRIPT_DIR, 'ship-feature.js');
write(SHIP_SCRIPT, scriptText(SHIP_META));

/* ---------- a workflow agent ---------- */

function agentTx({ t, cwd, branch, model, prompt, steps, pace = 1 }) {
  const tx = new Tx({ t, cwd, session: uuid(), branch, model, ctx: between(14000, 22000) });
  tx.pace = pace;
  tx.prompt(prompt);
  tx.wait(4000);
  for (const s of steps) s(tx);
  return tx;
}
const S = {
  say: (text) => (tx) => tx.think(text),
  read: (f) => (tx) => tx.tool('Read', { file_path: path.join(tx.cwd, f) }, `     1\t// ${f}\n`),
  grep: (pattern) => (tx) => tx.tool('Grep', { pattern, path: tx.cwd }, 'src/sync/index.ts\nsrc/app.ts'),
  edit: (f) => (tx) => tx.tool('Edit', { file_path: path.join(tx.cwd, f), old_string: 'a', new_string: 'b' }, `The file ${f} has been updated.`),
  write: (f) => (tx) => tx.tool('Write', { file_path: path.join(tx.cwd, f), content: '…' }, `File created successfully at: ${f}`),
  bash: (command, description, result, opts = {}) => (tx) => tx.tool('Bash', { command, description }, result, opts),
  test: (cases, opts = {}) => (tx) => {
    const failed = cases.some((c) => c[1] === 'failed');
    tx.tool('Bash', { command: 'npm test 2>&1 | tail -40', description: opts.description || 'Run the unit suite' }, testOut(cases), { error: failed, ms: between(20000, 50000) });
  },
  commit: (hash, subject, branch = 'feat/offline-sync') => (tx) => tx.tool('Bash', { command: `git commit -m "${subject}"`, description: 'Commit the change' }, `[${branch} ${hash}] ${subject}\n 2 files changed, 148 insertions(+), 12 deletions(-)`),
  gap: (ms) => (tx) => tx.wait(ms),
};

/* ---------- workflow runs ---------- */

/** Writes one run: its agents' meta and transcripts, the journal, and the record when finished. */
function writeRun(proj, sessionId, run) {
  const dir = path.join(proj.dir, sessionId, 'subagents', 'workflows', run.id);
  const journal = [{ type: 'launched', timestamp: iso(run.start) }];
  let last = run.start;
  for (const a of run.agents) {
    const id = a.id || hex(16);
    const tx = agentTx({ t: a.start, cwd: proj.cwd, branch: run.args.branch || 'main', model: a.model, prompt: a.prompt, steps: a.steps, pace: a.pace || 1 });
    const file = tx.save(path.join(dir, `agent-${id}.jsonl`), a.running ? tx.t : tx.t);
    write(path.join(dir, `agent-${id}.meta.json`), JSON.stringify({ description: a.label, workflowPhase: a.phase, pickedEffortModel: a.model, agentType: 'general-purpose' }));
    touch(path.join(dir, `agent-${id}.meta.json`), a.start);
    journal.push({ type: 'started', agentId: id, label: a.label, phase: a.phase, timestamp: iso(a.start) });
    if (a.result) journal.push({ type: 'result', agentId: id, result: a.result, timestamp: iso(tx.t) });
    if (a.failed) journal.push({ type: 'failed', agentId: id, error: 'The agent stopped with an error', timestamp: iso(tx.t) });
    last = Math.max(last, tx.t);
    a.end = tx.t;
    a.file = file;
  }
  const j = path.join(dir, 'journal.jsonl');
  write(j, jl(journal));
  touch(j, Math.min(last, NOW));
  if (run.record) {
    const recFile = path.join(proj.dir, sessionId, 'workflows', `${run.id}.json`);
    write(recFile, JSON.stringify({
      runId: run.id, workflowName: run.meta.name, summary: run.meta.description, status: run.record.status, startTime: run.start,
      durationMs: run.record.durationMs ?? (last - run.start), totalTokens: run.record.tokens, totalToolCalls: run.record.tools,
      phases: run.meta.phases, args: run.args, script: scriptText(run.meta), scriptPath: SHIP_SCRIPT,
    }));
    touch(recFile, Math.min(run.start + (run.record.durationMs ?? (last - run.start)), NOW));
  }
  return run;
}

/* ---------- orbital: the live run ---------- */

const ORB_MAIN = uuid();
const SCRATCH = path.join(HOME, 'scratch', 'offline-sync');
const runArgs = { title: 'Offline sync for the mobile client', slug: 'sync', branch: 'feat/offline-sync', base: BASE, scratch: SCRATCH, ports: '5390-5392', parts: ['store', 'queue', 'conflicts'] };
if (STRESS) { runArgs.title = 'Offline sync for the mobile client, with conflict resolution and a persistent outgoing queue'; runArgs.branch = 'feat/offline-sync-with-conflict-resolution-and-queue'; }
const LIVE_RUN = 'wf_7c1e2a9f-b3d';
const PROMPT = (role, task) => `You are the ${role} agent of the ship-feature workflow, run ${LIVE_RUN}.\n\nTask: ${task}\n\nWork on branch feat/offline-sync in ~/code/orbital. Keep the tests green and commit when they are.`;
const liveCases = (over = {}) => CASES.slice(0, 7).map((n) => [n, over[n] || 'passed', over[n] === 'failed' ? 'expected 3 attempts, saw 5' : '']);
writeRun(P.orbital, ORB_MAIN, {
  id: LIVE_RUN, start: RUN_START, meta: SHIP_META, args: runArgs,
  agents: [
    {
      id: 'a3f9c21b7d04e6aa', label: 'design:sync', phase: 'Design', model: 'claude-opus-5-5', start: RUN_START + 20000, pace: 5,
      prompt: PROMPT('design', 'Write the offline sync spec: the record shape, the outgoing queue, and how two devices\' edits are reconciled.'),
      steps: [S.say('Reading the current data layer before writing the spec.'), S.read('src/app.ts'), S.grep('fetchJson'), S.read('src/api/client.ts'), S.say('Records get a version and an updatedAt per field; the queue persists to disk.'), S.write('docs/sync-spec.md'), S.commit(hSpec, 'Offline sync spec: record shape, queue and conflict rules'), S.gap(30000)],
      result: { summary: 'Spec written to docs/sync-spec.md: versioned records, a persistent queue with backoff, and per-field last-writer-wins.', risks: ['Device clocks can drift; the spec orders edits by server receipt, not device time.', 'Attachments over 10 MB are left out of the queue for now.'], commits: [hSpec], files: ['docs/sync-spec.md'] },
    },
    {
      id: 'b81e44c09f2d7a13', label: 'build:store', phase: 'Build', model: 'claude-sonnet-5-5', start: RUN_START + 12 * MIN, pace: 5,
      prompt: PROMPT('build', 'Build the local store from docs/sync-spec.md, with its tests.'),
      steps: [S.read('docs/sync-spec.md'), S.write('src/sync/store.ts'), S.write('src/sync/store.test.ts'), S.test(liveCases({ [CASES[1]]: 'failed' }).slice(0, 2)), S.say('The restart test reads a stale handle; reopening the database fixes it.'), S.edit('src/sync/store.ts'), S.test(liveCases().slice(0, 2)), S.commit(hStore, 'Local store with versioned records and its tests'), S.edit('src/sync/index.ts'), S.commit(hStore2, 'Store: reads back after a restart')],
      result: { summary: 'The store writes versioned records and reads them back after a restart.', commits: [hStore, hStore2], tests: { passed: 2, failed: 0 } },
    },
    {
      id: 'c5d2e7f81a3b9046', label: 'build:queue', phase: 'Build', model: 'claude-opus-5-5', start: RUN_START + 12.3 * MIN, running: true, pace: 6,
      prompt: PROMPT('build', 'Build the outgoing queue from docs/sync-spec.md: persistence, retries with backoff, and dropping after five attempts.'),
      steps: [S.read('docs/sync-spec.md'), S.read('src/sync/store.ts'), S.write('src/sync/queue.ts'), S.write('src/sync/queue.test.ts'), S.bash('npx tsc --noEmit', 'Type-check the project', "src/sync/queue.ts(42,7): error TS2322: Type 'number | undefined' is not assignable to type 'number'.", { error: true }), S.edit('src/sync/queue.ts'), S.bash('npx tsc --noEmit', 'Type-check the project', ''), S.test(liveCases({ [CASES[2]]: 'failed' }).slice(2, 4)), S.say('The backoff doubles from the first attempt; the spec starts it at the second.'), S.edit('src/sync/queue.ts'), S.edit('src/sync/index.ts'), S.test(liveCases().slice(2, 4)), S.gap(20000), (tx) => { tx.t = NOW - 8000; tx.open('Bash', { command: 'npm run test:sync 2>&1 | tail -40', description: 'Run the whole sync suite' }); }],
    },
    {
      id: 'd07a6b3c2e9f1854', label: 'build:conflicts', phase: 'Build', model: 'claude-sonnet-5-5', start: RUN_START + 12.6 * MIN, running: true, pace: 7,
      prompt: PROMPT('build', 'Build conflict resolution from docs/sync-spec.md: last writer wins per field, and disjoint edits merge.'),
      steps: [S.read('docs/sync-spec.md'), S.read('src/sync/store.ts'), S.write('src/sync/conflicts.ts'), S.write('src/sync/conflicts.test.ts'), S.edit('src/sync/index.ts'), S.test(liveCases().slice(4, 6)), S.say('Both cases pass; now the merge of a deleted field against an edit.'), S.edit('src/sync/conflicts.ts'), (tx) => { tx.t = NOW - 41000; tx.open('Read', { file_path: path.join(tx.cwd, 'src/sync/conflicts.ts') }); }],
    },
  ],
});
write(path.join(SCRATCH, 'unit.log'), `[sync] store, queue and conflicts\n${testOut(liveCases())}\n`);
write(path.join(SCRATCH, 'e2e.log'), `[e2e] chromium\n${testOut([['opens offline and shows cached items', 'passed'], ['queues an edit while offline', 'passed'], ['syncs the queue on reconnect', 'failed', 'timed out after 30 s'], ['shows a conflict banner', 'passed']])}\n`);
touch(path.join(SCRATCH, 'unit.log'), NOW - 3 * MIN);
touch(path.join(SCRATCH, 'e2e.log'), NOW - 9 * MIN);

/* ---------- orbital: earlier runs ---------- */

const ORB_OLD = uuid();
const history = [
  // [id, title, workflow, status, start, duration, results per case index]
  ['wf_1a2b3c4d-e01', 'Image cache eviction', 'ship-feature', 'completed', NOW - 19 * DAY, 74 * MIN, 'pppppppppp'],
  ['wf_1a2b3c4d-e02', 'Dark mode for settings', 'ship-feature', 'completed', NOW - 16 * DAY, 96 * MIN, 'pppppppfpp'],
  ['wf_1a2b3c4d-e03', 'Onboarding carousel', 'ship-feature', 'failed', NOW - 13 * DAY, 41 * MIN, 'ppfpppppfp'],
  ['wf_1a2b3c4d-e04', 'Account deletion flow', 'ship-feature', 'completed', NOW - 9 * DAY, 118 * MIN, 'pppppppppp'],
  ['wf_1a2b3c4d-e05', 'Bluetooth pairing retry', 'ship-feature', 'completed', NOW - 6 * DAY, 63 * MIN, 'ppppfppppp'],
  ['wf_1a2b3c4d-e06', 'Push notification settings', 'ship-feature', 'completed', at(12, 18, -1), 112 * MIN, 'pppppppfpp'],
  ['wf_1a2b3c4d-e07', 'Search filters on the catalog', 'ship-feature', 'killed', at(8, 46), 26 * MIN, 'pppfpp----'],
  ['wf_1a2b3c4d-e08', 'Quarterly dependency audit', 'dependency-audit', 'completed', at(9, 47), 18 * MIN, null],
  ['wf_1a2b3c4d-e09', 'Release notes for 4.2', 'release-notes', 'completed', at(11, 31), 9 * MIN, null],
];
const otherMeta = {
  'dependency-audit': { name: 'dependency-audit', description: 'List outdated and vulnerable packages, upgrade the safe ones, and test', phases: [{ title: 'Scan', detail: 'npm outdated and the advisories' }, { title: 'Upgrade', detail: 'patch and minor only' }, { title: 'Verify', detail: 'the full suite' }] },
  'release-notes': { name: 'release-notes', description: 'Draft the release notes from the merged pull requests since the last tag', phases: [{ title: 'Gather' }, { title: 'Write' }] },
};
for (const [id, title, wfName, status, start, dur, res] of history) {
  const meta = wfName === 'ship-feature' ? SHIP_META : otherMeta[wfName];
  const agents = [];
  let t = start + 15000;
  for (const ph of meta.phases) {
    const parts = ph.title === 'Build' ? ['store', 'queue'] : ph.title === 'Review' ? ['code', 'visual'] : [ph.title.toLowerCase()];
    for (const part of parts) {
      const label = `${ph.title.toLowerCase()}:${part}`;
      const steps = [S.read('src/app.ts'), S.grep('export'), S.edit(`src/${part}.ts`)];
      if (res && ph.title === 'Build') {
        const cases = CASES.map((n, i) => [n, res[i] === 'f' ? 'failed' : 'passed', res[i] === 'f' ? 'assertion failed' : '']).filter((c, i) => res[i] !== '-');
        steps.push(S.test(cases));
        if (cases.some((c) => c[1] === 'failed')) steps.push(S.bash('npm run lint', 'Lint the sources', 'src/' + part + '.ts\n  12:5  error  no-floating-promises', { error: true }));
      }
      if (ph.title === 'Fix' || ph.title === 'Upgrade' || ph.title === 'Write') steps.push(S.commit(hex(7), `${title}: ${part}`, 'main'));
      steps.push(S.say(`${label} is done.`));
      const ok = !(status === 'killed' && ph.title !== 'Design' && ph.title !== 'Build') && !(status === 'failed' && ph.title === 'Review');
      if (status === 'killed' && ph.title === 'Review') break;
      agents.push({ label, phase: ph.title, model: pick(['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-sonnet-5-5']), start: t, prompt: `You are the ${label} agent. Task: ${title}.`, steps, result: ok ? { summary: `${label} finished.`, findings: ph.title === 'Review' ? [{ severity: 'medium' }, { severity: 'low' }] : undefined } : null, failed: status === 'failed' && ph.title === 'Review' });
      t += dur / (meta.phases.length * parts.length + 1);
    }
    if (status === 'killed' && ph.title === 'Build') break;
  }
  writeRun(P.orbital, ORB_OLD, { id, start, meta, args: { title, branch: wfName === 'ship-feature' ? `feat/${title.toLowerCase().replace(/[^a-z]+/g, '-')}` : 'main', scratch: path.join(HOME, 'scratch', id) }, agents, record: { status, durationMs: dur, tokens: between(800000, 2600000), tools: between(180, 760) } });
}
write(path.join(P.orbital.dir, `${ORB_OLD}.jsonl`), jl([{ type: 'user', cwd: P.orbital.cwd, sessionId: ORB_OLD, timestamp: iso(NOW - 19 * DAY), message: { role: 'user', content: 'Run the ship-feature workflow' } }]));
touch(path.join(P.orbital.dir, `${ORB_OLD}.jsonl`), NOW - 19 * DAY);

/* ---------- orbital: the main session, working ---------- */

const ORB_PID_FILES = [];
{
  const tx = new Tx({ t: NOW - 3 * HOUR - 20 * MIN, cwd: ORB, session: ORB_MAIN, branch: 'feat/offline-sync' });
  tx.meta({ type: 'permission-mode', permissionMode: 'acceptEdits' });
  tx.meta({ type: 'ai-title', aiTitle: 'Ship offline sync for the mobile client' });
  let s = tx.t;
  tx.prompt('Plan offline sync for the mobile client: what the store, the queue and the conflict rules need, and what we can reuse.');
  tx.wait(5000);
  tx.think('Looking at the data layer and the API client first.');
  tx.tool('Read', { file_path: path.join(ORB, 'src/app.ts') }, '…');
  tx.tool('Grep', { pattern: 'fetchJson', path: ORB }, 'src/api/client.ts');
  tx.tool('Agent', { description: 'Find every call that writes to the API', subagent_type: 'Explore', prompt: 'List every write call' }, 'Found 14 write calls across 6 files.', { ms: 95000 });
  tx.say('Three parts: a versioned local store, an outgoing queue with backoff, and per-field conflict rules. The API client can stay as it is.');
  tx.turnEnd(s, 24);
  tx.wait(40 * MIN);
  s = tx.t;
  tx.prompt('Good. Set up the branch and the scratch folder, then run the end-to-end suite in the background so we have a baseline.');
  tx.wait(4000);
  tx.tool('Bash', { command: 'git checkout -b feat/offline-sync', description: 'Create the feature branch' }, "Switched to a new branch 'feat/offline-sync'");
  tx.t = NOW - 2 * HOUR;
  tx.tool('Bash', { command: 'npm run e2e -- --project=chromium', description: 'Run the e2e suite as a baseline', run_in_background: true }, `Command running in background with ID: bk7q2. Output is being written to: ${path.join(HOME, '.claude', 'tasks', 'bk7q2.output')}`);
  tx.say('The baseline e2e run is going in the background; I will tell you when it finishes.');
  tx.turnEnd(s, 9);
  tx.wait(9 * MIN);
  tx.base('user', { message: { role: 'user', content: '<task-notification>\n<task-id>bk7q2</task-id>\n<status>completed</status>\n<summary>Background command "Run the e2e suite as a baseline" completed (exit code 0)</summary>\n</task-notification>' } });
  s = tx.t;
  tx.wait(3000);
  tx.say('The baseline passed: 38 of 38 end-to-end tests.');
  tx.turnEnd(s, 3);
  tx.t = RUN_START - 3 * MIN;
  s = tx.t;
  tx.prompt('Run the ship-feature workflow for offline sync, then run the e2e suite against the branch while it builds.');
  tx.wait(6000);
  tx.think('Starting the workflow with the three build parts.');
  const wid = `toolu_${hex(24)}`;
  tx.reply([{ type: 'tool_use', id: wid, name: 'Workflow', input: { scriptPath: SHIP_SCRIPT, args: runArgs } }]);
  tx.wait(1200);
  tx.base('user', { message: { role: 'user', content: [{ type: 'tool_result', tool_use_id: wid, content: [{ type: 'text', text: `Workflow launched.\nRun ID: ${LIVE_RUN}\nScript file: ${SHIP_SCRIPT}\n` }] }] } });
  tx.t = NOW - 6 * MIN - 31000;
  const out = path.join(HOME, '.claude', 'tasks', 'bm3x9.output');
  write(out, 'Running 41 tests using 4 workers\n');
  tx.tool('Bash', { command: 'npm run e2e -- --project=chromium', description: 'Run the e2e suite against the branch', run_in_background: true }, `Command running in background with ID: bm3x9. Output is being written to: ${out}`);
  touch(out, NOW - 20000);
  tx.think('The workflow is in its Build phase and the e2e run is going. Waiting on both.');
  tx.meta({ type: 'cost-state', totalCostUSD: 18.42, totalLinesAdded: 1284, totalLinesRemoved: 213, totalAPIDuration: 2810000, totalToolDuration: 1190000, startTime: NOW - 3 * HOUR - 20 * MIN, modelUsage: { 'claude-opus-5-5': { inputTokens: 1840, outputTokens: 98120, cacheReadInputTokens: 21400000, cacheCreationInputTokens: 610000, costUSD: 15.9 }, 'claude-sonnet-5-5': { inputTokens: 420, outputTokens: 30110, cacheReadInputTokens: 5200000, cacheCreationInputTokens: 140000, costUSD: 2.52 } } });
  tx.save(path.join(P.orbital.dir, `${ORB_MAIN}.jsonl`), NOW - 5000);
  // A session subagent (Explore) that finished earlier, with its own transcript.
  const sub = new Tx({ t: NOW - 3 * HOUR - 17 * MIN, cwd: ORB, session: ORB_MAIN, model: 'claude-haiku-5-5' });
  sub.prompt('List every call that writes to the API');
  for (let i = 0; i < 6; i++) sub.tool('Grep', { pattern: pick(['post(', 'put(', 'patch(', 'delete(']), path: ORB }, 'src/api/client.ts');
  sub.say('Found 14 write calls across 6 files.');
  const sdir = path.join(P.orbital.dir, ORB_MAIN, 'subagents');
  sub.save(path.join(sdir, 'agent-e3a91c55.jsonl'));
  write(path.join(sdir, 'agent-e3a91c55.meta.json'), JSON.stringify({ description: 'Find every call that writes to the API', agentType: 'Explore', model: 'claude-haiku-5-5', finished: true }));
  touch(path.join(sdir, 'agent-e3a91c55.meta.json'), sub.t);
}

/* ---------- lumen-docs: a session at work ---------- */

const LUM = uuid();
{
  const tx = new Tx({ t: NOW - 52 * MIN, cwd: P.lumen.cwd, session: LUM, branch: 'docs/getting-started' });
  tx.meta({ type: 'permission-mode', permissionMode: 'default' });
  tx.meta({ type: 'ai-title', aiTitle: 'Rewrite the getting-started guide' });
  tx.prompt('Rewrite the getting-started guide for the new CLI: install, first project, and the three commands people use most.');
  tx.wait(5000);
  tx.tool('Read', { file_path: path.join(P.lumen.cwd, 'docs/getting-started.md') }, '…');
  tx.tool('Bash', { command: 'node cli.mjs --help', description: 'Read the CLI help' }, 'Usage: lumen <command>');
  for (const f of ['docs/getting-started.md', 'docs/install.md', 'docs/first-project.md', 'docs/commands.md']) tx.tool('Edit', { file_path: path.join(P.lumen.cwd, f), old_string: 'a', new_string: 'b' }, 'ok');
  tx.tool('Bash', { command: 'npm run lint:md', description: 'Lint the Markdown' }, 'docs/commands.md:14 MD040 fenced code without a language', { error: true });
  tx.tool('Edit', { file_path: path.join(P.lumen.cwd, 'docs/commands.md'), old_string: 'a', new_string: 'b' }, 'ok');
  tx.t = NOW - 70000;
  tx.think('The pages read well; building the site to check the links.');
  tx.open('Bash', { command: 'npm run build:docs', description: 'Build the docs site and check its links' });
  tx.save(path.join(P.lumen.dir, `${LUM}.jsonl`), NOW - 60000);
}
writeRun(P.lumen, LUM, { id: 'wf_5e0cbe35-5ec', start: NOW - 4 * DAY, meta: { name: 'docs-pass', description: 'Check every page against the code and fix what drifted', phases: [{ title: 'Check' }, { title: 'Fix' }] }, args: { title: 'API reference pass' }, agents: [{ label: 'check:api', phase: 'Check', model: 'claude-sonnet-5-5', start: NOW - 4 * DAY, prompt: 'Check the API pages', steps: [S.read('docs/api.md'), S.say('Two pages drifted.')], result: { summary: 'Two pages drifted.' } }, { label: 'fix:api', phase: 'Fix', model: 'claude-sonnet-5-5', start: NOW - 4 * DAY + 20 * MIN, prompt: 'Fix the drifted pages', steps: [S.edit('docs/api.md'), S.say('Fixed.')], result: { summary: 'Fixed.' } }], record: { status: 'completed', durationMs: 38 * MIN, tokens: 412000, tools: 96 } });

/* ---------- atlas-api: idle, its review waiting ---------- */

const ATL = uuid();
{
  const tx = new Tx({ t: NOW - 64 * MIN, cwd: P.atlas.cwd, session: ATL, branch: 'v2-rollout' });
  tx.meta({ type: 'permission-mode', permissionMode: 'plan' });
  tx.meta({ type: 'ai-title', aiTitle: 'Plan the v2 API rollout' });
  const s = tx.t;
  tx.prompt('Plan the v2 rollout: versioning, deprecation of v1, and the rate limits. Ask me through a review for anything you need decided.');
  tx.wait(6000);
  tx.tool('Read', { file_path: path.join(P.atlas.cwd, 'src/routes/v1.ts') }, '…');
  tx.tool('Read', { file_path: path.join(P.atlas.cwd, 'openapi.yaml') }, '…');
  tx.tool('Bash', { command: 'node agent-watch.mjs review new review.json', description: 'Post the review' }, 'Review 2026-12-10-1539-v2-rollout-decisions posted.');
  tx.t = NOW - 12 * MIN;
  tx.say('The plan is in docs/v2-rollout.md. Four decisions are waiting for you in the review; I will pick up from your answers.');
  tx.turnEnd(s, 31);
  tx.save(path.join(P.atlas.dir, `${ATL}.jsonl`), NOW - 12 * MIN);
}
writeRun(P.atlas, ATL, { id: 'wf_9d69885a-77c', start: NOW - 2 * DAY, meta: { name: 'endpoint-tests', description: 'Write contract tests for every public endpoint', phases: [{ title: 'Survey' }, { title: 'Write' }, { title: 'Run' }] }, args: { title: 'Contract tests for v1' }, agents: [{ label: 'survey:routes', phase: 'Survey', model: 'claude-sonnet-5-5', start: NOW - 2 * DAY, prompt: 'Survey the routes', steps: [S.read('src/routes/v1.ts'), S.say('31 endpoints.')], result: { summary: '31 endpoints.' } }], record: { status: 'completed', durationMs: 52 * MIN, tokens: 690000, tools: 141 } });

/* ---------- pixel-forge: a desktop Code session at work ---------- */

const PIX = uuid();
{
  const tx = new Tx({ t: NOW - 18 * MIN, cwd: P.pixel.cwd, session: PIX, entrypoint: 'claude-desktop', branch: 'main', model: 'claude-sonnet-5-5' });
  tx.prompt('Tune the sprite atlas packer: it wastes a third of each sheet on the tall sprites.');
  tx.wait(5000);
  tx.tool('Read', { file_path: path.join(P.pixel.cwd, 'src/pack.ts') }, '…');
  tx.tool('Bash', { command: 'node bench/pack.mjs', description: 'Measure the packing' }, 'sheet fill 66.2 %');
  tx.tool('Edit', { file_path: path.join(P.pixel.cwd, 'src/pack.ts'), old_string: 'a', new_string: 'b' }, 'ok');
  tx.t = NOW - 25000;
  tx.open('Bash', { command: 'node bench/pack.mjs --sheets 40', description: 'Measure the packing on 40 sheets' });
  tx.save(path.join(P.pixel.dir, `${PIX}.jsonl`), NOW - 25000);
  const conf = path.join(HOME, '.config', 'Claude');
  write(path.join(conf, 'claude-code-sessions', 'acct-demo', 'org-demo', `local_${hex(16)}.json`), JSON.stringify({ cliSessionId: PIX, sessionId: `local_${hex(12)}`, title: 'Tune the sprite atlas packer', cwd: P.pixel.cwd, createdAt: NOW - 18 * MIN, lastActivityAt: NOW - 25000, model: 'claude-sonnet-5-5' }));
  const stamp = (t) => {
    const d = new Date(t);
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
  };
  // The app writes a line every minute while it runs, and the page counts it running while the
  // newest is under three minutes old; capture.mjs shoots within that of the build.
  write(path.join(conf, 'logs', 'main.log'), [NOW - 2 * MIN, NOW - MIN, NOW].map((t) => `${stamp(t)} [info] app heartbeat`).join('\n') + '\n');
}

/* ---------- usage history: every project, five weeks of replies ---------- */

const MODEL_MIX = { cli: [['claude-opus-5-5', 0.66], ['claude-sonnet-5-5', 0.29], ['claude-haiku-5-5', 0.05]], ide: [['claude-sonnet-5-5', 0.7], ['claude-opus-5-5', 0.3]], subagent: [['claude-sonnet-5-5', 0.5], ['claude-haiku-5-5', 0.35], ['claude-opus-5-5', 0.15]] };
const SHARE = [[P.orbital, 0.36, 'cli'], [P.atlas, 0.2, 'ide'], [P.lumen, 0.16, 'cli'], [P.client, 0.14, 'cli'], [P.pixel, 0.08, 'cli'], [P.tax, 0.06, 'cli']];
const TITLES = { [P.orbital.name]: ['Fix the image cache race'], [P.lumen.name]: ['Fix the broken anchors'], [P.atlas.name]: ['Paginate the search endpoint'], [P.pixel.name]: ['Palette swap shader'], orbital: ['Fix the image cache race', 'Tidy the settings tab', 'Speed up the cold start', 'Add the date picker'], 'atlas-api': ['Paginate the search endpoint', 'Tighten the auth middleware', 'Write the v1 deprecation notice'], 'lumen-docs': ['Fix the broken anchors', 'Add the CLI reference'], portal: ['Invoice export to CSV', 'Fix the login redirect'], 'pixel-forge': ['Palette swap shader'], 'tax-tools': ['Import the bank statements'] };
const mixPick = (mix) => {
  let r = rnd();
  for (const [m, w] of mix) if ((r -= w) <= 0) return m;
  return mix[0][0];
};
const weight = (t) => {
  const d = new Date(t);
  const h = d.getHours();
  const wd = d.getDay();
  if (wd === 0 || wd === 6) return h >= 10 && h <= 16 ? 0.22 : 0;
  if (h >= 9 && h <= 11) return 1;
  if (h >= 13 && h <= 17) return 0.92;
  if (h === 12) return 0.45;
  if (h === 8) return 0.4;
  if (h >= 19 && h <= 22) return 0.32;
  return 0;
};
// The week runs Monday 12:00 AM to Monday 12:00 AM, local time.
const weekStartOf = (t) => {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d.getTime();
};
const THIS_WEEK = weekStartOf(NOW);
const WEEKS = [-4, -3, -2, -1, 0].map((k) => THIS_WEEK + k * 7 * DAY);
const PEAK = { [-4]: 64, [-3]: 88, [-2]: 100, [-1]: 71, 0: 58 };
const offDays = new Set([WEEKS[0] + 2 * DAY, WEEKS[3] + 4 * DAY]);
const replies = [];
for (let h = Math.floor((WEEKS[0]) / HOUR) * HOUR; h < NOW - 70 * MIN; h += HOUR) {
  const w = weight(h + 30 * MIN);
  if (!w || offDays.has(new Date(h).setHours(0, 0, 0, 0))) continue;
  const n = Math.round(w * (32 + rnd() * 22));
  for (let i = 0; i < n; i++) {
    const t = h + Math.floor(rnd() * HOUR);
    if (t >= NOW - 70 * MIN) continue;
    let r = rnd();
    let row = SHARE[0];
    for (const s of SHARE) if ((r -= s[1]) <= 0) {
      row = s;
      break;
    }
    const today = t >= new Date(NOW).setHours(0, 0, 0, 0);
    const kind = rnd() < 0.14 && !(today && row[0] === P.orbital) ? 'subagent' : row[2];
    const model = mixPick(MODEL_MIX[kind]);
    const small = model === 'claude-haiku-5-5';
    replies.push({ t, proj: row[0], kind, model, usage: { input_tokens: between(2, 16), cache_creation_input_tokens: between(300, small ? 2200 : 5200), cache_read_input_tokens: between(small ? 9000 : 24000, small ? 40000 : 140000), output_tokens: between(small ? 60 : 160, small ? 700 : 2400) } });
  }
}
replies.sort((a, b) => a.t - b.t);
// The spent week stops when it runs out: Saturday 3 PM.
const SPENT_AT = WEEKS[2] + 5 * DAY + 15 * HOUR;
const kept = replies.filter((r) => !(r.t >= SPENT_AT && r.t < WEEKS[3]));
// Readings: the week's percentage follows its tokens (cache reads count a tenth), up to its peak.
const cost = (r) => r.usage.input_tokens + r.usage.cache_creation_input_tokens + r.usage.cache_read_input_tokens / 10 + r.usage.output_tokens * 5;
const readings = [];
for (let k = 0; k < WEEKS.length; k++) {
  const ws = WEEKS[k];
  const we = ws + 7 * DAY;
  const list = kept.filter((r) => r.t >= ws && r.t < we && r.kind !== 'subagent' && r.t < NOW);
  const total = list.reduce((s, r) => s + cost(r), 0) || 1;
  const peak = PEAK[k - 4];
  let acc = 0;
  let lastPct = -1;
  let fiveEnd = 0;
  let fiveAcc = 0;
  for (const r of list) {
    acc += cost(r);
    if (r.t >= fiveEnd) {
      fiveEnd = Math.ceil((r.t + 5 * HOUR) / HOUR) * HOUR;
      fiveAcc = 0;
    }
    fiveAcc += cost(r);
    const pct = Math.min(100, Math.round((acc / total) * peak));
    if (pct !== lastPct || rnd() < 0.04) {
      readings.push({ t: r.t + 2000, five: Math.min(100, Math.round(fiveAcc / (total / 3.4) * 100)), fiveReset: fiveEnd, week: pct, weekReset: we, model: r.model });
      lastPct = pct;
    }
  }
}
// The newest reading, a minute ago.
{
  const prev = readings.filter((r) => r.weekReset === THIS_WEEK + 7 * DAY).at(-1);
  const open = prev && prev.fiveReset > NOW;
  readings.push({ t: NOW - 60000, five: open ? Math.min(100, prev.five + 3) : 6, fiveReset: open ? prev.fiveReset : Math.ceil((NOW + 5 * HOUR) / HOUR) * HOUR, week: PEAK[0], weekReset: THIS_WEEK + 7 * DAY, model: 'claude-opus-5-5' });
}
write(path.join(CLAUDE, 'state', 'usage', 'rate-limits.jsonl'), jl(readings.sort((a, b) => a.t - b.t)));

// The replies go into one session per project, day and kind, with a title and a closing turn.
const groups = new Map();
for (const r of kept) {
  const day = new Date(r.t).setHours(0, 0, 0, 0);
  const key = `${r.proj.slug}|${day}|${r.kind === 'subagent' ? 'main' : r.kind}`;
  if (!groups.has(key)) groups.set(key, { proj: r.proj, day, kind: r.kind === 'subagent' ? (r.proj === P.atlas ? 'ide' : 'cli') : r.kind, main: [], subs: [] });
  (r.kind === 'subagent' ? groups.get(key).subs : groups.get(key).main).push(r);
}
const SAYS = ['Read the module and its tests.', 'The change is in; running the suite.', 'All green. Committing.', 'Checked the call sites; two need the new argument.', 'Updated the docs to match.', 'Narrowed the failing case down to the date parser.'];
for (const g of groups.values()) {
  const id = uuid();
  const rows = [];
  const entry = g.kind === 'ide' ? 'claude-vscode' : 'cli';
  const first = (g.main[0] || g.subs[0]).t;
  const last = Math.max(g.main.at(-1)?.t || 0, g.subs.at(-1)?.t || 0);
  const common = { cwd: g.proj.cwd, sessionId: id, version: '2.3.4', gitBranch: 'main', entrypoint: entry, userType: 'external', isSidechain: false };
  rows.push({ type: 'ai-title', aiTitle: pick(TITLES[g.proj.name]), sessionId: id });
  rows.push({ ...common, type: 'user', uuid: uuid(), timestamp: iso(first - 4000), message: { role: 'user', content: pick(TITLES[g.proj.name]) } });
  for (const r of g.main) rows.push({ ...common, type: 'assistant', uuid: uuid(), timestamp: iso(r.t), requestId: `req_${hex(24)}`, message: { id: `msg_${hex(24)}`, type: 'message', role: 'assistant', model: r.model, content: [{ type: 'text', text: pick(SAYS) }], stop_reason: 'end_turn', usage: r.usage } });
  rows.push({ ...common, type: 'system', subtype: 'turn_duration', uuid: uuid(), timestamp: iso(last + 3000), durationMs: last + 3000 - first, messageCount: g.main.length });
  const file = path.join(g.proj.dir, `${id}.jsonl`);
  write(file, jl(rows));
  touch(file, last + 3000);
  // Subagents: one per hour that had any, each a few minutes long.
  const byHour = new Map();
  for (const r of g.subs) {
    const h = Math.floor(r.t / HOUR);
    if (!byHour.has(h)) byHour.set(h, []);
    byHour.get(h).push(r);
  }
  for (const list of byHour.values()) {
    const aid = hex(8);
    const sdir = path.join(g.proj.dir, id, 'subagents');
    const t0 = list[0].t;
    const srows = list.map((r, i) => ({ ...common, isSidechain: true, type: 'assistant', uuid: uuid(), timestamp: iso(t0 + i * 25000), message: { id: `msg_${hex(24)}`, type: 'message', role: 'assistant', model: r.model, content: [{ type: 'text', text: pick(SAYS) }], stop_reason: 'end_turn', usage: r.usage } }));
    const end = t0 + (list.length - 1) * 25000;
    write(path.join(sdir, `agent-${aid}.jsonl`), jl(srows));
    touch(path.join(sdir, `agent-${aid}.jsonl`), Math.min(end, NOW));
    write(path.join(sdir, `agent-${aid}.meta.json`), JSON.stringify({ description: pick(['Find the callers of the date parser', 'Survey the test fixtures', 'List the endpoints without tests', 'Check the docs for stale flags']), agentType: 'Explore', finished: true }));
    touch(path.join(sdir, `agent-${aid}.meta.json`), Math.min(end, NOW));
  }
}

/* ---------- the registry and its processes ---------- */

const pids = [];
let built = false;
// Should the build stop after a placeholder has started, stop the placeholders too: they are
// detached, so nothing else would. A finished build leaves them for the server to read as open.
process.on('exit', () => {
  if (built) return;
  for (const pid of pids) {
    try { process.kill(pid); } catch { /* already gone */ }
  }
});
for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.once(sig, () => process.exit(130));
function live(sessionId, cwd, status, name, startedAt) {
  // A placeholder process for the session: the registry's pid must be alive to read as open.
  const child = spawn(process.execPath, ['-e', 'setTimeout(() => {}, 2 * 3600 * 1000)'], { detached: true, stdio: 'ignore' });
  child.unref();
  pids.push(child.pid);
  // Written as each starts, so whoever runs this can stop them even if the build fails later.
  write(path.join(OUT, 'pids.json'), JSON.stringify(pids));
  write(path.join(CLAUDE, 'sessions', `${child.pid}.json`), JSON.stringify({ pid: child.pid, sessionId, cwd, startedAt, kind: 'interactive', name, status, statusUpdatedAt: status === 'busy' ? NOW - 5000 : NOW - 12 * MIN, version: '2.3.4', entrypoint: 'cli' }));
}
live(ORB_MAIN, ORB, 'busy', L(null, 'offline-sync-build-and-end-to-end-baseline'), NOW - 3 * HOUR - 21 * MIN);
live(LUM, P.lumen.cwd, 'busy', L(null, 'getting-started-rewrite-pass'), NOW - 53 * MIN);
live(ATL, P.atlas.cwd, 'idle', L(null, 'v2-rollout-planning-session'), NOW - 65 * MIN);

/* ---------- agent-watch's state: notices, criteria, a review, private.json ---------- */

fs.mkdirSync(STATE, { recursive: true });
const base = { project: P.orbital.slug, projectName: 'orbital' };
const notices = [
  { ...base, kind: 'test-failed', key: `${LIVE_RUN}|test|x1`, run: LIVE_RUN, runTitle: runArgs.title, agent: 'c5d2e7f81a3b9046', agentLabel: 'build:queue', text: 'build:queue: tests failed: 1 passed, 1 failed', evidence: 'tool result in the transcript', basis: 'observed', at: NOW - 21 * MIN },
  { ...base, kind: 'error', key: `${LIVE_RUN}|e1`, run: LIVE_RUN, runTitle: runArgs.title, agent: 'c5d2e7f81a3b9046', agentLabel: 'build:queue', text: "build:queue: Bash came back as an error: src/sync/queue.ts(42,7): error TS2322: Type 'number | undefined' is not assignable to type 'number'.", evidence: 'tool result in the transcript', basis: 'observed', at: NOW - 27 * MIN },
  { ...base, kind: 'run-finished', key: 'wf_1a2b3c4d-e09|status|completed', run: 'wf_1a2b3c4d-e09', runTitle: 'Release notes for 4.2', text: 'Release notes for 4.2 completed', evidence: 'saved run record', basis: 'observed', at: at(11, 40) },
  { ...base, kind: 'run-finished', key: 'wf_1a2b3c4d-e08|status|completed', run: 'wf_1a2b3c4d-e08', runTitle: 'Quarterly dependency audit', text: 'Quarterly dependency audit completed', evidence: 'saved run record', basis: 'observed', at: at(10, 5) },
  { ...base, kind: 'run-ended', key: 'wf_1a2b3c4d-e07|status|killed', run: 'wf_1a2b3c4d-e07', runTitle: 'Search filters on the catalog', text: 'Search filters on the catalog was killed', evidence: 'saved run record', basis: 'observed', at: at(9, 12) },
  { kind: 'usage', key: `usage|week|50|${THIS_WEEK}`, project: null, projectName: 'Claude usage', run: null, runTitle: null, text: 'Weekly usage passed 50 %', evidence: "the status line's reading in rate-limits.jsonl", basis: 'observed', at: at(14, 20, -1) },
].map((n, i) => ({ id: `${n.at}-${i}-demo${i}`, ...n }));
write(path.join(STATE, 'notices.json'), JSON.stringify({ v: 1, notices }));
write(path.join(STATE, 'criteria', 'ship-feature.json'), JSON.stringify({ version: 1, workflow: 'ship-feature', criteria: [
  { id: 'phases', type: 'phases-done', label: 'Every declared phase finished' },
  { id: 'tests', type: 'tests-pass', label: 'Tests ran, and no case is failing at the end' },
  { id: 'failures', type: 'no-unresolved-failures', label: 'Every failure was followed by a recovery' },
  { id: 'commit', type: 'commits', min: 1, label: 'At least one confirmed commit' },
  { id: 'review', type: 'result-field', field: 'findings', severity: 'high', max: 0, label: 'No high-severity findings left' },
  { id: 'docs', type: 'file-edited', match: 'docs/sync-spec.md', label: 'The spec was written' },
] }, null, 2));
write(path.join(STATE, 'private.json'), JSON.stringify({ projects: [P.tax.slug] }));
const RDIR = path.join(STATE, 'reviews');
fs.mkdirSync(RDIR, { recursive: true });
const rv = reviewsLib.create(RDIR, {
  title: 'v2 rollout decisions',
  summary: 'Four calls before I write the rollout: how v2 is versioned, when v1 goes, the new limits, and one check.',
  sections: [
    { title: 'Versioning', items: [
      { id: 'scheme', kind: 'question', title: 'How should clients ask for v2?', why: 'A path prefix is easy to see in logs; a header keeps every URL as it is.', options: [{ k: 'path', label: 'A path prefix: /v2/users', default: true }, { k: 'header', label: 'An Accept-Version header', detail: 'No URL changes; harder to try in a browser.' }, { k: 'both', label: 'Both, the path winning' }] },
      { id: 'sunset', kind: 'question', title: 'When does v1 stop answering?', why: 'Three months suits the web app; the partners asked for six.', options: [{ k: '3m', label: 'In three months' }, { k: '6m', label: 'In six months', default: true }, { k: 'never', label: 'Not yet: decide after the partners move' }] },
    ] },
    { title: 'Limits', items: [
      { id: 'limits', kind: 'approval', title: 'Raise the default rate limit to 600 requests a minute', detail: 'The p99 of the busiest partner is 410; 600 leaves headroom without a new tier.', depends: ['scheme'] },
      { id: 'backup', kind: 'check', title: 'Is the staging database snapshot from today?', detail: 'The migration dry run reads it.' },
    ] },
  ],
}, { now: NOW - 13 * MIN, project: P.atlas.slug, projectName: 'atlas-api', session: ATL });
reviewsLib.answer(RDIR, rv.id, 'scheme', { pick: 'path', note: '' }, { now: NOW - 6 * MIN });
reviewsLib.answer(RDIR, rv.id, 'limits', { pick: 'approve', note: 'Watch the partner dashboards for a week after.' }, { now: NOW - 5 * MIN });
const rv2 = reviewsLib.create(RDIR, { title: 'Release 4.2 sign-off', summary: 'The notes and the version bump.', sections: [{ title: 'Release', items: [{ id: 'notes', kind: 'approval', title: 'Publish the 4.2 release notes', detail: 'CHANGELOG.md, as drafted.' }] }] }, { now: at(11, 41), project: P.orbital.slug, projectName: 'orbital', session: ORB_MAIN });
reviewsLib.answer(RDIR, rv2.id, 'notes', { pick: 'approve', note: '' }, { now: at(11, 50) });
reviewsLib.handOff(RDIR, rv2.id, { now: at(11, 51) });

built = true;
console.log(JSON.stringify({ out: OUT, home: HOME, state: STATE, root: ROOT, orbital: P.orbital.slug, liveRun: LIVE_RUN, ports: runArgs.ports, review: rv.id, orbMain: ORB_MAIN, lumen: LUM, atlas: ATL, pixel: PIX, pids, replies: kept.length, readings: readings.length }, null, 2));

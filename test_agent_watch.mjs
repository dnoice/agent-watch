#!/usr/bin/env node
/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch Test Suite (digiSpace Edition - v1.20)
 *     - File Name: test_agent_watch.mjs
 *     - Relative Path: test_agent_watch.mjs
 *     - Artifact Type: test
 *     - Version: 1.20.0
 *     - Date: 12/15/2026
 *     - Update: Tuesday, December 15, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.20.0 (12/15/2026) — The Promises routes: read with and without a catalog, a verdict
 *       refused, saved, filtered and cleared.
 *     - 1.19.3 (12/14/2026) — The notices and theme buttons are checked as a group of their own
 *       after the meters, and the two-tier rules as kept to the top row and a full row beneath.
 *     - 1.19.2 (12/13/2026) — Merged with 1.18.6 from GitHub, whose one-hue checks sit beside
 *       these; the client-code check's sample paths name no real machine.
 *     - 1.19.1 (12/12/2026) — logo-sync's samples carry the head (aw-head) and the favicon keeps
 *       the head alone; each tab icon's address carries its file's stamp.
 *     - 1.19.0 (12/12/2026) — Compare's test cases: regression, recovery and other
 *       changes read from the earlier run to the later, either order of A and B; a case
 *       one run lacks is not a different result; runs with no case in common. A session
 *       restarted mid-turn; an agent's last test run, and whether a run's work was
 *       checked; agents quiet for over an hour out of Live.
 *     - 1.18.7 (12/11/2026) — The logo's rim counts as figure and must be coloured, and
 *       logo-sync keeps a figure split across groups; a chart's Table choice is kept by
 *       its key; fitLabel keeps a path's end and a name's start and end. The Done lane's
 *       boundary is measured from just before the request, so a busy machine cannot fail it.
 *     - 1.18.6 (12/10/2026) [dendogg + Anthropic - Claude Opus 5.5] — Checks
 *       that no card or row whose edge wears a state colour is framed in
 *       gold when hovered or chosen, that the chosen ring or bar takes the
 *       edge's colour, and that VERSION is package.json's version.
 *     - 1.18.5 (12/10/2026) [dendogg + Anthropic - Claude Opus 5.5] — Fixtures
 *       and examples take invented machine, path, workflow and project names,
 *       and the usage.json standby an invented plan; each check tests what it
 *       did.
 *     - 1.18.4 (12/11/2026) — Checks
 *       for the PR review's fixes to 1.18.3: folderName on drive-letter,
 *       UNC and POSIX paths, and --project finding a POSIX folder whose name
 *       holds a backslash; the Timeline's axis labels within the track at 70
 *       to 1190 px, zoomed to seconds and across midnight, a date label
 *       shortened and kept; no chosen or pressed item on a raised tile with
 *       its words in a state colour; the screenshot script's environment
 *       (nothing of the shell's but PATH and the locale, every outside
 *       folder in the demo home), a real server in it reading no desktop
 *       config of the shell's, an occupied port refused with nothing made,
 *       and a browser that will not start leaving no process or folder
 *       (skipped where Playwright is not installed). 596 checks.
 *     - 1.18.3 (12/10/2026) [dendogg + Anthropic - Claude Opus 5.5] — Checks
 *       that no state colour is laid down as a tinted fill or translucent
 *       background, that a session card's project and name give way before
 *       its state word, and that Elsewhere's list can shrink; the history
 *       check expects drive-letter paths folded on every platform, so the
 *       suite runs to its end on Linux.
 *     - 1.18.2 (12/09/2026) [dendogg + Anthropic - Claude Opus 5.5] — The burn rate needs
 *       readings that reach back over its span: a younger history gives none, so the
 *       projection falls back to the week's average.
 *     - 1.18.1 (12/09/2026) [dendogg + Anthropic - Claude Opus 5.5] — Checks
 *       for the Usage tab's review fixes: a reading drawn after its own reset
 *       kept out of the new week and its notices and the boundary kept
 *       observed, a spent week with no projection, the five-hour card's
 *       cause, one tokens per 1 %, files read counted once, IDE sessions,
 *       worktrees under their project (private ones too), the gauge's side
 *       room, the heatmap's growing cells and 12-hour axis, the burn chart's
 *       labels on a narrow card. 574 checks.
 *     - 1.18.0 (12/09/2026) [dendogg + Anthropic - Claude Opus 5.5] — Checks
 *       for the Usage tab, from an invented ~/.claude of its own (readings, a
 *       hand-set reset, transcripts of every kind): the reading line, the
 *       week's end and start in each basis, windows and the running maximum,
 *       pace, rate, projection, allowance and today; the token index (kinds,
 *       a reply over two lines, copies across projects, the journal never
 *       read, sums that agree, resumed, replaced and rebuilt), names (the
 *       clients lane by code, private projects folded), tokens per 1 %,
 *       earlier weeks, the five-hour window, the notices and their keys,
 *       GET /api/usage and the masthead's reading, the page's model, the
 *       charts' geometry and the page's grid. 558 checks.
 *     - 1.17.2 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — Checks
 *       for Context and Used: a reply written across two lines counted once,
 *       output tokens counted per reply, a reply known by its request id, a
 *       reply with no usage, the split and its sum, the phases' and the run's
 *       Used, and the Agents card's rows, head, opened row and note. 488
 *       checks.
 *     - 1.17.1 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — Checks
 *       for the tab icon by size: each icon the page links answers 200 with
 *       its link's type, holds exactly the sizes it declares (a PNG's header,
 *       the .ico's directory), none claims "any", and the .ico's entries are
 *       the PNG files byte for byte. 481 checks.
 *     - 1.17.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — Checks
 *       for the workflow detail and inline images, from an invented run of
 *       their own: model names, tokens as Claude Code counts them, failed
 *       agents, phase counts, the run's header, the agent, script and image
 *       routes (found, not found, an id that is a path, a folder outside the
 *       projects folder, a file that is not a picture, another site's
 *       Origin), and the Agents card and an inline image drawn into a small
 *       DOM. 478 checks.
 *     - 1.16.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — Checks
 *       for reviews, from an invented review: validation and its messages,
 *       ids, the atomic write and the lock, answers, the hand-off with its
 *       defaults and its refusal, close, a strict reader, waitFor woken by a
 *       change and timing out; the review command's every exit code and a
 *       background wait woken by a hand-off; the API and its write guard
 *       (origin, cross-site, token, type, size); reviews.js drawn into a
 *       small DOM and answered against the service; reviews.css, the tab and
 *       pill, and the skill's example. 437 checks.
 *     - 1.15.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — Checks
 *       for every Claude on the machine, from invented fixtures: the desktop
 *       app's log read as events and never words, its chats' state, project
 *       and last change, its Code sessions' records and turns, registry
 *       entries from another machine, interrupts, a working session's action,
 *       tokens and commands, its card, elsewhereOf with working sessions, the
 *       workflow count agreeing with its run, and the service with the desktop
 *       source. 358 checks.
 *     - 1.14.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — Checks
 *       for the focus board: the identity line, the lanes and their counts,
 *       Elsewhere and Follow activity from the page's model; against a
 *       fixture of three projects, a registry and a fake process list,
 *       running runs read in full with their latest action, the watch's
 *       live and ended, a queued notification finishing its task, a Workflow
 *       call named by its workflow, activity() and projectWork(), /api/state's
 *       work, elsewhere and private, and the tabs' groups. 322 checks.
 *     - 1.13.1 (11/16/2026) [dendogg + Anthropic - Claude Opus 5.5] — Checks
 *       from the first run in a cloud environment: ports from /proc,
 *       test scripts in a tests folder, and a background command from
 *       before a restart. 286 checks.
 *     - 1.13.0 (11/16/2026) [dendogg + Anthropic - Claude Opus 5.5] — Checks
 *       for other environments: Host names allowed and refused, the
 *       refusal's message, --allow-host's guard, and the test ports from
 *       netstat and from ss. 282 checks.
 *     - 1.12.0 (11/16/2026) [dendogg + Anthropic - Claude Opus 5.5] — Checks
 *       for the sessions reader against a fake registry and process list:
 *       prompts, turns, background commands, subagent lanes, the now line,
 *       /api/sessions and its guards, and --project for a project with no
 *       run yet. 273 checks.
 *     - 1.11.4 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — The
 *       dropdown check asserts appearance: none lives only in the fallback
 *       block.
 *     - 1.11.3 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — The
 *       brand check looks for the arrowheads between the line's words.
 *     - 1.11.2 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Checks
 *       that Live leads the right-hand group as Service, and that the name
 *       stands over its fitted line. 241 checks.
 *     - 1.11.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Checks
 *       for the Insights series and trends, /api/insights, structured
 *       evidence, no colour outside the theme blocks, and the masthead
 *       dropdown. 240 checks.
 *     - 1.10.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Checks
 *       that a one-column view outranks the Live grid, and that a resumed run
 *       starts with its first agent, says so and calls the record's totals
 *       partial. 227 checks.
 *     - 1.9.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — A second
 *       agent under one description in the quiet fixture run; checks that it
 *       is numbered and that a run's status note does not repeat its source.
 *       225 checks.
 *     - 1.8.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Two
 *       header checks: the header, the view tabs and the page share one
 *       column; Live sits beside the name with the time of the last answer.
 *       223 checks.
 *     - 1.7.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Six
 *       logo checks: the page's copy is the master shape for shape and class
 *       for class, in paint order; the favicon's figure is the master's; the
 *       stylesheet colours every part; logo-sync.mjs finds both copies
 *       current, keeps groups and paint order, and refuses an unnamed shape.
 *       221 checks.
 *     - 1.6.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Stage F:
 *       the profile's time kinds, concurrency, retries, reruns and unobserved
 *       stretches; criteria from the starter set, a file and a broken file;
 *       every criterion type in each state; the Markdown and JSON report; the
 *       routes and the download; handoff and criteria. 215 checks.
 *     - 1.5.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Stage E:
 *       cases from test output with a flip in the run, regression classes and
 *       basis, comparison with tokens not comparable, related runs, a bundle
 *       compared, file maps with overlapping and possible collisions, failed
 *       writes, commits matched by path, a file's history; the five routes.
 *       191 checks.
 *     - 1.4.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Stage D:
 *       the timeline's lanes, order, ties, window, kinds, limit and buckets;
 *       the watch's first look, error, test and finish notices, no repeats,
 *       persistence, quiet spells and rules off; the routes; notices and
 *       --quiet-alert; a file rewritten in place read again from its start.
 *       163 checks.
 *     - 1.3.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Stage C:
 *       incidents from failing tests, commits and calls, retries folded,
 *       direct and correlated recovery, unresolved first, the evidence around
 *       one, log and reported failures, the routes; and no element filled
 *       with what may be null. 134 checks.
 *     - 1.2.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Stage B:
 *       the query parser, the archive's build, persistence, refresh of only
 *       what changed, live and finished entries, gone runs, a format change,
 *       list, search; the new routes, the file list and run-id refusal;
 *       index, runs and search; every page module checked for HTML from data,
 *       and every element looked up by id. 114 checks.
 *     - 1.1.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Stage A:
 *       the UTF-8 boundary, a replaced file, the health register, calls
 *       paired with results, confirmed commits, every test adapter, classify,
 *       redaction, the trunk's name, provenance, labelled tokens,
 *       unattributed logs and a run older than the twelve shown. 78 checks.
 *     - 1.0.0 (11/14/2026) [dendogg + Anthropic - Claude Opus 5.5] — First
 *       version.
 *
 * ✒ Description:
 *     Checks agent-watch against a fake Claude projects folder it builds in
 *     the OS temp folder: a session transcript with a Workflow call, a run
 *     still going with two agents, a finished run with its saved record, a
 *     run left without one, a workflow script, and a test log. Nothing real
 *     is read; the fixture is removed at the end.
 *
 * ✒ Key Features:
 *     - The script reader: name, description and phases, quotes escaped
 *       inside them, and no meta at all
 *     - Incremental reading: only new lines, a partial line carried over,
 *       a file that shrank read again
 *     - The collector: projects named by their folder, runs, phases,
 *       agents, counts, the feed, branch and base, logs, the stale run
 *     - The server: the page and its files, health, state and its run
 *       focus, the Host check, GET only, the stop token
 *     - The command line: --version, --help, a bad option, projects, a
 *       project given by its path
 *     - The page script writes transcript text as text, never as HTML
 *     - Workflow detail and inline images: the model, the routes and the
 *       Agents card in a small DOM
 *     - Reviews: the file, the command line, the service's writes behind
 *       their guard, and the page's view in a small DOM of the suite's own
 *
 * ✒ Usage Instructions:
 *     node test_agent_watch.mjs        (or: npm test)
 *
 * ✒ Other Important Information:
 *     - Dependencies: Node.js 20+
 *     - Compatible platforms: Windows 11, macOS, Linux
 *     - Prints one line per check and "<n> passed, <m> failed"; exits 1 on
 *       any failure
 * ----------------------------------------------------------------------------
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { metaOf, toolSummary, readNew, listProjects, listAllProjects, createCollector, facts, listeningPorts, procListening, folderName } from './lib/collect.mjs';
import { readNewAsync, createHealth, readJson } from './lib/read.mjs';
import { freshAgent, ingestAgentLine, agentStats, argsOf, kindOf, lastTest } from './lib/claude.mjs';
import { parseTestOutput, verdict, classify } from './lib/tests.mjs';
import { createGit, parseLog } from './lib/git.mjs';
import { redact, excerpt } from './lib/evidence.mjs';
import { createArchive, parseQuery, INDEX_VERSION } from './lib/archive.mjs';
import { incidents, investigate } from './lib/investigate.mjs';
import { timeline } from './lib/timeline.mjs';
import { createWatch } from './lib/watch.mjs';
import { casesOf, regression, compare, related, entryFromBundle } from './lib/compare.mjs';
import { fileMap, history } from './lib/files.mjs';
import { profile } from './lib/profile.mjs';
import { runInsights, projectTrends, bucketFor, KINDS } from './lib/insights.mjs';
import { loadCriteria, writeStarter, evaluate, report, STARTER } from './lib/handoff.mjs';
import { startServer, webFiles, hostName } from './lib/server.mjs';
import { slugFor, readRegistry, alivePids, userKind, taskNote, freshSession, sessionLineFilter, ingestSessionLine, peek, createSessions, currentTurnStart } from './lib/sessions.mjs';
import { resolveProject, stamp, VERSION, REVIEW_EXIT } from './agent-watch.mjs';
import * as RV from './lib/reviews.mjs';
import * as RM from './web/reviews-model.js';
import { drawingOf, inlineOf, figureOf, sync as logoSync } from './logo-sync.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
let passed = 0;
let failed = 0;
function check(name, ok, detail = '') {
  if (ok) {
    passed++;
    console.log(`  ok   ${name}`);
  } else {
    failed++;
    console.log(` FAIL  ${name}${detail ? ` — ${detail}` : ''}`);
  }
}

/* ---------- the fixture ---------- */

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'agent-watch-test-'));
const ROOT = path.join(TMP, 'projects');
const SLUG = 'C--fixture-work-my-project';
const PROJ = path.join(ROOT, SLUG);
const SESSION = 'sess-0001';
const CWD = path.join(TMP, 'work', 'my-project');
const SCRATCH = path.join(TMP, 'scratch');
const SCRIPT = path.join(TMP, 'fixture-workflow.js');
const now = Date.now();
const iso = (ms) => new Date(ms).toISOString();
const line = (o) => `${JSON.stringify(o)}\n`;
const write = (p, s) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, s);
};

write(SCRIPT, `export const meta = {
  name: 'fixture-wf',
  description: 'A fixture\\'s run, with "quotes"',
  phases: [
    { title: 'Design', detail: 'read, then write' },
    { title: 'Build' },
    { title: 'Review', detail: "it's checked" },
  ],
}
phase('Design')
`);
write(path.join(SCRATCH, 'unit.log'), '[webgl views] The view\n  ok   one\n FAIL  two broke\n\n9 passed, 1 failed\n');
write(path.join(SCRATCH, 'older.log'), '12 passed, 0 failed\n');
fs.utimesSync(path.join(SCRATCH, 'older.log'), new Date(now - 60000), new Date(now - 60000));

write(path.join(PROJ, `${SESSION}.jsonl`), [
  line({ type: 'user', cwd: CWD, timestamp: iso(now - 600000), message: { role: 'user', content: 'go' } }),
  line({ type: 'assistant', cwd: CWD, timestamp: iso(now - 590000), message: { content: [{ type: 'tool_use', id: 'tu1', name: 'Workflow', input: { scriptPath: SCRIPT, args: { branch: 'feature-x', base: 'abc1234', scratch: SCRATCH, ports: '5390-5391', piece: { name: 'Fixture piece' } } } }] } }),
  line({ type: 'user', cwd: CWD, timestamp: iso(now - 589000), message: { content: [{ type: 'tool_result', tool_use_id: 'tu1', content: [{ type: 'text', text: `Workflow launched.\nRun ID: wf_fixture-001\nScript file: ${SCRIPT}\n` }] }] } }),
].join(''));

const WF = path.join(PROJ, SESSION, 'subagents', 'workflows');
const RUN = path.join(WF, 'wf_fixture-001');
write(path.join(RUN, 'journal.jsonl'), [
  line({ type: 'launched' }),
  line({ type: 'started', agentId: 'aaa1', label: 'design:x', phase: 'Design' }),
  line({ type: 'result', result: { risks: ['one', 'two'], commits: [] } }),
  line({ type: 'started', agentId: 'bbb2', label: 'build:x', phase: 'Build' }),
].join(''));
write(path.join(RUN, 'agent-aaa1.meta.json'), JSON.stringify({ description: 'design:x', workflowPhase: 'Design', pickedEffortModel: 'claude-opus-5-5' }));
write(path.join(RUN, 'agent-aaa1.jsonl'), [
  line({ type: 'user', timestamp: iso(now - 580000), message: { content: 'This run builds ONE piece' } }),
  line({ type: 'assistant', timestamp: iso(now - 570000), message: { usage: { output_tokens: 120 }, content: [{ type: 'text', text: 'Reading the code first.' }, { type: 'tool_use', id: 't1', name: 'Bash', input: { command: 'ls', description: 'List the files' } }] } }),
  line({ type: 'user', timestamp: iso(now - 560000), message: { content: [{ type: 'tool_result', tool_use_id: 't1', is_error: true, content: [{ type: 'text', text: 'No such file' }] }] } }),
  line({ type: 'assistant', timestamp: iso(now - 550000), message: { usage: { output_tokens: 80 }, content: [{ type: 'tool_use', id: 't2', name: 'Bash', input: { command: 'npm test 2>&1 | tail -3' } }, { type: 'tool_use', id: 't3', name: 'Bash', input: { command: 'git commit -qm "x"' } }, { type: 'tool_use', id: 't4', name: 'Read', input: { file_path: 'C:\\a\\b\\c\\d.js' } }] } }),
].join(''));
fs.utimesSync(path.join(RUN, 'agent-aaa1.meta.json'), new Date(now - 580000), new Date(now - 580000));
write(path.join(RUN, 'agent-bbb2.meta.json'), JSON.stringify({ description: 'build:x', workflowPhase: 'Build' }));
const BUILD = path.join(RUN, 'agent-bbb2.jsonl');
write(BUILD, line({ type: 'assistant', timestamp: iso(now - 20000), message: { usage: { output_tokens: 10 }, content: [{ type: 'tool_use', id: 'u1', name: 'Edit', input: { file_path: '/x/y/z/app.js' } }] } }));

// A finished run with its saved record.
const DONE = path.join(WF, 'wf_fixture-000');
write(path.join(DONE, 'journal.jsonl'), line({ type: 'started', agentId: 'ccc3', phase: 'Design' }) + line({ type: 'result', agentId: 'ccc3', result: { findings: [{ severity: 'high' }, { severity: 'low' }, { severity: 'low' }] } }));
write(path.join(DONE, 'agent-ccc3.meta.json'), JSON.stringify({ description: 'design:old', workflowPhase: 'Design' }));
write(path.join(DONE, 'agent-ccc3.jsonl'), line({ type: 'assistant', timestamp: iso(now - 9e6), message: { content: [{ type: 'text', text: 'done' }] } }));
write(path.join(PROJ, SESSION, 'workflows', 'wf_fixture-000.json'), JSON.stringify({
  runId: 'wf_fixture-000', workflowName: 'old-wf', summary: 'An earlier run', status: 'completed', startTime: now - 1e7, durationMs: 3600000,
  totalTokens: 123456, totalToolCalls: 77, phases: [{ title: 'Design', detail: 'it' }], args: { piece: { name: 'Earlier piece' } },
}));
for (const f of fs.readdirSync(DONE)) fs.utimesSync(path.join(DONE, f), new Date(now - 9e6), new Date(now - 9e6));

// A run left without a record: quiet for hours.
const LEFT = path.join(WF, 'wf_fixture-002');
write(path.join(LEFT, 'journal.jsonl'), line({ type: 'started', agentId: 'ddd4', phase: 'Build' }));
write(path.join(LEFT, 'agent-ddd4.meta.json'), JSON.stringify({ description: 'build:left', workflowPhase: 'Build' }));
write(path.join(LEFT, 'agent-ddd4.jsonl'), line({ type: 'assistant', timestamp: iso(now - 8e6), message: { content: [{ type: 'text', text: 'working' }] } }));
for (const f of fs.readdirSync(LEFT)) fs.utimesSync(path.join(LEFT, f), new Date(now - 8e6), new Date(now - 8e6));
// The same step started again under the same description: the second is numbered #2.
write(path.join(LEFT, 'agent-ddd5.meta.json'), JSON.stringify({ description: 'build:left', workflowPhase: 'Build' }));
write(path.join(LEFT, 'agent-ddd5.jsonl'), line({ type: 'assistant', timestamp: iso(now - 7.9e6), message: { content: [{ type: 'text', text: 'again' }] } }));
for (const f of ['agent-ddd5.meta.json', 'agent-ddd5.jsonl']) fs.utimesSync(path.join(LEFT, f), new Date(now - 7.9e6), new Date(now - 7.9e6));

/* ---------- the script reader ---------- */

const meta = metaOf(fs.readFileSync(SCRIPT, 'utf8'));
check('metaOf reads the name and a description with escaped quotes', meta?.name === 'fixture-wf' && meta.description === 'A fixture\'s run, with "quotes"', JSON.stringify(meta));
check('metaOf reads every phase, with and without a detail', JSON.stringify(meta?.phases) === JSON.stringify([{ title: 'Design', detail: 'read, then write' }, { title: 'Build', detail: '' }, { title: 'Review', detail: 'it\'s checked' }]), JSON.stringify(meta?.phases));
check('metaOf answers null for a file with no meta', metaOf('const x = 1;') === null && metaOf('export const meta = { name: ') === null);

/* ---------- small pieces ---------- */

check('toolSummary prefers the description, then the command\'s first line, then the file\'s last three parts',
  toolSummary({ description: 'Do it', command: 'x' }) === 'Do it' && toolSummary({ command: 'a\nb' }) === 'a' && toolSummary({ file_path: 'C:\\a\\b\\c\\d.js' }) === 'b/c/d.js');
check('facts keeps commits, counts findings by severity, risks and check lines',
  JSON.stringify(facts({ findings: [{ severity: 'high' }, { severity: 'high' }], risks: [1], npmTest: 'x' })) === JSON.stringify({ findings: 2, severity: { high: 2 }, risks: 1, npmTest: 'x' }) && facts(null) === null);
check('stamp writes month/day/year on the 12-hour clock', /^\d{2}\/\d{2}\/\d{4} \d{1,2}:\d{2} (AM|PM)$/.test(stamp(now)) && stamp(Date.UTC(2026, 0, 5, 12)).startsWith('01/0'));

{
  const f = path.join(TMP, 'lines.txt');
  write(f, 'one\ntwo\nthr');
  const seen = [];
  const st = { reset: () => seen.push('RESET') };
  readNew(f, st, (l) => seen.push(l));
  check('readNew reads complete lines and keeps the partial one', seen.join(',') === 'one,two' && st.carry === 'thr', seen.join(','));
  fs.appendFileSync(f, 'ee\nfour\n');
  readNew(f, st, (l) => seen.push(l));
  check('readNew then reads only what was added, finishing the partial line', seen.join(',') === 'one,two,three,four', seen.join(','));
  write(f, 'new\n');
  readNew(f, st, (l) => seen.push(l));
  check('readNew starts again when the file shrank', seen.slice(-2).join(',') === 'RESET,new', seen.join(','));
}

/* ---------- the collector ---------- */

const projects = listProjects(ROOT);
check('listProjects finds the project and names it by its working folder', projects.length === 1 && projects[0].slug === SLUG && projects[0].name === 'my-project' && projects[0].runs === 3, JSON.stringify(projects));

const c = createCollector({ root: ROOT });
let s = await c.state(SLUG);
const cur = s.runs.find((r) => r.id === s.current);
check('the run still going is current and in focus', s.current === 'wf_fixture-001' && s.focus === 'wf_fixture-001' && cur?.status === 'running', `${s.current} ${cur?.status}`);
check('its title, workflow and description come from its args and its script', cur.title === 'Fixture piece' && cur.name === 'fixture-wf' && cur.description === 'A fixture\'s run, with "quotes"');
check('its phases follow the script, done, active and pending', cur.phases.map((p) => `${p.title}:${p.state}`).join(' ') === 'Design:done Build:active Review:pending', cur.phases.map((p) => `${p.title}:${p.state}`).join(' '));
check('branch, base, ports and scratch come from the args', cur.branch === 'feature-x' && cur.base === 'abc1234' && cur.ports === '5390-5391' && cur.scratch === SCRATCH && cur.cwd === CWD);
const design = cur.agents.find((a) => a.id === 'aaa1');
const build = cur.agents.find((a) => a.id === 'bbb2');
check('a finished agent is done with its result\'s facts', design.status === 'done' && design.result?.risks === 2 && build.status === 'running', JSON.stringify(design.result));
check('an agent\'s counts: tools, tests, commits, errors, output tokens and tools by name',
  design.stats.tools === 4 && design.stats.tests === 1 && design.stats.commits === 1 && design.stats.errors === 1 && design.stats.outTokens === 200 && design.stats.byTool.Bash === 3 && design.stats.byTool.Read === 1, JSON.stringify(design.stats));
check('the feed holds what it said, each tool by kind, and the error', design.feed.map((e) => e.kind).join(',') === 'say,tool,error,test,commit,read' && design.feed[1].text === 'List the files' && design.feed[2].text === 'No such file', design.feed.map((e) => e.kind).join(','));
check('the totals of a run still going add its agents up', cur.totals.toolCalls === 5 && cur.totals.tokens === 210, JSON.stringify(cur.totals));
const old = s.runs.find((r) => r.id === 'wf_fixture-000');
check('a finished run reads its saved record: status, title, totals, phases', old.status === 'completed' && old.title === 'Earlier piece' && old.totals.tokens === 123456 && old.totals.toolCalls === 77 && old.phases[0]?.state === 'done' && old.ended === old.started + 3600000, JSON.stringify({ s: old.status, t: old.title }));
const left = s.runs.find((r) => r.id === 'wf_fixture-002');
check('a run quiet for hours without a record is unfinished, its agent stopped', left.status === 'unfinished' && left.agents[0].status === 'stopped', `${left.status} ${left.agents[0]?.status}`);
check('two agents under one description are told apart: the later is numbered', left.agents.map((a) => a.label).join(', ') === 'build:left, build:left #2', left.agents.map((a) => a.label).join(', '));
check('a run\'s status sentence says where it came from without repeating it', old.why.note === 'Claude Code saved the run as "completed"', old.why.note);
{
  // A resumed run is saved again with the resume as its start; its first agent began earlier.
  const recPath = path.join(PROJ, SESSION, 'workflows', 'wf_fixture-000.json');
  const saved = fs.readFileSync(recPath, 'utf8');
  const st0 = fs.statSync(recPath);
  fs.writeFileSync(recPath, JSON.stringify({ ...JSON.parse(saved), startTime: now - 8e6, durationMs: 600000 }));
  const rs = await createCollector({ root: ROOT }).state(SLUG);
  const resumedRun = rs.runs.find((r) => r.id === 'wf_fixture-000');
  check('a resumed run starts when its first agent did, says it was resumed, and calls the record totals partial',
    Math.abs(resumedRun.started - (now - 9e6)) < 5000 && resumedRun.resumed === now - 8e6 && /was resumed/.test(resumedRun.why.note) && resumedRun.ended === now - 8e6 + 600000
    && resumedRun.totals.tokensKind === 'total' && resumedRun.totals.why.completeness === 'partial' && /resumed part only/.test(resumedRun.totals.why.note),
    `${resumedRun.started - now} ${resumedRun.resumed - now} ${resumedRun.why.note}`);
  fs.writeFileSync(recPath, saved);
  fs.utimesSync(recPath, st0.atime, st0.mtime);
}
check('only the run in focus carries its agents\' feeds', old.agents.every((a) => a.feed.length === 0) && design.feed.length > 0);
check('the logs are the newest first, with the tally and the FAIL lines', s.logs.length === 2 && s.logs[0].name === 'unit.log' && s.logs[0].tally === '9 passed, 1 failed' && s.logs[0].fails.length === 1 && s.logs[0].section.startsWith('[webgl views]'), JSON.stringify(s.logs[0]));
fs.appendFileSync(BUILD, line({ type: 'assistant', timestamp: iso(now - 1000), message: { usage: { output_tokens: 5 }, content: [{ type: 'tool_use', id: 'u2', name: 'Bash', input: { command: 'node tools/ui-check.mjs x' } }] } }));
s = await c.state(SLUG);
const build2 = s.runs.find((r) => r.id === s.current).agents.find((a) => a.id === 'bbb2');
check('a line added to a transcript shows on the next call', build2.stats.tools === 2 && build2.stats.tests === 1 && build2.feed.at(-1).kind === 'test', JSON.stringify(build2.stats));
s = await c.state(SLUG, 'wf_fixture-000');
check('state with a run id puts that run in focus', s.focus === 'wf_fixture-000' && s.current === 'wf_fixture-001');
s = await c.state(SLUG, '../../etc');
check('a run id that is not one is ignored', s.focus === 'wf_fixture-001');
check('a run\'s status says where it came from: the record, recent activity, or inactivity',
  old.why.method === 'record' && cur.why.method === 'inferred-activity' && cur.why.basis === 'inferred' && left.why.method === 'inferred-stale' && left.agents[0].why.method === 'inferred-stale', `${old.why.method} ${cur.why.method} ${left.why.method}`);
check('tokens are labelled: total from a record, output summed from transcripts',
  old.totals.tokensKind === 'total' && cur.totals.tokensKind === 'output' && cur.totals.why.method === 'sum' && cur.totals.why.completeness === 'complete');
check('a run\'s outcomes count tool calls ok, failed and open, and commits confirmed apart from attempted',
  cur.outcomes.commits === 1 && cur.outcomes.commitsConfirmed === 0 && cur.outcomes.toolsFailed === 1 && cur.outcomes.toolsOpen >= 3, JSON.stringify(cur.outcomes));
check('the logs say they are the run\'s own, from the scratch folder its arguments name', s.logsWhy.method === 'scratch-log' && s.logsUnattributed === false);
check('the state carries the health register', s.health.readCount > 0 && Array.isArray(s.health.recent));
c.close();

/* ---------- evidence: reading ---------- */

{
  const f = path.join(TMP, 'utf8.jsonl');
  write(f, `${'x'.repeat((4 << 20) - 1)}€\nnext\n`);
  const a = [];
  readNew(f, {}, (l) => a.push(l));
  check('readNew decodes a character split across two chunks', a.length === 2 && a[0].endsWith('€') && !a[0].includes('\ufffd') && a[1] === 'next');
  const b = [];
  await readNewAsync(f, {}, (l) => b.push(l), null, null, 'x', 0);
  check('readNewAsync decodes it too, in its smaller steps', b.length === 2 && b[0].endsWith('€') && !b[0].includes('\ufffd'));
  fs.rmSync(f);
}
{
  const f = path.join(TMP, 'swap.jsonl');
  const g = path.join(TMP, 'swap2.jsonl');
  write(f, 'a\nb\n');
  const seen = [];
  const st = { reset: () => seen.push('RESET') };
  readNew(f, st, (l) => seen.push(l));
  write(g, 'c\nd\ne\n');
  fs.rmSync(f);
  fs.renameSync(g, f);
  readNew(f, st, (l, no) => seen.push(`${l}${no}`));
  check('a file replaced by another is read again from its first line, numbered from 1', seen.join(',') === 'a,b,RESET,c1,d2,e3', seen.join(','));
  // Rewritten in place: same file, so the same id; longer, so no shrink to notice. Its first bytes changed.
  fs.writeFileSync(f, 'XYZ\nnew one\nnew two\nnew three\n');
  readNew(f, st, (l, no) => seen.push(`${l}${no}`));
  check('a file rewritten in place with longer text is read again from its first line', seen.slice(-5).join(',') === 'RESET,XYZ1,new one2,new two3,new three4', seen.join(','));
}
{
  const h = createHealth();
  const f = path.join(TMP, 'bad.jsonl');
  write(f, '{"type":"user"}\nnot json\n');
  const st = freshAgent('zz');
  readNew(f, st, (l, no) => ingestAgentLine(st, l, no, h), null, h);
  const missing = readJson(path.join(TMP, 'nowhere.json'), h);
  write(path.join(TMP, 'broken.json'), '{nope');
  readJson(path.join(TMP, 'broken.json'), h, 'record');
  const snap = h.snapshot();
  check('the health register counts malformed lines and records, and keeps why',
    missing === null && snap.malformed.transcript === 1 && snap.malformed.record === 1 && snap.failureCount === 0 && snap.recent.some((r) => r.what === 'malformed' && r.kind === 'record'), JSON.stringify(snap));
}

/* ---------- evidence: tool calls paired with their results ---------- */

{
  const st = freshAgent('pp');
  const L = (o, no) => ingestAgentLine(st, JSON.stringify(o), no);
  L({ type: 'assistant', timestamp: iso(now - 5000), message: { content: [
    { type: 'tool_use', id: 'c1', name: 'Bash', input: { command: 'git commit -m "x"' } },
    { type: 'tool_use', id: 'c2', name: 'Bash', input: { command: 'git commit -m "y"' } },
    { type: 'tool_use', id: 'c3', name: 'Bash', input: { command: 'git -C repo commit -am z' } },
    { type: 'tool_use', id: 't1', name: 'Bash', input: { command: 'node test_x.mjs' } },
    { type: 'tool_use', id: 'e1', name: 'Edit', input: { file_path: 'C:\\w\\a.js' } },
  ] } }, 7);
  L({ type: 'user', timestamp: iso(now - 3000), message: { content: [
    { type: 'tool_result', tool_use_id: 'c1', content: '[feature-x 1a2b3c4] x\n 1 file changed' },
    { type: 'tool_result', tool_use_id: 'c2', content: 'On branch x\nnothing to commit, working tree clean' },
    { type: 'tool_result', tool_use_id: 't1', is_error: true, content: [{ type: 'text', text: '  ok   one\n FAIL  two — broke\n\n1 passed, 1 failed' }] },
    { type: 'tool_result', tool_use_id: 'e1', content: 'ok' },
  ] } }, 8);
  const ev = (u) => st.events.find((e) => e.use === u);
  check('a commit counts as confirmed only when git\'s summary line comes back',
    st.commits === 3 && st.commitsConfirmed === 1 && st.commitsFailed === 1 && ev('c1').commit.hash === '1a2b3c4' && ev('c2').outcome === 'failed' && ev('c3').status === 'pending' && ev('c3').outcome === undefined);
  check('a tool call carries its result: status, duration, and both lines it came from',
    ev('c1').status === 'ok' && ev('c1').ms === 2000 && ev('c1').line === 7 && ev('c1').rline === 8 && ev('t1').status === 'error');
  check('a test call carries the outcome its output reports, and its named cases',
    ev('t1').outcome === 'failed' && ev('t1').tests.passed === 1 && ev('t1').tests.cases.find((x) => x.name === 'two')?.result === 'failed' && st.testsFailed === 1);
  check('an edit is noted against its file, with whether it came back ok', st.files.get('C:/w/a.js')?.edits === 1 && st.files.get('C:/w/a.js')?.editsOk === 1);
  const sa = agentStats(st);
  check('agentStats keeps attempts apart from outcomes', sa.tools === 5 && sa.toolsOk === 3 && sa.toolsFailed === 1 && sa.toolsOpen === 1 && sa.errors === 1, JSON.stringify(sa));
  check('the error event points at the call it answered', st.events.find((e) => e.kind === 'error')?.of === ev('t1').id);
}
check('Workflow arguments are read from an object or a JSON string', argsOf('{"branch":"x"}').branch === 'x' && argsOf('free text') && Object.keys(argsOf('free text')).length === 0 && argsOf({ a: 1 }).a === 1);
{
  const r = redact('API_KEY=sk-AbCdEf1234567890XyZ and Bearer abcdefghij and src/a/very/long/path/name/that/is/not/a/secret.js');
  check('redaction masks secrets and leaves paths alone', !r.includes('AbCdEf') && !r.includes('abcdefghij') && r.includes('src/a/very/long/path') && excerpt('a\n\nb', 10) === 'a b');
}

/* ---------- evidence: test output ---------- */

{
  const h = parseTestOutput('  ok   one\n FAIL  two — broke\n\n1 passed, 1 failed');
  check('the house adapter reads its cases and its tally', h.format === 'house' && h.passed === 1 && h.failed === 1 && h.counted === 'tally' && h.cases.map((x) => `${x.name}:${x.result}`).join(',') === 'one:passed,two:failed', JSON.stringify(h));
  const t = parseTestOutput('TAP version 13\nok 1 - adds\nnot ok 2 - subtracts\nok 3 - later # SKIP\n# tests 3\n# pass 1\n# fail 1\n# skipped 1\n');
  check('the TAP and node:test adapter reads cases and its summary', t.format === 'tap' && t.passed === 1 && t.failed === 1 && t.skipped === 1 && t.cases[1].name === 'subtracts' && t.cases[2].result === 'skipped', JSON.stringify(t));
  const p = parseTestOutput('tests/test_a.py::test_x PASSED\nFAILED tests/test_a.py::test_y - assert 1 == 2\n==== 1 failed, 1 passed in 0.12s ====');
  check('the pytest adapter reads its summary line and FAILED lines', p.format === 'pytest' && p.failed === 1 && p.passed === 1 && p.cases.some((x) => x.name.endsWith('test_y') && x.result === 'failed'), JSON.stringify(p));
  const j = parseTestOutput('  ✓ adds (3 ms)\n  ✕ subtracts (1 ms)\nTests:       1 failed, 1 passed, 2 total');
  check('the Jest adapter reads ✓ and ✕ lines and its Tests: line', j.format === 'jest' && j.failed === 1 && j.passed === 1 && j.cases[1].name === 'subtracts', JSON.stringify(j));
  const m = parseTestOutput('  12 passing (40ms)\n  1 failing');
  check('the Mocha adapter reads passing and failing', m.format === 'mocha' && m.passed === 12 && m.failed === 1);
  check('output no adapter knows is null, and its verdict unknown', parseTestOutput('Build succeeded in 3 s') === null && verdict(null) === 'unknown' && verdict(h) === 'failed');
  const cl = classify({ a: 'failed', b: 'passed', c: 'failed', d: 'passed', e: 'passed' }, [{ a: 'passed', b: 'failed', c: 'failed', e: 'failed' }, { e: 'passed' }]);
  check('classify names new failures, recoveries, still failing, new cases and flaky candidates',
    cl.a.class === 'new-failure' && cl.b.class === 'recovered' && cl.c.class === 'still-failing' && cl.d.class === 'new' && cl.e.class === 'flaky-candidate', JSON.stringify(cl));
  const fr = facts({ summary: 'done', problems: [1, 2], lanes: [{ tests: [{ name: 't1', result: 'pass' }, { name: 't2', result: 'FAILED: boom' }, { name: 't3', result: 'not run' }] }] });
  check('facts counts the tests a workflow reports, and its problems', fr.tests.passed === 1 && fr.tests.failed === 1 && fr.tests.other === 1 && fr.problems === 2 && fr.summary === 'done', JSON.stringify(fr));
}

/* ---------- evidence: git ---------- */

{
  const calls = [];
  const fake = (trunk) => async (cmd, args) => {
    calls.push(args.join(' '));
    if (args.includes('--show-toplevel')) return '/repo\n';
    if (args.includes('--abbrev-ref')) return 'topic\n';
    if (args.includes('--verify')) return args.at(-1) === trunk ? 'abc\n' : '';
    if (args.includes('log')) return '\x1eabc1234\x1f1700000000\x1fsubject one\n\nsrc/a.js\nsrc/b.js\n\x1edef5678\x1f1700000100\x1fsubject two\n';
    return '';
  };
  const g1 = await createGit(fake('master')).info('/w', 'topic', 'abc1234');
  const g2 = await createGit(fake('none')).info('/w', null, null);
  check('the trunk is named for what it is: master here, HEAD and the branch where neither exists', g1.trunkRef === 'master' && g2.trunkRef === 'HEAD (topic)', `${g1.trunkRef} | ${g2.trunkRef}`);
  check('a branch commit lists the files it changed', g1.branch[0]?.files?.join(',') === 'src/a.js,src/b.js' && g1.branch[1]?.subject === 'subject two');
  const g3 = await createGit(fake('main')).info('/w', 'x;rm -rf', 'nothex');
  check('a branch or base that is not plainly a name or a hash never reaches git', g3.branch.length === 0 && !calls.some((c) => c.includes('rm -rf')));
  check('parseLog reads commits without files', parseLog('\x1ea1\x1f1\x1fs').length === 1);
}

/* ---------- many runs: older than the twelve shown ---------- */

const MANY = 'C--fixture-work-many';
{
  const proj = path.join(ROOT, MANY);
  write(path.join(proj, 'sess-9.jsonl'), line({ type: 'user', cwd: path.join(TMP, 'work', 'many'), timestamp: iso(now - 3e7), message: { content: 'go' } }));
  for (let i = 0; i < 13; i++) {
    const dir = path.join(proj, 'sess-9', 'subagents', 'workflows', `wf_many-${String(i).padStart(3, '0')}`);
    write(path.join(dir, 'journal.jsonl'), line({ type: 'started', agentId: `m${i}`, phase: 'Build' }));
    write(path.join(dir, `agent-m${i}.meta.json`), JSON.stringify({ description: `build:${i}`, workflowPhase: 'Build' }));
    write(path.join(dir, `agent-m${i}.jsonl`), line({ type: 'assistant', timestamp: iso(now - 3e7 + i * 1000), message: { content: [{ type: 'text', text: `run ${i}` }] } }));
    for (const f of fs.readdirSync(dir)) fs.utimesSync(path.join(dir, f), new Date(now - 3e7 + i * 60000), new Date(now - 3e7 + i * 60000));
  }
}
{
  const c2 = createCollector({ root: ROOT });
  const s1 = await c2.state(MANY);
  check('the live state shows the twelve newest runs and says how many there are', s1.runs.length === 12 && s1.total === 13 && !s1.runs.some((r) => r.id === 'wf_many-000'), `${s1.runs.length} ${s1.total}`);
  const s2 = await c2.state(MANY, 'wf_many-000');
  const oldest = s2.runs.find((r) => r.id === 'wf_many-000');
  check('the thirteenth run, asked for by id, comes into focus with its agents read', s2.focus === 'wf_many-000' && s2.older === 'wf_many-000' && oldest?.deep === true && oldest.agents[0].feed.length === 1, `${s2.focus} ${s2.older}`);
  check('a run that names no scratch folder gets logs said to be unattributed', s2.logsUnattributed === true && s2.logsWhy.method === 'scratch-unattributed');
  c2.close();
}

/* ---------- failure investigation (R01) ---------- */

/** A run bundle built from transcript lines, the way runBundle would give it. */
function bundleFrom(agentsSpec, extra = {}) {
  const agents = agentsSpec.map(({ id, label, phase, lines }) => {
    const st = freshAgent(id);
    lines.forEach((o, i) => ingestAgentLine(st, JSON.stringify(o), i + 1));
    return { id, label, phase, status: 'done', file: `/t/agent-${id}.jsonl`, events: st.events, files: [...st.files.values()], stats: agentStats(st) };
  });
  return { run: { id: 'wf_bundle-1', title: 'B', ended: now, last: now }, agents, logs: [], logsUnattributed: false, reported: [], ...extra };
}
const T = (s) => iso(now - 300000 + s * 1000);
const use = (t, id, name, input) => ({ type: 'assistant', timestamp: T(t), message: { content: [{ type: 'tool_use', id, name, input }] } });
const res = (t, id, content, isError = false) => ({ type: 'user', timestamp: T(t), message: { content: [{ type: 'tool_result', tool_use_id: id, content, is_error: isError }] } });
const IB = bundleFrom([
  { id: 'ra', label: 'build', phase: 'Build', lines: [
    use(0, 'a1', 'Bash', { command: 'npm test' }), res(5, 'a1', '  ok   adds\n FAIL  subtracts\n\n1 passed, 1 failed', true),
    use(10, 'a2', 'Edit', { file_path: '/w/src/x.js' }), res(11, 'a2', 'ok'),
    use(20, 'a3', 'Bash', { command: 'npm test' }), res(25, 'a3', '  ok   adds\n  ok   subtracts\n\n2 passed, 0 failed'),
    use(30, 'a4', 'Bash', { command: 'git commit -m "a"' }), res(31, 'a4', 'nothing to commit, working tree clean'),
    use(40, 'a5', 'Bash', { command: 'ls missing' }), res(41, 'a5', 'ls: missing: No such file', true),
    use(50, 'a6', 'Bash', { command: 'ls missing' }), res(51, 'a6', 'ls: missing: No such file', true),
  ] },
  { id: 'rb', label: 'review', phase: 'Review', lines: [
    use(45, 'b1', 'Read', { file_path: '/w/src/x.js' }), res(46, 'b1', 'contents'),
    use(60, 'b2', 'Bash', { command: 'node test_y.mjs' }), res(65, 'b2', '3 passed, 0 failed'),
  ] },
]);
{
  const inc = incidents(IB);
  const by = (type) => inc.filter((i) => i.type === type);
  check('incidents gathers a failing test run, a commit that did not happen and a failed call', inc.length === 3 && by('test-failure').length === 1 && by('commit-failed').length === 1 && by('tool-error').length === 1, JSON.stringify(inc.map((i) => `${i.type}:${i.cmd}`)));
  check('retries of the same command by the same agent are one incident, counted', by('tool-error')[0].occurrences === 2 && by('tool-error')[0].events.length === 2);
  check('an agent keeps its last test run that said passed or failed, and a run takes the newest of its agents\'',
    IB.agents[0].stats.testsLast?.outcome === 'passed' && IB.agents[0].stats.testsLast.t === Date.parse(T(25)) && lastTest(IB.agents.map((x) => x.stats.testsLast))?.t === Date.parse(T(65)) && lastTest([null, undefined]) === null);
  {
    const st = freshAgent('lt');
    [use(0, 'l1', 'Bash', { command: 'npm test' }), res(5, 'l1', '2 passed, 0 failed'), use(20, 'l2', 'Bash', { command: 'npm test' }), res(25, 'l2', ' FAIL  adds\n\n1 passed, 1 failed', true)]
      .forEach((o, i) => ingestAgentLine(st, JSON.stringify(o), i + 1));
    check('a test run that failed after one that passed leaves the agent\'s last test run failed', st.testsLast?.outcome === 'failed' && st.testsPassed === 1 && st.testsFailed === 1);
  }
  check('the same command coming back ok later is direct recovery evidence', by('test-failure')[0].recovered?.how === 'same-ok' && by('test-failure')[0].recovered.strength === 'direct');
  check('a failure nothing answered is unresolved, and the unresolved come first', !by('commit-failed')[0].recovered && !by('tool-error')[0].recovered && inc[inc.length - 1].type === 'test-failure');
  const ls = by('tool-error')[0];
  const d = investigate(IB, ls.id);
  check('investigate gives the failing call with its result and both transcript lines', d.failing.text === 'ls missing' && d.failing.out.includes('No such file') && d.failing.line === 9 && d.failing.rline === 10, JSON.stringify(d.failing));
  check('investigate gives the agent\'s steps before and after it', d.before.length === 5 && d.before.at(-1).kind === 'commit' && d.before[1].kind === 'error' && d.after.length >= 1 && d.after.some((e) => e.text === 'ls missing'), JSON.stringify(d.before.map((e) => e.kind)));
  check('investigate gives the other agents\' events within two minutes, and the tests after', d.around.some((e) => e.agent === 'rb' && e.kind === 'read') && d.testsAfter.some((e) => e.agent === 'rb' && e.outcome === 'passed'));
  check('investigate gives the files the agent edited just before it failed', d.files.length === 1 && d.files[0].path === '/w/src/x.js');
  check('a retry\'s own event id opens the same incident', investigate(IB, ls.events[1]).incident.id === ls.id);
  check('an id that is no incident gives nothing', investigate(IB, 'ra#999') === null);
  const tf = investigate(IB, by('test-failure')[0].id);
  check('a failing test run shows its failing cases', tf.failing.tests.cases.some((x) => x.name === 'subtracts' && x.result === 'failed'));
  const withLog = { ...IB, logs: [{ name: 'unit.log', path: '/s/unit.log', mtime: now, verdict: 'failed', tally: '1 passed, 1 failed', fails: [' FAIL  z'], outcome: { format: 'house', passed: 1, failed: 1, cases: [{ name: 'z', result: 'failed' }] } }], reported: [{ name: 'lane test', result: 'failed', said: 'FAILED' }] };
  check('a failing log in the run\'s own scratch folder and a failing reported test are incidents too', incidents(withLog).some((i) => i.type === 'log-failure') && incidents(withLog).some((i) => i.type === 'reported-failure'));
  check('a log that is not tied to the run is not one of its incidents', !incidents({ ...withLog, logsUnattributed: true }).some((i) => i.type === 'log-failure'));
  check('a log or reported failure says there is no step to look around', investigate(withLog, 'log:unit.log').failing === null && /no transcript step/.test(investigate(withLog, 'log:unit.log').note));
}

/* ---------- the archive (R03) ---------- */

{
  const pq = parseQuery('ui-check file:shader.js "two words" status:killed nope:x');
  check('parseQuery reads words, quoted phrases and field:value, and keeps an unknown field as a word',
    pq.terms.join('|') === 'ui-check|two words|nope:x' && pq.fields.file[0] === 'shader.js' && pq.fields.status[0] === 'killed', JSON.stringify(pq));
  const ARCH = path.join(TMP, 'state', 'archive');
  const ca = createCollector({ root: ROOT });
  const a = createArchive({ dir: ARCH, collector: ca, pauseMs: 0, readPauseMs: 0 });
  const r1 = await a.refresh(SLUG);
  const st1 = a.status(SLUG);
  check('refresh indexes every run of the project and keeps it in the state folder', r1.updated === 3 && st1.indexed === 3 && st1.total === 3 && fs.existsSync(path.join(ARCH, `${SLUG}.json`)), JSON.stringify(st1));
  const e0 = a.entry(SLUG, 'wf_fixture-000');
  const e1 = a.entry(SLUG, 'wf_fixture-001');
  check('a finished run is read in full; the running one gets a light entry, marked live', e0.deep === true && e0.live === false && e1.live === true && e1.deep === false, `${e0.deep} ${e0.live} ${e1.live}`);
  const e2 = a.entry(SLUG, 'wf_fixture-002');
  check('an unfinished run is read in full: its labels, phases and the agent\'s words are indexed', e2.deep === true && e2.labels[0] === 'build:left' && e2.terms.includes('build:left'), JSON.stringify({ deep: e2.deep, labels: e2.labels }));
  check('an entry keeps the run\'s arguments so a finished run can be titled without its session', e1.args?.branch === 'feature-x' && e1.args?.title === 'Fixture piece');
  const r2 = await a.refresh(SLUG);
  check('a second refresh reads only what changed: the live run', r2.updated === 1, JSON.stringify(r2));
  const page = a.list(SLUG, { offset: 0, limit: 2 });
  check('list pages the runs newest first, without their search text', page.total === 3 && page.rows.length === 2 && page.rows[0].started >= page.rows[1].started && page.rows[0].terms === undefined);
  check('list filters by status', a.list(SLUG, { status: 'completed' }).rows.map((x) => x.id).join() === 'wf_fixture-000');

  // The live run finishes: its record is written, and the next refresh reads it in full.
  write(path.join(PROJ, SESSION, 'workflows', 'wf_fixture-001.json'), JSON.stringify({ runId: 'wf_fixture-001', workflowName: 'fixture-wf', status: 'completed', startTime: now - 600000, durationMs: 590000, totalTokens: 999, totalToolCalls: 6, phases: [{ title: 'Design' }, { title: 'Build' }, { title: 'Review' }] }));
  await a.refresh(SLUG);
  const f1 = a.entry(SLUG, 'wf_fixture-001');
  check('a run that finishes is read in full on the next refresh: commands, files, errors, tests',
    f1.live === false && f1.deep === true && f1.commands.some((x) => x.startsWith('npm test')) && f1.files.some((x) => x.p.endsWith('d.js')) && f1.errors[0]?.text === 'No such file' && f1.tests.cases['two broke'] === 'failed' && f1.tests.sources['scratch-log'] >= 1,
    JSON.stringify({ live: f1.live, cmds: f1.commands, cases: f1.tests.cases }));
  const hit = (q) => a.search(SLUG, q).rows.map((x) => x.id).join();
  check('search finds a run by a command, a file, a test case and an error', hit('npm test') === 'wf_fixture-001' && hit('file:d.js') === 'wf_fixture-001' && hit('test:two') === 'wf_fixture-001' && hit('error:"no such file"') === 'wf_fixture-001', `${hit('npm test')}|${hit('file:d.js')}|${hit('test:two')}`);
  check('search needs every word, and field:value narrows by status', hit('npm nothing-like-this') === '' && hit('status:completed design') !== '' && hit('status:killed') === '');
  const sr = a.search(SLUG, 'cmd:ls');
  check('a search result says which line matched', sr.rows[0]?.hits?.[0]?.field === 'cmd' && sr.rows[0].hits[0].text.startsWith('ls'), JSON.stringify(sr.rows[0]?.hits));
  check('an empty query finds nothing rather than everything', a.search(SLUG, '   ').total === 0);

  // A run whose folder is gone keeps its entry, marked unavailable.
  fs.renameSync(LEFT, `${LEFT}.moved`);
  await a.refresh(SLUG);
  check('a run whose files are gone keeps its entry, marked unavailable', a.entry(SLUG, 'wf_fixture-002')?.available === false && a.status(SLUG).gone === 1);
  fs.renameSync(`${LEFT}.moved`, LEFT);
  await a.refresh(SLUG);
  check('and it is read again when its files come back', a.entry(SLUG, 'wf_fixture-002')?.available === true && a.status(SLUG).gone === 0);

  // A new archive object reads the file it left; an older index format is rebuilt.
  const b = createArchive({ dir: ARCH, collector: ca, pauseMs: 0, readPauseMs: 0 });
  check('the index survives a restart', b.status(SLUG).indexed === 3 && (await b.refresh(SLUG)).updated === 0);
  const raw = JSON.parse(fs.readFileSync(path.join(ARCH, `${SLUG}.json`), 'utf8'));
  raw.v = INDEX_VERSION - 1;
  fs.writeFileSync(path.join(ARCH, `${SLUG}.json`), JSON.stringify(raw));
  const c3 = createArchive({ dir: ARCH, collector: ca, pauseMs: 0, readPauseMs: 0 });
  check('an index written in an older format is rebuilt', c3.status(SLUG).indexed === 0 && (await c3.refresh(SLUG)).updated === 3);
  fs.rmSync(path.join(PROJ, SESSION, 'workflows', 'wf_fixture-001.json'));
  ca.close();
}

/* ---------- the timeline (R04) ---------- */

{
  const tl = timeline(IB);
  check('the timeline has a lane per agent with its phase and count', tl.lanes.length === 2 && tl.lanes[0].label === 'build' && tl.lanes[0].phase === 'Build' && tl.lanes[1].count === 2 && tl.lanes[0].count === 9, JSON.stringify(tl.lanes));
  check('its events are in time order across agents', tl.events.every((e, i) => i === 0 || tl.events[i - 1].t <= e.t) && tl.events.some((e) => e.agent === 'rb') && tl.total === tl.events.length);
  const rbRead = tl.events.findIndex((e) => e.agent === 'rb' && e.kind === 'read');
  check('another agent\'s event falls between this agent\'s by its time', tl.events[rbRead - 1].agent === 'ra' && tl.events[rbRead + 1].agent === 'ra');
  check('the range spans the first event to the last result, with buckets per lane', tl.range.start === Date.parse(T(0)) && tl.range.end === Date.parse(T(65)) && tl.buckets.length === 2 && tl.buckets[0].events.length === 120 && tl.buckets[0].errors.reduce((a, b) => a + b, 0) >= 3);
  const win = timeline(IB, { from: Date.parse(T(40)), to: Date.parse(T(46)) });
  check('a window gives only the events inside it', win.events.length > 0 && win.events.every((e) => e.t >= Date.parse(T(40)) && e.t <= Date.parse(T(46))));
  check('kinds narrow the events, and a limit cuts the list and says so', timeline(IB, { kinds: ['error'] }).events.every((e) => e.kind === 'error') && timeline(IB, { limit: 3 }).truncated === true && timeline(IB, { limit: 3 }).events.length === 3);
  const tie = bundleFrom([
    { id: 'x', label: 'x', lines: [{ type: 'assistant', timestamp: T(10), message: { content: [{ type: 'text', text: 'same' }] } }, { type: 'assistant', message: { content: [{ type: 'text', text: 'no time' }] } }] },
    { id: 'y', label: 'y', lines: [{ type: 'assistant', timestamp: T(10), message: { content: [{ type: 'text', text: 'same' }] } }] },
  ]);
  const tt = timeline(tie);
  check('two agents\' events in the same millisecond are marked as ties', tt.ties === 1 && tt.events.every((e) => e.tie === true));
  check('an event without a time is counted, not placed', tt.untimed === 1 && tt.events.length === 2);
}

/* ---------- tests, comparison, files (R06, R05, R08) ---------- */

{
  const cs = casesOf(IB);
  check('casesOf reads named cases from test output, the last result winning, and marks a case that flipped in the run',
    cs.adds?.result === 'passed' && cs.subtracts?.result === 'passed' && cs.subtracts.flipped === true && cs.adds.flipped === false && cs.subtracts.source === 'tool-result' && cs.subtracts.runs === 2, JSON.stringify(cs));
  const ent = (id, name, ago, cases, extra = {}) => ({ id, name, title: id, started: now - ago, status: 'completed', tests: { cases }, ...extra });
  const entries = [ent('e1', 'w', 1000, { adds: 'passed', subtracts: 'failed', gone: 'failed' }), ent('e2', 'w', 2000, { adds: 'failed', subtracts: 'failed' }), ent('e3', 'other', 500, { adds: 'failed' })];
  const rg = regression({ id: 'now', name: 'w', started: now, cases: { adds: { result: 'failed', source: 'tool-result' }, subtracts: { result: 'passed', source: 'scratch-log' }, fresh: 'passed' } }, entries);
  const byName = Object.fromEntries(rg.cases.map((x) => [x.name, x]));
  check('regression compares with earlier runs of the same workflow, newest first', rg.basis === 'same workflow' && rg.compared.map((x) => x.id).join() === 'e1,e2');
  check('it names a new failure, a recovery and a new case, with each case\'s history oldest first',
    byName.adds.class === 'flaky-candidate' && byName.subtracts.class === 'recovered' && byName.fresh.class === 'new' && byName.subtracts.history.map((h) => h.result).join() === 'failed,failed', JSON.stringify(rg.cases));
  const rg2 = regression({ id: 'now', name: 'w', started: now, cases: { adds: 'failed' } }, [ent('e1', 'w', 1000, { adds: 'passed' })]);
  check('a case that passed last time and fails now is a new failure, listed first', rg2.cases[0].class === 'new-failure' && rg2.counts['new-failure'] === 1);
  check('with no earlier run of the workflow it compares with any earlier run, and with none it says every case is new',
    regression({ id: 'n', name: 'zz', started: now, cases: { adds: 'passed' } }, entries).basis === 'any earlier run' && regression({ id: 'n', name: 'zz', started: now - 1e9, cases: { adds: 'passed' } }, entries).basis === 'none');

  const A = { ...ent('a', 'w', 5000, { t1: 'passed', t2: 'failed' }), tokens: 100, tokensKind: 'total', toolCalls: 10, agents: 2, deep: true, outcomes: { errors: 1 }, files: [{ p: '/w/a.js' }, { p: '/w/b.js' }], commits: [{ hash: 'abc', subject: 's' }] };
  const B = { ...ent('b', 'w', 1000, { t1: 'passed', t2: 'passed', t3: 'passed' }), tokens: 80, tokensKind: 'output', toolCalls: 12, agents: 2, deep: true, outcomes: { errors: 0 }, files: [{ p: '/w/b.js' }, { p: '/w/c.js' }], commits: [] };
  const cmp = compare(A, B);
  const rowOf = (k) => cmp.rows.find((r) => r.key === k);
  check('compare marks total against output tokens as not comparable, and says why', rowOf('tokens').comparable === false && /total tokens against output/.test(rowOf('tokens').note));
  check('compare marks what changed and what did not', rowOf('toolCalls').changed === true && rowOf('agents').changed === false && rowOf('errors').changed === true);
  check('compare lists the test cases whose result differs, and the files only one run touched',
    cmp.testsChanged === 1 && cmp.tests.find((t) => t.name === 't3').a === null && cmp.files.onlyA.join() === '/w/a.js' && cmp.files.onlyB.join() === '/w/c.js' && cmp.files.both.join() === '/w/b.js');
  const kindOf = (c, n) => c.tests.find((t) => t.name === n).kind;
  check('compare reads a case from the earlier run to the later, and a case one run lacks is not a different result',
    cmp.earlier === 'a' && kindOf(cmp, 't2') === 'recovery' && kindOf(cmp, 't3') === 'only-b' && cmp.tests.find((t) => t.name === 't3').changed === false && cmp.testsShared === 2 && cmp.testCounts.recovery === 1 && cmp.testCounts['only-b'] === 1 && cmp.testCounts.unchanged === 1);
  const flip = compare(B, A);
  check('swapping the two runs keeps the direction in time', flip.earlier === 'b' && kindOf(flip, 't2') === 'recovery' && kindOf(flip, 't3') === 'only-a');
  const kinds = compare(ent('k1', 'w', 2000, { t: 'error', u: 'passed', v: 'passed' }), ent('k2', 'w', 1000, { t: 'passed', u: 'skipped', v: 'failed' }));
  check('passed then failed is a regression, error then passed a recovery, passed then skipped another change',
    kindOf(kinds, 'v') === 'regression' && kindOf(kinds, 't') === 'recovery' && kindOf(kinds, 'u') === 'changed' && kinds.testsChanged === 3);
  const apart = compare(ent('x1', 'w', 2000, { p: 'passed' }), ent('x2', 'w', 1000, { q: 'failed' }));
  check('two runs with no case in common share none and change none', apart.testsShared === 0 && apart.testsChanged === 0 && apart.testCounts['only-a'] === 1 && apart.testCounts['only-b'] === 1);
  const rel = related({ ...A, branch: 'x' }, [{ ...B, branch: 'x' }, ent('c', 'other', 10, {}, { files: [] })]);
  check('related suggests runs with the same workflow and branch, each reason said', rel.length === 1 && rel[0].id === 'b' && rel[0].reasons.some((r) => /same workflow/.test(r)) && rel[0].reasons.some((r) => /same branch/.test(r)));
  const eb = entryFromBundle({ ...IB, run: { ...IB.run, name: 'w', status: 'completed', agents: IB.agents, phases: [], totals: { tokens: 5, tokensKind: 'output', toolCalls: 8 } } });
  check('a run the archive has not read in full is compared from a bundle read now', eb.deep === true && eb.tests.cases.adds.result === 'passed' && eb.files.some((f) => f.p === '/w/src/x.js'));

  const CB = bundleFrom([
    { id: 'p', label: 'painter', lines: [use(0, 'p1', 'Edit', { file_path: 'C:\\w\\src\\Shared.js' }), res(1, 'p1', 'ok'), use(30, 'p2', 'Edit', { file_path: 'C:\\w\\src\\Shared.js' }), res(31, 'p2', 'ok'), use(40, 'p3', 'Write', { file_path: 'C:\\w\\src\\only.js' }), res(41, 'p3', 'no', true), use(50, 'p4', 'Edit', { file_path: 'C:\\w\\later.js' }), res(51, 'p4', 'ok')] },
    { id: 'q', label: 'fixer', lines: [use(10, 'q1', 'Edit', { file_path: 'c:/w/src/shared.js' }), res(11, 'q1', 'ok'), use(100, 'q2', 'Edit', { file_path: 'C:\\w\\later.js' }), res(101, 'q2', 'ok'), use(5, 'q3', 'Read', { file_path: 'C:\\w\\src\\only.js' })] },
  ], { git: { branch: [{ hash: 'c0ffee1', subject: 'shared change', at: now, files: ['src/Shared.js'] }] } });
  const fm = fileMap(CB);
  const shared = fm.files.find((f) => /shared\.js$/i.test(f.path));
  const laterF = fm.files.find((f) => /later\.js$/i.test(f.path));
  check('a file two agents edited while the other\'s edits were under way is an overlapping collision',
    shared.collision === 'overlapping' && shared.editors === 2 && (process.platform !== 'win32' || fm.files.filter((f) => /shared\.js$/i.test(f.path)).length === 1), JSON.stringify(shared));
  check('a file two agents edited at separate times is a possible collision only', laterF.collision === 'possible' && fm.counts.collisions === 2 && fm.counts.overlapping === 1);
  check('a failed write counts as an edit that did not come back ok, and a read is counted apart', fm.files.find((f) => f.path.endsWith('only.js')).editsFailed === 1 && fm.files.find((f) => f.path.endsWith('only.js')).reads === 1);
  check('a commit on the branch is matched to the file it changed by the end of its path', shared.commits[0]?.hash === 'c0ffee1' && laterF.commits.length === 0);
  check('collisions come first, and the note says what cannot be seen', fm.files[0].collision && /shell command/.test(fm.note));
  const hs = history(CB, 'C:\\w\\src\\Shared.js');
  check('a file\'s history lists every event that named it, in time order', hs.map((e) => e.agent).join() === 'p,q,p' && hs[0].kind === 'edit');
}

/* ---------- profile and handoff (R09, R10) ---------- */

{
  const pf = profile({ ...IB, run: { ...IB.run, started: Date.parse(T(0)), ended: Date.parse(T(65)), phases: [{ title: 'Build', state: 'done', start: Date.parse(T(0)), end: Date.parse(T(51)), agents: ['ra'] }, { title: 'Review', state: 'done', start: Date.parse(T(45)), end: Date.parse(T(65)), agents: ['rb'] }] } });
  check('profile keeps wall clock and observed tool time apart', pf.wall === 65000 && pf.tool === 20000, `${pf.wall} ${pf.tool}`);
  check('it finds two agents working at once', pf.concurrency.peak === 2 && pf.concurrency.average > 1);
  check('it lists commands retried after failing, and test runs repeated before a pass',
    pf.rework.retries.some((r) => r.sig === 'ls missing' && r.times === 2 && r.failed === 2) && pf.rework.retries.some((r) => r.sig === 'npm test' && r.failed === 1) && pf.rework.reruns.length === 1 && pf.rework.reruns[0].failedRuns === 1, JSON.stringify(pf.rework));
  check('it orders the phases and says how long one waited for the one before', pf.phases.map((p) => p.title).join() === 'Build,Review' && pf.phases[1].waitBefore === 0 && pf.longest[0].ms === 5000);
  const gap = bundleFrom([{ id: 'g', label: 'g', lines: [{ type: 'assistant', timestamp: T(0), message: { content: [{ type: 'text', text: 'a' }] } }, { type: 'assistant', timestamp: T(200), message: { content: [{ type: 'text', text: 'b' }] } }] }]);
  const pg = profile({ ...gap, run: { ...gap.run, ended: Date.parse(T(200)), phases: [] } });
  check('a stretch of two minutes or more with no line from any agent is unobserved, not idle', pg.unobserved.total === 200000 && pg.notes.some((n) => /not idle|cause is not known/.test(n)));

  // Insights: the run as series, and the project's runs as trends.
  const ins = runInsights({ ...IB, run: { ...IB.run, phases: [] } }, [{ path: 'a.js', edits: 2, reads: 1 }, { path: 'b.js', edits: 0, reads: 5 }]);
  const timedEvents = IB.agents.reduce((s, a) => s + a.events.filter((e) => e.t).length, 0);
  const counted = ins.activity.buckets.reduce((s, b) => s + KINDS.reduce((n, k) => n + b[k], 0), 0);
  check('insights: activity in whole-step buckets, at most 60, every timed event counted once', ins.activity.buckets.length <= 60 && ins.activity.from % ins.activity.step === 0 && counted === timedEvents, `${counted} of ${timedEvents}`);
  const timedCalls = IB.agents.reduce((s, a) => s + a.events.filter((e) => e.use && Number.isFinite(e.ms)).length, 0);
  check('insights: two agents at once at the peak, and each timed call in exactly one duration band', Math.max(...ins.concurrency.map((x) => x.n)) === 2 && ins.durations.reduce((s, d) => s + d.count, 0) === timedCalls && timedCalls > 0);
  check('insights: the files touched most come first, and the headline figures add up', ins.files[0].path === 'b.js' && ins.kpis.toolCalls === ins.agents.reduce((s, x) => s + x.ok + x.failed + x.open, 0) && ins.kpis.agents === IB.agents.length);
  check('bucketFor keeps a run of any length within 60 whole-step columns', bucketFor(65000) === 5000 && bucketFor(7 * 3600000) === 600000 && bucketFor(40 * 3600000) <= 40 * 3600000 / 1 && 40 * 3600000 / bucketFor(40 * 3600000) <= 60);
  const tr = projectTrends([
    { id: 'b', title: 'B', started: 2000, last: 2600, tokens: 10, tokensKind: 'output', outcomes: {} },
    { id: 'a', title: 'A', started: 1000, ended: 5000, tokens: 20, tokensKind: 'total', outcomes: { toolsFailed: 1, testsPassed: 2, testsFailed: 0, errors: 3, commitsConfirmed: 1 } },
    { id: 'x', title: 'no start' },
  ]);
  check('projectTrends: runs oldest first, tokens kept to their kind, a run with no start left out', tr.runs.map((r) => r.id).join() === 'a,b' && tr.runs[0].wall === 4000 && tr.runs[1].wall === 600 && tr.runs[0].tokensKind === 'total' && tr.runs[1].tokensKind === 'output' && /not comparable/.test(tr.note));

  const CD = path.join(TMP, 'state', 'criteria');
  const c0 = loadCriteria(CD, 'my wf');
  check('with no criteria file, the starter set is used and said to be', c0.source === 'starter' && c0.criteria === STARTER && c0.path.endsWith('my_wf.json'));
  const w1 = writeStarter(CD, 'my wf');
  check('writeStarter writes the starter set once, for editing', w1.written === true && writeStarter(CD, 'my wf').written === false && loadCriteria(CD, 'my wf').source === 'file');
  write(path.join(CD, 'broken.json'), '{nope');
  check('a criteria file that cannot be read says so and falls back to the starter set', loadCriteria(CD, 'broken').source === 'invalid' && !!loadCriteria(CD, 'broken').error);
  const HB = { ...IB, run: { ...IB.run, name: 'w', status: 'completed', why: { label: 'saved run record', basis: 'observed' }, started: now - 9000, ended: now,
    phases: [{ title: 'Build', state: 'done', declared: true }, { title: 'Review', state: 'stopped', declared: true }],
    agents: [{ label: 'build', status: 'done', result: { findings: 2, severity: { high: 1, low: 1 } } }, { label: 'review', status: 'done', result: null }],
    outcomes: { tests: 3, testsPassed: 2, testsFailed: 1, commits: 1, commitsConfirmed: 0 } } };
  const extras = { incidents: incidents(HB), cases: casesOf(HB), files: fileMap(HB).files };
  const crit = [
    { id: 'p', type: 'phases-done', label: 'phases' }, { id: 't', type: 'tests-pass', label: 'tests' }, { id: 'f', type: 'no-unresolved-failures', label: 'failures' },
    { id: 'c', type: 'commits', min: 1, label: 'commit' }, { id: 'r', type: 'result-field', field: 'findings', severity: 'high', max: 0, label: 'review' },
    { id: 'e', type: 'file-edited', match: 'src/x.js', label: 'edited' }, { id: 'a', type: 'agent-done', label: 'review' }, { id: 'n', type: 'result-field', field: 'deferred', max: 0, label: 'deferred' },
  ];
  const ev = Object.fromEntries(evaluate(HB, crit, extras).map((x) => [x.id, x]));
  check('evaluate: an unfinished phase, an unresolved failure, no confirmed commit and a high finding are unsatisfied',
    ev.p.state === 'unsatisfied' && /Review \(stopped\)/.test(ev.p.evidence[0]) && ev.f.state === 'unsatisfied' && ev.c.state === 'unsatisfied' && ev.r.state === 'unsatisfied', JSON.stringify(ev));
  check('evaluate: passing cases, an edited file and a finished agent are satisfied', ev.t.state === 'satisfied' && ev.e.state === 'satisfied' && ev.a.state === 'satisfied');
  check('evaluate: a field no agent reported is not observed, never satisfied', ev.n.state === 'not-observed' && /No agent's result reported deferred/.test(ev.n.evidence[0]));
  check('evaluate: a list stays a list (text and items), so a name holding a separator is never split', typeof ev.f.evidence[0] === 'object' && /unresolved$/.test(ev.f.evidence[0].text) && Array.isArray(ev.f.evidence[0].items) && ev.f.evidence[0].items.length >= 2, JSON.stringify(ev.f.evidence));
  const md = report(HB, { source: 'starter', path: path.join(os.homedir(), 'x.json') }, Object.values(ev), extras, 'md');
  check('the Markdown report has the criteria table, house dates and no home folder', /^# Handoff: B/.test(md) && /\| Criterion \| State \| Evidence \|/.test(md) && /UNSATISFIED/.test(md) && /\d{2}\/\d{2}\/\d{4} \d{1,2}:\d{2} (AM|PM)/.test(md) && !md.includes(os.homedir()) && /starter set is shown, not adopted/.test(md));
  const js = report(HB, { source: 'file', path: 'c' }, Object.values(ev), extras, 'json');
  check('the JSON report carries the results, the unresolved failures and its own note', js.criteria.results.length === 8 && js.unresolved.length >= 2 && /approves/.test(js.note));
}

/* ---------- watchpoints (R07) ---------- */

{
  const NFILE = path.join(TMP, 'state', 'notices.json');
  const cw = createCollector({ root: ROOT });
  const w = createWatch({ collector: cw, file: NFILE });
  const first = await w.tick();
  check('the first look raises no notice about what already happened', first.length === 0 && w.all().length === 0);
  check('attention says which projects have a run going', w.attention()[SLUG]?.running === 1 && w.attention()[MANY]?.running === 0, JSON.stringify(w.attention()));
  fs.appendFileSync(BUILD, line({ type: 'assistant', timestamp: iso(Date.now()), message: { content: [{ type: 'tool_use', id: 'w1', name: 'Bash', input: { command: 'node build.mjs' } }] } }));
  fs.appendFileSync(BUILD, line({ type: 'user', timestamp: iso(Date.now() + 1), message: { content: [{ type: 'tool_result', tool_use_id: 'w1', is_error: true, content: 'build broke' }] } }));
  fs.appendFileSync(BUILD, line({ type: 'assistant', timestamp: iso(Date.now() + 2), message: { content: [{ type: 'tool_use', id: 'w2', name: 'Bash', input: { command: 'node test_build.mjs' } }] } }));
  fs.appendFileSync(BUILD, line({ type: 'user', timestamp: iso(Date.now() + 3), message: { content: [{ type: 'tool_result', tool_use_id: 'w2', content: '  ok   a\n FAIL  b\n\n1 passed, 1 failed' }] } }));
  const second = await w.tick();
  const err = second.find((n) => n.kind === 'error');
  const tf = second.find((n) => n.kind === 'test-failed');
  check('a new error raises a notice that names its run, agent and the call', err && err.run === 'wf_fixture-001' && err.agent === 'bbb2' && /build broke/.test(err.text) && err.event && err.basis === 'observed', JSON.stringify(second));
  check('a test run that reports failures raises its own notice', tf && /1 failed, 1 passed/.test(tf.text));
  check('nothing is raised twice', (await w.tick()).length === 0);
  write(path.join(PROJ, SESSION, 'workflows', 'wf_fixture-001.json'), JSON.stringify({ runId: 'wf_fixture-001', workflowName: 'fixture-wf', status: 'completed', startTime: now - 600000, durationMs: 590000, totalTokens: 1, totalToolCalls: 1, phases: [] }));
  const fin = await w.tick();
  check('a run that finishes raises a notice that says how it is known', fin.length === 1 && fin[0].kind === 'run-finished' && fin[0].evidence === 'saved run record', JSON.stringify(fin));
  fs.rmSync(path.join(PROJ, SESSION, 'workflows', 'wf_fixture-001.json'));
  w.flush();
  const w2 = createWatch({ collector: cw, file: NFILE });
  check('notices are kept in the state folder across a restart', w2.all().length === 3 && fs.existsSync(NFILE));
  let clock = Date.now();
  const quiet = createWatch({ collector: cw, now: () => clock, rules: { quietMinutes: 10 } });
  check('a quiet agent is not noticed on the first look', (await quiet.tick()).length === 0);
  clock += 20 * 60000;
  const q = await quiet.tick();
  check('an agent quiet past the threshold is noticed, said to be inferred', q.length === 1 && q[0].kind === 'quiet' && q[0].agent === 'bbb2' && q[0].basis === 'inferred' && /20 minutes/.test(q[0].text), JSON.stringify(q));
  clock += 5 * 60000;
  check('the same quiet spell is noticed once', (await quiet.tick()).length === 0);
  let clock2 = Date.now();
  const off = createWatch({ collector: cw, now: () => clock2, rules: { quiet: false } });
  await off.tick();
  clock2 += 60 * 60000;
  check('with the quiet rule off, nothing is noticed however long the quiet', (await off.tick()).length === 0);
  cw.close();
}

/* ---------- the server ---------- */

function get(port, p, { method = 'GET', headers = {} } = {}) {
  return new Promise((resolve) => {
    const req = http.request({ host: '127.0.0.1', port, path: p, method, headers }, (res) => {
      let body = '';
      res.on('data', (d) => { body += d; });
      res.on('end', () => resolve({ status: res.statusCode, type: res.headers['content-type'], body }));
    });
    req.on('error', () => resolve({ status: 0, body: '' }));
    req.end();
  });
}

let stopped = false;
const srv = await startServer({ port: 0, root: ROOT, token: 'tok-123', version: VERSION, onStop: () => { stopped = true; }, stateDir: path.join(TMP, 'state-srv'), indexDelayMs: 0 });
const P = srv.port;
const page = await get(P, '/');
check('the page is served as HTML with its policy', page.status === 200 && /text\/html/.test(page.type) && page.body.includes('Content-Security-Policy') && page.body.includes('app.js'));
check('its scripts, stylesheet and icon are served', (await get(P, '/app.js')).status === 200 && (await get(P, '/core.js')).status === 200 && (await get(P, '/archive.js')).status === 200 && (await get(P, '/app.css')).status === 200 && (await get(P, '/favicon.svg')).status === 200);
check('a path outside the allow list is not found', (await get(P, '/lib/collect.mjs')).status === 404 && (await get(P, '/../agent-watch.mjs')).status === 404 && (await get(P, '/app.js/../../lib/server.mjs')).status === 404);
{
  // The tab icon by size: each icon the page links answers with the type its link names and
  // holds the sizes it declares, so the browser takes the drawing made for the size it wants.
  const html = fs.readFileSync(path.join(HERE, 'web', 'index.html'), 'utf8');
  const attr = (tag, name) => (new RegExp(`\\s${name}="([^"]*)"`).exec(tag) || [])[1];
  const icons = [...html.matchAll(/<link rel="icon"[^>]*>/g)].map(([t]) => ({ href: attr(t, 'href'), file: attr(t, 'href').split('?')[0], sizes: attr(t, 'sizes'), type: attr(t, 'type') }));
  const answers = await Promise.all(icons.map((i) => get(P, `/${i.href}`)));
  check('every icon the page links answers 200 with the type its link names', icons.length === 5 && answers.every((a, n) => a.status === 200 && a.type === icons[n].type), icons.map((i, n) => `${i.href} ${answers[n].status} ${answers[n].type}`).join(', '));
  const held = (file) => {
    const b = fs.readFileSync(path.join(HERE, 'web', file));
    if (file.endsWith('.png')) return [`${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`];
    return Array.from({ length: b.readUInt16LE(4) }, (_, n) => `${b[6 + 16 * n] || 256}x${b[7 + 16 * n] || 256}`);
  };
  check('each icon holds exactly the sizes its link declares, and none claims "any"', icons.every((i) => i.sizes && held(i.file).join(' ') === i.sizes) && !/<link rel="icon"[^>]*(sizes="any"|\.svg)/.test(html), icons.map((i) => `${i.href}: ${held(i.file).join(' ')}`).join('; '));
  const stampOf = (file) => crypto.createHash('sha256').update(fs.readFileSync(path.join(HERE, 'web', file))).digest('hex').slice(0, 8);
  check('each icon\'s address carries the stamp of its file, so a redrawn icon is fetched again', icons.every((i) => i.href === `${i.file}?v=${stampOf(i.file)}`), icons.map((i) => i.href).join(', '));
  const ico = fs.readFileSync(path.join(HERE, 'web', 'favicon.ico'));
  const entry = (n) => { const e = 6 + 16 * n; return ico.subarray(ico.readUInt32LE(e + 12), ico.readUInt32LE(e + 12) + ico.readUInt32LE(e + 8)); };
  const same = [[0, 16], [1, 24], [2, 32], [3, 48], [6, 256]].every(([n, s]) => entry(n).equals(fs.readFileSync(path.join(HERE, 'web', `favicon-${s}.png`))));
  check('the .ico\'s 16, 24, 32, 48 and 256 are the PNG files byte for byte', same);
}
{
  const wf = webFiles();
  check('the file list is made from web/ once, of page files only', wf['/app.js'] && wf['/'] && !Object.keys(wf).some((k) => /\.mjs$|\.md$|\.\./.test(k)) && Object.values(wf).every(([f]) => f.startsWith(path.join(HERE, 'web'))));
}
await srv.archive.refresh(SLUG);
const ar = JSON.parse((await get(P, `/api/archive?project=${SLUG}&limit=2`)).body);
check('/api/archive pages the archive with its status', ar.total === 3 && ar.rows.length === 2 && ar.status.indexed === 3 && ar.status.persisted === true, JSON.stringify(ar.status));
const se = JSON.parse((await get(P, `/api/search?project=${SLUG}&q=${encodeURIComponent('cmd:ls')}`)).body);
check('/api/search answers the runs that match, with the matched lines', se.total >= 0 && Array.isArray(se.rows) && se.q === 'cmd:ls');
check('a run id that is not of the wf_ form is refused before anything is read', (await get(P, `/api/state?project=${SLUG}&run=..%2F..%2Fx`)).status === 400);
check('/api/state carries the archive\'s status', JSON.parse((await get(P, `/api/state?project=${SLUG}`)).body).archive?.indexed === 3);
{
  const inc = JSON.parse((await get(P, `/api/incidents?project=${SLUG}&run=wf_fixture-001`)).body);
  const ls = inc.incidents.find((i) => i.cmd === 'ls');
  check('/api/incidents lists the run\'s failures with counts', inc.run.id === 'wf_fixture-001' && ls?.type === 'tool-error' && inc.counts.total >= 1 && inc.counts.unresolved >= 1, JSON.stringify(inc.counts));
  const dv = await get(P, `/api/investigate?project=${SLUG}&run=wf_fixture-001&event=${encodeURIComponent(ls.id)}`);
  check('/api/investigate opens one incident in full', dv.status === 200 && JSON.parse(dv.body).failing.out.includes('No such file'));
  check('/api/investigate refuses an id of the wrong form and finds no unknown one', (await get(P, `/api/investigate?project=${SLUG}&run=wf_fixture-001&event=..%2Fx`)).status === 400 && (await get(P, `/api/investigate?project=${SLUG}&run=wf_fixture-001&event=aaa1%23999`)).status === 404);
  check('/api/incidents without a run takes the project\'s current run', JSON.parse((await get(P, `/api/incidents?project=${SLUG}`)).body).run.id === 'wf_fixture-001');
  const tlr = JSON.parse((await get(P, `/api/timeline?project=${SLUG}&run=wf_fixture-001&kinds=error,test&limit=50`)).body);
  check('/api/timeline gives the lanes and the events of the kinds asked for', tlr.lanes.length === 2 && tlr.events.length > 0 && tlr.events.every((e) => e.kind === 'error' || e.kind === 'test'), JSON.stringify({ lanes: tlr.lanes?.length, kinds: [...new Set(tlr.events?.map((e) => e.kind))] }));
  await srv.watchTick();
  const nt = JSON.parse((await get(P, '/api/notices')).body);
  check('/api/notices answers while the service watches', nt.watching === true && Array.isArray(nt.notices) && nt.rules.quietMinutes === 10 && typeof nt.attention === 'object');
  const st2 = JSON.parse((await get(P, `/api/state?project=${SLUG}`)).body);
  check('/api/state carries the projects\' attention', st2.watching === true && st2.attention?.[SLUG]?.running === 1);
  const ts = JSON.parse((await get(P, `/api/tests?project=${SLUG}&run=wf_fixture-001`)).body);
  check('/api/tests classifies the run\'s cases against earlier runs', ts.run.id === 'wf_fixture-001' && Array.isArray(ts.cases) && ts.cases.some((x) => x.name === 'b' && x.result === 'failed') && typeof ts.basis === 'string', JSON.stringify(ts.cases?.map((x) => `${x.name}:${x.class}`)));
  const cm = await get(P, `/api/compare?project=${SLUG}&a=wf_fixture-000&b=wf_fixture-002`);
  check('/api/compare lays two runs side by side', cm.status === 200 && JSON.parse(cm.body).rows.some((r) => r.key === 'status'));
  check('/api/compare refuses ids of the wrong form', (await get(P, `/api/compare?project=${SLUG}&a=wf_fixture-000&b=..%2Fx`)).status === 400);
  const rl2 = JSON.parse((await get(P, `/api/related?project=${SLUG}&run=wf_fixture-001`)).body);
  check('/api/related lists related runs with a note that each is inferred', Array.isArray(rl2.related) && /inferred/.test(rl2.note));
  const fl = JSON.parse((await get(P, `/api/files?project=${SLUG}&run=wf_fixture-001`)).body);
  check('/api/files maps the files the run touched', fl.files.some((f) => f.path.endsWith('d.js')) && typeof fl.counts.collisions === 'number');
  const fh = JSON.parse((await get(P, `/api/file?project=${SLUG}&run=wf_fixture-001&path=${encodeURIComponent('C:/a/b/c/d.js')}`)).body);
  check('/api/file gives a file\'s history, and refuses a path with control characters', fh.events.length === 1 && (await get(P, `/api/file?project=${SLUG}&run=wf_fixture-001&path=%01x`)).status === 400);
  const pr2 = JSON.parse((await get(P, `/api/profile?project=${SLUG}&run=wf_fixture-001`)).body);
  const ins2 = JSON.parse((await get(P, `/api/insights?project=${SLUG}&run=wf_fixture-001`)).body);
  check('/api/insights gives the run as series and the project as trends', ins2.run?.run.id === 'wf_fixture-001' && Array.isArray(ins2.run.durations) && Array.isArray(ins2.project?.runs));
  check('/api/profile gives the run\'s time and rework', pr2.run.id === 'wf_fixture-001' && typeof pr2.wall === 'number' && Array.isArray(pr2.rework.retries) && pr2.notes.length === 4);
  const ho = JSON.parse((await get(P, `/api/handoff?project=${SLUG}&run=wf_fixture-001`)).body);
  check('/api/handoff gives each criterion\'s state and a preview of the report', ho.criteria.source === 'starter' && ho.results.length === STARTER.length && /^# Handoff/.test(ho.preview));
  const hmd = await new Promise((resolve) => {
    const req = http.request({ host: '127.0.0.1', port: P, path: `/api/handoff?project=${SLUG}&run=wf_fixture-001&format=md` }, (res) => {
      let body = '';
      res.on('data', (d) => { body += d; });
      res.on('end', () => resolve({ status: res.statusCode, type: res.headers['content-type'], disp: res.headers['content-disposition'], body }));
    });
    req.end();
  });
  check('/api/handoff with format=md downloads the report as a dated Markdown file', hmd.status === 200 && /text\/markdown/.test(hmd.type) && /attachment; filename="handoff-wf_fixture-001-\d{4}-\d{2}-\d{2}\.md"/.test(hmd.disp) && hmd.body.startsWith('# Handoff'));
}
const h = JSON.parse((await get(P, '/api/health')).body);
check('/api/health says the version and the process', h.ok === true && h.version === VERSION && h.pid === process.pid);
const st = JSON.parse((await get(P, `/api/state?project=${SLUG}`)).body);
check('/api/state answers the project\'s state', st.current === 'wf_fixture-001' && st.project.slug === SLUG && st.version === VERSION);
check('/api/state with a slug that names nothing falls back to the newest project', JSON.parse((await get(P, '/api/state?project=..%2F..%2Fwindows')).body).project.slug === SLUG);
check('a request for another host is refused (DNS rebinding)', (await get(P, '/api/state', { headers: { Host: `evil.example:${P}` } })).status === 403);
check('anything but GET is refused', (await get(P, '/api/state', { method: 'POST' })).status === 405 && (await get(P, '/', { method: 'DELETE' })).status === 405);
check('/api/stop refuses a wrong or missing token', (await get(P, '/api/stop', { method: 'POST', headers: { 'X-Agent-Watch-Token': 'nope' } })).status === 403 && (await get(P, '/api/stop', { method: 'POST' })).status === 403);
const stop = await get(P, '/api/stop', { method: 'POST', headers: { 'X-Agent-Watch-Token': 'tok-123' } });
await new Promise((r) => setTimeout(r, 300));
check('/api/stop with the token closes the server', stop.status === 200 && stopped && (await get(P, '/api/health')).status === 0);

/* ---------- other environments: hosts and listening ports ---------- */

check('hostName reads a Host header\'s name without its port, and refuses what is no host name',
  hostName('Preview.Example.COM:443') === 'preview.example.com' && hostName('[::1]:4300') === '::1' && hostName('localhost') === 'localhost' && hostName('a b') === null && hostName('x:y:z') === null && hostName('') === null);
{
  const seen = [];
  const hs = await startServer({ port: 0, root: ROOT, version: VERSION, stateDir: path.join(TMP, 'state-hosts'), indexDelayMs: 0, watch: false, allowHosts: ['preview.example'], onRefused: (n) => seen.push(n) });
  const at = (Host) => get(hs.port, '/api/health', { headers: { Host } });
  check('a name given with allowHosts is answered on any port and in any case, beside localhost',
    (await at('preview.example')).status === 200 && (await at('PREVIEW.example:443')).status === 200 && (await at(`localhost:${hs.port}`)).status === 200);
  const other = await at('other.example:8080');
  check('a name not allowed is refused with the flag that answers it, and is noted once',
    other.status === 403 && other.body.includes('Wrong host: other.example.') && other.body.includes('--allow-host other.example') && (await at('other.example')).status === 403 && seen.join() === 'other.example');
  const junk = await at('no host!');
  check('a Host that is no host name is refused without being repeated back or noted', junk.status === 403 && junk.body === 'Wrong host.' && seen.length === 1);
  await hs.close();
}
{
  const ns = [
    '  TCP    0.0.0.0:135            0.0.0.0:0              LISTENING       1172',
    '  TCP    127.0.0.1:5390         0.0.0.0:0              LISTENING       4242',
    '  TCP    0.0.0.0:5391           0.0.0.0:0              LISTENING       4243',
    '  TCP    192.168.1.9:5392       0.0.0.0:0              LISTENING       9',
    '  TCP    127.0.0.1:5390         127.0.0.1:61000        ESTABLISHED     4242',
  ].join('\r\n');
  check('netstat gives the ports in range on loopback or every address, with their processes',
    JSON.stringify(listeningPorts(ns, 5390, 5392)) === JSON.stringify([{ port: 5390, pid: 4242 }, { port: 5391, pid: 4243 }]));
  const ssOut = [
    'LISTEN 0      511        127.0.0.1:5390      0.0.0.0:*    users:(("node",pid=4242,fd=21))',
    'LISTEN 0      4096         0.0.0.0:5391      0.0.0.0:*',
    'LISTEN 0      511            [::1]:5392         [::]:*    users:(("vite",pid=77,fd=3))',
    'LISTEN 0      511         10.0.0.4:5393      0.0.0.0:*    users:(("x",pid=1,fd=3))',
  ].join('\n');
  check('ss gives them on Linux, with a process only where ss could see one',
    JSON.stringify(listeningPorts(ssOut, 5390, 5393)) === JSON.stringify([{ port: 5390, pid: 4242 }, { port: 5391, pid: null }, { port: 5392, pid: 77 }]));
  const asked = [];
  const lc = createCollector({ root: ROOT, platform: 'linux', execFn: async (cmd, args) => { asked.push([cmd, ...args].join(' ')); return ssOut; } });
  const ls = await lc.state(SLUG);
  check('on Linux the Live state asks ss for the run\'s ports and says so', asked.includes('ss -Hltnp') && ls.ports.map((p) => p.port).join() === '5390,5391' && ls.portsWhy.method === 'ss');
  lc.close();
  const none = [];
  const dc = createCollector({ root: ROOT, platform: 'darwin', execFn: async (cmd) => { none.push(cmd); return ''; } });
  const ds = await dc.state(SLUG);
  check('a platform with no port listing asks nothing and says the ports are unavailable', none.length === 0 && ds.ports.length === 0 && ds.portsWhy.completeness === 'unavailable');
  dc.close();
  const proc4 = [
    '  sl  local_address rem_address   st tx_queue rx_queue tr tm->when retrnsmt   uid  timeout inode',
    '   0: 0100007F:150E 00000000:0000 0A 00000000:00000000 00:00000000 00000000     0        0 12345 1 0000000000000000 100 0 0 10 0',
    '   1: 00000000:150F 00000000:0000 0A 00000000:00000000 00:00000000 00000000     0        0 12346 1 0000000000000000 100 0 0 10 0',
    '   2: 0400000A:1511 00000000:0000 0A 00000000:00000000 00:00000000 00000000     0        0 12347 1 0000000000000000 100 0 0 10 0',
    '   3: 0100007F:150E 0100007F:D431 01 00000000:00000000 00:00000000 00000000     0        0 12348 1 0000000000000000 20 4 30 10 -1',
  ].join('\n');
  const proc6 = '   0: 00000000000000000000000001000000:1510 00000000000000000000000000000000:0000 0A 00000000:00000000 00:00000000 00000000     0        0 22345 1 0000000000000000 100 0 0 10 0';
  check('/proc/net/tcp and tcp6 give the ports in range listening on loopback or every address',
    JSON.stringify(procListening(`${proc4}\n${proc6}`, 5390, 5393)) === JSON.stringify([{ port: 5390, pid: null }, { port: 5391, pid: null }, { port: 5392, pid: null }]));
  const pc = createCollector({ root: ROOT, platform: 'linux', execFn: async () => '', readProc: (p) => (p.endsWith('tcp6') ? proc6 : proc4) });
  const ps = await pc.state(SLUG);
  check('on Linux without ss the Live state reads the kernel\'s table and says so', ps.ports.map((p) => p.port).join() === '5390,5391' && ps.portsWhy.method === 'proc-net', JSON.stringify(ps.ports));
  pc.close();
  check('a script run from a tests folder is a test run, behind flock and env too; reading one is not',
    kindOf('Bash', { command: 'flock /tmp/pp.lock env PYTHONPATH=. python tests/workspace.py' }) === 'test'
    && kindOf('Bash', { command: '/usr/bin/python3.12 -u /work/pp/tests/run_all.py' }) === 'test'
    && kindOf('Bash', { command: 'node tests/interact.mjs' }) === 'test'
    && kindOf('Bash', { command: 'cat tests/workspace.py' }) === 'tool'
    && kindOf('Bash', { command: 'python scripts/build.py' }) === 'tool'
    && kindOf('Bash', { command: 'python -m http.server --directory tests/' }) === 'tool');
}

/* ---------- the command line ---------- */

const cli = (...a) => spawnSync(process.execPath, [path.join(HERE, 'agent-watch.mjs'), ...a], { encoding: 'utf8', env: { ...process.env, AGENT_WATCH_STATE: path.join(TMP, 'state') } });
check('--version prints the version', cli('--version').stdout.trim() === VERSION);
// 1.18.5 raised package.json and the headers but left VERSION at 1.18.4, so --version and
// /api/health said 1.18.4: the code's version and the package's are one number.
check('the code\'s VERSION is package.json\'s version', VERSION === JSON.parse(fs.readFileSync(path.join(HERE, 'package.json'), 'utf8')).version, `${VERSION} in agent-watch.mjs`);
const help = cli('--help');
check('--help lists the commands and options', help.status === 0 && /serve/.test(help.stdout) && /--project/.test(help.stdout));
check('an unknown option exits 2 and says so', cli('serve', '--nope').status === 2 && /Unknown option/.test(cli('serve', '--nope').stderr));
check('a bad port exits 2', cli('serve', '--port', '99999').status === 2);
check('--allow-host refuses a wildcard or a name with spaces, exit 2', cli('serve', '--allow-host', '*').status === 2 && /no wildcard/.test(cli('serve', '--allow-host', '*').stderr) && cli('serve', '--allow-host', 'a b').status === 2);
const pr = cli('projects', '--root', ROOT);
check('projects lists the fixture project with its folder', pr.status === 0 && pr.stdout.includes('my-project') && pr.stdout.includes(CWD), pr.stdout);
check('status with nothing running says so', /not running/.test(cli('status').stdout));
check('stop with nothing running says so', cli('stop').status === 0 && /not running/.test(cli('stop').stdout));
check('a project given by its path resolves to its slug', resolveProject(ROOT, 'C:\\fixture\\work\\my-project') === SLUG && resolveProject(ROOT, SLUG) === SLUG);
let threw = false;
try {
  resolveProject(ROOT, 'C:\\nowhere');
} catch {
  threw = true;
}
check('a project that matches nothing is an error, not a guess', threw);
check('a project can be given by its folder\'s name too', resolveProject(ROOT, 'my-project') === SLUG);

{
  // A project's name (1.18.4): a path in Windows form is split as Windows splits it, on any machine;
  // any other path as this machine splits it, so on Linux a folder named release\candidate keeps it.
  const posix = process.platform !== 'win32';
  check('folderName: drive-letter and UNC paths name their last folder on any machine',
    folderName('C:\\fixture\\work\\live-app') === 'live-app' && folderName('C:/fixture/work/live-app/') === 'live-app' && folderName('\\\\server\\share\\proj') === 'proj' && folderName('D:\\a b\\c.d\\') === 'c.d' && folderName('C:\\') === 'C:\\');
  check('folderName: a POSIX folder whose name holds a backslash keeps it, as path.basename does here',
    folderName('/home/dev/release\\candidate') === (posix ? 'release\\candidate' : 'candidate') && folderName('//home/dev/release\\candidate') === (posix ? 'release\\candidate' : 'candidate') && folderName('/home/dev/app/') === 'app' && folderName('/') === '/',
    folderName('/home/dev/release\\candidate'));
  const BR = path.join(TMP, 'backslash-projects');
  const BCWD = '/home/dev/release\\candidate';
  const BSLUG = BCWD.replace(/[^A-Za-z0-9]/g, '-');
  write(path.join(BR, BSLUG, 'sess-b.jsonl'), line({ type: 'user', cwd: BCWD, sessionId: 'sess-b', timestamp: iso(now), message: { role: 'user', content: 'hello' } }));
  const named = listAllProjects(BR).find((p) => p.slug === BSLUG);
  check('a project in a POSIX folder whose name holds a backslash is listed, and found by --project, under that name',
    named?.name === (posix ? 'release\\candidate' : 'candidate') && resolveProject(BR, named?.name || '?') === BSLUG && resolveProject(BR, BCWD) === BSLUG, JSON.stringify(named));
}
{
  const ix = cli('index', '--root', ROOT, '--project', 'my-project');
  check('index builds the archive and says where it is kept', ix.status === 0 && /3 runs indexed/.test(ix.stdout) && ix.stdout.includes(path.join(TMP, 'state', 'archive')), ix.stdout + ix.stderr);
  const rl = cli('runs', '--root', ROOT, '--project', 'my-project', '--status', 'completed');
  check('runs lists the archive, filtered by status', rl.status === 0 && /1 runs completed/.test(rl.stdout) && rl.stdout.includes('wf_fixture-000') && !rl.stdout.includes('wf_fixture-002'), rl.stdout);
  const sr = cli('search', 'design', '--root', ROOT, '--project', 'my-project');
  check('search lists the runs that match with the lines that matched', sr.status === 0 && /match "design"/.test(sr.stdout), sr.stdout + sr.stderr);
  check('search with no words exits 1 and says what it needs', cli('search', '--root', ROOT).status === 1);
  check('a bad --status exits 2', cli('runs', '--status', 'DROP TABLE').status === 2);
  const nc = cli('notices');
  check('notices with no service running reads the notices kept from the last run', nc.status === 0 && /3 notices from the notices kept/.test(nc.stdout) && /build broke/.test(nc.stdout), nc.stdout + nc.stderr);
  check('a bad --quiet-alert exits 2', cli('serve', '--quiet-alert', '-5').status === 2 && cli('serve', '--quiet-alert', 'x').status === 2);
  const hd = cli('handoff', '--root', ROOT, '--project', 'my-project', '--run', 'wf_fixture-000');
  check('handoff prints the report for a run', hd.status === 0 && /^# Handoff: Earlier piece/.test(hd.stdout), hd.stdout.slice(0, 200) + hd.stderr);
  const outFile = path.join(TMP, 'handoff.json');
  const hj = cli('handoff', '--root', ROOT, '--project', 'my-project', '--run', 'wf_fixture-000', '--format', 'json', '--out', outFile);
  check('handoff --format json --out writes the report to a file and says so', hj.status === 0 && /written to/.test(hj.stdout) && JSON.parse(fs.readFileSync(outFile, 'utf8')).run.id === 'wf_fixture-000');
  const cr = cli('criteria', '--root', ROOT, '--project', 'my-project', '--workflow', 'fixture-wf');
  check('criteria writes the starter set into the state folder, once', cr.status === 0 && /Wrote the starter criteria/.test(cr.stdout) && fs.existsSync(path.join(TMP, 'state', 'criteria', 'fixture-wf.json')) && /criteria are in/.test(cli('criteria', '--root', ROOT, '--workflow', 'fixture-wf').stdout));
  check('a bad --run or --format exits 2', cli('handoff', '--run', '../x').status === 2 && cli('handoff', '--format', 'pdf').status === 2);
}

/* ---------- the page scripts ---------- */

for (const f of fs.readdirSync(path.join(HERE, 'web')).filter((x) => x.endsWith('.js'))) {
  const src = fs.readFileSync(path.join(HERE, 'web', f), 'utf8');
  check(`${f} never writes HTML from data (no innerHTML, outerHTML or insertAdjacentHTML)`, !/innerHTML|outerHTML|insertAdjacentHTML|document\.write/.test(src));
  check(`${f} sets no style attribute the page's policy would refuse`, !/setAttribute\('style'|style:\s*`/.test(src));
}
{
  const html = fs.readFileSync(path.join(HERE, 'web', 'index.html'), 'utf8');
  check('the page has no inline script or style attribute its policy would refuse', !/<script(?![^>]*\bsrc=)[^>]*>/.test(html) && !/\sstyle="/.test(html) && /<script type="module" src="app.js">/.test(html));
  const ids = [...new Set([...fs.readdirSync(path.join(HERE, 'web')).filter((x) => x.endsWith('.js')).flatMap((f) => [...fs.readFileSync(path.join(HERE, 'web', f), 'utf8').matchAll(/\$\('([\w-]+)'\)/g)].map((m) => m[1]))])];
  const made = new Set(fs.readdirSync(path.join(HERE, 'web')).filter((x) => x.endsWith('.js')).flatMap((f) => [...fs.readFileSync(path.join(HERE, 'web', f), 'utf8').matchAll(/\bid: '([\w-]+)'/g)].map((m) => m[1])));
  const missing = ids.filter((id) => !html.includes(`id="${id}"`) && !made.has(id));
  check('every element the scripts look up by id is in the page', missing.length === 0, missing.join(', '));
  const css = fs.readFileSync(path.join(HERE, 'web', 'app.css'), 'utf8');
  check('a hidden view stays hidden though its layout sets display', /\[hidden\]\s*\{\s*display:\s*none\s*!important;?\s*\}/.test(css));
  // A state colour marks a line, ring, rule, glyph or word, never a wash: a translucent tint of it
  // over the dark theme's navy reads as mud, and over either theme falls short of 4.5:1.
  const sheets = ['app.css', 'reviews.css'].map((f) => [f, fs.readFileSync(path.join(HERE, 'web', f), 'utf8')]);
  const washes = sheets.flatMap(([f, src]) => src.split('\n').map((l, i) => [f, i + 1, l]).filter(([, , l]) => !l.trim().startsWith('/*') && (/--(ok|bad|warn|info|brand)-muted\b/.test(l) || /\bbackground(-color)?\s*:[^;]*(rgba?\(|hsla?\(|color-mix\()/.test(l))));
  check('no state colour is laid down as a tinted fill: no wash tokens, no translucent background', washes.length === 0, washes.map(([f, n]) => `${f}:${n}`).join(' '));
  const ruleOf = (sel) => (new RegExp(`(^|\\n)\\s*${sel.replace(/[.]/g, '\\.')} \\{([^}]*)\\}`).exec(css) || [])[2] || '';
  check('a session card\'s project and name give way before its state word does', /min-width: 0/.test(ruleOf('.sess-project')) && /flex: 0 1 auto/.test(ruleOf('.sess-project')) && /min-width: 0/.test(ruleOf('.sess-name')) && /flex: none/.test(ruleOf('.sess-state')) && /white-space: nowrap/.test(ruleOf('.sess-state')));
  check('Elsewhere\'s list may shrink below its widest line when it sits beside its heading', /\.else-list \{ flex: 1 1 320px; min-width: 0;/.test(css));
  // A chosen or pressed item raised on a neutral tile keeps its words in a text colour: on --bg-tag
  // and --bg-alt the state colours read 4.10 to 4.27:1 in Parchment, under the 4.5:1 small text needs.
  const chosen = sheets.flatMap(([f, src]) => [...src.matchAll(/([^{}]*(?::checked|\[aria-pressed="true"\]|\[aria-current="true"\]|\.is-current|\.is-now)[^{}]*)\{([^}]*)\}/g)]
    .filter((m) => /background:\s*var\(--bg-(tag|alt)\)/.test(m[2]) && /(^|;)\s*color:\s*var\(--(ok|bad|warn|info|brand)\)/.test(m[2])).map((m) => `${f}: ${m[1].trim()}`));
  check('a chosen or pressed item on a raised tile has its words in a text colour, its state colour on the ring or icon', chosen.length === 0, chosen.join(' | '));
  // One hue to a card: a card or row whose left edge wears a state colour is never framed in a
  // second hue when hovered or chosen. A gold ring round a green-edged session card read as a clash;
  // the chosen ring or bar is drawn in the edge's own colour (--tone) and a hover lifts it in grey.
  const rules = sheets.flatMap(([f, src]) => [...src.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^}]*)\}/g)].map((m) => ({ f, sel: m[1].trim(), body: m[2] })));
  const partsOf = (sel) => sel.split(/,(?![^(]*\))/).map((s) => (/\.([\w-]+)/.exec(s) || [])[1]).filter(Boolean);
  const edged = new Set(rules.filter((r) => (/::before/.test(r.sel) && /background:\s*var\(--(ok|bad|warn|info|tone)\)/.test(r.body)) || /border-left-color:\s*var\(--(ok|bad|warn|info|tone)\)/.test(r.body) || /inset 3px 0 0 var\(--(ok|bad|warn|info|tone)\)/.test(r.body)).flatMap((r) => partsOf(r.sel)));
  const framed = rules.filter((r) => /:hover|\[aria-pressed="true"\]|\[aria-current="true"\]|\.is-current|:checked/.test(r.sel)
    && /(border(-color)?|box-shadow)\s*:[^;]*var\(--brand\)/.test(r.body.replace(/var\(--tone, var\(--brand\)\)/g, 'var(--tone)'))
    && partsOf(r.sel).some((c) => edged.has(c)));
  check('a card or row with a state colour on its edge is never framed in gold when hovered or chosen (one hue to a card)',
    ['sess-card', 'lcard', 'dcard', 'rv-row', 'rv-item', 'is-collision', 'is-older'].every((c) => edged.has(c)) && framed.length === 0,
    framed.map((r) => `${r.f}: ${r.sel}`).join(' | ') || `edged: ${[...edged].join(', ')}`);
  const bodyOf = (f, sel) => rules.filter((r) => r.f === f && r.sel === sel).map((r) => r.body).join(';');
  check('a chosen session card, live card, review option and table row take their edge\'s colour, gold only where the edge is grey',
    /border-color: var\(--tone\)/.test(bodyOf('app.css', '.sess-card[aria-pressed="true"]')) && /--tone: var\(--brand\)/.test(bodyOf('app.css', '.sess-card'))
    && /border-color: var\(--tone\)/.test(bodyOf('app.css', '.lcard.is-current'))
    && /border-color: var\(--tone, var\(--brand\)\)/.test(bodyOf('reviews.css', '.rv-opt:has(input:checked)')) && /--tone: var\(--ok\)/.test(bodyOf('reviews.css', '.rv-item.is-answered'))
    && /inset 3px 0 0 var\(--tone\)/.test(bodyOf('app.css', 'tbody tr[aria-current="true"] > :first-child')) && /--tone: var\(--brand\)/.test(bodyOf('app.css', 'tbody tr')));
  const appSrc = fs.readFileSync(path.join(HERE, 'web', 'app.js'), 'utf8');
  const loose = fs.readdirSync(path.join(HERE, 'web')).filter((x) => x.endsWith('.js') && x !== 'core.js').flatMap((f) => (fs.readFileSync(path.join(HERE, 'web', f), 'utf8').match(/replaceChildren\((?!\)|\.\.\.|el\(|icon\()[^\n]{0,40}/g) || []).map((m) => `${f}: ${m}`));
  check('no element is filled with what may be null (it would print "null"); fill() leaves it out', loose.length === 0 && !!appSrc, loose.join(' | '));
  // The logo: the page inlines the master so it can colour and move the parts. The inline
  // copy is made from the master, never edited by hand, so the two must carry the same shapes.
  const pathsOf = (src) => [...src.matchAll(/<path\b[^>]*>/g)].map((m) => ({ cls: (/\sclass="([^"]+)"/.exec(m[0]) || [])[1] || '', d: (/\sd="([^"]+)"/.exec(m[0]) || [])[1] || '' }));
  const master = pathsOf(fs.readFileSync(path.join(HERE, 'web', 'assets', 'agent-watch-logo.svg'), 'utf8'));
  const inline = pathsOf((/<!-- logo:[\s\S]*?<!-- \/logo -->/.exec(html) || [''])[0]);
  check('the page\'s logo is the master logo, shape for shape and class for class', master.length > 0 && inline.length === master.length && inline.every((p, i) => p.d === master[i].d && p.cls === master[i].cls), `${inline.length} inline, ${master.length} in the master`);
  const figure = new Set(master.filter((p) => /aw-(suit|visor|rim|cuff|eye)\b/.test(p.cls)).map((p) => p.d));
  const fav = pathsOf(fs.readFileSync(path.join(HERE, 'web', 'favicon.svg'), 'utf8'));
  check('the favicon\'s figure is the master\'s figure', fav.length > 0 && fav.every((p) => figure.has(p.d)), `${fav.filter((p) => !figure.has(p.d)).length} of ${fav.length} favicon shapes are not in the master`);
  const roles = ['aw-suit', 'aw-visor', 'aw-rim', 'aw-cuff', 'aw-eye', 'aw-flow', 'aw-arrow'];
  const uncoloured = roles.filter((r) => !new RegExp(`\\.brand-logo \\.${r}\\b[^{]*\\{[^}]*\\bfill:`).test(css) && !new RegExp(`\\.brand-logo \\.[\\w-]+, \\.brand-logo \\.${r}\\b[^{]*\\{[^}]*\\bfill:`).test(css));
  check('the stylesheet colours every part of the logo', uncoloured.length === 0, uncoloured.join(', '));
  check('logo-sync --check finds the page\'s copy and the favicon made from the master', logoSync({ check: true }).stale.length === 0);
  // The masthead's contents sit in the cards' column: one width and one gutter for all three.
  const column = ['.top-inner', '.views-inner', '.page'].filter((s) => { const r = new RegExp(`(^|\\n)${s.replace('.', '\\.')} \\{[^}]*max-width: var\\(--page-max\\)[^}]*\\}`).exec(css); return r && /var\(--page-pad\)/.test(r[0]); });
  check('the header, the view tabs and the page share one column, so their edges line up', column.length === 3 && /\.masthead \{[^}]*position: sticky/.test(css) && !/\n\.views \{[^}]*sticky/.test(css), column.join(', '));
  // Colours live in the two theme blocks only, so a theme is one place to change.
  let inTheme = false;
  const literals = css.split('\n').filter((l) => {
    if (/^(:root|\[data-theme="sentinel"\]) \{/.test(l)) inTheme = true;
    else if (inTheme && l.startsWith('}')) { inTheme = false; return false; }
    return !inTheme && !l.trim().startsWith('/*') && /#[0-9A-Fa-f]{3,8}\b|rgba?\(/.test(l);
  });
  check('no colour is written outside the two theme blocks', literals.length === 0, literals.slice(0, 3).join(' | '));
  // The fallback for browsers that cannot style the list sits in its own exclusive block: written
  // unconditionally, appearance: none outranked the enhancement and stopped the masthead's list opening.
  const fallback = (/@supports not \(appearance: base-select\) \{([\s\S]*?)\n\}/.exec(css) || [])[1] || '';
  check('every dropdown opens in the page\'s own style, and its fallback is only for browsers that need it',
    /@supports \(appearance: base-select\)[\s\S]*::picker\(select\)/.test(css) && /appearance: none/.test(fallback) && css.split('appearance: none').length === fallback.split('appearance: none').length);
  check('a one-column view is one column: its rule outranks the Live grid that comes later', /\.page\.page-one \{[^}]*grid-template-columns: minmax\(0, 1fr\)/.test(css));
  check('Live is the service\'s state, first in the masthead\'s right-hand group, with the time of its last answer', /<div class="top-right">\s*<div class="meter service">\s*<span class="meter-label">Service<\/span>\s*<span class="pulse" id="pulse"[^>]*>[\s\S]*?id="pulse-text"[\s\S]*?id="pulse-time"/.test(html));
  check('the notices and theme buttons are a group of their own after the meters, kept on the top row when the masthead is two tiers', /<\/button>\s*<\/div>\s*<div class="top-actions">\s*<div class="bell-wrap">[\s\S]*?id="theme"/.test(html) && /\.top-inner\.is-wrapped \.top-actions \{ order: 1; margin-left: auto;/.test(css) && /\.top-inner\.is-wrapped \.top-right \{\s*order: 2; flex: 1 0 100%;/.test(css));
  check('the name stands over its line alone, the line fitted to the name\'s width with arrowheads between its words', /<div class="brand-text">\s*<h1>Agent Watch<\/h1>\s*<p class="brand-sub" id="brand-sub"><span>Claude<\/span><svg class="brand-arrow"[^>]*aria-hidden="true"[\s\S]*?<span>Code<\/span><svg class="brand-arrow"[^>]*aria-hidden="true"[\s\S]*?<span>workflows<\/span><\/p>/.test(html) && /function fitBrand\(\)/.test(appSrc) && /document\.fonts\?\.ready\.then\(fitBrand\)/.test(appSrc));
  const tiny = drawingOf('<svg viewBox="0 0 9 9"><title>x</title><g transform="t1"><path class="aw-suit aw-head" d="M0"/><g><path class="aw-arrow aw-f3" d="M1"/></g></g><metadata><g/></metadata></svg>');
  check('logo-sync keeps the master\'s groups, transforms and paint order', inlineOf(tiny) === '<svg class="brand-logo" viewBox="0 0 9 9" role="img" aria-labelledby="brand-logo-title"><title id="brand-logo-title">Agent Watch</title><g transform="t1"><path class="aw-suit aw-head" d="M0"/><g><path class="aw-arrow aw-f3" d="M1"/></g></g></svg>' && figureOf(tiny) === '<g transform="t1"><path fill="#C9A84C" d="M0"/></g>', inlineOf(tiny));
  let unnamed = '';
  const split = drawingOf('<svg viewBox="0 0 9 9"><g transform="t1"><path class="aw-suit aw-head" d="M0"/><path class="aw-suit" d="M6"/><path class="aw-cuff" d="M3"/><g transform="t2"><path class="aw-rim" d="M4"/><path class="aw-eye" d="M5"/></g></g></svg>');
  check('logo-sync keeps the head alone for the favicon, split across groups, runs sharing them', figureOf(split) === '<g transform="t1"><path fill="#C9A84C" d="M0"/></g><g transform="t1"><g transform="t2"><path fill="#F5F0E8" d="M4"/><path fill="#F5F0E8" d="M5"/></g></g>', figureOf(split));
  try { drawingOf('<svg viewBox="0 0 9 9"><path id="path9" d="M2"/></svg>'); } catch (err) { unnamed = err.message; }
  check('logo-sync refuses a shape no part class names, rather than guess', /path9/.test(unnamed), unnamed);
  let headless = '';
  try { figureOf(drawingOf('<svg viewBox="0 0 9 9"><path class="aw-suit" d="M0"/><path class="aw-visor" d="M1"/></svg>')); } catch (err) { headless = err.message; }
  check('logo-sync refuses a master with no head for the favicon', /aw-head/.test(headless), headless);
}

/* ---------- sessions: every Claude Code session on the machine ---------- */

{
  const SR = path.join(TMP, 'projects-sessions');
  const SREG = path.join(TMP, 'registry');
  const SCWD = 'C:\\fixture\\work\\live-app';
  const SSLUG = slugFor(SCWD);
  const SID = '0a1b2c3d-1111-4222-8333-944455556666';
  const OLD = '0a1b2c3d-2222-4222-8333-944455556666';
  const t0 = now - 10 * 60 * 1000;
  const at = (s) => iso(t0 + s * 1000);
  const said = (o) => line({ parentUuid: 'p', cwd: SCWD, gitBranch: 'feat/live', version: '9.9.9', ...o });
  write(path.join(SR, SSLUG, `${SID}.jsonl`), [
    line({ type: 'permission-mode', permissionMode: 'auto', sessionId: SID }),
    line({ type: 'ai-title', aiTitle: 'Live fixture work', sessionId: SID }),
    line({ type: 'api-request-blob', sessionId: SID, content: 'x'.repeat(2000) }),
    said({ type: 'user', timestamp: at(0), origin: { kind: 'human' }, message: { role: 'user', content: 'Please test and survey the code' } }),
    said({ type: 'assistant', timestamp: at(2), message: { model: 'claude-opus-5-5', usage: { output_tokens: 40 }, content: [{ type: 'thinking', thinking: '' }, { type: 'text', text: 'On it.' }, { type: 'tool_use', id: 'u1', name: 'Bash', input: { command: 'npm test', description: 'Run the suite' } }] } }),
    said({ type: 'user', timestamp: at(9), message: { content: [{ type: 'tool_result', tool_use_id: 'u1', content: '12 passed, 0 failed' }] } }),
    said({ type: 'assistant', timestamp: at(10), message: { content: [{ type: 'tool_use', id: 'u2', name: 'Bash', input: { command: 'npm run build', description: 'Build in the background', run_in_background: true } }] } }),
    said({ type: 'user', timestamp: at(11), message: { content: [{ type: 'tool_result', tool_use_id: 'u2', content: 'Command running in background with ID: bg1. Output is being written to: x.output' }] } }),
    said({ type: 'assistant', timestamp: at(12), message: { content: [{ type: 'tool_use', id: 'u3', name: 'Agent', input: { description: 'Survey the code', subagent_type: 'Explore', prompt: 'look' } }] } }),
    said({ type: 'user', timestamp: at(40), message: { content: [{ type: 'tool_result', tool_use_id: 'u3', content: 'Survey done.' }] } }),
    said({ type: 'assistant', timestamp: at(41), message: { content: [{ type: 'tool_use', id: 'u4', name: 'Grep', input: { pattern: 'background' } }] } }),
    said({ type: 'user', timestamp: at(42), message: { content: [{ type: 'tool_result', tool_use_id: 'u4', content: 'notes.md:3: the old log said Command was moved to the background (ID: bg9) once' }] } }),
    line({ type: 'queue-operation', operation: 'enqueue', timestamp: at(43), content: 'also check the docs', sessionId: SID }),
    said({ type: 'user', timestamp: at(50), origin: { kind: 'task-notification' }, message: { role: 'user', content: '<task-notification>\n<task-id>bg1</task-id>\n<status>completed</status>\n<summary>Build finished</summary>\n</task-notification>' } }),
    said({ type: 'system', subtype: 'turn_duration', timestamp: at(60), durationMs: 60000, messageCount: 14 }),
    line({ type: 'cost-state', sessionId: SID, totalCostUSD: 1.25, totalLinesAdded: 30, totalLinesRemoved: 4, totalAPIDuration: 20000, totalToolDuration: 9000, startTime: t0, modelUsage: { 'claude-opus-5-5': { inputTokens: 10, outputTokens: 900, cacheReadInputTokens: 5000, cacheCreationInputTokens: 700, costUSD: 1.25 } } }),
    said({ type: 'user', timestamp: at(70), origin: { kind: 'human' }, message: { role: 'user', content: 'Now read the readme' } }),
    said({ type: 'assistant', timestamp: at(72), message: { content: [{ type: 'tool_use', id: 'u5', name: 'Read', input: { file_path: 'C:\\fixture\\work\\live-app\\README.md' } }] } }),
  ].join(''));
  write(path.join(SR, SSLUG, SID, 'subagents', 'agent-ax1.meta.json'), JSON.stringify({ agentType: 'Explore', description: 'Survey the code', toolUseId: 'u3', finished: true, pickedEffortModel: 'claude-haiku-5-5' }));
  write(path.join(SR, SSLUG, SID, 'subagents', 'agent-ax1.jsonl'), [
    line({ type: 'assistant', timestamp: at(13), message: { content: [{ type: 'tool_use', id: 'g1', name: 'Grep', input: { pattern: 'TODO' } }] } }),
    line({ type: 'user', timestamp: at(14), message: { content: [{ type: 'tool_result', tool_use_id: 'g1', content: 'none' }] } }),
  ].join(''));
  write(path.join(SR, SSLUG, `${OLD}.jsonl`), said({ type: 'user', timestamp: iso(now - 3 * 3600 * 1000), origin: { kind: 'human' }, message: { role: 'user', content: 'An older question' } }));
  write(path.join(SREG, '4242.json'), JSON.stringify({ pid: 4242, sessionId: SID, cwd: SCWD, startedAt: t0 - 5000, kind: 'interactive', name: 'live-1', status: 'busy', statusUpdatedAt: now - 2000, version: '9.9.9' }));
  write(path.join(SREG, '777.json'), JSON.stringify({ pid: 777, sessionId: OLD, cwd: SCWD, status: 'idle', statusUpdatedAt: now - 3 * 3600 * 1000 }));
  write(path.join(SREG, 'notes.txt'), 'not a registry entry');
  const tasklist = async (cmd) => (cmd === 'tasklist' ? '"System","4","Services","0","1 K"\r\n"claude.exe","4242","Console","1","500 K"\r\n"notepad.exe","777","Console","1","9 K"\r\n' : '');

  check('a working directory becomes the folder name Claude Code gives it', slugFor('C:\\work\\Shop') === 'C--work-Shop' && slugFor('/home/me/my.app') === '-home-me-my-app');
  const reg = readRegistry(SREG);
  check('the registry is read one entry per process, skipping what is not one', reg.length === 2 && reg.find((r) => r.pid === 4242)?.status === 'busy' && reg.find((r) => r.pid === 4242)?.name === 'live-1');
  const alive = await alivePids([4242, 777, 5], { platform: 'win32', execFn: tasklist });
  check('on Windows a pid counts as open only while a Claude Code image holds it, not a reused one', alive.has(4242) && !alive.has(777) && !alive.has(5));
  const probed = await alivePids([1, 2, 3], { platform: 'linux', probe: (p) => { if (p === 2) throw Object.assign(new Error('x'), { code: 'EPERM' }); if (p === 3) throw Object.assign(new Error('x'), { code: 'ESRCH' }); } });
  check('elsewhere a signal-0 probe decides, and a process we may not signal is still running', probed.has(1) && probed.has(2) && !probed.has(3));
  check('a prompt the person typed is told apart from a command, a notification and meta lines',
    userKind({ type: 'user', origin: { kind: 'human' }, message: { content: 'hi' } })?.kind === 'prompt'
    && userKind({ type: 'user', message: { content: '<command-name>/mcp</command-name>\n<command-message>mcp</command-message>\n<command-args>list</command-args>' } })?.text === '/mcp list'
    && userKind({ type: 'user', message: { content: '<task-notification><task-id>a</task-id></task-notification>' } })?.kind === 'notify'
    && userKind({ type: 'user', isMeta: true, message: { content: 'x' } }) === null
    && userKind({ type: 'user', message: { content: '<local-command-stdout>ok</local-command-stdout>' } }) === null
    && userKind({ type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: 'z', content: 'r' }] } }) === null
    && userKind({ type: 'user', origin: { kind: 'hook' }, message: { content: 'from a hook' } })?.kind === 'system');
  const note = taskNote('<task-notification>\n<task-id>b7</task-id>\n<status>failed</status>\n<summary>It broke</summary>\n</task-notification>');
  check('a task notification gives its task, status and summary', note.id === 'b7' && note.status === 'failed' && note.summary === 'It broke');

  const st = freshSession(SID);
  const filt = sessionLineFilter(st);
  let n = 0;
  for (const l of fs.readFileSync(path.join(SR, SSLUG, `${SID}.jsonl`), 'utf8').split('\n')) {
    n++;
    if (l && filt(l)) ingestSessionLine(st, l, n);
  }
  check('a session holds its prompts, title, permission mode and model', st.prompts.length === 2 && st.title === 'Live fixture work' && st.permissionMode === 'auto' && st.model === 'claude-opus-5-5' && st.thinking === 1);
  check('a finished turn keeps its duration, its tool calls and the prompt that began it', st.turns.length === 1 && st.turns[0].ms === 60000 && st.turns[0].tools === 4 && /test and survey/.test(st.turns[0].prompt) && st.inTurn === true);
  check('a background command is launched by its result and finished by its notification', st.bg.get('bg1')?.status === 'completed' && st.bg.get('bg1')?.summary === 'Build finished' && st.bg.get('bg1')?.kind === 'shell');
  check('a launch message quoted inside some other output launches nothing', !st.bg.has('bg9'));
  check('starting a subagent is a spawn, and a message sent mid-turn is kept', st.events.some((e) => e.kind === 'spawn' && e.tool === 'Agent' && e.status === 'ok') && st.events.some((e) => e.kind === 'queue' && e.text === 'also check the docs'));
  check('the cost record is kept as Claude Code wrote it', st.cost?.usd === 1.25 && st.cost.linesAdded === 30 && st.cost.models['claude-opus-5-5'].output === 900);
  check('the agent rules still judge tool calls in a session: the suite\'s run passed', st.testsPassed === 1 && st.tools === 5 && st.pending.has('u5'));
  check('a peek at the end of a transcript finds its title and an open turn', (() => { const p = peek(path.join(SR, SSLUG, `${SID}.jsonl`)); return p.title === 'Live fixture work' && p.inTurn === true && p.gitBranch === 'feat/live'; })());

  const ss = createSessions({ root: SR, registryDir: SREG, platform: 'win32', execFn: tasklist });
  const sv = await ss.view({ scope: 'machine' });
  const live = sv.sessions.find((s) => s.id === SID);
  const old = sv.sessions.find((s) => s.id === OLD);
  check('an open session is listed first, working as its registry says, with its name and counts', sv.sessions[0]?.id === SID && live.open && live.state === 'working' && live.name === 'live-1' && live.subagents === 1 && live.why.method === 'session-registry');
  check('a session whose process is gone is closed, dated by what it wrote, not by its file time', old && !old.open && old.state === 'closed' && Math.abs(old.last - (now - 3 * 3600 * 1000)) < 2000);
  check('following picks the working session and reads it in full', sv.following === true && sv.focus === SID && sv.detail?.session.title === 'Live fixture work');
  check('the now line names the open tool call and what else is going', sv.detail.now.state === 'tool' && /^Running Read: /.test(sv.detail.now.text));
  const lane = sv.detail.lanes[0];
  check('a subagent is a lane: its label, type, model, finished state and tool calls', sv.detail.lanes.length === 1 && lane.label === 'Survey the code' && lane.type === 'Explore' && lane.status === 'done' && lane.stats.tools === 1 && lane.latest?.tool === 'Grep');
  check('the merged feed holds both lanes in order', sv.detail.feed.some((e) => e.lane === 'ax1') && sv.detail.feed.some((e) => e.lane === 'main') && sv.detail.feed.every((e, i, a) => !i || (a[i - 1].t || 0) <= (e.t || 0)));
  check('the open turn leads the list of turns', sv.detail.turns[0]?.open === true && sv.detail.turns[1]?.ms === 60000);
  check('everything on the machine is tagged with the session it came from', Array.isArray(sv.machine) && sv.machine.length > 0 && sv.machine.every((e) => e.session && e.sessionLabel) && sv.machine.every((e, i, a) => !i || (a[i - 1].t || 0) >= (e.t || 0)));
  const one = await ss.view({ session: SID, lane: 'ax1' });
  check('one lane can be asked for alone, and a session chosen is not following', one.following === false && one.detail.lane === 'ax1' && one.detail.feed.every((e) => e.lane === 'ax1'));
  const ranged = await ss.view({ session: SID, from: t0 + 69000, to: t0 + 80000 });
  check('a turn\'s range narrows the feed to it', ranged.detail.ranged && ranged.detail.feed.length > 0 && ranged.detail.feed.every((e) => e.t >= t0 + 69000 && e.t <= t0 + 80000));
  const shut = createSessions({ root: SR, registryDir: SREG, platform: 'win32', execFn: async () => '"System","4","Services","0","1 K"\r\n' });
  const sv2 = await shut.view({});
  check('with no process alive every session is closed, and the now line says so', sv2.sessions.every((s) => !s.open) && sv2.detail?.now.state === 'closed');
  check('--project takes a project that has sessions but no workflow run yet', resolveProject(SR, SCWD) === SSLUG && resolveProject(SR, 'live-app') === SSLUG);

  const ssrv = await startServer({ port: 0, root: SR, token: 'tok-s', version: VERSION, stateDir: path.join(TMP, 'state-sessions'), indexDelayMs: 0, watch: false, registryDir: SREG, sessionOpts: { platform: 'win32', execFn: tasklist } });
  const sres = await get(ssrv.port, `/api/sessions?session=${SID}&lane=main`);
  const sbody = JSON.parse(sres.body);
  check('/api/sessions answers with the sessions and the one asked for, its lane alone', sres.status === 200 && sbody.focus === SID && sbody.detail.lane === 'main' && sbody.detail.feed.every((e) => e.lane === 'main') && sbody.sessions.length === 2);
  const sbad = JSON.parse((await get(ssrv.port, '/api/sessions?session=../../etc&lane=<x>&scope=machine')).body);
  check('/api/sessions ignores a session id or lane of the wrong form, and follows instead', sbad.following === true && sbad.detail.lane === 'all' && Array.isArray(sbad.machine));
  const sstate = JSON.parse((await get(ssrv.port, `/api/state?project=${SSLUG}`)).body);
  check('a project with no workflow run is its own Live view, with no runs, not another project\'s', sstate.project?.slug === SSLUG && sstate.runs.length === 0 && sstate.projects.some((p) => p.slug === SSLUG));
  await ssrv.close();
  const html = fs.readFileSync(path.join(HERE, 'web', 'index.html'), 'utf8');
  const sjs = fs.readFileSync(path.join(HERE, 'web', 'sessions.js'), 'utf8');
  check('the page has a Sessions tab and view, and the app registers it', /data-view="sessions"/.test(html) && /id="view-sessions"/.test(html) && /sessions: createSessionsView\(ctx\)/.test(fs.readFileSync(path.join(HERE, 'web', 'app.js'), 'utf8')) && /panel: 'view-sessions'/.test(sjs));
}

/* ---------- sessions: a background command from before a restart ---------- */

{
  const RR = path.join(TMP, 'projects-restart');
  const RREG = path.join(TMP, 'registry-restart');
  const RCWD = 'C:\\fixture\\work\\restarted';
  const RID = '0a1b2c3d-3333-4222-8333-944455556666';
  const r0 = now - 20 * 60 * 1000;
  const at = (s) => iso(r0 + s * 1000);
  const said = (o) => line({ parentUuid: 'p', cwd: RCWD, ...o });
  const launch = (id, s, bg) => [
    said({ type: 'assistant', timestamp: at(s), message: { content: [{ type: 'tool_use', id, name: 'Bash', input: { command: 'npm run dev', description: `Serve ${bg}`, run_in_background: true } }] } }),
    said({ type: 'user', timestamp: at(s + 1), message: { content: [{ type: 'tool_result', tool_use_id: id, content: `Command running in background with ID: ${bg}. Output is being written to: x.output` }] } }),
  ];
  write(path.join(RR, slugFor(RCWD), `${RID}.jsonl`), [
    said({ type: 'user', timestamp: at(0), origin: { kind: 'human' }, message: { role: 'user', content: 'Start the server' } }),
    ...launch('r1', 10, 'bgold'),
    said({ type: 'system', subtype: 'turn_duration', timestamp: at(20), durationMs: 20000, messageCount: 4 }),
    said({ type: 'user', timestamp: at(600), origin: { kind: 'human' }, message: { role: 'user', content: 'Start it again' } }),
    ...launch('r2', 610, 'bgnew'),
    said({ type: 'system', subtype: 'turn_duration', timestamp: at(620), durationMs: 20000, messageCount: 4 }),
  ].join(''));
  write(path.join(RREG, '101.json'), JSON.stringify({ pid: 101, sessionId: RID, cwd: RCWD, startedAt: r0 + 300 * 1000, kind: 'interactive', status: 'idle', statusUpdatedAt: now - 1000 }));
  const rs = createSessions({ root: RR, registryDir: RREG, platform: 'linux', probe: () => true });
  const rv = await rs.view({ session: RID });
  const bgs = Object.fromEntries((rv.detail?.background || []).map((b) => [b.id, b.status]));
  check('a background command launched before the session\'s process started reads as stopped, a later one as running',
    bgs.bgold === 'stopped' && bgs.bgnew === 'running' && /1 background task running/.test(rv.detail?.now?.text || ''), JSON.stringify({ bgs, now: rv.detail?.now?.text }));

  // A process killed mid-turn, then continued: the transcript's last turn never closed, and its
  // last tool call never got a result. The new process says busy from r0 + 900 s.
  const KID = '0a1b2c3d-4444-4222-8333-944455556666';
  const KREG = path.join(TMP, 'registry-killed');
  write(path.join(RR, slugFor(RCWD), `${KID}.jsonl`), [
    said({ type: 'user', timestamp: at(0), origin: { kind: 'human' }, message: { role: 'user', content: 'Build it' } }),
    said({ type: 'assistant', timestamp: at(30), message: { content: [{ type: 'tool_use', id: 'k1', name: 'Bash', input: { command: 'npm run build' } }] } }),
  ].join(''));
  write(path.join(KREG, '202.json'), JSON.stringify({ pid: 202, sessionId: KID, cwd: RCWD, startedAt: r0 + 300 * 1000, kind: 'interactive', status: 'busy', statusUpdatedAt: r0 + 900 * 1000 }));
  const ks = createSessions({ root: RR, registryDir: KREG, platform: 'linux', probe: () => true });
  const kv = await ks.view({ session: KID });
  check('after a restart mid-turn the clock runs from when the new process said busy, and the cut-off call is not running',
    kv.detail?.now?.state === 'thinking' && kv.detail.now.since === r0 + 900 * 1000, JSON.stringify(kv.detail?.now));
  const ka = (await ks.activity({ since: now - 12 * 3600e3 })).sessions.find((s) => s.id === KID);
  check('the board times that turn the same way, with no action from before the restart',
    ka?.state === 'working' && ka.turnStart === r0 + 900 * 1000 && ka.action?.kind === 'think', JSON.stringify(ka && { turnStart: ka.turnStart, action: ka.action }));
  check('a turn start is kept when no process record says otherwise, or when it is after the process started',
    currentTurnStart(5000, {}) === 5000 && currentTurnStart(5000, { startedAt: 4000 }) === 5000 && currentTurnStart(3000, { started: 4000, statusAt: 4500 }) === 4500 && currentTurnStart(3000, { startedAt: 4000, statusAt: 3500 }) === 4000 && currentTurnStart(null, { startedAt: 4000 }) === null);
}

/* ---------- the focus board: a run's identity, the lanes, Elsewhere and Follow activity ---------- */

{
  const M = await import('./web/board-model.js');
  check('a run\'s identity is its distinct agent labels in order, a step run again counted once',
    M.identityLine(['build:P2b', 'review:P2b', 'review:P2b #2'], 'wf_1384104d-e84') === 'build:P2b · review:P2b');
  check('a long identity is cut to what fits, the rest as +N',
    M.identityLine(['build:P4a', 'build:P5', 'review:P4a', 'review:P5'], 'wf_x') === 'build:P4a · build:P5 · review:P4a +1'
    && M.identityLine(['map:core-and-everything-else', 'map:designs-and-the-rest-of-it', 'map:dev'], 'wf_x') === 'map:core-and-everything-else +2');
  check('checked: a run\'s last test run decides, apart from how many passed or failed in all',
    M.checkedOf(null) === null && M.checkedOf({ tests: 0 }).text === 'not tested'
    && M.checkedOf({ tests: 3, testsPassed: 1, testsFailed: 2, testsLast: { t: 9, outcome: 'passed' } }).cls === 'is-ok'
    && M.checkedOf({ tests: 3, testsPassed: 2, testsFailed: 1, testsLast: { t: 9, outcome: 'failed' } }).text === 'tests failed'
    && M.checkedOf({ tests: 2, testsUnknown: 2, testsLast: null }).cls === 'is-warn'
    && /In all, 1 passed and 2 failed/.test(M.checkedOf({ tests: 3, testsPassed: 1, testsFailed: 2, testsLast: { outcome: 'passed' } }).tip));
  {
    const T0 = Date.parse('2026-12-12T18:00:00Z');
    const ag = (id, quietFor) => ({ kind: 'agent', id, label: id, session: 's1', status: 'running', started: T0 - 3 * 3600e3, last: T0 - quietFor, latest: { t: T0 - quietFor, text: 'x' } });
    const st = { project: { slug: 'p' }, runs: [], work: { since: T0 - 12 * 3600e3, items: [ag('fresh', 60e3), ag('quiet', 20 * 60e3), ag('day-old', 24 * 3600e3)] } };
    const b = M.boardOf(st, T0);
    check('an agent quiet for over an hour leaves the Live count for a line of its own; one quiet for minutes stays, marked quiet',
      b.counts.live === 2 && b.counts.stalled === 1 && b.stalled[0].id === 'day-old' && b.live.find((c) => c.id === 'quiet')?.quiet === true && M.liveIn(st, 'p', T0) === 2, JSON.stringify(b.counts));
  }
  check('a run with no agents is known by its short id', M.identityLine([], 'wf_1384104d-e84') === '1384104d-e84' && M.identityLine(null, 'wf_abcd') === 'abcd');
  check('the picker reads name, runs and a live marker, and nothing about notices', M.pickerLabel({ name: 'Desktop', runs: 9 }, true) === 'Desktop · 9 runs · ● live' && M.pickerLabel({ name: 'Shop', runs: 1 }, false) === 'Shop · 1 run');
  const T = new Date(2026, 10, 19, 1, 48).getTime();
  const NOON = new Date(2026, 10, 19, 15, 0).getTime();
  check('Done reaches back to midnight, or twelve hours when that is longer, and says which',
    M.doneSince(T) === T - 12 * 3600e3 && M.doneSince(NOON) === new Date(2026, 10, 19).getTime() && M.doneWord(M.doneSince(NOON), NOON) === 'today' && M.doneWord(M.doneSince(T), T) === 'in the last 12 h');
  const agent = (id, label, status, extra = {}) => ({ id, label, phase: 'Build', status, quiet: false, last: T - 30000, latest: status === 'running' ? { t: T - 30000, kind: 'tool', tool: 'Bash', text: 'npm test' } : null, ...extra });
  const phases = [{ title: 'Build', detail: 'make it', state: 'active' }, { title: 'Review', detail: 'check it', state: 'pending' }, { title: 'Integrate', detail: '', state: 'pending' }];
  const st = {
    project: { slug: 'A', name: 'Alpha' },
    projects: [{ slug: 'A', name: 'Alpha', runs: 4, last: T }, { slug: 'B', name: 'Beta', runs: 2, last: T - 9e6 }, { slug: 'P', name: 'Client', runs: 1, last: T - 1e3 }],
    runs: [
      { id: 'wf_live-1', name: 'wave-3', title: 'wave-3', status: 'running', started: T - 3600e3, last: T - 30000, phases, agents: [agent('a1', 'build:P4b', 'running'), agent('a0', 'build:P4b #2', 'running', { latest: null })], totals: { tokens: 591000, tokensKind: 'output' } },
      { id: 'wf_done-2', name: 'wave-2', title: 'wave-2', status: 'failed', started: T - 7200e3, ended: T - 3600e3, phases: [], agents: [agent('b1', 'build:P2b', 'done'), agent('b2', 'review:P2b', 'done')] },
      { id: 'wf_done-1', name: 'wave-2', title: 'wave-2', status: 'completed', started: T - 9000e3, ended: T - 7300e3, phases: [], agents: [agent('c1', 'build:P2', 'done')] },
      { id: 'wf_old-0', name: 'wave-1', title: 'wave-1', status: 'completed', started: T - 90000e3, ended: T - 80000e3, phases: [], agents: [] },
    ],
    work: {
      since: M.doneSince(T),
      items: [
        { kind: 'agent', session: 's1', id: 'x1', label: 'Convert icon PDFs', background: true, type: 'general-purpose', status: 'running', quiet: true, started: T - 1200e3, last: T - 400e3, outTokens: 1200, latest: { t: T - 400e3, kind: 'edit', tool: 'Write', text: 'icons/a.svg' } },
        { kind: 'shell', session: 's1', id: 'sh1', label: 'Serve the docs', status: 'running', started: T - 7200e3, last: T - 7000e3 },
        { kind: 'agent', session: 's1', id: 'x2', label: 'Records pass', background: true, status: 'done', started: T - 3000e3, ended: T - 2000e3 },
      ],
    },
    elsewhere: { B: { name: 'Beta', runs: 1, agents: 0, live: ['beta-run'], ended: null }, C: { name: 'Gamma', runs: 0, agents: 0, live: [], ended: T - 600e3 }, D: { name: 'Delta', runs: 0, agents: 0, live: [], ended: T - 5000e3 }, P: { name: 'Client', runs: 0, agents: 2, live: [], ended: null } },
    private: ['P'],
    attention: {},
  };
  const b = M.boardOf(st, T);
  check('Live holds a card per running run and per running agent; a command silent for half an hour is folded',
    b.live.length === 2 && b.live[0].kind === 'run' && b.live[1].kind === 'agent' && b.folded.length === 1 && b.folded[0].id === 'sh1' && b.counts.live === 3, JSON.stringify(b.counts));
  const rc = b.live[0];
  check('a run\'s card has its phase as "1 of 3", its agents going, its latest action and its tokens',
    rc.phase?.title === 'Build' && rc.phase.index === 1 && rc.phase.of === 3 && rc.agents.length === 2 && rc.latest?.tool === 'Bash' && rc.tokens === 591000 && rc.identity === 'build:P4b' && rc.quiet === false);
  check('an agent quiet for over five minutes is quiet on its card', b.live[1].quiet === true && b.live[1].identity === 'background agent · general-purpose · session s1');
  check('Up next lists the live run\'s phases to come in order, and an agent started with nothing done yet',
    b.next.length === 1 && b.next[0].steps.map((p) => `${p.title} ${p.index}/${p.of}`).join(',') === 'Review 2/3,Integrate 3/3' && b.next[0].waiting.join() === 'build:P4b #2' && b.counts.next === 3);
  check('Done holds what finished since the boundary, newest first, a failure marked, older runs left to the Archive',
    b.done.map((d) => d.id).join() === 'x2,wf_done-2,wf_done-1' && b.done[1].bad === true && b.done[2].bad === false && b.done[1].took === 3600e3 && b.done[1].agents === 2 && b.done[1].identity === 'build:P2b · review:P2b', JSON.stringify(b.done.map((d) => d.id)));
  const away = M.elsewhereOf(st, T);
  check('Elsewhere lists live projects first, then those done in the last hour; a private one never',
    away.map((e) => e.slug).join() === 'B,C' && away[0].live === 1 && away[1].ended === T - 600e3, JSON.stringify(away));
  check('Follow activity stays on the project it follows while its work goes on', M.followTarget(st, 'A') === 'A');
  const quietA = { ...st, runs: st.runs.filter((r) => r.status !== 'running'), work: { since: 0, items: [] } };
  check('Follow activity moves to a project with work going, never to a private one', M.followTarget(quietA, 'A') === 'B' && M.followTarget({ ...quietA, elsewhere: { P: st.elsewhere.P } }, 'A') === 'A');
  check('with nothing going anywhere, Follow activity shows the project with the newest run', M.followTarget({ ...quietA, elsewhere: {}, private: ['A'] }, null) === 'B');
}

{
  const BR = path.join(TMP, 'projects-board');
  const BREG = path.join(TMP, 'registry-board');
  const A = 'C--fixture-board-alpha';
  const B = 'C--fixture-board-beta';
  const PRIV = 'C--fixture-client-x';
  const SA = '0b1c2d3e-1111-4222-8333-944455556666';
  const SB = '0b1c2d3e-2222-4222-8333-944455556666';
  const SC = '0b1c2d3e-3333-4222-8333-944455556666';
  const ACWD = 'C:\\fixture\\board\\alpha';
  const t0 = now - 60 * 60 * 1000;
  const at = (ms) => iso(now - ms);
  const said = (o) => line({ parentUuid: 'p', cwd: ACWD, ...o });
  const SCRIPT9 = path.join(TMP, 'board-script.mjs');
  write(SCRIPT9, "export const meta = { name: 'wave-nine', description: 'The board fixture', phases: [{ title: 'Build' }, { title: 'Review', detail: 'check it' }] }\n");
  const OUT1 = path.join(TMP, 'tasks', 'sh1.output');
  write(OUT1, 'serving\n');
  fs.utimesSync(OUT1, new Date(now - 10 * 60000), new Date(now - 10 * 60000));
  write(path.join(BR, A, `${SA}.jsonl`), [
    said({ type: 'user', timestamp: at(50 * 60000), origin: { kind: 'human' }, message: { role: 'user', content: 'Build it' } }),
    said({ type: 'assistant', timestamp: at(49 * 60000), message: { content: [{ type: 'tool_use', id: 'w1', name: 'Workflow', input: { scriptPath: SCRIPT9, args: {} } }] } }),
    said({ type: 'user', timestamp: at(49 * 60000 - 1000), message: { content: [{ type: 'tool_result', tool_use_id: 'w1', content: `Workflow launched in the background. Task ID: wbg1\nRun ID: wf_board-001\nScript file: ${SCRIPT9}` }] } }),
    said({ type: 'assistant', timestamp: at(40 * 60000), message: { content: [{ type: 'tool_use', id: 's1', name: 'Bash', input: { command: 'npm run docs', description: 'Serve the docs', run_in_background: true } }] } }),
    said({ type: 'user', timestamp: at(40 * 60000 - 1000), message: { content: [{ type: 'tool_result', tool_use_id: 's1', content: `Command running in background with ID: sh1. Output is being written to: ${OUT1}. You will be notified when it completes.` }] } }),
    said({ type: 'assistant', timestamp: at(30 * 60000), message: { content: [{ type: 'tool_use', id: 's2', name: 'Bash', input: { command: 'npm run build', description: 'Build the bundle', run_in_background: true } }] } }),
    said({ type: 'user', timestamp: at(30 * 60000 - 1000), message: { content: [{ type: 'tool_result', tool_use_id: 's2', content: 'Command running in background with ID: sh2. Output is being written to: x.output' }] } }),
    line({ type: 'queue-operation', operation: 'enqueue', timestamp: at(20 * 60000), sessionId: SA, content: '<task-notification>\n<task-id>sh2</task-id>\n<status>completed</status>\n<summary>Bundle built</summary>\n</task-notification>' }),
    line({ type: 'queue-operation', operation: 'remove', timestamp: at(19 * 60000), sessionId: SA, content: '<task-notification>\n<task-id>sh2</task-id>\n<status>completed</status>\n</task-notification>' }),
  ].join(''));
  const SUB = path.join(BR, A, SA, 'subagents');
  write(path.join(SUB, 'agent-run1.meta.json'), JSON.stringify({ agentType: 'general-purpose', description: 'Convert icon PDFs', requestShape: 'background' }));
  write(path.join(SUB, 'agent-run1.jsonl'), [
    line({ type: 'assistant', timestamp: at(15 * 60000), message: { usage: { output_tokens: 30 }, content: [{ type: 'text', text: 'Converting.' }] } }),
    line({ type: 'assistant', timestamp: at(20000), message: { usage: { output_tokens: 20 }, content: [{ type: 'tool_use', id: 'r1', name: 'Bash', input: { command: 'inkscape a.pdf', description: 'Convert the first icon' } }] } }),
  ].join(''));
  write(path.join(SUB, 'agent-done1.jsonl'), line({ type: 'assistant', timestamp: at(2 * 3600e3), message: { content: [{ type: 'text', text: 'Records.' }] } }));
  fs.utimesSync(path.join(SUB, 'agent-done1.jsonl'), new Date(now - 3600e3), new Date(now - 3600e3));
  write(path.join(SUB, 'agent-done1.meta.json'), JSON.stringify({ agentType: 'general-purpose', description: 'Records pass', finished: true }));
  fs.utimesSync(path.join(SUB, 'agent-done1.meta.json'), new Date(now - 3600e3), new Date(now - 3600e3));
  write(path.join(SUB, 'agent-old1.jsonl'), line({ type: 'assistant', timestamp: at(40 * 3600e3), message: { content: [{ type: 'text', text: 'old' }] } }));
  write(path.join(SUB, 'agent-old1.meta.json'), JSON.stringify({ description: 'Yesterday\'s work', finished: true }));
  for (const f of ['agent-old1.jsonl', 'agent-old1.meta.json']) fs.utimesSync(path.join(SUB, f), new Date(now - 40 * 3600e3), new Date(now - 40 * 3600e3));
  // The workflow run: running, its journal older than two runs that finished since.
  const RUN9 = path.join(BR, A, SA, 'subagents', 'workflows', 'wf_board-001');
  write(path.join(RUN9, 'journal.jsonl'), line({ type: 'started', agentId: 'bw1', phase: 'Build' }));
  write(path.join(RUN9, 'agent-bw1.meta.json'), JSON.stringify({ description: 'build:P9', workflowPhase: 'Build' }));
  write(path.join(RUN9, 'agent-bw1.jsonl'), line({ type: 'assistant', timestamp: at(5000), message: { usage: { output_tokens: 77 }, content: [{ type: 'tool_use', id: 'q1', name: 'Edit', input: { file_path: '/w/app.js' } }] } }));
  for (const f of ['journal.jsonl', 'agent-bw1.meta.json']) fs.utimesSync(path.join(RUN9, f), new Date(t0), new Date(t0));
  for (const [id, status] of [['wf_board-002', 'completed'], ['wf_board-003', 'failed']]) {
    write(path.join(BR, A, SA, 'subagents', 'workflows', id, 'journal.jsonl'), line({ type: 'launched' }));
    write(path.join(BR, A, SA, 'workflows', `${id}.json`), JSON.stringify({ runId: id, workflowName: 'wave-eight', status, startTime: now - 50 * 60000, durationMs: 40 * 60000, totalTokens: 10, totalToolCalls: 1, phases: [] }));
  }
  const agentIn = (slug, sid, cwd) => {
    write(path.join(BR, slug, `${sid}.jsonl`), line({ type: 'user', cwd, timestamp: at(60000), message: { role: 'user', content: 'go' } }));
    write(path.join(BR, slug, sid, 'subagents', 'agent-e1.meta.json'), JSON.stringify({ description: 'Elsewhere work', requestShape: 'background' }));
    write(path.join(BR, slug, sid, 'subagents', 'agent-e1.jsonl'), line({ type: 'assistant', timestamp: at(10000), message: { content: [{ type: 'text', text: 'working' }] } }));
  };
  agentIn(B, SB, 'C:\\fixture\\board\\beta');
  agentIn(PRIV, SC, 'C:\\fixture\\client-x');
  write(path.join(BREG, '5001.json'), JSON.stringify({ pid: 5001, sessionId: SA, cwd: ACWD, startedAt: now - 3 * 3600e3, status: 'busy', statusUpdatedAt: now }));
  write(path.join(BREG, '5002.json'), JSON.stringify({ pid: 5002, sessionId: SB, cwd: 'C:\\fixture\\board\\beta', startedAt: now - 3600e3, status: 'busy', statusUpdatedAt: now }));
  write(path.join(BREG, '5003.json'), JSON.stringify({ pid: 5003, sessionId: SC, cwd: 'C:\\fixture\\client-x', startedAt: now - 3600e3, status: 'busy', statusUpdatedAt: now }));
  const tasks = async (cmd) => (cmd === 'tasklist' ? ['5001', '5002', '5003'].map((p) => `"claude.exe","${p}","Console","1","9 K"`).join('\r\n') : '');

  check('a Workflow call reads as its workflow, not its arguments as JSON',
    toolSummary({ scriptPath: SCRIPT9, args: { a: 1 } }) === 'board-script' && toolSummary({ script: "export const meta = { name: 'harbor-wave-1' }\nphase('x')" }) === 'harbor-wave-1');
  const bc = createCollector({ root: BR });
  const bst = await bc.state(A);
  const live9 = bst.runs.find((r) => r.id === 'wf_board-001');
  check('a running run past the two newest is read in full, and its running agent carries its latest action',
    bst.runs.indexOf(live9) === 2 && live9.status === 'running' && live9.deep === true && live9.totals.tokens === 77 && live9.agents[0].latest?.tool === 'Edit' && bst.runs[0].agents.every((a) => a.latest === null), JSON.stringify({ at: bst.runs.indexOf(live9), status: live9?.status, deep: live9?.deep, latest: live9?.agents[0]?.latest }));
  const bw = createWatch({ collector: bc });
  await bw.tick();
  const att = bw.attention()[A];
  check('the watch names a project\'s running runs and when its newest finished run ended', att.running === 1 && att.live.join() === 'wave-nine' && Math.abs(att.ended - (now - 10 * 60000)) < 2000, JSON.stringify(att));

  const bs = createSessions({ root: BR, registryDir: BREG, collector: bc, platform: 'win32', execFn: tasks });
  const sv = await bs.view({ session: SA });
  const bgs = Object.fromEntries(sv.detail.background.map((x) => [x.id, x]));
  check('a notification queued while Claude was busy finishes its task, once', bgs.sh2?.status === 'completed' && bgs.sh2.summary === 'Bundle built' && Math.abs(bgs.sh2.ended - (now - 20 * 60000)) < 2000 && sv.detail.feed.filter((e) => e.kind === 'notify').length === 1, JSON.stringify(bgs.sh2));
  check('a background command keeps its output file; a workflow\'s task is named by its run', bgs.sh1?.output === OUT1 && bgs.wbg1?.label === 'wave-nine', JSON.stringify({ out: bgs.sh1?.output, wf: bgs.wbg1?.label }));
  const act = await bs.activity({ since: now - 12 * 3600e3 });
  check('activity() finds every project\'s subagents from their meta files, running while their session is open',
    act.agents.some((x) => x.slug === B && x.status === 'running') && act.agents.some((x) => x.slug === PRIV && x.status === 'running') && !act.agents.some((x) => x.id === 'old1'));
  const pw = await bs.projectWork(A, { since: now - 12 * 3600e3 });
  const by = Object.fromEntries(pw.items.map((x) => [x.id, x]));
  check('projectWork(): a running agent with its output tokens and latest action', by.run1?.status === 'running' && by.run1.outTokens === 50 && by.run1.latest?.tool === 'Bash' && by.run1.background === true && by.run1.quiet === false, JSON.stringify(by.run1));
  check('projectWork(): a finished agent with when it began and ended; one from yesterday left out', by.done1?.status === 'done' && Math.abs(by.done1.started - (now - 2 * 3600e3)) < 2000 && Math.abs(by.done1.ended - (now - 3600e3)) < 2000 && !by.old1, JSON.stringify(by.done1));
  check('projectWork(): commands, quiet once their output stops growing, finished ones with their end; no workflow task',
    by.sh1?.kind === 'shell' && by.sh1.status === 'running' && by.sh1.quiet === true && by.sh2?.status === 'completed' && !by.wbg1, JSON.stringify({ sh1: by.sh1, sh2: by.sh2 }));

  const SDIR = path.join(TMP, 'state-board');
  write(path.join(SDIR, 'private.json'), JSON.stringify({ projects: [PRIV, '../not a slug'] }));
  const bsrv = await startServer({ port: 0, root: BR, token: 'tok-b', version: VERSION, stateDir: SDIR, indexDelayMs: 60000, watch: false, registryDir: BREG, sessionOpts: { platform: 'win32', execFn: tasks } });
  // The server reads its own clock: measure from just before the request, not the suite's start.
  const askedAt = Date.now();
  const bstate = JSON.parse((await get(bsrv.port, `/api/state?project=${A}`)).body);
  check('/api/state carries the project\'s own work with the boundary of its Done lane', bstate.work?.since <= askedAt - 12 * 3600e3 + 5000 && bstate.work.items.some((x) => x.id === 'run1' && x.outTokens === 50) && bstate.work.items.some((x) => x.id === 'sh1'));
  check('/api/state carries the other projects with work going, and never a private one', bstate.elsewhere?.[B]?.agents === 1 && bstate.elsewhere[B].name === 'beta' && !bstate.elsewhere[PRIV] && !bstate.elsewhere[A], JSON.stringify(bstate.elsewhere));
  check('private.json names the projects kept private, slugs only', JSON.stringify(bstate.private) === JSON.stringify([PRIV]));
  write(path.join(SDIR, 'private.json'), '{ not json');
  fs.utimesSync(path.join(SDIR, 'private.json'), new Date(now + 5000), new Date(now + 5000));
  const broken = JSON.parse((await get(bsrv.port, `/api/state?project=${A}`)).body);
  const after = JSON.parse((await get(bsrv.port, `/api/state?project=${A}`)).body);
  check('a private.json that is not JSON keeps nothing private and is counted as malformed, once', broken.private.length === 0 && after.health.malformed.private === 1, JSON.stringify({ p: broken.private, m: after.health.malformed }));
  await bsrv.close();
  bc.close();

  const { elsewhereOf: railOf, doneSince } = await import('./lib/server.mjs');
  const rail = railOf({ shown: 'S', agents: [{ slug: 'Q', status: 'running', label: 'q1' }, { slug: 'R', status: 'done', ended: now - 30 * 60000 }, { slug: 'H', status: 'running', label: 'h' }, { slug: 'S', status: 'running', label: 's' }, { slug: 'O', status: 'done', ended: now - 2 * 3600e3 }],
    attention: { Q: { running: 2, live: ['q-run'], ended: null, name: 'Queue' }, T: { running: 0, ended: now - 5 * 60000, name: 'Tee' } }, hidden: ['H'], now });
  check('the server\'s rail merges the watch\'s runs with the agents, skipping the project shown, private ones and old news',
    rail.Q?.runs === 2 && rail.Q.agents === 1 && rail.Q.live.join() === 'q-run,q1' && rail.R?.ended === now - 30 * 60000 && rail.T?.name === 'Tee' && !rail.H && !rail.S && !rail.O, JSON.stringify(rail));
  check('the server and the page agree where Done begins', doneSince(new Date(2026, 10, 19, 1, 48).getTime()) === (await import('./web/board-model.js')).doneSince(new Date(2026, 10, 19, 1, 48).getTime()));

  const html = fs.readFileSync(path.join(HERE, 'web', 'index.html'), 'utf8');
  const app = fs.readFileSync(path.join(HERE, 'web', 'app.js'), 'utf8');
  check('Live reads as Now and leads its group with Sessions; the analysis views sit in a group of their own',
    /<div class="views-group views-home"[^>]*>\s*<button type="button" data-view="live">[\s\S]*?Now<\/button>\s*<button type="button" data-view="sessions">/.test(html)
    && /<div class="views-group views-tools"[\s\S]*?data-view="insights"[\s\S]*?data-view="archive"/.test(html)
    && ['insights', 'investigate', 'timeline', 'tests', 'files', 'profile', 'handoff', 'compare', 'archive'].every((v) => html.includes(`data-view="${v}"`)));
  check('the board leads the Live view: lanes are lists under headings, the counts announced politely',
    /<main class="page live-page" id="view-live">\s*<div class="live-main">\s*<section class="card board"/.test(html)
    && /<h3[^>]*id="lane-live-title"[\s\S]*?<ul class="lane-list" id="lane-live">/.test(html) && /id="lane-next-title"[\s\S]*?<ol class="lane-list" id="lane-next">/.test(html)
    && /id="lane-done-title"[\s\S]*?<ul class="lane-list" id="lane-done">/.test(html) && /id="board-counts" aria-live="polite"/.test(html));
  check('a project chosen is kept in the address and the store; Follow activity is the menu\'s first choice',
    /p\.set\('project', ui\.project\)/.test(app) && /store\.set\('project', slug\)/.test(app) && /el\('option', \{ value: FOLLOW/.test(app) && !/unreadFor\(p\.slug\)/.test(app));
}

/* ---------- every Claude on the machine: working sessions, the desktop app's Code tab and its chats ---------- */

{
  const D = await import('./lib/desktop.mjs');
  const S = await import('./lib/sessions.mjs');
  const { elsewhereOf: railOf } = await import('./lib/server.mjs');
  const M = await import('./web/board-model.js');
  // The desktop app writes its own local time, with no zone.
  const local = (ms) => {
    const d = new Date(ms);
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
  };
  const T0 = new Date(2026, 10, 19, 2, 45, 25).getTime();
  check('a bridge line is read as its action and counts, never its words',
    JSON.stringify(D.logEvent('2026-11-19 02:45:25 [info] [remote-file] committed 3 files, 1 rejected')) === JSON.stringify({ t: T0, kind: 'commit', n: 3, rejected: 1 })
    && D.logEvent('2026-11-19 02:45:25 [info] [remote-file] staged 2/2 files (900 bytes; 0 files-api 0s retried)')?.kind === 'stage'
    && D.logEvent('2026-11-19 02:45:25 [info] [remote-file] listed 1 entry')?.n === 1
    && D.logEvent('2026-11-19 02:45:25 [info] [keep-awake] started (id=7, claims=remote_tools)')?.kind === 'tool'
    && D.logEvent('2026-11-19 02:45:25 [info] [keep-awake] started (id=8, claims=code_turn)')?.kind === 'code-turn');
  const grant = D.logEvent('2026-11-19 02:45:25 [info] LocalAgentModeSessions.grantRemoteSessionFolders: cse_0123456789abcdefABCDEFgh [2]');
  check('a folder grant names its chat by the id the spaces file shares; any other line only says the app runs',
    grant?.kind === 'grant' && grant.chat === '0123456789abcdefABCDEFgh' && grant.folders === 2
    && D.logEvent('2026-11-19 02:45:25 [info] [process-memory] trigger=interval secret-word-zebra')?.kind === 'alive'
    && !JSON.stringify(D.logEvent('2026-11-19 02:45:25 [info] [process-memory] trigger=interval secret-word-zebra')).includes('zebra')
    && D.logEvent('not a log line') === null);
  check('what a bridge action did, in words', D.actionText({ kind: 'commit', n: 1, rejected: 0 }) === 'Saved 1 file here' && D.actionText({ kind: 'stage', n: 3 }) === 'Took 3 files from here' && D.actionText({ kind: 'list', n: 12 }) === 'Looked in a folder (12 entries)');

  // A desktop app's folders, all invented: its log, its granted folders, a Code session's record.
  const DT = path.join(TMP, 'desktop');
  const DROOT = path.join(DT, 'projects');
  const LOG = path.join(DT, 'logs', 'main.log');
  const DATA = path.join(DT, 'data');
  const ATLAS = path.join(DT, 'work', 'atlas');
  const OTHER = path.join(DT, 'work', 'unmapped');
  const ASLUG = slugFor(ATLAS);
  const CHAT = 'Zq9Y8x7W6v5U4t3S2r1Q0pAb';
  const OLDCHAT = 'Aa1Bb2Cc3Dd4Ee5Ff6Gg7Hh8';
  fs.mkdirSync(path.join(DROOT, ASLUG), { recursive: true });
  fs.mkdirSync(path.join(ATLAS, 'renders'), { recursive: true });
  fs.mkdirSync(OTHER, { recursive: true });
  write(path.join(DATA, 'local-agent-mode-sessions', 'acct', 'org', 'remote-session-spaces.json'), JSON.stringify({ entries: [{ sessionId: `session_${CHAT}`, folders: [path.join(ATLAS, 'renders'), OTHER] }, { sessionId: `session_${OLDCHAT}`, folders: [OTHER] }, { sessionId: 'not-a-chat', folders: ['x'] }] }));
  const CODE = '0c1d2e3f-1111-4222-8333-944455556666';
  write(path.join(DATA, 'claude-code-sessions', 'acct', 'org', 'local_0c1d2e3f-9999-4222-8333-944455556666.json'), JSON.stringify({ sessionId: 'local_0c1d2e3f-9999-4222-8333-944455556666', cliSessionId: CODE, cwd: ATLAS, title: 'Plate layout pass', createdAt: now - 3600e3, lastActivityAt: now - 60000, model: 'claude-opus-5-5', isArchived: false }));
  const logLines = [
    `${local(now - 7 * 3600e3)} [info] [remote-file] committed 4 files, 0 rejected`,
    `${local(now - 40 * 60000)} [info] LocalAgentModeSessions.grantRemoteSessionFolders: cse_${CHAT} [2]`,
    `${local(now - 39 * 60000)} [info] [remote-file] listed 12 entries`,
    `${local(now - 30 * 60000)} [info] [keep-awake] started (id=1, claims=remote_tools)`,
    `${local(now - 30 * 60000)} [info] [remote-file] staged 2/2 files (5000 bytes; 0 files-api 0s retried)`,
    `${local(now - 3 * 60000)} [info] [remote-file] committed 3 files, 1 rejected`,
    `${local(now - 3 * 60000)} [info] [process-memory] trigger=interval words-that-must-not-leak`,
    `${local(now - 60000)} [info] [remote-file] listed 5 entries`,
    `${local(now - 30000)} [info] [keep-awake] started (id=2, claims=code_turn)`,
    `${local(now - 20000)} [info] [process-memory] trigger=interval words-that-must-not-leak`,
  ];
  write(LOG, `${logLines.join('\r\n')}\r\n`);
  fs.utimesSync(path.join(ATLAS, 'renders'), new Date(now - 3 * 60000 + 1000), new Date(now - 3 * 60000 + 1000));
  fs.utimesSync(OTHER, new Date(now - 2 * 3600e3), new Date(now - 2 * 3600e3));
  const desk = D.createDesktop({ logFile: LOG, dataDirs: [DATA], projectsRoot: DROOT });
  const app = desk.status();
  check('the desktop app reads as running while its log has a line under three minutes old', app.running === true && app.chats === 2 && app.why.method === 'desktop-log');
  const chats = desk.chats();
  const chat = chats.find((c) => c.chat === CHAT);
  check('a chat working through the bridge: working, in the project its folders sit in, its last change and the last hour\'s counts',
    chat?.state === 'working' && chat.slug === ASLUG && chat.mapped && chat.folders === 2 && chat.foldersMapped === 1 && Math.abs(chat.lastChange - (now - 3 * 60000)) < 2000 && chat.changed === 3 && chat.hour.list === 17 && chat.hour.stage === 2 && chat.hour.tool === 1 && chat.latest?.text === 'Looked in a folder (5 entries)', JSON.stringify(chat));
  check('the folder changed after its last save says where the save landed', chat.changedIn === path.join(ATLAS, 'renders'));
  const before = chats.find((c) => !c.chat);
  check('work before any grant is no chat\'s: it joins the Claude desktop group, ended', before?.id === 'desktop-chat' && before.slug === D.DESKTOP_GROUP && before.state === 'closed' && before.changed === 4);
  check('nothing a log line says beyond its pattern reaches the page', !JSON.stringify(chats).includes('must-not-leak') && !JSON.stringify(app).includes('must-not-leak'));
  check('the Code tab\'s record gives a session its title and folder', desk.codeRecords().get(CODE)?.title === 'Plate layout pass' && desk.codeRecords().get(CODE)?.cwd === ATLAS);
  fs.appendFileSync(LOG, `${local(now)} [info] [remote-file] committed 1 file, 0 rejected\r\n`);
  check('the log is read on from where it stopped', desk.chats().find((c) => c.chat === CHAT)?.changed === 4);
  write(LOG, `${local(now)} [info] [remote-file] listed 2 entries\r\n`);
  check('a rotated log is read again from its start, the work read before it kept', desk.chats().find((c) => c.chat === CHAT)?.hour.list === 19);
  const stale = D.createDesktop({ logFile: LOG, dataDirs: [DATA], projectsRoot: DROOT, now: () => now + 10 * 60000 });
  check('a log quiet for ten minutes means the app is closed, and a chat quiet that long is idle', stale.status().running === false && stale.chats().every((c) => c.state !== 'working'));
  check('where the app keeps its log and data: none found in an empty home', D.desktopPaths({ home: DT, env: {}, platform: 'win32' }).logFile === null && D.desktopPaths({ home: DT, env: { LOCALAPPDATA: path.join(DT, 'none') }, platform: 'linux' }).dataDirs.length === 0);

  // The registry: an entry from another machine is never matched against a pid here.
  const own = S.ownEntries([{ pid: 1, domain: 'win32:desk' }, { pid: 2, domain: 'win32:desk-old' }, { pid: 3, domain: null }], 'win32:DESK');
  check('registry entries from another install are skipped, entries naming no machine are kept', own.map((r) => r.pid).join() === '1,3');

  // The desktop's Code tab writes no turn_duration: a turn ends at the model's last word or an interrupt.
  const CW = 'C:\\fixture\\desk';
  const dl = (o) => line({ cwd: CW, entrypoint: 'claude-desktop', ...o });
  const dfile = path.join(DROOT, ASLUG, `${CODE}.jsonl`);
  write(dfile, [
    dl({ type: 'custom-title', customTitle: 'Plates, second pass', sessionId: CODE }),
    dl({ type: 'user', timestamp: iso(now - 9 * 60000), message: { role: 'user', content: 'Lay out the plates' } }),
    dl({ type: 'assistant', timestamp: iso(now - 8 * 60000), message: { stop_reason: 'tool_use', usage: { output_tokens: 30 }, content: [{ type: 'tool_use', id: 'k1', name: 'Read', input: { file_path: 'C:\\fixture\\desk\\a.svg' } }] } }),
    dl({ type: 'user', timestamp: iso(now - 8 * 60000 + 500), message: { content: [{ type: 'tool_result', tool_use_id: 'k1', content: 'ok' }] } }),
    dl({ type: 'assistant', timestamp: iso(now - 7 * 60000), message: { stop_reason: 'end_turn', usage: { output_tokens: 20 }, content: [{ type: 'text', text: 'Done.' }] } }),
    dl({ type: 'user', timestamp: iso(now - 60000), message: { role: 'user', content: 'Now the legend' } }),
    dl({ type: 'assistant', timestamp: iso(now - 30000), message: { stop_reason: 'tool_use', usage: { output_tokens: 45 }, content: [{ type: 'tool_use', id: 'k2', name: 'Bash', input: { command: 'inkscape --export', description: 'Export the legend' } }] } }),
  ].join(''));
  const pk = S.peek(dfile);
  check('a desktop session\'s peek: its own title, and a turn open while its newest answer is not a final one', pk.title === 'Plates, second pass' && pk.entrypoint === 'claude-desktop' && pk.inTurn === true);
  const dst = S.freshSession(CODE);
  fs.readFileSync(dfile, 'utf8').split('\n').forEach((l, i) => l && ingestSessionLine(dst, l, i + 1));
  check('its turns close at the model\'s last word, with their tools; the open one is still open', dst.turns.length === 1 && dst.turns[0].tools === 1 && dst.turns[0].ms === 2 * 60000 && dst.inTurn === true && dst.customTitle === 'Plates, second pass');
  const done = path.join(DT, 'done.jsonl');
  write(done, [dl({ type: 'user', timestamp: iso(now - 5000), message: { role: 'user', content: 'go' } }), dl({ type: 'assistant', timestamp: iso(now - 4000), message: { stop_reason: 'end_turn', content: [{ type: 'text', text: 'ok' }] } })].join(''));
  const stopped = path.join(DT, 'stopped.jsonl');
  write(stopped, [dl({ type: 'user', timestamp: iso(now - 5000), message: { role: 'user', content: 'go' } }), dl({ type: 'assistant', timestamp: iso(now - 4000), message: { stop_reason: 'tool_use', content: [{ type: 'tool_use', id: 'z', name: 'Bash', input: {} }] } }), dl({ type: 'user', timestamp: iso(now - 3000), message: { role: 'user', content: [{ type: 'text', text: '[Request interrupted by user]' }] } })].join(''));
  check('a final answer ends the turn, and so does an interrupt, which is no prompt', S.peek(done).inTurn === false && S.peek(stopped).inTurn === false && userKind({ type: 'user', message: { content: [{ type: 'text', text: '[Request interrupted by user for tool use]' }] } })?.kind === 'interrupt');
  const back = S.freshSession('x');
  [dl({ type: 'user', timestamp: iso(now - 9000), message: { role: 'user', content: 'go' } }), dl({ type: 'assistant', timestamp: iso(now - 8000), message: { stop_reason: 'end_turn', content: [{ type: 'text', text: 'ok' }] } }), dl({ type: 'assistant', timestamp: iso(now - 7000), message: { stop_reason: 'tool_use', content: [{ type: 'tool_use', id: 'y', name: 'Bash', input: {} }] } })].forEach((l, i) => ingestSessionLine(back, l, i + 1));
  check('an answer after a final one with no prompt between carries the turn on', back.inTurn === true && back.turns.length === 0 && !back.events.some((e) => e.kind === 'turn'));

  // Sessions: a terminal session working elsewhere, the Code tab's session and the chat, in one list.
  const DREG = path.join(DT, 'registry');
  const BETA = 'C:\\fixture\\desk\\beta';
  const BSLUG = slugFor(BETA);
  const WID = '0c1d2e3f-2222-4222-8333-944455556666';
  write(path.join(DROOT, BSLUG, `${WID}.jsonl`), [
    line({ type: 'ai-title', aiTitle: 'Tune the opening book', sessionId: WID }),
    line({ type: 'user', cwd: BETA, entrypoint: 'cli', timestamp: iso(now - 120000), message: { role: 'user', content: 'Tune it' } }),
    line({ type: 'assistant', cwd: BETA, entrypoint: 'cli', timestamp: iso(now - 100000), message: { usage: { output_tokens: 400 }, content: [{ type: 'tool_use', id: 'm1', name: 'Bash', input: { command: 'npm run serve', description: 'Serve the board', run_in_background: true } }] } }),
    line({ type: 'user', cwd: BETA, entrypoint: 'cli', timestamp: iso(now - 99000), message: { content: [{ type: 'tool_result', tool_use_id: 'm1', content: 'Command running in background with ID: bsv. Output is being written to: x.output' }] } }),
    line({ type: 'assistant', cwd: BETA, entrypoint: 'cli', timestamp: iso(now - 20000), message: { usage: { output_tokens: 600 }, content: [{ type: 'tool_use', id: 'm2', name: 'Bash', input: { command: 'npm test', description: 'Run the engine suite' } }] } }),
  ].join(''));
  write(path.join(DREG, '6001.json'), JSON.stringify({ pid: 6001, sessionId: WID, cwd: BETA, startedAt: now - 3600e3, kind: 'interactive', entrypoint: 'cli', name: 'beta-af', status: 'busy', statusUpdatedAt: now - 1000, pidDomain: 'win32:fixturehost' }));
  write(path.join(DREG, '6002.json'), JSON.stringify({ pid: 6002, sessionId: '0c1d2e3f-3333-4222-8333-944455556666', cwd: BETA, status: 'busy', statusUpdatedAt: now, pidDomain: 'win32:another-machine' }));
  write(path.join(DROOT, BSLUG, '0c1d2e3f-4444-4222-8333-944455556666.jsonl'), line({ type: 'user', cwd: BETA, entrypoint: 'cli', timestamp: iso(now - 2 * 3600e3), message: { role: 'user', content: 'An earlier question' } }));
  fs.utimesSync(path.join(DROOT, BSLUG, '0c1d2e3f-4444-4222-8333-944455556666.jsonl'), new Date(now - 2 * 3600e3), new Date(now - 2 * 3600e3));
  const dtasks = async (cmd) => (cmd === 'tasklist' ? '"claude.exe","6001","Console","1","9 K"\r\n"claude.exe","6002","Console","1","9 K"\r\n' : '');
  const ds = createSessions({ root: DROOT, registryDir: DREG, platform: 'win32', hostname: 'FixtureHost', execFn: dtasks, desktop: D.createDesktop({ logFile: LOG, dataDirs: [DATA], projectsRoot: DROOT }) });
  write(LOG, `${logLines.slice(1).join('\r\n')}\r\n`);
  const dv = await ds.view({});
  const kinds = dv.sessions.map((x) => `${x.state}:${x.source}/${x.via}`);
  check('one list of every Claude here: working first, then idle, then closed, each marked with where it runs',
    kinds.slice(0, 3).every((k) => k.startsWith('working:')) && kinds.includes('working:cli/terminal') && kinds.includes('working:desktop/code') && kinds.includes('working:desktop/bridge') && kinds.indexOf('working:desktop/bridge') < kinds.findIndex((k) => k.startsWith('closed')), JSON.stringify(kinds));
  check('a registry entry from another machine opens nothing, whatever now holds its pid', !dv.sessions.some((x) => x.id === '0c1d2e3f-3333-4222-8333-944455556666'));
  const codeS = dv.sessions.find((x) => x.id === CODE);
  check('the desktop\'s Code session is open and working while the app runs and a turn is open, with its own title', codeS?.open && codeS.title === 'Plates, second pass' && codeS.why.method === 'inferred-activity' && dv.desktop?.running === true && dv.counts.desktop >= 2);
  const chatS = dv.sessions.find((x) => x.via === 'bridge' && x.state === 'working');
  const cd = await ds.view({ session: chatS.id });
  check('a desktop chat opens in Sessions with its bridge work as the feed and no words of its own',
    cd.focus === chatS.id && cd.detail.bridge?.lastChange && cd.detail.now.state === 'bridge' && /^Working in atlas · last change/.test(cd.detail.now.text) && cd.detail.feed.some((e) => e.kind === 'edit' && e.text === 'Saved 3 files here, 1 refused' && e.status === 'error') && cd.detail.lanes.length === 0, JSON.stringify(cd.detail.now));
  const dact = await ds.activity({ since: now - 12 * 3600e3 });
  const w = dact.sessions.find((x) => x.id === WID);
  check('activity(): a terminal session at work, its action under way, the turn\'s tokens and its commands still running',
    w?.state === 'working' && w.name === 'beta-af' && w.action?.tool === 'Bash' && /engine suite/.test(w.action.text) && w.turnTokens === 1000 && w.bgRunning === 1 && w.title === 'Tune the opening book', JSON.stringify(w));
  const dwork = await ds.projectWork(ASLUG, { since: now - 12 * 3600e3 });
  const cards = dwork.items.filter((x) => x.kind === 'session');
  check('the board gets a card for each session at work in the project with no run going: the Code session and the chat',
    cards.length === 2 && cards.some((x) => x.id === CODE && x.source === 'desktop' && x.via === 'code' && x.title === 'Plates, second pass' && x.latest?.tool === 'Bash' && x.outTokens === 45) && cards.some((x) => x.via === 'bridge' && x.lastChange && x.latest?.text), JSON.stringify(cards));
  check('a session whose workflow run is going is left to the run\'s card', (await ds.projectWork(ASLUG, { since: now - 12 * 3600e3, busy: new Set([CODE]) })).items.filter((x) => x.kind === 'session').length === 1);

  // The rail with working sessions.
  const R = railOf({ shown: 'S', sessions: [
    { id: WID, slug: 'B', source: 'cli', via: 'terminal', name: 'beta-af', state: 'working', open: true, title: 'Tune the opening book', action: { tool: 'Bash', text: 'Run the engine suite' }, turnStart: now - 120000, bgRunning: 2 },
    { id: 'desktop-x', slug: D.DESKTOP_GROUP, source: 'desktop', via: 'bridge', name: 'Claude desktop', state: 'working', open: true, action: { text: 'Saved 2 files here' }, lastChange: now - 60000 },
    { id: 'e', slug: 'E', source: 'cli', state: 'waiting', open: true, lastTurnEnd: now - 10 * 60000 },
    { id: 'o', slug: 'O', source: 'cli', state: 'closed', lastTurnEnd: now - 2 * 3600e3 },
    { id: 'h', slug: 'H', source: 'cli', state: 'working', open: true },
    { id: 's', slug: 'S', source: 'cli', state: 'working', open: true },
  ], hidden: ['H'], now });
  check('elsewhereOf: a session at work in another project is live there, with its name, title, action and commands',
    R.B?.sessions === 1 && R.B.shells === 2 && R.B.working[0]?.name === 'beta-af' && R.B.working[0].action === 'Run the engine suite' && R.B.live[0] === 'beta-af working · Tune the opening book', JSON.stringify(R.B));
  check('elsewhereOf: a turn that ended in the last hour is ended news; older, private and the shown project are left out', R.E?.ended === now - 10 * 60000 && R.E.sessions === 0 && !R.O && !R.H && !R.S);
  check('elsewhereOf: a chat in no project joins the Claude desktop group', R[D.DESKTOP_GROUP]?.group === true && R[D.DESKTOP_GROUP].name === 'Claude desktop' && R[D.DESKTOP_GROUP].sessions === 1);
  const pageState = { project: { slug: 'S', name: 'Shown' }, projects: [{ slug: 'S', last: now }, { slug: 'B', last: now - 1 }], runs: [], work: { since: now - 3600e3, items: [{ kind: 'session', session: CODE, id: CODE, source: 'desktop', via: 'code', label: 'Claude desktop', title: 'Plates', status: 'running', started: now - 60000, last: now - 5000, outTokens: 45, latest: { t: now - 5000, kind: 'tool', tool: 'Bash', text: 'Export the legend' } }] }, elsewhere: R, private: ['H'], attention: {} };
  const pb = M.boardOf(pageState, now);
  check('the page: a session at work is a Live card of kind session, with its title, action, clock and the turn\'s tokens',
    pb.live.length === 1 && pb.live[0].kind === 'session' && pb.live[0].title === 'Plates' && pb.live[0].tokens === 45 && pb.live[0].tokensKind === 'turn' && pb.live[0].identity.startsWith('desktop session') && pb.done.length === 0, JSON.stringify(pb.live[0]));
  const pe = M.elsewhereOf(pageState, now);
  check('the page: Elsewhere counts working sessions and their commands as live, so starting one raises the pill',
    pe.find((e) => e.slug === 'B')?.live === 3 && pe.find((e) => e.slug === D.DESKTOP_GROUP)?.group === true && M.liveIn(pageState, 'B') === 3 && M.liveIn(pageState, 'S') === 1);
  check('the page: Follow activity never moves to the Claude desktop group, which is no project', M.followTarget({ ...pageState, work: { items: [] }, elsewhere: { [D.DESKTOP_GROUP]: R[D.DESKTOP_GROUP] } }, 'S') !== D.DESKTOP_GROUP);
  check('the page: a session is a terminal session, the Code tab or a desktop chat', M.sessionKind('cli', 'terminal') === 'terminal session' && M.sessionKind('desktop', 'code') === 'desktop session' && M.sessionKind('desktop', 'bridge') === 'desktop chat');

  // A session's workflow count agrees with the run: running while its agents write, journal or not.
  const WR = path.join(DROOT, BSLUG, WID, 'subagents', 'workflows', 'wf_desk-001');
  write(path.join(WR, 'journal.jsonl'), line({ type: 'started', agentId: 'wa1', phase: 'Build' }));
  write(path.join(WR, 'agent-wa1.meta.json'), JSON.stringify({ description: 'build:long', workflowPhase: 'Build' }));
  write(path.join(WR, 'agent-wa1.jsonl'), line({ type: 'assistant', timestamp: iso(now - 10000), message: { content: [{ type: 'text', text: 'still at it' }] } }));
  for (const f of ['journal.jsonl', 'agent-wa1.meta.json']) fs.utimesSync(path.join(WR, f), new Date(now - 45 * 60000), new Date(now - 45 * 60000));
  fs.utimesSync(WR, new Date(now - 45 * 60000), new Date(now - 45 * 60000));
  const dc = createCollector({ root: DROOT });
  const ds2 = createSessions({ root: DROOT, registryDir: DREG, platform: 'win32', hostname: 'FixtureHost', execFn: dtasks, collector: dc });
  const wfS = (await ds2.view({ session: WID })).sessions.find((x) => x.id === WID);
  const wfRun = (await dc.state(BSLUG)).runs.find((r) => r.id === 'wf_desk-001');
  check('a session\'s workflowsRunning reads 1 while its run is running, its journal 45 min old', wfS?.workflowsRunning === 1 && wfRun?.status === 'running', JSON.stringify({ s: wfS?.workflowsRunning, r: wfRun?.status }));
  dc.close();

  // The service with the desktop source.
  const dsrv = await startServer({ port: 0, root: DROOT, token: 'tok-d', version: VERSION, stateDir: path.join(DT, 'state'), indexDelayMs: 60000, watch: false, registryDir: DREG, sessionOpts: { platform: 'win32', hostname: 'FixtureHost', execFn: dtasks }, desktop: { logFile: LOG, dataDirs: [DATA] } });
  const dstate = JSON.parse((await get(dsrv.port, `/api/state?project=${ASLUG}`)).body);
  check('/api/state: the board carries the project\'s sessions at work, the rail the terminal session working elsewhere',
    dstate.work.items.filter((x) => x.kind === 'session').length === 2 && dstate.elsewhere?.[BSLUG]?.sessions === 1 && dstate.elsewhere[BSLUG].working[0].name === 'beta-af', JSON.stringify(dstate.elsewhere));
  const dsess = JSON.parse((await get(dsrv.port, `/api/sessions?session=${chatS.id}`)).body);
  check('/api/sessions takes a desktop chat\'s id, and only of its form', dsess.focus === chatS.id && dsess.desktop?.running === true && JSON.parse((await get(dsrv.port, '/api/sessions?session=desktop-../x')).body).following === true);
  await dsrv.close();
  const sjs = fs.readFileSync(path.join(HERE, 'web', 'sessions.js'), 'utf8');
  const bjs = fs.readFileSync(path.join(HERE, 'web', 'board.js'), 'utf8');
  check('the page marks each session with where it runs, and says what the desktop app is doing', /MARK\[s\.via\]/.test(sjs) && /id="sess-desktop"/.test(fs.readFileSync(path.join(HERE, 'web', 'index.html'), 'utf8')) && /drawChatHero/.test(sjs) && /iconOf\(c\)/.test(bjs) && /actOf\(e\)/.test(bjs));
}

/* ---------- reviews: a session's questions, answered at the page ---------- */

{
  const RD = path.join(TMP, 'reviews-lib');
  const until = async (fn, ms = 4000) => {
    for (const t = Date.now(); Date.now() - t < ms;) {
      if (await fn()) return true;
      await new Promise((r) => setTimeout(r, 20));
    }
    return false;
  };
  const threw = (fn) => {
    try {
      fn();
      return null;
    } catch (err) {
      return err;
    }
  };
  // An invented review: two questions, two approvals and a check, nothing from a real project.
  const SAMPLE = () => ({
    title: 'Plate layout before the build',
    summary: 'Calls needed before the plate pages are built.',
    extra: 'dropped',
    sections: [
      { title: 'Layout', blurb: 'How the pages open.', items: [
        { id: 'columns', kind: 'question', title: 'How many columns?', why: 'Two leave wide gutters.', hint: 'Three matches the board.', options: [{ k: 'two', label: 'Two columns', default: true }, { k: 'three', label: 'Three columns', detail: 'Tighter cards' }] },
        { id: 'legend', kind: 'question', title: 'Where does the legend sit?', why: 'It can float or take a strip.', options: [{ k: 'strip', label: 'A strip', default: true }, { k: 'float', label: 'Floating' }] },
      ] },
      { title: 'Changes', items: [
        { id: 'rename', kind: 'approval', title: 'Rename plates.js', detail: 'It draws one plate now.', depends: ['columns'], links: ['https://example.com/plan', 'docs/PLATES.md'] },
        { id: 'drop', kind: 'approval', title: 'Remove the print stylesheet', detail: 'Nothing links it.' },
        { kind: 'check', title: 'The sample data is backed up?' },
      ] },
    ],
  });

  const good = RV.validate(SAMPLE());
  check('validate: a well-formed review passes, unknown fields are dropped and an item without an id gets one', good.ok && !('extra' in good.review) && good.review.sections[1].items[2].id === 's2-3' && good.review.sections[0].items[0].other === true, JSON.stringify(good.errors));
  const bad = (mut) => {
    const s = SAMPLE();
    mut(s);
    return RV.validate(s).errors.join(' | ');
  };
  check('validate: every broken field is named with where it is', [
    [bad((s) => { delete s.title; }), /title is required/],
    [bad((s) => { delete s.sections[0].items[0].why; }), /sections\[0\]\.items\[0\]\.why is required/],
    [bad((s) => { s.sections[0].items[0].options = [{ k: 'a', label: 'A', default: true }]; }), /options needs at least 2/],
    [bad((s) => { s.sections[0].items[0].options[1].default = true; }), /exactly one option is marked "default": true; 2 are/],
    [bad((s) => { s.sections[0].items[0].options[1].k = 'other'; }), /cannot be "other"/],
    [bad((s) => { s.sections[0].items[1].id = 'columns'; }), /"columns" is used twice/],
    [bad((s) => { s.sections[1].items[0].kind = 'poll'; }), /kind must be question, approval or check, not "poll"/],
    [bad((s) => { s.sections[1].items[0].depends = ['nowhere']; }), /names "nowhere", which is no item/],
    [bad((s) => { s.title = 'x'.repeat(201); }), /201 characters long; the most is 200/],
    [bad((s) => { s.sections[1].items[0].links = ['https://exa mple']; }), /not one/],
    [bad((s) => { s.sections[0].items = Array.from({ length: 101 }, (_, i) => ({ kind: 'check', title: `c${i}` })); }), /the most is 100/],
    [bad((s) => { s.session = 'not-a-uuid'; }), /session must be/],
  ].every(([text, re]) => re.test(text)));
  check('validate: what is no object is refused in a sentence', !RV.validate([]).ok && /JSON object/.test(RV.validate('x').errors[0]));

  const T0 = new Date(2026, 10, 19, 12, 5).getTime();
  const r1 = RV.create(RD, SAMPLE(), { now: T0, project: 'C--fixture-work-plates', projectName: 'plates', session: '0a1b2c3d-1111-4222-8333-944455556666' });
  const r2 = RV.create(RD, SAMPLE(), { now: T0 });
  check('create: the id is the local date and time and a slug, never reused within the minute', r1.id === '2026-11-19-1205-plate-layout-before-the-build' && r2.id === `${r1.id}-2` && RM.validId(r1.id));
  check('create: the file is the review, open with no answers, and no temporary file is left', JSON.parse(fs.readFileSync(path.join(RD, `${r1.id}.json`), 'utf8')).status === 'open' && fs.readdirSync(RD).every((f) => f.endsWith('.json')) && r1.session === '0a1b2c3d-1111-4222-8333-944455556666');
  const invalid = threw(() => RV.create(RD, { title: 'x' }));
  check('create: an invalid review is refused with its errors and writes nothing', invalid?.code === 'invalid' && invalid.errors.length > 0 && fs.readdirSync(RD).length === 2);
  {
    const f = path.join(RD, 'atomic.txt');
    fs.writeFileSync(f, 'old');
    RV.writeAtomic(f, 'new and whole');
    check('writeAtomic: the file is replaced whole, and its temporary file is gone', fs.readFileSync(f, 'utf8') === 'new and whole' && !fs.readdirSync(RD).some((x) => x.endsWith('.tmp')));
    fs.rmSync(f);
  }

  const a1 = RV.answer(RD, r1.id, 'columns', { pick: 'three', note: 'tighter is fine' }, { now: T0 + 1000 });
  check('answer: a pick and a note are saved with their time, and the lock is let go', a1.answers.columns.pick === 'three' && a1.answers.columns.note === 'tighter is fine' && RV.read(RD, r1.id).updatedAt === T0 + 1000 && !fs.readdirSync(RD).some((x) => x.endsWith('.lock')));
  RV.answer(RD, r1.id, 'columns', { pick: 'two' });
  check('answer: the latest write wins', RV.read(RD, r1.id).answers.columns.pick === 'two' && RV.read(RD, r1.id).answers.columns.note === '');
  RV.answer(RD, r1.id, 'columns', { pick: null, note: '' });
  check('answer: an empty answer clears the item', !RV.read(RD, r1.id).answers.columns);
  check('answer: a pick the item does not take, an unknown item, a long note and an unknown review are refused', threw(() => RV.answer(RD, r1.id, 'rename', { pick: 'two' }))?.status === 400
    && threw(() => RV.answer(RD, r1.id, 'nope', { pick: 'yes' }))?.status === 404 && threw(() => RV.answer(RD, r1.id, 'drop', { note: 'x'.repeat(4001) }))?.code === 'bad-note'
    && threw(() => RV.answer(RD, '2026-01-01-0000-none', 'drop', { pick: 'flag' }))?.code === 'missing');

  RV.answer(RD, r1.id, 'legend', { pick: 'other' });
  const nn = threw(() => RV.handOff(RD, r1.id));
  check('hand-off: "something else" without its note refuses it, naming the item', nn?.code === 'needs-note' && nn.items.join() === 'legend' && /Where does the legend sit\?$/.test(nn.message) && RV.read(RD, r1.id).status === 'open', nn?.message);
  RV.answer(RD, r1.id, 'legend', { pick: 'other', note: 'Under the title' });
  RV.answer(RD, r1.id, 'rename', { pick: 'approve' });
  RV.answer(RD, r1.id, 'drop', { pick: 'flag', note: 'Keep it a release' });
  check('the model: progress counts the answered, the defaults to come and the flags', RM.progressText(RM.progress(RV.read(RD, r1.id))) === '3 of 5 answered · 1 question takes its default at hand-off · 1 with no answer · 1 flagged', RM.progressText(RM.progress(RV.read(RD, r1.id))));
  const shownOpen = RV.showJson(RV.read(RD, r1.id));
  check('show, open: an unanswered question already reads as its default, marked as such', shownOpen.answers.columns.pick === 'two' && shownOpen.answers.columns.source === 'default' && shownOpen.answers['s2-3'].pick === null && shownOpen.answers.legend.label === 'Something else');
  const h1 = RV.handOff(RD, r1.id, { now: T0 + 5000 });
  check('hand-off: an open question takes its default, and the record says which did and what went unanswered', h1.status === 'handed-off' && h1.answers.columns.pick === 'two' && h1.answers.columns.defaulted === true && h1.handoff.defaulted.join() === 'columns' && h1.handoff.unanswered.join() === 's2-3' && h1.handoff.at === T0 + 5000);
  check('hand-off: the review then takes no answers and no second hand-off', threw(() => RV.answer(RD, r1.id, 'drop', { pick: 'approve' }))?.code === 'not-open' && threw(() => RV.handOff(RD, r1.id))?.status === 409);
  const txt = RV.showText(RV.read(RD, r1.id));
  check('show, as text: each answer, the default taken at hand-off and the notes', /answer: two \(Two columns\) \(the default, taken at hand-off\)/.test(txt) && /note: Under the title/.test(txt) && /answer: \(no answer\)/.test(txt) && /Took their defaults at hand-off: columns/.test(txt) && /1 took its default at hand-off/.test(txt), txt);
  check('close: a review closes once, and closing it again changes nothing', RV.close(RD, r1.id, { now: T0 + 9000 }).status === 'closed' && RV.close(RD, r1.id).closedAt === T0 + 9000);

  // Reading is strict: a file broken by hand is reported and skipped, never guessed at.
  fs.writeFileSync(path.join(RD, '2026-11-19-1300-broken.json'), '{ "schema": 1, "id": "2026-11-19-1300-broken"');
  fs.writeFileSync(path.join(RD, '2026-11-19-1301-wrong.json'), JSON.stringify({ schema: 1, id: '2026-11-19-1301-wrong', status: 'open', createdAt: 1, title: 'x', sections: [{ title: 's', items: [{ kind: 'question', title: 'q' }] }] }));
  fs.writeFileSync(path.join(RD, 'not-a-review.json'), '{}');
  const reported = [];
  const rows = RV.list(RD, { onBad: (f) => reported.push(path.basename(f)) });
  check('list: open first, the broken files reported and skipped, files of another name ignored', rows.map((r) => r.status).join() === 'open,closed' && rows[0].id === r2.id && reported.sort().join() === '2026-11-19-1300-broken.json,2026-11-19-1301-wrong.json' && rows[0].counts.items === 5);
  check('read: a malformed review is an error that says so, a missing one is null', threw(() => RV.read(RD, '2026-11-19-1300-broken'))?.code === 'malformed' && RV.read(RD, '2026-11-19-1302-none') === null && RV.read(RD, '../x') === null);

  // wait: woken by the change, not by looking again and again.
  {
    const w = RV.waitFor(RD, r2.id, { timeoutMs: 5000 });
    setTimeout(() => RV.handOff(RD, r2.id), 150);
    const t = Date.now();
    const got = await w;
    check('waitFor: resolves as soon as another writer hands the review off', got.state === 'handed-off' && got.review.handoff.defaulted.join() === 'columns,legend' && Date.now() - t < 3000, `${got.state} after ${Date.now() - t} ms`);
    const r3 = RV.create(RD, SAMPLE(), { now: T0 + 120000 });
    const to = await RV.waitFor(RD, r3.id, { timeoutMs: 200 });
    check('waitFor: times out on a review still open', to.state === 'timeout' && to.review.status === 'open');
    const cw = RV.waitFor(RD, r3.id, { timeoutMs: 5000 });
    setTimeout(() => RV.close(RD, r3.id), 100);
    check('waitFor: a review closed without a hand-off ends the wait as closed', (await cw).state === 'closed' && !(await cw).review.handoff);
    check('waitFor: a review that is not there is missing', (await RV.waitFor(RD, '2026-11-19-1302-none', { timeoutMs: 1000 })).state === 'missing');
  }
  check('the model: an address #reviews/<id> opens a review, #reviews the list, anything else neither', RM.routeOf(`#reviews/${r1.id}`)?.id === r1.id && RM.routeOf('#reviews')?.id === null && RM.routeOf('#reviews/..%2Fx')?.id === null && RM.routeOf('#view=live') === null);
  check('the model: open reviews sort first, newest first within each status', RM.sortReviews([{ status: 'closed', createdAt: 9 }, { status: 'open', createdAt: 1 }, { status: 'handed-off', createdAt: 5 }, { status: 'open', createdAt: 3 }]).map((x) => `${x.status}${x.createdAt}`).join() === 'open3,open1,handed-off5,closed9');

  /* The command line, whether or not the service runs. */
  const RS = path.join(TMP, 'state-rv');
  const RROOT = path.join(TMP, 'projects-rv');
  const RSID = '0b1c2d3e-5555-4666-8777-988899990000';
  write(path.join(RROOT, 'C--fixture-work-atlas', `${RSID}.jsonl`), line({ type: 'user', message: { content: 'hi' } }));
  const renv = { ...process.env, AGENT_WATCH_STATE: RS };
  delete renv.CLAUDE_CODE_SESSION_ID;
  delete renv.CLAUDE_PID;
  const rcli = (args, { env = {}, input } = {}) => spawnSync(process.execPath, [path.join(HERE, 'agent-watch.mjs'), 'review', ...args], { encoding: 'utf8', input, env: { ...renv, ...env } });
  const sampleFile = path.join(TMP, 'sample-review.json');
  fs.writeFileSync(sampleFile, `﻿${JSON.stringify(SAMPLE())}`);
  const made = rcli(['new', sampleFile, '--root', RROOT], { env: { CLAUDE_CODE_SESSION_ID: RSID } });
  const madeId = (/Review (\S+) is waiting/.exec(made.stdout) || [])[1];
  check('review new: validates, writes, prints the id and the page\'s link, exit 0', made.status === 0 && RM.validId(madeId) && made.stdout.includes(`http://127.0.0.1:4300/#reviews/${madeId}`) && /2 questions, 2 approvals, 1 check/.test(made.stdout) && fs.existsSync(path.join(RS, 'reviews', `${madeId}.json`)), made.stdout + made.stderr);
  const madeRec = RV.read(path.join(RS, 'reviews'), madeId);
  check('review new: the session comes from CLAUDE_CODE_SESSION_ID and the project from the folder holding its transcript', madeRec.session === RSID && madeRec.project === 'C--fixture-work-atlas');
  const piped = rcli(['new', '-', '--json', '--port', '4399'], { input: JSON.stringify({ ...SAMPLE(), title: 'From a pipe' }) });
  const pj = JSON.parse(piped.stdout || '{}');
  check('review new -: reads the review from a pipe; --json gives the id, link and file', piped.status === 0 && /from-a-pipe$/.test(pj.id) && pj.url === `http://127.0.0.1:4399/#reviews/${pj.id}` && pj.service === false && pj.session === null, piped.stdout + piped.stderr);
  const inv = rcli(['new', '-'], { input: JSON.stringify({ title: 'Broken', sections: [{ title: 's', items: [{ kind: 'question', title: 'q', options: [] }] }] }) });
  check('review new: a review that does not validate exits 3, listing what is wrong', inv.status === REVIEW_EXIT.invalid && /why is required/.test(inv.stderr) && /options needs at least 2/.test(inv.stderr), inv.stderr);
  check('review new: JSON that does not parse exits 3, a missing file 1, no file 2', rcli(['new', '-'], { input: '{ nope' }).status === 3 && rcli(['new', path.join(TMP, 'nowhere.json')]).status === 1 && rcli(['new']).status === 2);
  const lst = rcli(['list']);
  check('review list: every review, open first, with its counts', lst.status === 0 && lst.stdout.includes(madeId) && lst.stdout.includes('From a pipe') && /0 of 5 answered, 2 to take their defaults/.test(lst.stdout), lst.stdout);
  RV.close(path.join(RS, 'reviews'), pj.id);
  const lj = JSON.parse(rcli(['list', '--open', '--json']).stdout);
  check('review list --open --json: only the open ones, as JSON', lj.length === 1 && lj[0].id === madeId && lj[0].status === 'open');
  const sh = rcli(['show', madeId]);
  check('review show: the answers as text, defaults applied', sh.status === 0 && /Status: open/.test(sh.stdout) && /answer: two \(Two columns\) \(the default; it stands unless answered\)/.test(sh.stdout), sh.stdout);
  check('review show: an id of the wrong form exits 2, one that names nothing 1', rcli(['show', '../x']).status === 2 && rcli(['show', '2026-01-01-0000-none']).status === 1);
  const wt = rcli(['wait', madeId, '--timeout', '1']);
  check('review wait: a review still open times out with exit 4', wt.status === REVIEW_EXIT.timeout && /still open after 1 s/.test(wt.stderr), wt.stderr);
  {
    const waiter = spawn(process.execPath, [path.join(HERE, 'agent-watch.mjs'), 'review', 'wait', madeId, '--timeout', '30', '--json'], { env: renv });
    let out = '';
    waiter.stdout.on('data', (d) => { out += d; });
    const code = new Promise((r) => waiter.on('exit', r));
    await new Promise((r) => setTimeout(r, 600));
    RV.answer(path.join(RS, 'reviews'), madeId, 'rename', { pick: 'defer', note: 'after the release' });
    RV.handOff(path.join(RS, 'reviews'), madeId);
    const exit = await Promise.race([code, new Promise((r) => setTimeout(() => r('still waiting'), 8000))]);
    const body = exit === 0 ? JSON.parse(out) : null;
    check('review wait: a waiting process wakes on the hand-off, exits 0 and prints every answer', exit === 0 && body.status === 'handed-off' && body.answers.rename.pick === 'defer' && body.answers.columns.source === 'default' && body.defaulted.join() === 'columns,legend', `${exit} ${out.slice(0, 200)}`);
    if (exit !== 0) waiter.kill();
  }
  const cl = rcli(['close', madeId]);
  check('review close: closes it, exit 0; wait on it then reads back the hand-off, exit 0', cl.status === 0 && /is closed\./.test(cl.stdout) && rcli(['wait', madeId]).status === 0);
  check('review wait: a review closed without a hand-off exits 5', rcli(['wait', pj.id]).status === REVIEW_EXIT.closed);
  check('review: no command, an unknown one, a bad --timeout or --session exit 2', rcli([]).status === 2 && rcli(['vote']).status === 2 && rcli(['wait', madeId, '--timeout', '-1']).status === 2 && rcli(['new', '-', '--session', 'abc']).status === 2 && rcli(['list', 'extra']).status === 2);

  /* The service: the list, one review, and the page's writes behind their guard. */
  const rsrv = await startServer({ port: 0, root: RROOT, version: VERSION, stateDir: path.join(TMP, 'state-rv-srv'), indexDelayMs: 60000, watch: false, registryDir: path.join(TMP, 'no-registry') });
  const RP = rsrv.port;
  const SRD = path.join(TMP, 'state-rv-srv', 'reviews');
  const open1 = RV.create(SRD, SAMPLE(), { session: RSID, project: 'C--fixture-work-atlas' });
  const send = (p, body, headers = {}) => new Promise((resolve) => {
    const data = typeof body === 'string' ? body : JSON.stringify(body);
    const req = http.request({ host: '127.0.0.1', port: RP, path: p, method: 'POST', headers: { 'Content-Length': Buffer.byteLength(data), ...headers } }, (res) => {
      let b = '';
      res.on('data', (d) => { b += d; });
      res.on('end', () => {
        let j = null;
        try {
          j = JSON.parse(b);
        } catch { /* text */ }
        resolve({ status: res.statusCode, body: j, text: b });
      });
    });
    req.on('error', () => resolve({ status: 0 }));
    req.end(data);
  });
  const lr = JSON.parse((await get(RP, '/api/reviews')).body);
  const TOKEN = lr.token;
  const ORIGIN = `http://127.0.0.1:${RP}`;
  const ok = { Origin: ORIGIN, 'Content-Type': 'application/json', 'X-Agent-Watch-Write': TOKEN };
  check('/api/reviews: the reviews, open first, and the token the page writes with', lr.reviews.length === 1 && lr.reviews[0].id === open1.id && lr.reviews[0].counts.items === 5 && typeof TOKEN === 'string' && TOKEN.length >= 32);
  const one = JSON.parse((await get(RP, `/api/review?id=${open1.id}`)).body);
  check('/api/review: one review in full; a bad id 400, an unknown one 404', one.review.sections.length === 2 && one.token === TOKEN && (await get(RP, '/api/review?id=..%2Fx')).status === 400 && (await get(RP, '/api/review?id=2026-01-01-0000-none')).status === 404);
  const st = JSON.parse((await get(RP, '/api/state')).body);
  check('/api/state carries the reviews: how many wait, the newest change and the session that asked', st.reviews?.waiting === 1 && st.reviews.sessions[RSID] === 1 && st.reviews.latest === open1.updatedAt && st.reviews.open[0].title === 'Plate layout before the build');
  const ans = { id: open1.id, item: 'rename', answer: { pick: 'flag', note: 'Not yet' } };
  check('the write guard: another site\'s Origin, none at all, or a cross-site fetch is refused', (await send('/api/review/answer', ans, { ...ok, Origin: 'https://evil.example' })).status === 403
    && (await send('/api/review/answer', ans, { 'Content-Type': 'application/json', 'X-Agent-Watch-Write': TOKEN })).body?.code === 'origin'
    && (await send('/api/review/answer', ans, { ...ok, 'Sec-Fetch-Site': 'cross-site' })).status === 403
    && (await send('/api/review/answer', ans, { ...ok, Origin: `http://localhost:${RP + 1}` })).status === 403);
  const wrongToken = await send('/api/review/answer', ans, { ...ok, 'X-Agent-Watch-Write': 'nope' });
  check('the write guard: a wrong token is refused and says to reload; text/plain is refused', wrongToken.status === 403 && wrongToken.body.code === 'token' && (await send('/api/review/answer', ans, { ...ok, 'Content-Type': 'text/plain' })).status === 415);
  check('the write guard: a body over 64 KB is refused, and so is JSON that does not parse', (await send('/api/review/answer', { ...ans, pad: 'x'.repeat(70000) }, ok)).status === 413 && (await send('/api/review/answer', '{ nope', ok)).status === 400);
  check('nothing was written past the guard', !RV.read(SRD, open1.id).answers.rename);
  const good1 = await send('/api/review/answer', ans, ok);
  check('POST /api/review/answer: saved, and the review comes back', good1.status === 200 && good1.body.review.answers.rename.pick === 'flag' && RV.read(SRD, open1.id).answers.rename.note === 'Not yet');
  check('POST /api/review/answer: a pick the item does not take is a 400 with the reason', (await send('/api/review/answer', { id: open1.id, item: 'rename', answer: { pick: 'two' } }, ok)).body.code === 'bad-pick');
  const ho = await send('/api/review/handoff', { id: open1.id }, ok);
  check('POST /api/review/handoff: the defaults applied, the record kept', ho.status === 200 && ho.body.review.status === 'handed-off' && ho.body.review.handoff.defaulted.join() === 'columns,legend');
  check('after the hand-off an answer is a 409, and /api/state counts none waiting', (await send('/api/review/answer', ans, ok)).status === 409 && JSON.parse((await get(RP, '/api/state')).body).reviews.waiting === 0);
  /* Promises: a producer's catalog read, the page's verdicts appended beside it. */
  const PRD = path.join(TMP, 'state-rv-srv', 'promises');
  const noCat = JSON.parse((await get(RP, '/api/promises')).body);
  check('/api/promises without a catalog says none is there, and carries the token', noCat.available === false && noCat.token === TOKEN);
  fs.mkdirSync(PRD, { recursive: true });
  const PID1 = 'a1b2c3d4e5f6';
  const PID2 = '0f0f0f0f0f0f';
  fs.writeFileSync(path.join(PRD, 'catalog.json'), JSON.stringify({ made: '2026-12-15T20:00:00+00:00', tool: 'fixture', records: 9, count: 2, items: [
    { id: PID1, ts: '2026-12-15T19:00:00+00:00', decision: 'block', why: 'promise', sentence: "I'll add the row now.", match: "I'll add the row now.", session: RSID, cwd: '', hint: 'held open' },
    { id: PID2, ts: '2026-12-14T19:00:00+00:00', decision: 'allow', why: 'user-gated', sentence: "Say which and I'll do it.", match: '', session: '', cwd: '', hint: '' },
  ] }));
  const pl1 = JSON.parse((await get(RP, '/api/promises')).body);
  check('/api/promises: the items newest first, every one unsorted, counted by kind', pl1.available && pl1.items[0].id === PID1 && pl1.counts.unsorted === 2 && pl1.counts.byWhy['user-gated'] === 1);
  check('POST /api/promises/verdict: a bad id or verdict is a 400, an unknown id a 404, the guard holds',
    (await send('/api/promises/verdict', { id: 'nope', verdict: 'kept' }, ok)).status === 400
    && (await send('/api/promises/verdict', { id: PID1, verdict: 'maybe' }, ok)).status === 400
    && (await send('/api/promises/verdict', { id: 'ffffffffffff', verdict: 'kept' }, ok)).status === 404
    && (await send('/api/promises/verdict', { id: PID1, verdict: 'kept' }, { ...ok, 'X-Agent-Watch-Write': 'nope' })).status === 403);
  const pv = await send('/api/promises/verdict', { id: PID1, verdict: 'broken', note: 'never done' }, ok);
  const pl2 = JSON.parse((await get(RP, '/api/promises?verdict=broken')).body);
  check('POST /api/promises/verdict: saved, the item comes back, and the filter finds it', pv.status === 200 && pv.body.item.verdict === 'broken' && pl2.items.length === 1 && pl2.items[0].note === 'never done' && pl2.counts.unsorted === 1);
  await send('/api/promises/verdict', { id: PID1, verdict: 'clear' }, ok);
  const pl3 = JSON.parse((await get(RP, '/api/promises?verdict=unsorted')).body);
  check('a verdict of clear takes it back, and the verdicts are a file of their own', pl3.items.length === 2 && fs.readFileSync(path.join(PRD, 'verdicts.jsonl'), 'utf8').trim().split('\n').length === 2);
  check('POST /api/review/close closes it; any other POST is still refused', (await send('/api/review/close', { id: open1.id }, ok)).body.review.status === 'closed' && (await send('/api/review/nope', {}, ok)).status === 405 && (await get(RP, '/api/reviews', { method: 'DELETE' })).status === 405);

  /* The page: reviews.js drawn into a small DOM, talking to the service above. */
  {
    const BOOL = new Set(['hidden', 'disabled', 'checked']);
    const PROP = new Set(['id', 'value', 'name', 'type', 'title', 'href']);
    const doc = { activeElement: null, title: '', hidden: true, addEventListener() {} };
    const tokens = (s) => [...s.matchAll(/([a-z]+)|#([\w-]+)|\.([\w-]+)|\[([\w-]+)(?:="([^"]*)")?\]/gi)];
    class El {
      constructor(tag) {
        Object.assign(this, { nodeType: 1, tagName: tag.toUpperCase(), children: [], attrs: {}, on: {}, style: {}, dataset: {}, parent: null, hidden: false, disabled: false, checked: false, value: '', id: '', title: '', name: '', type: '' });
      }
      get className() { return this.attrs.class || ''; }
      set className(v) { this.attrs.class = String(v); }
      get classList() {
        const list = () => this.className.split(/\s+/).filter(Boolean);
        const cl = { contains: (c) => list().includes(c), add: (...c) => { this.className = [...new Set([...list(), ...c])].join(' '); }, remove: (...c) => { this.className = list().filter((x) => !c.includes(x)).join(' '); } };
        cl.toggle = (c, f = !cl.contains(c)) => ((f ? cl.add(c) : cl.remove(c)), f);
        return cl;
      }
      get textContent() { return this.children.map((c) => (c.nodeType === 3 ? c.data : c.textContent)).join(''); }
      set textContent(v) { this.replaceChildren(String(v)); }
      get firstChild() { return this.children[0] || null; }
      setAttribute(k, v) {
        this.attrs[k] = String(v);
        if (BOOL.has(k)) this[k] = true;
        else if (PROP.has(k)) this[k] = String(v);
        else if (k.startsWith('data-')) this.dataset[k.slice(5).replace(/-(\w)/g, (_, c) => c.toUpperCase())] = String(v);
      }
      getAttribute(k) { return BOOL.has(k) ? (this[k] ? '' : null) : k in this.attrs ? this.attrs[k] : null; }
      hasAttribute(k) { return this.getAttribute(k) !== null; }
      removeAttribute(k) { delete this.attrs[k]; if (BOOL.has(k)) this[k] = false; }
      toggleAttribute(k, f = !this.hasAttribute(k)) { if (f) this.setAttribute(k, ''); else this.removeAttribute(k); return f; }
      append(...kids) {
        for (const k of kids) {
          const n = k?.nodeType ? k : { nodeType: 3, data: String(k) };
          if (n.parent) n.parent.children = n.parent.children.filter((c) => c !== n);
          n.parent = this;
          this.children.push(n);
        }
      }
      replaceChildren(...kids) { this.children = []; this.append(...kids); }
      addEventListener(t, fn) { (this.on[t] ||= []).push(fn); }
      fire(t) { for (const fn of this.on[t] || []) fn({ type: t, target: this, preventDefault() {} }); }
      focus() { doc.activeElement = this; }
      scrollIntoView() {}
      contains(n) { for (let x = n; x; x = x.parent) if (x === this) return true; return false; }
      matches(sel) {
        return tokens(sel).every(([, tag, id, cls, attr, val]) => (tag ? this.tagName === tag.toUpperCase() : id ? this.id === id : cls ? this.classList.contains(cls) : val === undefined ? this.hasAttribute(attr) : this.getAttribute(attr) === val));
      }
      closest(sel) { for (let x = this; x?.nodeType === 1; x = x.parent) if (x.matches(sel)) return x; return null; }
      all() { return this.children.filter((c) => c.nodeType === 1).flatMap((c) => [c, ...c.all()]); }
      querySelectorAll(sel) {
        const parts = sel.trim().split(/\s+/);
        return this.all().filter((n) => {
          if (!n.matches(parts.at(-1))) return false;
          let i = parts.length - 2;
          for (let x = n.parent; x && i >= 0; x = x.parent) if (x.nodeType === 1 && x.matches(parts[i])) i--;
          return i < 0;
        });
      }
      querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
    }
    const body = new El('body');
    Object.assign(doc, { body, createElement: (t) => new El(t), createTextNode: (s) => ({ nodeType: 3, data: String(s) }), getElementById: (id) => body.all().find((n) => n.id === id) || null, querySelector: (s) => body.querySelector(s), querySelectorAll: (s) => body.querySelectorAll(s) });
    for (const id of ['rv-list-view', 'rv-review-view', 'rv-list', 'rv-closed', 'rv-closed-sum', 'rv-closed-list', 'rv-list-count', 'review-pill', 'reviews-tab-count', 'reviews-live']) {
      const n = new El(/list$/.test(id) ? 'ul' : 'div');
      n.setAttribute('id', id);
      body.append(n);
    }
    const realFetch = globalThis.fetch;
    const errors = [];
    const saved = { document: globalThis.document, window: globalThis.window };
    Object.assign(globalThis, {
      document: doc, window: { addEventListener() {} }, CSS: { escape: (s) => s }, matchMedia: () => ({ matches: true }), requestAnimationFrame: (fn) => fn(),
      // The page's own origin, as a browser sends it on a write.
      fetch: (u, { cache, keepalive, ...o } = {}) => realFetch(new URL(u, `${ORIGIN}/`), { ...o, headers: { ...(o.headers || {}), ...(o.method === 'POST' ? { Origin: ORIGIN } : {}) } }),
    });
    const onRejection = (e) => errors.push(String(e));
    process.on('unhandledRejection', onRejection);
    try {
      const { createReviewsView } = await import('./web/reviews.js');
      const went = [];
      const view = createReviewsView({ go: (v, o) => went.push([v, o?.params]), poll() {} });
      const page = RV.create(SRD, SAMPLE(), { session: RSID, projectName: 'atlas' });
      view.pulse(JSON.parse((await get(RP, '/api/state')).body));
      const pill = doc.getElementById('review-pill');
      check('page: the masthead pill and the tab count the review waiting; its session\'s card can ask', !pill.hidden && pill.textContent === '1 review waits on you' && doc.getElementById('reviews-tab-count').textContent === '1' && view.waitingFor(RSID) === 1 && view.waitingFor('0a1b2c3d-0000-4000-8000-000000000000') === 0);
      pill.fire('click');
      check('page: the pill opens the list', went.at(-1)?.[0] === 'reviews');
      view.show(new URLSearchParams());
      await until(() => doc.getElementById('rv-list').querySelectorAll('.rv-row').length === 1);
      const row = doc.getElementById('rv-list').querySelector('.rv-row');
      check('page: the list shows the open review with its project and counts; the closed one is folded away', row?.textContent.includes('Plate layout before the build') && row.textContent.includes('atlas') && row.textContent.includes('0 of 5 answered') && !doc.getElementById('rv-closed').hidden && doc.getElementById('rv-closed-sum').textContent === 'Closed (1)', row?.textContent);
      view.show(new URLSearchParams({ review: page.id }));
      const rv = doc.getElementById('rv-review-view');
      await until(() => rv.querySelectorAll('fieldset').length === 5);
      const fsets = rv.querySelectorAll('fieldset');
      check('page: a review draws each item as a fieldset with its legend, none disabled while open', fsets.length === 5 && fsets.every((f) => f.querySelector('legend') && !f.disabled) && rv.querySelector('#rv-title')?.textContent === 'Plate layout before the build');
      const colRadios = rv.querySelectorAll('#rv-item-columns input');
      check('page: a question\'s options and "something else" as one radio group, the default badged', colRadios.length === 3 && colRadios.every((x) => x.name === 'rv-columns') && colRadios.map((x) => x.value).join() === 'two,three,other' && rv.querySelector('#rv-item-columns .rv-opt.is-default .badge')?.textContent === 'Default');
      check('page: approvals and checks as segmented radios; a depends names its item; a web link is a link, a path is code', rv.querySelectorAll('#rv-item-rename input').map((x) => x.value).join() === 'approve,flag,defer' && rv.querySelectorAll('#rv-item-s2-3 input').map((x) => x.value).join() === 'yes,no'
        && rv.querySelector('#rv-item-rename .rv-depends')?.textContent === 'Depends on How many columns?' && rv.querySelector('#rv-item-rename a')?.href === 'https://example.com/plan' && rv.querySelector('#rv-item-rename code')?.textContent === 'docs/PLATES.md');
      check('page: the progress line and the default each question will take', rv.querySelector('.rv-progress')?.textContent === '0 of 5 answered · 2 questions take their defaults at hand-off · 3 with no answer' && rv.querySelector('#rv-item-columns .rv-state')?.textContent === 'default stands: Two columns');
      const choose = (item, value) => {
        const radios = rv.querySelectorAll(`#rv-item-${item} input`);
        for (const x of radios) x.checked = x.value === value;
        radios.find((x) => x.value === value).fire('change');
      };
      choose('rename', 'approve');
      await until(() => RV.read(SRD, page.id).answers.rename?.pick === 'approve');
      check('page: a choice saves at once and says so', RV.read(SRD, page.id).answers.rename?.pick === 'approve' && (await until(() => rv.querySelector('#rv-item-rename .rv-saved')?.textContent === 'Saved')));
      const note = rv.querySelector('#rv-item-drop textarea');
      choose('drop', 'flag');
      note.value = 'Keep it one more release';
      note.fire('input');
      check('page: a note waits for the typing to stop', rv.querySelector('#rv-item-drop .rv-saved')?.textContent === 'Not saved yet' && RV.read(SRD, page.id).answers.drop?.note !== 'Keep it one more release');
      note.fire('blur');
      check('page: leaving the note saves it', await until(() => RV.read(SRD, page.id).answers.drop?.note === 'Keep it one more release' && RV.read(SRD, page.id).answers.drop.pick === 'flag'));
      choose('legend', 'other');
      const handBtn = rv.querySelector('.rv-dock .rv-actions .btn-primary');
      handBtn.fire('click');
      check('page: Hand off with "something else" and no note says what is missing and puts focus in that note', /needs a note saying what: Where does the legend sit\?$/.test(rv.querySelector('.rv-message')?.textContent) && doc.activeElement === rv.querySelector('#rv-item-legend textarea'));
      const lnote = rv.querySelector('#rv-item-legend textarea');
      lnote.value = 'Under the title';
      lnote.fire('input');
      check('page: answering clears the message', rv.querySelector('.rv-message')?.textContent === '');
      rv.querySelector('.rv-dock .rv-actions .btn').fire('click');
      check('page: Accept remaining defaults picks the default of every open question', await until(() => RV.read(SRD, page.id).answers.columns?.pick === 'two'));
      handBtn.fire('click');
      const confirm = rv.querySelector('.rv-confirm');
      check('page: Hand off asks first, naming what goes back with no answer', !confirm.hidden && confirm.textContent.includes('1 approval or check goes back with no answer: The sample data is backed up?Hand off now') && RV.read(SRD, page.id).status === 'open', confirm.textContent);
      confirm.querySelector('.btn-primary').fire('click');
      check('page: the hand-off sends what was typed, then hands off; the review turns read-only', await until(() => RV.read(SRD, page.id).status === 'handed-off' && rv.querySelectorAll('fieldset').length === 5 && rv.querySelectorAll('fieldset').every((f) => f.disabled)));
      const final = RV.read(SRD, page.id);
      check('page: every answer reached the file, and the defaults were chosen, not taken', final.answers.legend.note === 'Under the title' && final.answers.columns.pick === 'two' && !final.answers.columns.defaulted && final.handoff.defaulted.length === 0 && final.handoff.unanswered.join() === 's2-3');
      check('page: drawn and answered without an error', errors.length === 0 && !rv.textContent.includes('could not be read'), errors.join(' | '));
    } finally {
      process.off('unhandledRejection', onRejection);
      globalThis.fetch = realFetch;
      for (const k of ['CSS', 'matchMedia', 'requestAnimationFrame']) delete globalThis[k];
      if (saved.document === undefined) delete globalThis.document;
      if (saved.window === undefined) delete globalThis.window;
    }
  }
  await rsrv.close();

  const html = fs.readFileSync(path.join(HERE, 'web', 'index.html'), 'utf8');
  check('the page loads reviews.css after app.css and has the Reviews tab, its view and the masthead pill', /href="app\.css">\s*<link rel="stylesheet" href="reviews\.css">/.test(html) && /data-view="reviews"/.test(html) && /id="view-reviews"/.test(html) && /id="review-pill"/.test(html));
  const rcss = fs.readFileSync(path.join(HERE, 'web', 'reviews.css'), 'utf8');
  check('reviews.css writes no colour of its own: every one is a theme token', !rcss.split('\n').some((l) => !l.trim().startsWith('/*') && /#[0-9A-Fa-f]{3,8}\b|rgba?\(/.test(l)) && /var\(--brand\)/.test(rcss));
  check('no page file names the Instrument Serif face', fs.readdirSync(path.join(HERE, 'web')).filter((f) => /\.(css|js|html)$/.test(f)).every((f) => !/instrument serif/i.test(fs.readFileSync(path.join(HERE, 'web', f), 'utf8'))));
  check('a session\'s card asks whether its review waits', /ctx\.reviewsWaiting\?\.\(s\.id\)/.test(fs.readFileSync(path.join(HERE, 'web', 'sessions.js'), 'utf8')));
  const skill = fs.readFileSync(path.join(HERE, 'skills', 'agent-watch-review', 'SKILL.md'), 'utf8');
  const fm = /^---\nname: agent-watch-review\ndescription: (.+)\n---\n/.exec(skill.replace(/\r\n/g, '\n'));
  check('the skill opens with its name and a description of when to use it', !!fm && /decisions/.test(fm[1]) && /away/.test(fm[1]));
  const example = /```json\n([\s\S]*?)\n```/.exec(skill.replace(/\r\n/g, '\n'));
  check('the skill\'s example review validates', !!example && RV.validate(JSON.parse(example[1])).ok, example ? RV.validate(JSON.parse(example[1])).errors.join(' | ') : 'no json block');
}

/* ---------- workflow detail and inline images (an invented run of its own) ---------- */

{
  const WM = await import('./web/workflow-model.js');
  const WD = await import('./lib/workflow-detail.mjs');
  const IM = await import('./lib/images.mjs');
  const names = {
    'claude-opus-5-5': 'Opus 5.5', 'claude-sonnet-4-5-20250929': 'Sonnet 4.5', 'claude-opus-4-20250514': 'Opus 4', 'claude-3-5-haiku-20241022': 'Haiku 3.5',
    'claude-3-opus-20240229': 'Opus 3', 'claude-haiku-4-5': 'Haiku 4.5', 'claude-fable-1': 'Fable 1', 'claude-sonnet-4-6[1m]': 'Sonnet 4.6',
    'us.anthropic.claude-opus-4-1-20250805-v1:0': 'Opus 4.1', 'claude-opus-4-1@20250805': 'Opus 4.1', 'opus': 'Opus', inherit: 'inherit', '<synthetic>': '<synthetic>', '': '',
  };
  const wrong = Object.entries(names).filter(([id, want]) => WM.modelName(id) !== want).map(([id]) => `${id} -> ${WM.modelName(id)}`);
  check('modelName: Opus, Sonnet, Haiku and Fable ids of every form by their short name; anything else as written', wrong.length === 0, wrong.join(' | '));
  check('contextTokens: input, cache written and cache read; output left out', WD.contextTokens({ input_tokens: 2, cache_creation_input_tokens: 100, cache_read_input_tokens: 3000, output_tokens: 99 }) === 3102 && WD.contextTokens(null) === 0);
  check('unframe: the harness frame off and its indent undone; plain text as it was', JSON.stringify(WD.unframe('[Workflow harness — computed task] The text follows:\n  Line one\n    indented\n\n  Line two')) === JSON.stringify({ frame: 'computed task', text: 'Line one\n  indented\n\nLine two' }) && WD.unframe('Just do it').text === 'Just do it' && WD.unframe('Just do it').frame === null);
  check('the image rules: a Read of a picture, a command naming one, an output naming one by its full path; a listing\'s bare name is not enough',
    IM.inputNamesImage({ file_path: '/x/shot.PNG' }) && IM.inputNamesImage({ command: 'node shot.js out/wide.webp' }) && !IM.inputNamesImage({ file_path: '/x/notes.md' })
    && IM.outputNamesImage('Saved C:\\shots\\home.jpg') && IM.outputNamesImage('wrote /tmp/a.gif') && !IM.outputNamesImage('logo.png\nicon.png') && IM.contentHasImage([{ type: 'image' }]) && !IM.contentHasImage('text'));

  const WT = path.join(TMP, 'wf-detail');
  const WROOT = path.join(WT, 'projects');
  const WSLUG = 'C--fixture-detail';
  const WP = path.join(WROOT, WSLUG);
  const WS = 'sess-wf01';
  const SHOTS = path.join(WT, 'shots');
  const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
  const PNG2 = Buffer.concat([PNG, Buffer.from('second')]);
  write(path.join(SHOTS, 'home.png'), PNG2);
  write(path.join(SHOTS, 'notes.png'), 'not a picture at all, only text');
  const WSCRIPT = path.join(WP, WS, 'workflows', 'scripts', 'fixture-detail.js');
  write(WSCRIPT, `export const meta = {\n  name: 'fixture-detail',\n  description: 'An invented run',\n  phases: [{ title: 'Plan' }, { title: 'Build' }, { title: 'Check' }],\n}\n`);
  const OUTSIDE = path.join(WT, 'outside.js');
  write(OUTSIDE, 'export const meta = { name: \'outside\' }\n');
  const wcall = (id, run, script) => [
    line({ type: 'assistant', cwd: '/work/fixture', timestamp: iso(now - 900000), message: { content: [{ type: 'tool_use', id, name: 'Workflow', input: { scriptPath: script } }] } }),
    line({ type: 'user', timestamp: iso(now - 899000), message: { content: [{ type: 'tool_result', tool_use_id: id, content: [{ type: 'text', text: `Run ID: ${run}\nScript file: ${script}\n` }] }] } }),
  ].join('');
  write(path.join(WP, `${WS}.jsonl`), line({ type: 'user', cwd: '/work/fixture', timestamp: iso(now - 950000), message: { content: 'start' } }) + wcall('wc1', 'wf_detail-001', WSCRIPT) + wcall('wc2', 'wf_detail-002', OUTSIDE));
  const WRUN = path.join(WP, WS, 'subagents', 'workflows', 'wf_detail-001');
  write(path.join(WRUN, 'journal.jsonl'), [
    line({ type: 'launched' }),
    line({ type: 'started', agentId: 'a1', label: 'plan:one', phase: 'Plan' }),
    line({ type: 'result', agentId: 'a1', result: { summary: 'Planned.', steps: ['one', 'two'] } }),
    line({ type: 'started', agentId: 'a2', label: 'build:one', phase: 'Build' }),
    line({ type: 'started', agentId: 'a3', label: 'build:two', phase: 'Build' }),
    line({ type: 'failed', agentId: 'a3' }),
  ].join(''));
  const meta = (id, description, phase, model) => write(path.join(WRUN, `agent-${id}.meta.json`), JSON.stringify({ description, workflowPhase: phase, pickedEffortModel: model }));
  meta('a1', 'plan:one', 'Plan', 'claude-sonnet-4-5-20250929');
  meta('a2', 'build:one', 'Build', 'claude-opus-5-5');
  meta('a3', 'build:two', 'Build', 'claude-opus-5-5');
  const u1 = { input_tokens: 3, cache_creation_input_tokens: 1000, cache_read_input_tokens: 2000, output_tokens: 50 };
  write(path.join(WRUN, 'agent-a1.jsonl'), [
    line({ type: 'user', timestamp: iso(now - 600000), message: { role: 'user', content: '[Workflow harness — user request] The harness relays it, indented below:\n  please plan it' } }),
    line({ type: 'user', timestamp: iso(now - 600000), message: { role: 'user', content: '[Workflow harness — computed task] The computed task text follows:\n  Plan the fixture piece.\n  Keep it small.' } }),
    // One message written as two lines, as Claude Code writes them, with the same usage on each.
    line({ type: 'assistant', timestamp: iso(now - 590000), message: { id: 'm1', model: 'claude-sonnet-4-5-20250929', usage: u1, content: [{ type: 'text', text: 'Looking at the screen.' }] } }),
    line({ type: 'assistant', timestamp: iso(now - 590000), message: { id: 'm1', model: 'claude-sonnet-4-5-20250929', usage: u1, content: [{ type: 'tool_use', id: 'tu-img', name: 'Read', input: { file_path: path.join(SHOTS, 'gone.png') } }] } }),
    line({ type: 'user', timestamp: iso(now - 589000), message: { content: [{ type: 'tool_result', tool_use_id: 'tu-img', content: [{ type: 'image', source: { type: 'base64', media_type: 'image/png', data: PNG.toString('base64') } }] }] } }),
    line({ type: 'assistant', timestamp: iso(now - 580000), message: { id: 'm2', model: 'claude-sonnet-4-5-20250929', usage: { input_tokens: 2, cache_creation_input_tokens: 100, cache_read_input_tokens: 3000, output_tokens: 20 }, content: [{ type: 'text', text: 'Planned.' }] } }),
    // An error Claude Code writes itself carries no usage: the count stays the last turn's.
    line({ type: 'assistant', timestamp: iso(now - 570000), message: { id: 'm3', model: '<synthetic>', usage: { input_tokens: 0, output_tokens: 0 }, content: [{ type: 'text', text: 'API Error' }] } }),
  ].join(''));
  write(path.join(WRUN, 'agent-a2.jsonl'), [
    line({ type: 'user', timestamp: iso(now - 300000), message: { role: 'user', content: 'Build the fixture piece.' } }),
    line({ type: 'assistant', cwd: WT, timestamp: iso(now - 290000), message: { id: 'm4', model: 'claude-opus-5-5', usage: { input_tokens: 5, cache_creation_input_tokens: 500, cache_read_input_tokens: 0, output_tokens: 10 }, content: [
      { type: 'tool_use', id: 'tu-file', name: 'Bash', input: { command: `node shot.js "${path.join(SHOTS, 'home.png')}"`, description: 'Take the screenshot' } },
      { type: 'tool_use', id: 'tu-fake', name: 'Read', input: { file_path: path.join(SHOTS, 'notes.png') } },
      { type: 'tool_use', id: 'tu-txt', name: 'Read', input: { file_path: path.join(SHOTS, 'notes.txt') } },
    ] } }),
    line({ type: 'user', timestamp: iso(now - 289000), message: { content: [{ type: 'tool_result', tool_use_id: 'tu-file', content: 'saved' }, { type: 'tool_result', tool_use_id: 'tu-fake', content: 'text' }, { type: 'tool_result', tool_use_id: 'tu-txt', content: 'text' }] } }),
  ].join(''));
  write(path.join(WRUN, 'agent-a3.jsonl'), line({ type: 'user', timestamp: iso(now - 200000), message: { role: 'user', content: 'Build the second part.' } }) + line({ type: 'assistant', timestamp: iso(now - 190000), message: { id: 'm5', model: 'claude-opus-5-5', usage: { input_tokens: 1, cache_read_input_tokens: 700, output_tokens: 5 }, content: [{ type: 'text', text: 'The build broke here.' }] } }));
  // A finished run whose record keeps its script, and a run whose script lies outside the projects folder.
  const WOLD = path.join(WP, WS, 'subagents', 'workflows', 'wf_detail-000');
  write(path.join(WOLD, 'journal.jsonl'), line({ type: 'started', agentId: 'o1', phase: 'Plan' }) + line({ type: 'result', agentId: 'o1', result: 'All planned.' }));
  write(path.join(WOLD, 'agent-o1.meta.json'), JSON.stringify({ description: 'plan:old', workflowPhase: 'Plan' }));
  write(path.join(WOLD, 'agent-o1.jsonl'), line({ type: 'user', timestamp: iso(now - 5e6), message: { content: 'Plan the old piece.' } }));
  write(path.join(WP, WS, 'workflows', 'wf_detail-000.json'), JSON.stringify({ runId: 'wf_detail-000', workflowName: 'old-detail', status: 'completed', startTime: now - 5e6, durationMs: 60000, totalTokens: 4321, script: 'export const meta = { name: \'old-detail\' }\n', phases: [{ title: 'Plan' }] }));
  for (const f of fs.readdirSync(WOLD)) fs.utimesSync(path.join(WOLD, f), new Date(now - 5e6), new Date(now - 5e6));
  const WOUT = path.join(WP, WS, 'subagents', 'workflows', 'wf_detail-002');
  write(path.join(WOUT, 'journal.jsonl'), line({ type: 'started', agentId: 'x1', phase: 'Plan' }));
  write(path.join(WOUT, 'agent-x1.meta.json'), JSON.stringify({ description: 'plan:x', workflowPhase: 'Plan' }));
  write(path.join(WOUT, 'agent-x1.jsonl'), line({ type: 'user', timestamp: iso(now - 4e6), message: { content: 'x' } }));
  for (const f of fs.readdirSync(WOUT)) fs.utimesSync(path.join(WOUT, f), new Date(now - 4e6), new Date(now - 4e6));

  const wc = createCollector({ root: WROOT });
  const ws = await wc.state(WSLUG, 'wf_detail-001');
  const wrun = ws.runs.find((r) => r.id === 'wf_detail-001');
  const ag = (id) => wrun.agents.find((a) => a.id === id);
  check('tokens as Claude Code counts them: the newest turn\'s context, kept through a message with no usage', ag('a1').stats.ctxTokens === 3102 && ag('a2').stats.ctxTokens === 505 && ag('a3').stats.ctxTokens === 701, JSON.stringify(wrun.agents.map((a) => a.stats?.ctxTokens)));
  check('Used counts a reply written across two lines once: its input, cache written, cache read and output', JSON.stringify(ag('a1').stats.used) === JSON.stringify({ input: 5, cacheWrite: 1100, cacheRead: 5000, output: 70, replies: 2 }) && ag('a1').stats.usedTokens === 6175, JSON.stringify(ag('a1').stats.used));
  check('output tokens count each reply once, not each line (120 before 1.17.2)', ag('a1').stats.outTokens === 70 && ag('a2').stats.outTokens === 10, String(ag('a1').stats.outTokens));
  {
    const u = {};
    WD.countUsage(u, { requestId: 'r1', message: { usage: { input_tokens: 1, output_tokens: 5 } } });
    WD.countUsage(u, { requestId: 'r1', message: { usage: { input_tokens: 1, output_tokens: 9 } } });
    const once = JSON.stringify(u.usage);
    WD.countUsage(u, { message: { usage: { output_tokens: 3 } } });
    WD.countUsage(u, { message: { usage: { output_tokens: 3 } } });
    WD.countUsage(u, { message: { id: 'err', usage: { input_tokens: 0, output_tokens: 0 } } });
    WD.countUsage(u, { message: { content: [] } });
    check('countUsage: a reply known by its request id counts once, its later line replacing the earlier; lines with no id each count; a reply with no usage or a usage of nothing is not a reply',
      once === JSON.stringify({ input: 1, cacheWrite: 0, cacheRead: 0, output: 9, replies: 1 }) && JSON.stringify(u.usage) === JSON.stringify({ input: 1, cacheWrite: 0, cacheRead: 0, output: 15, replies: 3 }) && WD.usedTotal(u.usage) === 16, JSON.stringify(u.usage));
  }
  check('an agent the journal says failed is failed; done and running stay as they were', ag('a1').status === 'done' && ag('a2').status === 'running' && ag('a3').status === 'failed' && ag('a3').why.note.includes('failed'), wrun.agents.map((a) => a.status).join(','));
  const wd = WM.detailOf(wrun, now);
  check('phases in the script\'s order, the one not started included, with agents done of all', wd.phases.map((p) => `${p.title}:${p.done}/${p.total}`).join(' ') === 'Plan:1/1 Build:0/2 Check:0/0', wd.phases.map((p) => `${p.title}:${p.done}/${p.total}`).join(' '));
  check('each agent: its model\'s short name, its tokens and its time', JSON.stringify(wd.phases[0].agents.map((a) => [a.label, a.model, a.tokens, a.ms])) === JSON.stringify([['plan:one', 'Sonnet 4.5', 3102, 30000]]) && wd.phases[1].agents[0].model === 'Opus 5.5', JSON.stringify(wd.phases[0].agents));
  check('the run\'s header: agents done of all and its tokens summed from the agents', wd.head.done === 1 && wd.head.total === 3 && wd.head.tokens === 3102 + 505 + 701 && wd.head.tokensFrom === 'agents', JSON.stringify(wd.head));
  check('Used summed for the run and for each phase; a phase with no agent has none', wd.head.used === 6175 + 515 + 706 && wd.phases.map((p) => p.used).join(',') === '6175,1221,' && wd.phases[0].agents[0].used === 6175 && wd.phases[0].agents[0].split.cacheRead === 5000, JSON.stringify([wd.head.used, wd.phases.map((p) => p.used)]));
  check('Used is unknown until every agent is read', WM.headOf({ ...wrun, agents: wrun.agents.map((a, i) => (i ? a : { ...a, stats: null })) }).used === null);
  const oldRun = ws.runs.find((r) => r.id === 'wf_detail-000');
  check('a run not read yet takes its record\'s total', WM.headOf({ ...oldRun, agents: oldRun.agents.map((a) => ({ ...a, stats: null })) }).tokens === 4321);
  check('the feed marks an image call and carries its id only then', ag('a1').feed.some((e) => e.img && e.use === 'tu-img') && ag('a2').feed.filter((e) => e.img).length === 2 && ag('a1').feed.filter((e) => !e.img).every((e) => !('use' in e)), JSON.stringify(ag('a2').feed));
  check('agentDetail refuses a run folder outside the projects folder', WD.agentDetail({ root: WROOT, rn: { id: 'wf_x-0001', dir: WT }, id: 'a1', journal: null }).$status === 400);
  check('scriptOf refuses a script file outside the projects folder', WD.scriptOf({ root: WROOT, rn: { id: 'wf_x-0001' }, call: { scriptFile: OUTSIDE } }).text === null);
  wc.close();

  const WREG = path.join(WT, 'registry');
  fs.mkdirSync(WREG, { recursive: true });
  const wsrv = await startServer({ port: 0, root: WROOT, version: VERSION, stateDir: path.join(WT, 'state'), indexDelayMs: 60000, watch: false, registryDir: WREG, sessionOpts: { platform: 'win32', execFn: async () => '' } });
  const WPORT = wsrv.port;
  const q = (o) => new URLSearchParams(o).toString();
  const jget = async (p, headers = {}) => {
    const r = await get(WPORT, p, { headers });
    let body = null;
    try {
      body = JSON.parse(r.body);
    } catch { /* text */ }
    return { ...r, json: body };
  };
  const bytes = (p, headers = {}) => new Promise((resolve) => {
    http.get({ host: '127.0.0.1', port: WPORT, path: p, headers }, (res) => {
      const chunks = [];
      res.on('data', (d) => chunks.push(d));
      res.on('end', () => resolve({ status: res.statusCode, type: res.headers['content-type'], corp: res.headers['cross-origin-resource-policy'], body: Buffer.concat(chunks) }));
    }).on('error', () => resolve({ status: 0 }));
  });
  const A = (agent, extra = {}) => `/api/workflow/agent?${q({ project: WSLUG, run: 'wf_detail-001', agent, ...extra })}`;
  const found = await jget(A('a1'));
  check('/api/workflow/agent: the prompt unframed, the request it relayed, and the structured result', found.status === 200 && found.json.prompt === 'Plan the fixture piece.\nKeep it small.' && found.json.request === 'please plan it' && found.json.framed === true && found.json.result.kind === 'structured' && JSON.parse(found.json.result.text).summary === 'Planned.', found.body.slice(0, 300));
  const plain = await jget(A('a2'));
  check('/api/workflow/agent: an unframed prompt as written; a running agent has no result yet', plain.json.prompt === 'Build the fixture piece.' && plain.json.framed === false && plain.json.result === null && plain.json.failed === false);
  const fail = await jget(A('a3'));
  check('/api/workflow/agent: a failed agent says so, with what it said last', fail.json.failed === true && fail.json.result === null && fail.json.last.text === 'The build broke here.');
  check('/api/workflow/agent: an agent that is not there is a 404, an unknown run too', (await jget(A('zz9'))).status === 404 && (await jget(`/api/workflow/agent?${q({ project: WSLUG, run: 'wf_detail-999', agent: 'a1' })}`)).status === 404);
  check('/api/workflow/agent: a path for an id, or a project of dots, is refused', (await jget(A('..\\a1'))).status === 400 && (await jget(A('../a1'))).status === 400 && (await jget(`/api/workflow/agent?${q({ project: '..', run: 'wf_detail-001', agent: 'a1' })}`)).status === 400);
  check('/api/workflow/agent: another site\'s Origin or a cross-site fetch is refused', (await jget(A('a1'), { Origin: 'https://evil.example' })).status === 403 && (await jget(A('a1'), { 'Sec-Fetch-Site': 'cross-site' })).status === 403 && (await jget(A('a1'), { Origin: `http://127.0.0.1:${WPORT}`, 'Sec-Fetch-Site': 'same-origin' })).status === 200);
  check('/api/state carries no prompt and no result text', !JSON.stringify((await jget(`/api/state?${q({ project: WSLUG, run: 'wf_detail-001' })}`)).json).includes('Keep it small'));
  const S = (run) => jget(`/api/workflow/script?${q({ project: WSLUG, run })}`);
  const sFile = await S('wf_detail-001');
  const sRec = await S('wf_detail-000');
  const sOut = await S('wf_detail-002');
  check('/api/workflow/script: the file Claude Code wrote, the record\'s own, and none from outside the projects folder', sFile.json.from === 'file' && sFile.json.text.includes('fixture-detail') && sFile.json.path.endsWith('fixture-detail.js') && sRec.json.from === 'record' && sRec.json.text.includes('old-detail') && sOut.json.text === null && /outside/.test(sOut.json.note), JSON.stringify([sFile.json?.from, sRec.json?.from, sOut.json?.note]));
  const I = (use, extra = {}) => `/api/image?${q({ session: WS, run: 'wf_detail-001', ...extra, use })}`;
  const emb = await bytes(I('tu-img', { agent: 'a1' }));
  check('/api/image: the image the transcript kept, though its file is gone, as image/png for this page only', emb.status === 200 && emb.type === 'image/png' && emb.corp === 'same-origin' && emb.body.equals(PNG));
  const fb = await bytes(I('tu-file', { agent: 'a2' }));
  check('/api/image: else the file the call\'s command names', fb.status === 200 && fb.body.equals(PNG2));
  check('/api/image: a file named .png that is not a picture, a text file, an unknown id and an unknown session are 404', (await bytes(I('tu-fake', { agent: 'a2' }))).status === 404 && (await bytes(I('tu-txt', { agent: 'a2' }))).status === 404 && (await bytes(I('tu-none', { agent: 'a2' }))).status === 404 && (await bytes(`/api/image?${q({ session: 'nobody', agent: 'a2', use: 'tu-file' })}`)).status === 404);
  check('/api/image: a workflow agent is found without its run, and a bad id is a 400', (await bytes(`/api/image?${q({ session: WS, agent: 'a1', use: 'tu-img' })}`)).status === 200 && (await bytes(I('../x', { agent: 'a1' }))).status === 400 && (await bytes(`/api/image?${q({ session: '..', agent: 'a1', use: 'tu-img' })}`)).status === 404);
  check('/api/image: another site\'s Origin or a cross-site <img> is refused', (await bytes(I('tu-img', { agent: 'a1' }), { Origin: 'https://evil.example' })).status === 403 && (await bytes(I('tu-img', { agent: 'a1' }), { 'Sec-Fetch-Site': 'cross-site' })).status === 403);

  /* The Agents card and an inline image, drawn into a small DOM of the suite's own. */
  {
    const errors = [];
    const doc = { hidden: true, activeElement: null, addEventListener() {} };
    class N {
      constructor(tag) { Object.assign(this, { nodeType: 1, tagName: tag.toUpperCase(), children: [], attrs: {}, on: {}, style: {}, dataset: {}, parent: null, hidden: false }); }
      get className() { return this.attrs.class || ''; }
      set className(v) { this.attrs.class = String(v); }
      get classList() {
        const list = () => this.className.split(/\s+/).filter(Boolean);
        const cl = { contains: (c) => list().includes(c), add: (...c) => { this.className = [...new Set([...list(), ...c])].join(' '); }, remove: (...c) => { this.className = list().filter((x) => !c.includes(x)).join(' '); } };
        cl.toggle = (c, f = !cl.contains(c)) => ((f ? cl.add(c) : cl.remove(c)), f);
        return cl;
      }
      get id() { return this.attrs.id || ''; }
      get textContent() { return this.children.map((c) => (c.nodeType === 3 ? c.data : c.textContent)).join(''); }
      set textContent(v) { this.replaceChildren(String(v)); }
      get firstChild() { return this.children[0] || null; }
      setAttribute(k, v) { this.attrs[k] = String(v); if (k.startsWith('data-')) this.dataset[k.slice(5).replace(/-(\w)/g, (_, c) => c.toUpperCase())] = String(v); }
      getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
      append(...kids) {
        for (const k of kids) {
          const n = k?.nodeType ? k : { nodeType: 3, data: String(k) };
          if (n.parent) n.parent.children = n.parent.children.filter((c) => c !== n);
          n.parent = this;
          this.children.push(n);
        }
      }
      remove() { if (this.parent) this.parent.children = this.parent.children.filter((c) => c !== this); this.parent = null; }
      replaceChildren(...kids) { for (const c of this.children) c.parent = null; this.children = []; this.append(...kids); }
      addEventListener(t, fn) { (this.on[t] ||= []).push(fn); }
      fire(t, extra = {}) { for (const fn of this.on[t] || []) fn({ type: t, target: this, preventDefault() {}, stopPropagation() {}, ...extra }); }
      focus() { doc.activeElement = this; }
      scrollIntoView() {}
      closest(sel) { for (let x = this; x?.nodeType === 1; x = x.parent) if (x.matches(sel)) return x; return null; }
      matches(sel) { return sel.split(',').some((s) => { s = s.trim(); const m = /^([a-z]*)(?:\.([\w-]+))?(?:\[([\w-]+)(?:="([^"]*)")?\])?$/i.exec(s); return !!m && (!m[1] || this.tagName === m[1].toUpperCase()) && (!m[2] || this.classList.contains(m[2])) && (!m[3] || (m[4] === undefined ? m[3] in this.attrs : this.attrs[m[3]] === m[4])); }); }
      all() { return this.children.filter((c) => c.nodeType === 1).flatMap((c) => [c, ...c.all()]); }
      querySelectorAll(sel) { const last = sel.trim().split(/\s+/).at(-1); return this.all().filter((n) => n.matches(last)); }
      querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
    }
    const body = new N('body');
    Object.assign(doc, { body, createElement: (t) => new N(t), createTextNode: (s) => ({ nodeType: 3, data: String(s) }), getElementById: (id) => body.all().find((n) => n.id === id) || null, querySelectorAll: (s) => body.querySelectorAll(s), querySelector: (s) => body.querySelector(s) });
    const card = new N('section');
    card.setAttribute('id', 'wf-card');
    card.hidden = true;
    const mk = (tag, id) => { const n = new N(tag); n.setAttribute('id', id); return n; };
    const table = mk('table', 'wf-table');
    const thead = new N('thead');
    table.append(thead);
    card.append(mk('span', 'wf-sum'), mk('button', 'wf-script-btn'), mk('div', 'wf-script'), table);
    body.append(card);
    const realFetch = globalThis.fetch;
    const saved = { document: globalThis.document, window: globalThis.window, navigator: globalThis.navigator };
    const realError = console.error;
    Object.assign(globalThis, { document: doc, window: { addEventListener() {} }, fetch: (u, { cache, ...o } = {}) => realFetch(new URL(u, `http://127.0.0.1:${WPORT}/`), o) });
    console.error = (...a) => errors.push(a.join(' '));
    const onRejection = (e) => errors.push(String(e));
    process.on('unhandledRejection', onRejection);
    try {
      const { createWorkflowView } = await import('./web/workflow.js');
      const { createShots } = await import('./web/shots.js');
      const shots = createShots();
      const st = JSON.parse((await get(WPORT, `/api/state?${q({ project: WSLUG, run: 'wf_detail-001' })}`)).body);
      const run = st.runs.find((r) => r.id === 'wf_detail-001');
      const view = createWorkflowView({ project: () => WSLUG, shots });
      view.draw(run, st);
      const rows = table.querySelectorAll('tr.wf-row');
      check('page: the card shows, a row per agent under its phase, the phase not started too', !card.hidden && rows.length === 3 && table.querySelectorAll('tr.wf-phase').map((r) => r.textContent).join(' | ') === 'Plan · 1 of 1 done · 6.2 K used | Build · 0 of 2 done · 1.2 K used | Check · not started', table.querySelectorAll('tr.wf-phase').map((r) => r.textContent).join(' | '));
      check('page: the head counts agents done of all, the context and what was used, each named', /^1 of 3 agents done · .+ · 4\.3 K context · 7\.4 K used$/.test(doc.getElementById('wf-sum').textContent) && /Context: each agent's memory at its last step/.test(doc.getElementById('wf-sum').title) && /Used: everything the agents went through/.test(doc.getElementById('wf-sum').title), doc.getElementById('wf-sum').textContent);
      check('page: a row reads its model, context and used, with the split on hover, and a failed agent says so', rows[0].textContent.includes('plan:one') && rows[0].textContent.includes('Sonnet 4.5 · 3.1 K context · 6.2 K used') && rows[0].querySelector('span.wf-meta').getAttribute('title') === 'Used 6.2 K: 5 input, 5.0 K cache read, 1.1 K cache write, 70 output, over 2 replies' && rows[2].textContent.includes('failed'), rows.map((r) => r.textContent).join(' | '));
      rows[0].querySelector('button').fire('click');
      const more = () => table.querySelector('tr.wf-more');
      const until2 = async (fn, ms = 3000) => { const end = Date.now() + ms; while (Date.now() < end) { if (fn()) return true; await new Promise((r) => setTimeout(r, 20)); } return fn(); };
      const pres = () => more()?.querySelectorAll('pre') || [];
      check('page: opening a row loads its prompt, the request relayed and its result, on demand', await until2(() => pres().length === 3) && pres()[0].textContent === 'Plan the fixture piece.\nKeep it small.' && pres()[1].textContent === 'please plan it' && pres()[2].textContent.includes('"summary": "Planned."'), pres().map((p) => p.textContent.slice(0, 40)).join(' | '));
      const tokLine = more().querySelectorAll('p').find((p) => p.textContent.startsWith('Context '));
      check('page: the opened row names its Context and its Used with the split', tokLine?.textContent === 'Context 3.1 K: how full its memory was at its last step. Used 6.2 K: 5 input, 5.0 K cache read, 1.1 K cache write, 70 output, over 2 replies.', tokLine?.textContent);
      view.draw(run, st);
      check('page: an open row stays open as the page polls', table.querySelectorAll('tr.wf-more').length === 1);
      const shot = more().querySelector('ol.wf-shots li');
      const imgBtn = shot?.querySelector('button');
      imgBtn?.fire('click');
      const img = shot?.querySelector('img');
      check('page: an image call in the open row has its mark, and opens the image inline by its id', !!img && /^\/api\/image\?session=sess-wf01&run=wf_detail-001&agent=a1&use=tu-img$/.test(img.getAttribute('src')) && imgBtn.getAttribute('aria-expanded') === 'true', img?.getAttribute('src'));
      img?.fire('click');
      check('page: a click on the image shows it at full size in the same place; Esc closes it', shot.querySelector('div.ev-shot')?.classList.contains('is-full') && (shot.querySelector('div.ev-shot').fire('keydown', { key: 'Escape' }), !shot.querySelector('img') && imgBtn.getAttribute('aria-expanded') === 'false'));
      check('page: drawn and opened without an error', errors.length === 0, errors.join(' | '));
    } finally {
      process.off('unhandledRejection', onRejection);
      console.error = realError;
      globalThis.fetch = realFetch;
      for (const k of ['document', 'window']) if (saved[k] === undefined) delete globalThis[k]; else globalThis[k] = saved[k];
    }
  }
  await wsrv.close();
  const html = fs.readFileSync(path.join(HERE, 'web', 'index.html'), 'utf8');
  check('the page has the Agents card with its script button, under the run', /id="wf-card"/.test(html) && /id="wf-script-btn"/.test(html) && html.indexOf('id="wf-card"') > html.indexOf('id="rail"') && html.indexOf('id="wf-card"') < html.indexOf('id="activity-title"'));
  check('the Agents card says in one line what Context and Used mean', /class="why wf-why"[^>]*>[\s\S]*?Context is how full each agent's memory was at its last step; Used is everything it went through/.test(html));
}

/* ---------- the Usage tab (1.18.0) ---------- */

{
  const U = await import('./lib/usage.mjs');
  const UM = await import('./web/usage-model.js');
  const CH = await import('./web/chart.js');
  const WD = await import('./lib/workflow-detail.mjs');
  const H = 3600000;
  const D = 24 * H;
  // Noon today: every reading and reply is placed from it, so a run near midnight reads the same.
  const NOW = U.localDayStart(Date.now()) + 12 * H;
  const W = NOW + 3.5 * D; // the week's reset, three and a half days ahead
  const S = W - 7 * D; // the week's start
  const sec = (ms) => Math.round(ms / 1000);
  const reading = (t, week, extra = {}) => JSON.stringify({ v: 1, t: sec(t), five: null, fiveReset: null, week, weekReset: sec(W), model: 'claude-opus-5-5', ...extra });

  // T1: a reading line
  {
    const full = U.parseReading('{"v":1,"t":1796859600,"five":12.3,"fiveReset":1796877600,"week":41.2,"weekReset":1797111000,"model":"claude-opus-5-5"}');
    check('usage: a reading line reads its time, both percentages and both resets, times in ms', full && full.t === 1796859600000 && full.five === 12.3 && full.fiveReset === 1796877600000 && full.week === 41.2 && full.weekReset === 1797111000000 && full.model === 'claude-opus-5-5', JSON.stringify(full));
    const nulls = U.parseReading('{"v":1,"t":1796859600,"five":null,"fiveReset":null,"week":null,"weekReset":null,"model":""}');
    check('usage: nulls stay null, and a string percentage or one over 100 is refused', nulls && nulls.week === null && nulls.five === null && U.parseReading('{"t":1796859600,"week":"41"}').week === null && U.parseReading('{"t":1796859600,"week":140}').week === null);
    check('usage: a line that is not JSON, or has no time, is no reading; CRLF reads the same', U.parseReading('{"t":') === null && U.parseReading('{"week":4}') === null && JSON.stringify(U.parseReading('{"t":1796859600,"week":4}\r')) === JSON.stringify(U.parseReading('{"t":1796859600,"week":4}')));
  }

  // T2: the week's end and start
  {
    const r = (t, week, weekReset) => ({ t, five: null, fiveReset: null, week, weekReset, model: '' });
    const a = U.weekWindow({ readings: [r(NOW - H, 10, W + 2 * D)], override: W, now: NOW });
    check('usage: a hand-set reset ahead wins over the reading\'s (observed, hand-set), the reading kept as the other', a.end === W && a.basis === 'observed' && /hand/.test(a.label) && a.alt && a.alt.end === W + 2 * D, JSON.stringify(a));
    const b = U.weekWindow({ readings: [r(NOW - H, 10, W)], override: W - 10 * D, now: NOW });
    check('usage: once the hand-set reset has passed, the reading\'s reset (observed)', b.end === W && b.basis === 'observed' && b.source === 'rate-limits.jsonl', JSON.stringify(b));
    const c = U.weekWindow({ readings: [], override: W - 14 * D, now: NOW });
    check('usage: a passed reset with nothing newer rolls forward by whole weeks (estimated)', c.end === W && c.basis === 'estimated' && c.start === W - 7 * D, JSON.stringify(c));
    const d = U.weekWindow({ readings: [], override: null, now: NOW });
    const dd = new Date(d.end);
    check('usage: nothing known gives next Monday 12:00 AM local (assumed)', d.basis === 'assumed' && dd.getDay() === 1 && dd.getHours() === 0 && dd.getMinutes() === 0 && d.end > NOW && d.end - NOW <= 7 * D + H, new Date(d.end).toString());
    const e = U.weekWindow({ readings: [r(S - 2 * H, 90, S + 30 * 60000), r(NOW - H, 10, W)], override: null, now: NOW });
    check('usage: the week starts at the previous reset a reading carried, when it lies within the week before', e.end === W && e.start === S + 30 * 60000, `${e.start - S}`);
  }

  // T3: windows and the running maximum
  {
    const r = (t, week, weekReset) => ({ t, five: null, fiveReset: null, week, weekReset, model: '' });
    const rs = [r(NOW - 5 * H, 10, W), r(NOW - 4 * H, 12, W + 60000), r(NOW - 3 * H, 11, W), r(NOW - 2 * H, 2, W + H)];
    const wins = U.windowsOf(rs, 'week');
    check('usage: resets 60 s apart are one window; a reset an hour later starts another', wins.length === 2 && wins[0].readings.length === 3 && wins[1].readings.length === 1, wins.map((w) => w.readings.length).join(','));
    const env = U.envelope(wins[0].readings, 'week');
    check('usage: a stale lower reading does not lower the value, and is counted', JSON.stringify(env.map((p) => p[1])) === '[10,12]' && env.stale === 1 && U.valueAt(env, NOW - 3 * H) === 12 && U.valueAt(env, NOW - 6 * H) === null, JSON.stringify(env));
  }

  // T4: pace
  {
    const p = (pct) => U.paceOf({ pct, start: S, end: W, now: S + 3.5 * D });
    check('usage: pace is the share used against the share gone: ahead, behind, on pace within 2 points', Math.abs(p(60).elapsed - 0.5) < 1e-9 && Math.abs(p(60).evenPct - 50) < 1e-9 && Math.abs(p(60).points - 10) < 1e-9 && Math.abs(p(60).ratio - 1.2) < 1e-9 && p(60).word === 'ahead' && p(40).word === 'behind' && p(51.5).word === 'on pace' && p(48).word === 'on pace' && p(52.5).word === 'ahead', JSON.stringify(p(60)));
  }

  // T5: rate, projection, allowance and today
  {
    const r1 = U.rateOf([[NOW - 24 * H, 20], [NOW - 12 * H, 26], [NOW, 32]], { now: NOW });
    check('usage: the rate over the last 24 h of readings', r1 && Math.abs(r1.pctPerHour - 0.5) < 1e-9 && r1.from === NOW - 24 * H, JSON.stringify(r1));
    const r2 = U.rateOf([[NOW - 3 * H, 10], [NOW, 13]], { now: NOW });
    const r3 = U.rateOf([[NOW - 6 * H, 0], [NOW - 2 * H, 4], [NOW, 8]], { now: NOW, start: NOW - 6 * H });
    check('usage: readings younger than the span give no rate, so the week\'s average stands in; one reading, or less than an hour, gives none', r2 === null && U.rateOf([[NOW - 3 * H, 10]], { now: NOW }) === null && U.rateOf([[NOW - 30 * 60000, 10], [NOW, 11]], { now: NOW }) === null);
    check('usage: in a week younger than the span, a reading at its start gives the rate since then', r3 !== null && r3.from === NOW - 6 * H && Math.abs(r3.pctPerHour - 8 / 6) < 1e-9);
    const pa = U.projectionOf({ pct: 32, rate: r1, end: NOW + 100 * H, now: NOW });
    const pb = U.projectionOf({ pct: 32, rate: r1, end: NOW + 200 * H, now: NOW });
    check('usage: the projection at the reset, and when it would run out only when it reaches 100', Math.abs(pa.atReset - 82) < 1e-9 && pa.runsOutAt === null && Math.abs(pb.atReset - 132) < 1e-9 && pb.runsOutAt === NOW + 136 * H, JSON.stringify([pa, pb]));
  }

  // The fixture for the service's side: a fake ~/.claude with readings, a hand-set reset and transcripts.
  const UX = path.join(TMP, 'usage-fx');
  const CL = path.join(UX, 'claude');
  const PR = path.join(CL, 'projects');
  const HIST = path.join(CL, 'state', 'usage', 'rate-limits.jsonl');
  const USTATE = path.join(UX, 'state');
  const cwdA = path.join(UX, 'work', 'alpha');
  const cwdC = 'D:\\code\\_clients\\ACM\\site';
  const tline = (o) => `${JSON.stringify({ type: 'assistant', timestamp: new Date(o.t).toISOString(), cwd: o.cwd, sessionId: 's', ...(o.entry ? { entrypoint: o.entry } : {}), ...(o.req ? { requestId: o.req } : {}), message: { ...(o.id ? { id: o.id } : {}), model: o.model || 'claude-opus-5-5', role: 'assistant', content: [{ type: 'text', text: 'hello' }], ...(o.u ? { usage: { input_tokens: o.u[0], cache_creation_input_tokens: o.u[1], cache_read_input_tokens: o.u[2], output_tokens: o.u[3] } } : {}) } })}\n`;
  const uline = (t, cwd) => `${JSON.stringify({ type: 'user', timestamp: new Date(t).toISOString(), cwd, message: { role: 'user', content: 'A prompt that is long enough to fill the first sixty-four bytes of the file.' } })}\n`;
  const T0 = NOW - 6 * H;
  const A = path.join(PR, 'C--work-alpha');
  write(path.join(A, 'sess-a.jsonl'), uline(T0, cwdA)
    + tline({ t: T0 + 60000, cwd: cwdA, id: 'm1', u: [10, 100, 1000, 5] })
    + tline({ t: T0 + 60000, cwd: cwdA, id: 'm1', u: [10, 100, 1000, 7] })
    + tline({ t: T0 + 70000, cwd: cwdA, id: 'nouse' })
    + tline({ t: T0 + 80000, cwd: cwdA, id: 'syn', model: '<synthetic>', u: [0, 0, 0, 0] })
    + tline({ t: T0 + 90000, cwd: cwdA, id: 'zero', u: [0, 0, 0, 0] })
    + tline({ t: NOW - 90 * D, cwd: cwdA, id: 'ancient', u: [1, 1, 1, 1] }));
  write(path.join(A, 'sess-d.jsonl'), uline(T0, cwdA) + tline({ t: T0 + 2 * H, cwd: cwdA, id: 'm2', entry: 'claude-desktop', model: 'claude-fable-5-2', u: [1, 20, 300, 4] }));
  write(path.join(A, 'sess-a', 'subagents', 'agent-x1.jsonl'), uline(T0, cwdA) + tline({ t: T0 + 3 * H, cwd: cwdA, id: 'm3', u: [2, 30, 400, 6] }));
  write(path.join(A, 'sess-a', 'subagents', 'workflows', 'wf_abc-123', 'agent-y1.jsonl'), uline(T0, cwdA) + tline({ t: T0 + 4 * H, cwd: cwdA, req: 'r4', u: [3, 40, 500, 8] }));
  write(path.join(A, 'sess-a', 'subagents', 'workflows', 'wf_abc-123', 'journal.jsonl'), tline({ t: T0 + 4 * H, cwd: cwdA, id: 'journal-reply', u: [9, 9, 9, 9] }));
  for (const f of ['sess-a.jsonl', 'sess-d.jsonl']) fs.utimesSync(path.join(A, f), new Date(NOW - 2 * H), new Date(NOW - 2 * H));
  await new Promise((r) => setTimeout(r, 30));
  // A younger copy of m1 in another project (a resumed session's copy) and a client's project.
  const B = path.join(PR, 'C--work-beta');
  write(path.join(B, 'sess-b.jsonl'), uline(T0, path.join(UX, 'work', 'beta')) + tline({ t: T0 + 60000, cwd: path.join(UX, 'work', 'beta'), id: 'm1', u: [10, 100, 1000, 7] }) + tline({ t: T0 + 5 * H, cwd: path.join(UX, 'work', 'beta'), id: 'm5', u: [4, 50, 600, 10] }));
  const C = path.join(PR, 'C--dev--clients-ACM-site');
  write(path.join(C, 'sess-c.jsonl'), uline(T0, cwdC) + tline({ t: T0 + 5 * H, cwd: cwdC, id: 'm6', u: [5, 60, 700, 12] }));
  // Readings: the week from 2 % to 41.2 %, crossing 50 later; a reading from the week before.
  write(HIST, [reading(S - 2 * H, 88, { weekReset: sec(S) }), reading(S + H, 2), reading(U.localDayStart(NOW) - 2 * H, 30), reading(NOW - H, 41.2)].join('\n') + '\n');
  write(path.join(CL, 'statusline-week-reset'), `${new Date(W - 21 * D).toISOString()}\n`);
  write(path.join(USTATE, 'usage.json'), JSON.stringify({ standby: 'A second plan covers until the reset.' }));
  let hiddenSlugs = [];
  const mk = (opts = {}) => U.createUsage({ root: PR, stateDir: USTATE, scanDelayMs: 60000, pauseMs: 0, now: () => NOW, hidden: () => hiddenSlugs, ...opts });
  const sumOf = (s) => s[0] + s[1] + s[2] + s[3];
  const u1 = mk();
  await u1.refresh({ wait: true });
  const v1 = u1.view();

  // T8: kinds, the journal, a reply over two lines, zeros, synthetic and no usage
  const kind = Object.fromEntries(v1.tokens.byKind.map((k) => [k.key, k.split]));
  check('usage tokens: each kind from its place (terminal, desktop by its entrypoint, subagent, workflow agent), the journal never read', JSON.stringify(kind.cli) === JSON.stringify([10 + 4 + 5, 100 + 50 + 60, 1000 + 600 + 700, 7 + 10 + 12]) && JSON.stringify(kind.desktop) === '[1,20,300,4]' && JSON.stringify(kind.subagent) === '[2,30,400,6]' && JSON.stringify(kind.workflow) === '[3,40,500,8]', JSON.stringify(kind));
  check('usage tokens: a reply over two lines counts once; a reply of nothing, <synthetic> or no usage is no reply; one older than the horizon is left out', v1.tokens.replies === 6 && JSON.stringify(v1.tokens.total) === JSON.stringify([25, 300, 3500, 47]), `${v1.tokens.replies} ${JSON.stringify(v1.tokens.total)}`);

  // T9: copies
  const proj = Object.fromEntries(v1.tokens.byProject.map((p) => [p.name, p.split]));
  check('usage tokens: a reply copied into a younger transcript of another project counts once, to the older one\'s project', JSON.stringify(proj.beta) === '[4,50,600,10]' && sumOf(proj.alpha) === 10 + 100 + 1000 + 7 + 325 + 438 + 551, JSON.stringify(proj));

  // T10: the sums agree
  const tot = sumOf(v1.tokens.total);
  const sums = [v1.tokens.byKind, v1.tokens.byProject, v1.tokens.byModel].map((list) => list.reduce((n, x) => n + sumOf(x.split), 0));
  const hourly = v1.tokens.hourly.reduce((n, [, s]) => n + sumOf(s), 0);
  const daily = v1.tokens.daily.reduce((n, d) => n + Object.values(d.models).reduce((m, s) => m + sumOf(s), 0), 0);
  check('usage tokens: hours, days, projects, models and kinds each sum to the total', sums.every((x) => x === tot) && hourly === tot && daily === tot, `${tot} ${sums} ${hourly} ${daily}`);
  check('usage tokens: hourly buckets on the hour, local days from midnight', v1.tokens.hourly.every(([t]) => t % H === 0) && v1.tokens.daily.every((d) => new Date(d.t).getHours() === 0) && v1.tokens.daily.length >= 7 && v1.tokens.daily.length <= 9, v1.tokens.daily.length);

  // T12: names
  check('usage names: the clients lane by its code, from _clients or clients, and nothing more of the path', U.clientCodeOf('D:\\code\\_clients') === null && U.clientCodeOf('D:\\code\\_clients\\ACM') === 'ACM' &&U.clientCodeOf('F:\\work\\_clients\\ACM\\site') === 'ACM' && U.clientCodeOf('E:\\share\\clients\\ACM\\job') === 'ACM' && U.clientCodeOf('F:\\work\\projects\\alpha') === null && proj['client ACM'] && !Object.keys(proj).some((n) => /site|_clients/.test(n)), Object.keys(proj).join(', '));
  check('usage names: clientRoots replaces the segment rule', U.clientCodeOf('D:\\work\\acme\\x', ['D:/work']) === 'acme' && U.clientCodeOf('D:\\code\\_clients\\ACM\\site', ['D:/work']) === null);
  hiddenSlugs = ['C--work-beta'];
  const vPriv = u1.view();
  check('usage names: a private project folds into "Private projects (1)", its tokens still counted', vPriv.tokens.byProject.some((p) => p.name === 'Private projects (1)' && JSON.stringify(p.split) === '[4,50,600,10]') && !vPriv.tokens.byProject.some((p) => p.name === 'beta') && sumOf(vPriv.tokens.total) === tot);
  hiddenSlugs = [];

  // The week from the readings: the reading's reset wins over a passed hand-set one.
  const w1 = v1.week;
  check('usage week: the reading\'s reset (observed), the highest reading, its level and the start at the previous reset', w1.end === W && w1.boundary.basis === 'observed' && w1.start === S && w1.pct === 41.2 && w1.level === 'ok' && w1.why.basis === 'observed', JSON.stringify({ end: w1.end - W, start: w1.start - S, pct: w1.pct, b: w1.boundary }));
  check('usage week: today from the reading before midnight (observed), the allowance to the reset', w1.today && Math.abs(w1.today.pct - 11.2) < 1e-6 && w1.today.basis === 'observed' && w1.allowance && Math.abs(w1.allowance.pctPerDay - Math.round(((100 - 41.2) / 3.5) * 10) / 10) < 1e-9, JSON.stringify([w1.today, w1.allowance]));
  check('usage week: a projection at the recent rate, and pace against the week gone', w1.projection && w1.projection.from === 'recent' && w1.pace && w1.pace.word === 'behind' && Math.abs(w1.evenPct - 50) < 0.1, JSON.stringify([w1.projection, w1.pace, w1.evenPct]));

  // T13: tokens per 1 %
  check('usage: tokens per 1 % over the points the week moved, from its start (0 %) when the history covers it', v1.perPercent && v1.perPercent.enough && Math.abs(v1.perPercent.pctSpan - 41.2) < 1e-9 && v1.perPercent.from === S && sumOf(v1.perPercent.split) === tot, JSON.stringify(v1.perPercent));
  check('usage: a day\'s change in the weekly percentage, for tokens per 1 % that day', v1.tokens.daily.some((d) => d.pctDelta !== null && d.pctDelta > 0), JSON.stringify(v1.tokens.daily.map((d) => d.pctDelta)));
  {
    const pp = U.createUsage({ root: null, historyFile: path.join(UX, 'pp.jsonl'), overrideFile: null, now: () => NOW });
    write(path.join(UX, 'pp.jsonl'), `${reading(NOW - 5 * H, 1)}\n${reading(NOW - H, 2.5)}\n`);
    check('usage: tokens per 1 % needs the percentage to move 2 points', pp.view().perPercent.enough === false && pp.view().perPercent.split === null);
  }

  // T14: earlier weeks
  const wk = v1.weeks;
  const cur = wk[wk.length - 1];
  check('usage weeks: the current week last; the one before ends at the reset a reading carried (observed); older ones step back 7 days (estimated)', cur.current && cur.end === W && wk.length >= 2 && wk[wk.length - 2].end === S && wk[wk.length - 2].boundary === 'observed' && wk[wk.length - 2].peak === 88 && (wk.length < 3 || (wk[wk.length - 3].end === S - 7 * D && wk[wk.length - 3].boundary === 'estimated')), JSON.stringify(wk.map((w) => [(w.end - W) / D, w.boundary, w.peak])));
  const vPrev = u1.view({ week: S });
  check('usage weeks: an earlier week by its end, its highest reading, no pace or projection', vPrev.current === false && vPrev.week.pct === 88 && vPrev.week.pace === null && vPrev.week.projection === null && vPrev.week.today === null && vPrev.five === null);
  check('usage weeks: a week that is not in the list is refused', u1.view({ week: 12345 }).$status === 400);

  // T11: incremental, resumed, rebuilt
  fs.appendFileSync(path.join(A, 'sess-a.jsonl'), tline({ t: NOW - H, cwd: cwdA, id: 'm7', u: [1, 2, 3, 4] }));
  await u1.refresh({ force: true });
  const v2 = u1.view();
  check('usage index: an appended reply is read on the next look, and only it is added', sumOf(v2.tokens.total) === tot + 10 && v2.tokens.replies === 7, `${sumOf(v2.tokens.total) - tot}`);
  await u1.close();
  const saved = JSON.parse(fs.readFileSync(path.join(USTATE, 'usage', 'index.json'), 'utf8'));
  check('usage index: kept in the state folder as numbers, slugs and model ids, never a message', saved.v === U.INDEX_VERSION && saved.horizonDays === 84 && Array.isArray(saved.buckets) && !JSON.stringify(saved).includes('hello') && !JSON.stringify(saved).includes('A prompt'));
  // An earlier line changed in place: a resumed index never reads those bytes again.
  const fa = path.join(A, 'sess-a.jsonl');
  fs.writeFileSync(fa, fs.readFileSync(fa, 'utf8').replace('"id":"m1","model":"claude-opus-5-5","role":"assistant","content":[{"type":"text","text":"hello"}],"usage":{"input_tokens":10,"cache_creation_input_tokens":100,"cache_read_input_tokens":1000,"output_tokens":7', '"id":"mZ","model":"claude-opus-5-5","role":"assistant","content":[{"type":"text","text":"hello"}],"usage":{"input_tokens":10,"cache_creation_input_tokens":100,"cache_read_input_tokens":1000,"output_tokens":7'));
  fs.utimesSync(fa, new Date(NOW - 2 * H), new Date(NOW - 2 * H));
  const u2 = mk();
  await u2.refresh({ wait: true });
  check('usage index: a second start resumes from index.json with the same totals, without reading old bytes again', JSON.stringify(u2.view().tokens.total) === JSON.stringify(v2.tokens.total) && u2.view().tokens.replies === 7, JSON.stringify(u2.view().tokens.total));
  // A file replaced by a shorter one is read again from its start, and its replies are not counted twice.
  fs.writeFileSync(fa, uline(T0, cwdA) + tline({ t: T0 + 60000, cwd: cwdA, id: 'm1', u: [10, 100, 1000, 7] }));
  await u2.refresh({ force: true });
  check('usage index: a file replaced by a shorter one is read again, its replies not counted twice', JSON.stringify(u2.view().tokens.total) === JSON.stringify(v2.tokens.total), JSON.stringify(u2.view().tokens.total));
  await u2.close();
  write(path.join(USTATE, 'usage', 'index.json'), JSON.stringify({ ...saved, v: 999 }));
  const u3 = mk();
  await u3.refresh({ wait: true });
  check('usage index: an index of another version is rebuilt from the transcripts', u3.view().tokens.status.rebuilt === true && u3.view().tokens.replies >= 6, JSON.stringify(u3.view().tokens.status));
  await u3.close();

  // T15: countUsage's delta
  {
    const st = {};
    const d1 = WD.countUsage(st, { message: { id: 'q1', usage: { input_tokens: 1, output_tokens: 5 } } });
    const d2 = WD.countUsage(st, { message: { id: 'q1', usage: { input_tokens: 1, output_tokens: 9 } } });
    const d3 = WD.countUsage(st, { message: { id: 'q1', usage: { input_tokens: 1, output_tokens: 9 } } });
    check('countUsage returns what it added: a new reply, a later line\'s difference, then nothing', JSON.stringify(d1) === JSON.stringify({ input: 1, cacheWrite: 0, cacheRead: 0, output: 5, replies: 1 }) && JSON.stringify(d2) === JSON.stringify({ input: 0, cacheWrite: 0, cacheRead: 0, output: 4, replies: 0 }) && d3 === null && WD.countUsage(st, { message: { id: 'q2', usage: { input_tokens: 0, output_tokens: 0 } } }) === null && WD.countUsage(st, { message: {} }) === null, JSON.stringify([d1, d2, d3]));
  }

  // T6: the five-hour window
  {
    const F = NOW + 2 * H;
    const hf = path.join(UX, 'five.jsonl');
    const five = (t, v, reset = F) => reading(t, 10, { five: v, fiveReset: sec(reset) });
    write(hf, `${five(NOW - 2 * H, 30)}\n${five(NOW - 30 * 60000, 45)}\n`);
    const fu = U.createUsage({ root: null, historyFile: hf, overrideFile: null, now: () => NOW });
    const f1 = fu.view().five;
    check('usage five-hour: its window from its reset, its highest reading, and the projection to the reset', f1.pct === 45 && f1.end === F && f1.start === F - 5 * H && Math.abs(f1.rate.pctPerHour - 15) < 1e-6 && f1.projection.atReset === 75 && f1.projection.hitsAt === null, JSON.stringify(f1));
    fs.appendFileSync(hf, `${five(NOW, 66)}\n`);
    const f2 = fu.view().five;
    check('usage five-hour: when it would reach 100 before its reset, the time it would', f2.projection.hitsAt && Math.abs(f2.projection.hitsAt - (NOW + (34 / 22) * H)) < 2000, JSON.stringify(f2.projection));
    const hg = path.join(UX, 'five-ended.jsonl');
    write(hg, `${five(NOW - 3 * H, 80, NOW - H)}\n`);
    const f3 = U.createUsage({ root: null, historyFile: hg, overrideFile: null, now: () => NOW }).view().five;
    check('usage five-hour: a window whose reset has passed reads 0, assumed', f3.pct === 0 && f3.basis === 'assumed' && f3.ended === true && f3.endedAt === NOW - H, JSON.stringify(f3));
  }

  // T7: notices
  {
    const hn = path.join(UX, 'notices.jsonl');
    write(hn, `${reading(S + H, 2)}\n${reading(NOW - 5 * H, 51.3)}\n${reading(NOW - 4 * H, 52)}\n`);
    const nu = U.createUsage({ root: null, historyFile: hn, overrideFile: null, stateDir: USTATE, now: () => NOW });
    const nf = path.join(UX, 'notices.json');
    const w = createWatch({ collector: null, file: nf });
    const first = nu.pending();
    for (const n of first) w.offer(n, { learn: true });
    check('usage notices: a crossing carries the first reading at or over it; the first look only learns', first.length === 1 && first[0].key === `usage|week|${W}|50` && first[0].at === NOW - 5 * H && /passed 50 % \(51\.3 %\)/.test(first[0].text) && first[0].projectName === 'Claude usage' && first[0].runTitle === null && w.all().length === 0, JSON.stringify(first));
    fs.appendFileSync(hn, `${reading(NOW - 3 * H, 76)}\n`);
    const raised = nu.pending().map((n) => w.offer(n)).filter(Boolean);
    const again = nu.pending().map((n) => w.offer(n)).filter(Boolean);
    check('usage notices: a later crossing raises once, as kind usage, observed', raised.length === 1 && raised[0].key === `usage|week|${W}|75` && raised[0].kind === 'usage' && raised[0].level === 'high' && raised[0].basis === 'observed' && again.length === 0, JSON.stringify(raised));
    fs.appendFileSync(hn, `${reading(NOW - 2 * H, 100, { five: 100, fiveReset: sec(NOW + H) })}\n`);
    const spent = nu.pending().map((n) => w.offer(n)).filter(Boolean);
    const all100 = spent.find((n) => n.key === `usage|week|${W}|100`);
    check('usage notices: 100 % says who stands in, from usage.json, and the five-hour limit has its own', all100 && /^Weekly allotment spent: A second plan covers until the reset on /.test(all100.text) && spent.some((n) => n.key === `usage|five|${NOW + H}|100` && /five-hour limit is reached/.test(n.text)) && spent.some((n) => n.key === `usage|week|${W}|90`), spent.map((n) => n.text).join(' | '));
    w.flush();
    // Learned keys are not kept (the service learns again on its first look after a start); raised ones are.
    const w2 = createWatch({ collector: null, file: nf });
    check('usage notices: a key raised before a restart is never raised again', w2.all().length === 4 && nu.pending().filter((n) => !n.key.endsWith('|50')).map((n) => w2.offer(n)).filter(Boolean).length === 0, String(w2.all().length));
    const w3 = createWatch({ collector: null, rules: { usage: false } });
    check('usage notices: rules.usage off only records them', nu.pending().map((n) => w3.offer(n)).filter(Boolean).length === 0 && w3.all().length === 0 && createWatch({ collector: null }).rules.usage === true);
  }

  // T16: the route
  {
    const SR = path.join(UX, 'srv');
    const SPR = path.join(SR, 'claude', 'projects');
    write(path.join(SPR, 'C--work-alpha', 'sess-a.jsonl'), uline(T0, cwdA) + tline({ t: T0 + H, cwd: cwdA, id: 'n1', u: [1, 2, 3, 4] }));
    const us = await startServer({ port: 0, root: SPR, version: VERSION, stateDir: path.join(SR, 'state'), indexDelayMs: 60000, watch: false, registryDir: path.join(SR, 'no-registry'), usage: { scanDelayMs: 0, pauseMs: 0 } });
    const UP = us.port;
    const j = async (p) => JSON.parse((await get(UP, p)).body);
    const e1 = await j('/api/usage');
    check('GET /api/usage: no readings file says so (no-file)', e1.empty.readings === 'no-file' && e1.week.pct === null && e1.week.empty === 'no-file');
    const SH = path.join(SR, 'claude', 'state', 'usage', 'rate-limits.jsonl');
    write(SH, '{"v":1,"t":1796859600,"five":null,"fiveReset":null,"week":null,"weekReset":null,"model":""}\n');
    const e2 = await j('/api/usage');
    check('GET /api/usage: a file whose readings carry no limits says so (no-limits)', e2.empty.readings === 'no-limits', JSON.stringify(e2.empty));
    fs.appendFileSync(SH, `${reading(NOW - 2 * H, 12.5)}\n`);
    await us.usage.refresh({ wait: true });
    const v = await j('/api/usage');
    const keys = (o) => Object.keys(o || {}).sort().join(',');
    const want = ['now', 'stamp', 'current', 'week', 'five', 'tokens', 'perPercent', 'weeks', 'empty', 'health', 'notes'];
    check('GET /api/usage: the shape of the view', want.every((k) => k in v) && ['start', 'end', 'boundary', 'pct', 'at', 'level', 'why', 'elapsed', 'evenPct', 'pace', 'rate', 'weekRate', 'projection', 'allowance', 'today', 'thresholds', 'series', 'historySince', 'standby'].every((k) => k in v.week) && ['status', 'total', 'replies', 'hourly', 'daily', 'heat', 'heat4w', 'models', 'byProject', 'byModel', 'byKind', 'lastReply'].every((k) => k in v.tokens) && v.week.pct === 12.5 && v.tokens.replies === 1, keys(v.week));
    check('GET /api/usage: a week not in the list, or not a number, is 400 "No such week."', (await get(UP, '/api/usage?week=12345')).status === 400 && (await get(UP, '/api/usage?week=abc')).body === 'No such week.');
    const stt = await j('/api/state');
    check('GET /api/state carries the week\'s reading for the masthead', stt.usage && stt.usage.week.pct === 12.5 && stt.usage.week.end === W && stt.usage.empty === null, JSON.stringify(stt.usage));
    check('GET /api/usage answers only its own host', (await get(UP, '/api/usage', { headers: { Host: `evil.example:${UP}` } })).status === 403);
    await us.close();
    check('the service saves the token index when it closes', fs.existsSync(path.join(SR, 'state', 'usage', 'index.json')));
  }

  // T17: the page's model
  {
    check('usage model: the three measures over the four types', UM.amount([1, 2, 3, 4], 'all') === 10 && UM.amount([1, 2, 3, 4], 'nocache') === 7 && UM.amount([1, 2, 3, 4], 'output') === 4 && UM.measureOf('bogus').key === 'all');
    check('usage model: levels at 75, 90 and 100', UM.levelOf(74.9) === 'ok' && UM.levelOf(75) === 'high' && UM.levelOf(90) === 'critical' && UM.levelOf(100) === 'spent' && UM.levelOf(null) === 'unknown');
    const bins = UM.heatBins([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 1e9]);
    check('usage model: heat bins at the quantiles of the hours with tokens, so one huge hour does not wash out the rest', bins.length === 4 && UM.binOf(0, bins) === 0 && UM.binOf(1, bins) === 1 && UM.binOf(1e9, bins) === 5 && UM.binOf(6, bins) === 3, JSON.stringify(bins));
    check('usage model: the countdown in days, hours and minutes, or minutes and seconds', UM.countdown(2 * D + 6 * H + 14 * 60000) === '2 d 06 h 14 min' && UM.countdown(6 * H + 14 * 60000) === '6 h 14 min' && UM.countdown(42 * 60000 + 9000) === '42 min 09 s' && UM.countdown(-5) === 'now');
    check('usage model: the reset as people read it', UM.resetText(new Date(2026, 11, 12, 13, 30).getTime()) === 'Sat 12/12/2026 1:30 PM' && UM.resetText(new Date(2026, 11, 14, 0, 0).getTime()) === 'Mon 12/14/2026 12:00 AM');
    const models = [{ index: 0, id: 'claude-opus-5-5', slot: 1 }, { index: 1, id: 'claude-fable-5-2', slot: 2 }, { index: 2, id: 'claude-fable-5-1', slot: 3 }, { index: 3, id: 'claude-haiku-5-5', slot: 4 }, { index: 4, id: 'claude-sonnet-5', slot: 0 }];
    const s1 = UM.modelSeries(models, [0, 1, 2, 4]);
    const s2 = UM.modelSeries(models, [1, 2]);
    check('usage model: a model keeps its slot when another drops out of the week; the fifth folds into Other', s1.map((s) => s.cls).join(',') === 's1,s2,s3,open' && s2.map((s) => s.cls).join(',') === 's2,s3' && s1[0].label === 'Opus 5.5' && s1[3].label === 'Other models', s1.map((s) => `${s.label}:${s.cls}`).join(','));
    const ft = UM.foldTop([{ value: 1 }, { value: 9 }, { value: 5 }, { value: 3 }], 2);
    check('usage model: foldTop keeps the first n by value and folds the rest into Other (n)', ft.length === 3 && ft[0].value === 9 && ft[1].value === 5 && ft[2].name === 'Other (2)' && ft[2].value === 4);
  }

  // T18: the charts' geometry
  {
    const p1 = CH.arcPath(100, 100, 50, -90, 90);
    check('chart: arcPath from 9 to 3 o\'clock over the top, a large arc past 180°', p1 === 'M50,100A50,50 0 0 1 150,100' && / 0 1 1 /.test(CH.arcPath(100, 100, 50, -120, 120)) && CH.arcPath(0, 0, 1, 10, 10) === '', p1);
    const L346 = CH.heatLayout({ width: 346, rows: 8, cols: 24, turned: true });
    const L610 = CH.heatLayout({ width: 610, rows: 8, cols: 24 });
    const L777 = CH.heatLayout({ width: 777, rows: 8, cols: 24 });
    check('chart: heatLayout cells at 346 px turned (36 x 12), 610 px (20 x 22) and 777 px (27 x 22)', L346.cw === 36 && L346.ch === 12 && L346.width <= 346 && L610.cw === 20 && L610.ch === 22 && L777.cw === 27 && L777.width <= 777, JSON.stringify([L346, L610, L777].map((l) => [l.cw, l.ch, l.width])));
    const g = CH.burnGeometry({ width: 1000, height: 300, from: 0, to: 1000 });
    check('chart: burnGeometry puts the window\'s ends at the plot\'s edges and 0 to 100 % bottom to top', g.x(0) === 46 && g.x(1000) === 988 && g.y(0) === 274 && g.y(100) === 12 && g.y(150) === 12);
  }

  // T19: the page
  {
    const html = fs.readFileSync(path.join(HERE, 'web', 'index.html'), 'utf8');
    const app = fs.readFileSync(path.join(HERE, 'web', 'app.js'), 'utf8');
    const css = fs.readFileSync(path.join(HERE, 'web', 'app.css'), 'utf8');
    check('the page has the Usage tab after Reviews, its panel and the Week meter', /data-view="reviews"[\s\S]*?data-view="usage"/.test(html) && /id="view-usage"/.test(html) && /id="usage-meter"/.test(html) && html.indexOf('id="usage-meter"') > html.indexOf('id="mem"') && html.indexOf('id="usage-meter"') < html.indexOf('id="bell"'));
    check('app.js lists the Usage and Promises views, reads #usage and #promises as their views and names the view on the page', /usage: createUsageView\(ctx\)/.test(app) && /#\(usage\|promises\)\(\?=&\|\$\)/.test(app) && /promises: createPromisesView\(ctx\)/.test(app) && /dataset\.view = ui\.view/.test(app));
    // From 1.18.1 the breakdowns come straight after the first row, ahead of the charts.
    const areas = ['"gauge pace pace five" "proj model kind type" "burn burn burn burn"', '"gauge five" "pace pace" "proj model" "kind type" "burn burn"', '"gauge" "five" "pace" "proj" "model" "kind" "type" "burn"'];
    check('app.css lays the Usage grid out at each width, and widens the column for it from 3000 px', areas.every((a) => css.includes(a)) && /@media \(min-width: 3000px\) \{ :root\[data-view="usage"\] \{ --page-max: 3200px; \} \}/.test(css), areas.filter((a) => !css.includes(a)).join(' '));
    const block = (sel) => (new RegExp(`(^|\\n)${sel.replace(/[[\]"=]/g, '\\$&')} \\{([\\s\\S]*?)\\n\\}`).exec(css) || [])[2] || '';
    check('the heatmap\'s five steps are in both theme blocks', [1, 2, 3, 4, 5].every((n) => block(':root').includes(`--heat-${n}:`) && block('[data-theme="sentinel"]').includes(`--heat-${n}:`)));
  }

  /* ---------- the Usage tab's review fixes (1.18.1) ---------- */

  // T20: a payload drawn after its own reset is stale, in the week and in the notices
  {
    const R1 = NOW - 2 * H;
    const R2 = R1 + 7 * D;
    const hs = path.join(UX, 'stale.jsonl');
    write(hs, `${reading(R1 - 3 * H, 94, { weekReset: sec(R1) })}\n${reading(R1 - H, 95, { weekReset: sec(R1) })}\n${reading(R1 + 5 * 60000, 94, { weekReset: sec(R1) })}\n`);
    let at = R1 + 10 * 60000;
    const su = U.createUsage({ root: null, historyFile: hs, overrideFile: null, now: () => at });
    const s1 = su.view();
    check('usage stale: a reading drawn after its own reset does not count in the new week (0 % assumed, no threshold crossed, no notice)', s1.week.end === R2 && s1.week.pct === 0 && s1.week.empty === 'since-reset' && s1.week.thresholds.every((x) => x.crossedAt === null) && su.pending().length === 0, JSON.stringify({ end: s1.week.end - R2, pct: s1.week.pct, th: s1.week.thresholds, n: su.pending().map((n) => n.text) }));
    check('usage stale: it still counts in the week that reset, whose highest reading stays 95 %', s1.weeks.some((w) => w.end === R1 && w.peak === 95), JSON.stringify(s1.weeks.map((w) => [w.end - R1, w.peak])));
    fs.appendFileSync(hs, `${reading(R1 + 15 * 60000, 1, { weekReset: sec(R2) })}\n${reading(R1 + 20 * 60000, 94, { weekReset: sec(R1) })}\n`);
    at = R1 + 25 * 60000;
    const s2 = su.view();
    check('usage stale: the newest reading by time being stale leaves the boundary observed, from the fresh one', s2.week.end === R2 && s2.week.boundary.basis === 'observed' && s2.week.pct === 1 && su.pending().length === 0, JSON.stringify({ b: s2.week.boundary, pct: s2.week.pct }));
    check('usage stale: staleReading is at or after the reset it carries, within 120 s', U.staleReading({ t: R1 + 1, weekReset: R1 }) && U.staleReading({ t: R1 - 60000, weekReset: R1 }) && !U.staleReading({ t: R1 - 5 * 60000, weekReset: R1 }) && !U.staleReading({ t: R1, weekReset: null }));
  }

  // T21: a spent week has no projection, and says when it ran out; the five-hour card says why it has no figure
  {
    const hp = path.join(UX, 'spent.jsonl');
    write(hp, `${reading(S + H, 2)}\n${reading(NOW - 5 * H, 60)}\n${reading(NOW - 3 * H, 100)}\n`);
    const sp = U.createUsage({ root: null, historyFile: hp, overrideFile: null, now: () => NOW }).view();
    check('usage spent: no projection, the time it ran out (observed) and who stands in', sp.week.pct === 100 && sp.week.level === 'spent' && sp.week.projection === null && sp.week.spentAt === NOW - 3 * H && [U.STANDBY, 'A second plan covers until the reset.'].includes(sp.week.standby), JSON.stringify({ p: sp.week.projection, at: sp.week.spentAt }));
    check('usage five-hour: with no figure, how many readings there were, since when, and that none carried one', sp.five.pct === null && sp.five.none && sp.five.none.readings === 3 && sp.five.none.withFive === 0 && sp.five.none.since === S + H, JSON.stringify(sp.five.none));
  }

  // T22: tokens per 1 % one way, in the pace card and in the weeks table
  {
    const cw = v1.weeks[v1.weeks.length - 1];
    check('usage: this week\'s row in the weeks table carries the same tokens per 1 % as the pace card', cw.current && JSON.stringify(cw.perPercent) === JSON.stringify(v1.perPercent), JSON.stringify([cw.perPercent, v1.perPercent]));
  }

  // T23: the transcripts read never exceed the transcripts, on a first scan or a resumed one
  {
    const st1 = v1.tokens.status;
    const fu = mk();
    await fu.refresh({ wait: true });
    const st2 = fu.view().tokens.status;
    await fu.close();
    check('usage index: files read never counts a file twice (first scan and resumed scan end at files of files)', st1.filesRead === st1.files && st2.filesRead === st2.files && st2.files > 0, JSON.stringify([st1.filesRead, st1.files, st2.filesRead, st2.files]));
  }

  // T24: IDE sessions are their own kind; a worktree's sessions count to its project
  {
    const P2 = path.join(UX, 'claude2', 'projects');
    const cwdG = path.join(UX, 'work', 'gamma');
    const cwdWT = path.join(cwdG, '.claude', 'worktrees', 'fields');
    write(path.join(P2, 'C--work-gamma', 'g1.jsonl'), uline(T0, cwdG) + tline({ t: T0 + H, cwd: cwdG, id: 'g1', entry: 'claude-vscode', u: [1, 2, 3, 4] }));
    write(path.join(P2, 'C--work-gamma--claude-worktrees-fields', 'g2.jsonl'), uline(T0, cwdWT) + tline({ t: T0 + 2 * H, cwd: cwdWT, id: 'g2', entry: 'cli', u: [1, 1, 1, 1] }));
    let hid = [];
    const gu = U.createUsage({ root: P2, scanDelayMs: 60000, pauseMs: 0, now: () => NOW, hidden: () => hid });
    await gu.refresh({ wait: true });
    const gv = gu.view();
    const gk = Object.fromEntries(gv.tokens.byKind.map((k) => [k.key, k.split]));
    check('usage kinds: claude-vscode is an IDE session, kept apart from the terminal\'s', JSON.stringify(gk.ide) === '[1,2,3,4]' && JSON.stringify(gk.cli) === '[1,1,1,1]' && gv.tokens.byKind.find((k) => k.key === 'ide').label === 'IDE sessions' && U.kindOf('a/b.jsonl', { entrypoint: 'sdk-cli' }) === 'cli', JSON.stringify(gk));
    check('usage names: a worktree\'s sessions fold into their project, one row by its name', gv.tokens.byProject.length === 1 && gv.tokens.byProject[0].name === 'gamma' && gv.tokens.byProject[0].key === 'C--work-gamma' && sumOf(gv.tokens.byProject[0].split) === 14, JSON.stringify(gv.tokens.byProject));
    hid = ['C--work-gamma'];
    const gp = gu.view().tokens.byProject;
    check('usage names: a private project\'s worktrees are private too, the project counted once', gp.length === 1 && gp[0].name === 'Private projects (1)' && sumOf(gp[0].split) === 14, JSON.stringify(gp));
    await gu.close();
  }

  // T25: the charts' fixes
  {
    check('chart: the gauge takes side room only when its even-pace label overhangs, the same on both sides', CH.gaugePad(260, 50) === 0 && CH.gaugePad(260, null) === 0 && CH.gaugePad(260, 27) > 20 && CH.gaugePad(260, 27) < 60 && CH.gaugePad(260, 73) === CH.gaugePad(260, 27), [CH.gaugePad(260, 27), CH.gaugePad(260, 73)].join(','));
    const wide = CH.heatLayout({ width: 1538, rows: 8, cols: 24 });
    check('chart: heatmap cells grow with a wide card to 60 px, rows taller with them', wide.px === 60 && wide.py === 34 && wide.width === 70 + 60 * 24 && wide.width <= 1538, JSON.stringify(wide));
    // The burn chart's labels on a phone-width card, drawn into a bare SVG document of the check's own.
    {
      class SN {
        constructor(tag) { Object.assign(this, { nodeType: 1, tag, attrs: {}, children: [], text: '' }); }
        setAttribute(k, v) { this.attrs[k] = String(v); }
        getAttribute(k) { return this.attrs[k] ?? null; }
        set textContent(v) { this.text = String(v); }
        get textContent() { return this.text; }
        append(...k) { this.children.push(...k); }
        addEventListener() {}
        all() { return this.children.flatMap((c) => [c, ...(c.all ? c.all() : [])]); }
      }
      const savedDoc = globalThis.document;
      globalThis.document = { createElementNS: (_, tag) => new SN(tag) };
      try {
        const from = 0;
        const to = 7 * D;
        const now = 1.6 * D;
        const svg = CH.lines({ width: 346, height: 210, from, to, now, nowSide: 'before', refs: [{ y: 90, label: 'critical, 90 %', at: 'start' }],
          series: [{ key: 'used', cls: 'v1', points: [[from, 0], [1.5 * D, 92.4]], step: true, end: now }, { key: 'proj', cls: 'v1', points: [[now, 92.4], [6.5 * D, 100]], dashed: true, endLabel: '≈ runs out Sun 12/13 11:10 PM' }],
          marks: [{ t: now, v: 92.4, cls: 'v1', big: true, label: '92.4 % now' }] });
        const g = CH.burnGeometry({ width: 346, height: 210, from, to });
        const texts = svg.all().filter((n) => n.tag === 'text');
        const ref = texts.find((n) => n.text === 'critical, 90 %');
        const rx = Number(ref?.getAttribute('x'));
        const nx = g.x(now);
        check('chart: the 90 % label keeps clear of the now line and its label on a narrow card', !!ref && (rx > nx + 4 || rx + 14 * 6.2 < nx - 30), `${rx} vs now at ${nx}`);
        const end = texts.find((n) => n.text.startsWith('≈ runs out'));
        check('chart: an end label that would run past the plot ends at its point instead', end?.getAttribute('text-anchor') === 'end', end?.getAttribute('text-anchor'));
      } finally {
        if (savedDoc === undefined) delete globalThis.document; else globalThis.document = savedDoc;
      }
    }
    const t21 = CH.heatHourTicks(21);
    check('chart: the heatmap\'s hours on the 12-hour clock at every width', t21.length === 8 && t21[0].label === '12 AM' && t21[4].label === '12 PM' && t21[7].label === '9 PM' && CH.heatHourTicks(12)[1].label === '3a' && CH.heatHourTicks(60).length === 24 && CH.heatHourTicks(32)[1].label === '2 AM', JSON.stringify(t21));
  }
}

/* ---------- the PR review of 1.18.3 (1.18.4) ---------- */

{
  // Bar labels fit their column: a path keeps its end, a name its start and end.
  const CH = await import('./web/chart.js');
  const p = CH.fitLabel('agent-watch/test_agent_watch.mjs', 20);
  const n = CH.fitLabel('cc-continue-probe-904678013', 15);
  const same = CH.fitLabel('studio', 15) === 'studio';
  check('chart: fitLabel keeps a path\'s end and a name\'s start and end, and leaves a short one alone', p === '\u2026est_agent_watch.mjs' && p.length === 20 && n === 'cc-cont\u20264678013' && n.length === 15 && same, JSON.stringify({ p, n }));
}

{
  // A chart's Table choice is kept by its key, so a card built again (its weeks changed) opens as
  // it was left; a browser's storage stands in as a map.
  const CH = await import('./web/chart.js');
  const kept = new Map();
  const had = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: (k) => (kept.has(k) ? kept.get(k) : null), setItem: (k, v) => kept.set(k, String(v)), removeItem: (k) => kept.delete(k) } });
  try {
    const fresh = CH.tableChosen('Hour by day') === false;
    CH.chooseTable('Hour by day', true);
    const on = CH.tableChosen('Hour by day') === true && CH.tableChosen('By model') === false;
    CH.chooseTable('Hour by day', false);
    const off = CH.tableChosen('Hour by day') === false && !kept.has('agent-watch.tables');
    kept.set('agent-watch.tables', 'not json');
    const bad = CH.tableChosen('Hour by day') === false;
    check('a chart\'s Table choice is kept by its key until it is turned off, and a damaged record reads as the chart', fresh && on && off && bad, JSON.stringify({ fresh, on, off, bad }));
  } finally {
    if (had) Object.defineProperty(globalThis, 'localStorage', had);
    else delete globalThis.localStorage;
  }
}

{
  // The Timeline's axis labels, placed by the widths drawn: within the track at a phone's 70 px,
  // apart, across midnight and zoomed in to seconds.
  const TL = await import('./web/timeline.js');
  const CH = await import('./web/chart.js');
  const mono = (text) => text.length * 6.02; // the axis's 10 px JetBrains Mono, as Chromium draws it
  const lay = (from, to, width) => TL.axisLabels(CH.timeTicks(from, to, Math.max(2, Math.floor(width / 96))), { width, at: (t) => ((t - from) / (to - from)) * width, measure: mono });
  const within = (labels, width) => labels.length > 0 && labels.every((l, i) => l.left >= 0 && l.left + l.width <= width + 1e-9 && (!i || labels[i - 1].left + labels[i - 1].width < l.left));
  const late = new Date(2026, 11, 10, 23, 10).getTime();
  const spans = [['the whole run, across midnight', late, late + 2.5 * 3600000], ['zoomed to 11 minutes', late + 40 * 60000, late + 51 * 60000], ['zoomed to 44 s', late + 3600000, late + 3600000 + 44000], ['zoomed to 3 s, between two 10 s marks', late + 3600000 + 3000, late + 3600000 + 6000]];
  const bad = [];
  for (const width of [70, 110, 140, 518, 1190]) for (const [what, a, b] of spans) if (!within(lay(a, b, width), width)) bad.push(`${what} at ${width} px: ${JSON.stringify(lay(a, b, width))}`);
  check('timeline: the axis labels stay within the track and apart at 70, 110, 140, 518 and 1190 px, whole, zoomed and across midnight', !bad.length, bad.join('; '));
  const narrow = lay(late, late + 2.5 * 3600000, 70);
  const wide = lay(late, late + 2.5 * 3600000, 110);
  check('timeline: where the day changes the label keeps its date, shortened to the date alone where the whole label is wider than the track',
    narrow.length === 1 && narrow[0].label === '12/11' && wide.some((l) => l.label === '12/11 12:00 AM'), JSON.stringify({ narrow, wide }));
  const end = TL.axisLabels([{ t: 0, label: '7:10 PM' }, { t: 100, label: '7:20 PM' }], { width: 140, at: (t) => (t / 100) * 140, measure: mono });
  check('timeline: a label at either end of the track is set against that end, not centred past it', end.length === 2 && end[0].left === 0 && Math.abs(end[1].left + end[1].width - 140) < 1e-9, JSON.stringify(end));
  const mid = new Date(2026, 11, 11, 0, 0).getTime();
  const crowd = TL.axisLabels([{ t: mid - 600000, label: '11:50 PM' }, { t: mid, label: '12/11 12:00 AM' }, { t: mid + 600000, label: '12:10 AM' }], { width: 300, at: (t) => 130 + ((t - mid) / 600000) * 30, measure: mono });
  check('timeline: labels that would overlap give way to the one where the day changes', crowd.length === 1 && crowd[0].label === '12/11 12:00 AM', JSON.stringify(crowd));
  check('timeline: an axis not drawn yet has no labels', TL.axisLabels([{ t: 0, label: '7:10 PM' }], { width: 0, at: () => 0, measure: mono }).length === 0);
}

{
  // The screenshot script: its environment, the port it refuses, and what a failed run leaves.
  const CAP = await import('./docs/screenshots/capture.mjs');
  const D = await import('./lib/desktop.mjs');
  const CAPTURE = path.join(HERE, 'docs', 'screenshots', 'capture.mjs');
  const DEMO = path.join(TMP, 'shots', 'home');
  const DECOY = path.join(TMP, 'shots', 'decoy-config');
  write(path.join(DECOY, 'Claude', 'logs', 'main.log'), `${new Date().toISOString().slice(0, 19).replace('T', ' ')} [info] app heartbeat\n`);
  fs.mkdirSync(DEMO, { recursive: true });
  const shell = { ...process.env, XDG_CONFIG_HOME: DECOY, TMPDIR: path.join(TMP, 'shots', 'decoy-tmp'), APPDATA: DECOY, LOCALAPPDATA: DECOY, AGENT_WATCH_STATE: path.join(TMP, 'shots', 'decoy-state'), AGENT_WATCH_TOKEN: 'decoy', CLAUDE_CODE_SESSION_ID: 'decoy', CLAUDE_PID: '1', NODE_OPTIONS: '--max-old-space-size=64' };
  const env = CAP.isolatedEnv(DEMO, { tz: 'UTC', from: shell });
  const inside = (p) => typeof p === 'string' && (p === DEMO || p.startsWith(DEMO + path.sep));
  check('capture: the world and its server get no CLAUDE_*, AGENT_WATCH_TOKEN or NODE_OPTIONS from the shell, and keep its PATH',
    !Object.keys(env).some((k) => /^CLAUDE_/.test(k)) && env.AGENT_WATCH_TOKEN === undefined && env.NODE_OPTIONS === undefined && env.PATH === process.env.PATH, JSON.stringify(Object.keys(env)));
  check('capture: every folder agent-watch reads outside ~/.claude is moved inside the demo home, and git reads no global config',
    ['HOME', 'USERPROFILE', 'TMPDIR', 'TMP', 'TEMP', 'XDG_CONFIG_HOME', 'XDG_DATA_HOME', 'XDG_STATE_HOME', 'XDG_CACHE_HOME', 'APPDATA', 'LOCALAPPDATA', 'AGENT_WATCH_STATE'].every((k) => inside(env[k])) && env.GIT_CONFIG_GLOBAL === os.devNull && env.GIT_CONFIG_NOSYSTEM === '1');
  check('capture: the desktop app\'s folders in that environment are the demo\'s on every platform, never the shell\'s',
    D.desktopPaths({ home: DEMO, env: shell, platform: 'linux' }).logFile?.startsWith(DECOY) && ['linux', 'win32', 'darwin'].every((platform) => { const d = D.desktopPaths({ home: DEMO, env, platform }); return d.logFile === null && d.dataDirs.every(inside); }));

  const freePort = () => new Promise((resolve) => { const s = http.createServer().listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => resolve(port)); }); });
  const run = (args, extraEnv = {}) => new Promise((resolve) => {
    const child = spawn(process.execPath, [CAPTURE, ...args], { env: { ...process.env, ...extraEnv }, stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '';
    child.stdout.on('data', (c) => { out += c; });
    child.stderr.on('data', (c) => { out += c; });
    child.on('close', (code) => resolve({ code, out }));
  });
  const alive = (pid) => {
    try { process.kill(pid, 0); } catch (err) { return err.code === 'EPERM'; }
    try { return !/^\d+ \(.*\) Z/s.test(fs.readFileSync(`/proc/${pid}/stat`, 'utf8')); } catch (err) { return err.code !== 'ENOENT' && process.platform !== 'linux'; }
  };

  // A real server in the isolated environment, the shell's desktop config set: it reads none of it.
  {
    const port = await freePort();
    const srv = spawn(process.execPath, [path.join(HERE, 'agent-watch.mjs'), 'serve', '--port', String(port)], { env, stdio: 'ignore' });
    let health = null;
    for (let i = 0; i < 40 && !health && srv.exitCode === null; i++) {
      health = await CAP.healthAt(port);
      if (!health) await new Promise((r) => setTimeout(r, 250));
    }
    const sessions = health ? await new Promise((resolve) => http.get({ host: '127.0.0.1', port, path: '/api/sessions' }, (res) => { let b = ''; res.on('data', (c) => { b += c; }); res.on('end', () => resolve(b)); }).on('error', () => resolve(''))) : '';
    const gone = new Promise((r) => (srv.exitCode !== null ? r() : srv.once('exit', r)));
    srv.kill();
    await gone;
    check('capture: a server in that environment names its own pid at /api/health, and its Sessions read no desktop app from the shell\'s config',
      health?.pid === srv.pid && sessions.length > 0 && !sessions.includes(DECOY) && /"readable":false/.test(sessions), `${JSON.stringify(health)} ${sessions.slice(0, 300)}`);
  }

  // Something already answers on the port: refused before anything is made.
  {
    const port = await freePort();
    const squatter = http.createServer((req, res) => res.end('<h1>not the demo</h1>')).listen(port, '127.0.0.1');
    await new Promise((r) => squatter.once('listening', r));
    check('capture: portInUse sees a server on the port, and not once it has gone', await CAP.portInUse(port));
    const home = path.join(TMP, 'shots', 'occupied');
    const r = await run(['--home', home, '--port', String(port)]);
    check('capture: a port that already answers is refused, and nothing is made', r.code === 1 && /already answers on port/.test(r.out) && !fs.existsSync(home), r.out);
    check('capture: /api/health of something that is not agent-watch reads as no answer', (await CAP.healthAt(port)) === null);
    await new Promise((r2) => squatter.close(r2));
    check('capture: a closed port is free', !(await CAP.portInUse(port)));
  }

  // The browser will not start: the server, the placeholder sessions and the home folder go anyway.
  {
    let hasPlaywright = false;
    for (const from of [path.join(CAPTURE), path.join(process.cwd(), 'noop.js')]) {
      try { createRequire(from).resolve('playwright'); hasPlaywright = true; break; } catch { /* the next place */ }
    }
    if (!hasPlaywright) {
      console.log('  skip capture: a browser that will not start leaves no process or folder (Playwright is not installed here)');
    } else {
      const home = path.join(TMP, 'shots', 'nobrowser');
      const r = await run(['--home', home, '--port', String(await freePort()), '--only', 'now'], { PLAYWRIGHT_BROWSERS_PATH: path.join(TMP, 'shots', 'no-browsers') });
      const m = /server pid (\d+); session pids ([\d, ]+)/.exec(r.out);
      const pids = m ? [Number(m[1]), ...m[2].split(',').map((x) => Number(x.trim()))] : [];
      check('capture: a browser that will not start fails the run after the server came up, and leaves no server, placeholder session or folder',
        r.code === 1 && pids.length === 4 && pids.every((pid) => !alive(pid)) && !fs.existsSync(home), r.out);
    }
  }
}

fs.rmSync(TMP, { recursive: true, force: true });
console.log(`\n${passed} passed, ${failed} failed`);
process.exitCode = failed ? 1 : 0;

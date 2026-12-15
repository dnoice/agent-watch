#!/usr/bin/env node
/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch (digiSpace Edition - v1.20)
 *     - File Name: agent-watch.mjs
 *     - Relative Path: agent-watch.mjs
 *     - Artifact Type: CLI
 *     - Version: 1.20.0
 *     - Date: 12/15/2026
 *     - Update: Tuesday, December 15, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.20.0 (12/15/2026) — Version 1.20.0: the Promises tab.
 *     - 1.19.1 (12/14/2026) — Version 1.19.1: the masthead's fit in a narrow window.
 *     - 1.19.0 (12/13/2026) — Version 1.19.0: the interface audit's first round and the
 *       redrawn logo with its rim, merged with 1.18.6 from GitHub; no new command.
 *     - 1.18.6 (12/10/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.18.6: one hue to a card in the page's styles; VERSION, which
 *       1.18.5 left at 1.18.4, is raised with the package again.
 *     - 1.18.5 (12/10/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.18.5: the usage lines drop the tool collection's launcher.
 *     - 1.18.4 (12/11/2026) — Version
 *       1.18.4, the PR review's fixes to 1.18.3; no new command. The project
 *       a review is made for is named by folderName, as the project list
 *       names it.
 *     - 1.18.3 (12/10/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.18.3: state colours as outlines and rules instead of tinted fills,
 *       text kept inside its cards, and screenshots in the README; no new
 *       command. This header had stayed at 1.18.1 through 1.18.2's bump.
 *     - 1.18.1 (12/09/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.18.1, the Usage tab's review fixes (stale readings after a reset,
 *       a spent week, IDE sessions, worktrees, the layout); no new command.
 *     - 1.18.0 (12/09/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.18.0, the Usage tab: the weekly allotment watched from the status
 *       line's readings (pace, projection, the five-hour window, notices at
 *       50, 75, 90 and 100 %) beside this machine's tokens from every
 *       transcript, and a Week meter in the masthead; no new command.
 *     - 1.17.2 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.17.2, token totals: the Agents card's Context and Used, and output
 *       tokens counted once per reply.
 *     - 1.17.1 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.17.1: the page's tab icon comes in the size the browser asks for,
 *       from Dennis's three drawings of the agent; no new command.
 *     - 1.17.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.17.0, workflow detail: the Live view's Agents card (each agent's
 *       model, tokens and time, its prompt and result, the run's script) and
 *       a tool call's image opened in its row; no new command.
 *     - 1.16.2 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — Reverts
 *       1.16.1 at Dennis's request: the clarity restyle changed too much, so the
 *       page's colours, labels and selection marks are back to 1.16.0's, and the
 *       run wording "stopped, continued as" went with it; he will make targeted
 *       style changes himself.
 *     - 1.16.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.16.0, reviews: review new, list, show, wait and
 *       close let any Claude session ask the person at the page for
 *       decisions and read the answers back, with or without the service
 *       running; --json, --timeout and --session; exit codes 3 to 5 for an
 *       invalid review, a wait timed out and a review closed unanswered.
 *     - 1.15.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.15.0, every Claude on the machine: a session at work counts as live
 *       work on the board, the rail and its pill, and the desktop app is
 *       followed (its Code sessions, and what its chats do here). sessions
 *       marks each with where it runs and says whether the app is running.
 *     - 1.14.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.14.0, the focus board: the page opens on what is live, next and
 *       done in the project chosen, which stays chosen, with the other
 *       projects' work on a rail beside it; private.json in the state folder
 *       keeps a project off that rail. The command line is unchanged.
 *     - 1.13.1 (11/16/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.13.1, from the first run inside a cloud environment.
 *     - 1.13.0 (11/16/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.13.0, in other environments: --allow-host and AGENT_WATCH_HOSTS
 *       answer a preview pane or port forward that reaches the page under
 *       another name, and the service's output names each host it refused.
 *     - 1.12.1 (11/16/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.12.1, its own public repository: the examples name a generic
 *       project, and the state folder is given for every platform.
 *     - 1.12.0 (11/16/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.12.0, the Sessions view: every Claude Code session on the machine,
 *       not only workflow runs, as Dennis asked. The sessions command prints
 *       them in the terminal, status adds what the open sessions are doing,
 *       and --project takes a project that has not run a workflow yet.
 *     - 1.11.4 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.11.4.
 *     - 1.11.3 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.11.3.
 *     - 1.11.2 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.11.2.
 *     - 1.11.1 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.11.1.
 *     - 1.11.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.11.0, the Insights tab.
 *     - 1.10.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.10.0, the other eight views' pass.
 *     - 1.9.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.9.0, the Live view's pass.
 *     - 1.8.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.8.0, the header from Dennis's review.
 *     - 1.7.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Version
 *       1.7.0, the release that puts Dennis's logo in the header.
 *     - 1.6.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Stage F:
 *       handoff (--run, --format, --out) and criteria (--workflow). VERSION
 *       1.6.0.
 *     - 1.5.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Stage E:
 *       tests, comparison and files. VERSION 1.5.0; the command line is
 *       unchanged.
 *     - 1.4.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Stage D:
 *       notices; --quiet-alert and --no-watch for start and serve, which
 *       start forwards to the service. VERSION 1.4.0.
 *     - 1.3.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Stage C:
 *       the Investigate view's release. VERSION 1.3.0; the command line is
 *       unchanged.
 *     - 1.2.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Stage B:
 *       the archive. index, runs and search; --status; --project takes a
 *       folder's name too; serve keeps the archive in the state folder.
 *       VERSION 1.2.0.
 *     - 1.1.0 (11/15/2026) [dendogg + Anthropic - Claude Opus 5.5] — Stage A
 *       of the audit's roadmap: the state it serves now carries where each
 *       figure came from, tool calls paired with their results, and test
 *       outcomes. VERSION 1.1.0.
 *     - 1.0.0 (11/14/2026) [dendogg + Anthropic - Claude Opus 5.5] — First
 *       version.
 *
 * ✒ Description:
 *     Follows Claude Code live: every terminal session on the machine, what
 *     it is doing this second, its subagents and background tasks, and the
 *     workflow runs it starts, with each run's phases, agents, tool calls,
 *     the branch's commits, the latest test logs and the machine's load. This file is the command line: it serves the page in the
 *     foreground or the background, stops it, and reports in the terminal.
 *
 * ✒ Key Features:
 *     - serve: run the page in this terminal until Ctrl+C
 *     - start and stop: the same in the background, stopped by a token kept
 *       in the state folder, never by killing a process id
 *     - status: the service's address, the open sessions and the current run
 *       in the terminal, phase by phase, with the running agent's last actions
 *     - sessions: every Claude Code session open on the machine and those
 *       closed in the last day, what each is doing, and the newest actions of
 *       the one most recently working
 *     - projects: the Claude projects that hold workflow runs, newest first
 *     - index, runs and search: the archive of every run of a project, built
 *       once and kept in the state folder, listed and searched in the terminal
 *     - handoff: a run against its workflow's completion criteria, as a
 *       Markdown or JSON report; criteria writes a starter set to edit
 *     - notices: what the service's watchpoints noticed, newest first; the
 *       service watches every project while it runs (--no-watch turns it off,
 *       --quiet-alert sets the minutes before a quiet agent is noticed), and
 *       the weekly usage passing 50, 75, 90 and 100 %
 *     - The page's Usage view (#usage): the week's allotment, pace and
 *       projection from the status line's readings, and the tokens behind it
 *       from every transcript on the machine, by day, hour, project, model,
 *       kind and type
 *     - review: a session posts questions, approvals and checks for the
 *       person at the page (review new), waits for the hand-off without
 *       polling (review wait), and reads every answer back, each open
 *       question on its default (review show); list and close the rest
 *     - --allow-host: answer a preview pane or port forward that reaches
 *       the page under another name, for Claude Code in a container, WSL
 *       or a cloud environment; it still listens on 127.0.0.1 only
 *     - --project takes a slug, the project's own folder path or its name,
 *       including a project that has not run a workflow yet
 *     - Zero dependencies: Node's own modules only
 *
 * ✒ Usage Instructions:
 *     node agent-watch.mjs start            then open http://127.0.0.1:4300/
 *     node agent-watch.mjs status
 *     node agent-watch.mjs stop
 *     npm start, npm stop and npm test run the same from this folder.
 *
 * ✒ Examples:
 *     node agent-watch.mjs serve --port 4310
 *     node agent-watch.mjs start --project "C:\work\my-project"
 *     node agent-watch.mjs start --open
 *     node agent-watch.mjs start --allow-host preview.example.com
 *     node agent-watch.mjs status --lines 8
 *     node agent-watch.mjs sessions
 *     node agent-watch.mjs projects
 *     node agent-watch.mjs index --project my-project
 *     node agent-watch.mjs runs --status killed
 *     node agent-watch.mjs search file:shader.js status:completed
 *     node agent-watch.mjs review new review.json
 *     node agent-watch.mjs review wait 2026-11-19-1205-hub-layout --timeout 7200
 *     node agent-watch.mjs review show 2026-11-19-1205-hub-layout --json
 *
 * ✒ Command-Line Arguments:
 *     Commands:
 *         serve | start | stop | status | sessions | projects | index | runs
 *         | search <words> | notices | handoff | criteria
 *         | review new <file.json | -> | review list | review show <id>
 *         | review wait <id> | review close <id>
 *     Input:
 *         --project <slug|path>  The project to open on (default: the one
 *                                with the newest workflow activity)
 *         --root <dir>           Claude's projects folder
 *                                (default ~/.claude/projects)
 *     Output:
 *         --port <n>             Port on 127.0.0.1 (default 4300)
 *         --allow-host <name>    serve, start: also answer this host name
 *                                (repeatable; or AGENT_WATCH_HOSTS)
 *         --open                 Open the page in the default browser
 *         --lines <n>            status, sessions: how many recent actions
 *                                (default 5);
 *                                runs and search: how many runs (default 20)
 *         --status <name>        runs: only runs with this status
 *     Handoff (handoff, criteria):
 *         --run <wf_id>          handoff: the run (default: the current run)
 *         --format md|json       handoff: the report's form (default md)
 *         --out <file>           handoff: write the report there, not to the
 *                                terminal
 *         --workflow <name>      criteria: the workflow (default: the current
 *                                run's)
 *     Watchpoints (serve, start):
 *         --quiet-alert <min>    Minutes an agent may write nothing before it
 *                                is noticed (default 10; 0 turns it off)
 *         --no-watch             Raise no notices at all
 *     Reviews (review):
 *         --open                 list: only the reviews still open
 *         --json                 new, list, show, wait: JSON, not text
 *         --timeout <s>          wait: give up after this many seconds
 *                                (default 43200; 0 waits for good)
 *         --session <id>         new: the asking session (default:
 *                                CLAUDE_CODE_SESSION_ID)
 *         Exits 0 done, 1 an error or no such review, 2 usage, 3 the review
 *         does not validate, 4 wait timed out, 5 closed, never handed off
 *     Other:
 *         --help, --version
 *
 * ✒ Other Important Information:
 *     - Dependencies: Node.js 20+; git on PATH for the commits, and netstat
 *       on Windows for the test ports (optional; Linux uses ss or /proc)
 *     - Compatible platforms: Windows 11 (primary); macOS and Linux
 *     - State: %LOCALAPPDATA%\agent-watch on Windows, ~/.local/state/
 *       agent-watch elsewhere, or AGENT_WATCH_STATE (state.json with the
 *       pid, port and stop token; agent-watch.log; private.json, the
 *       projects kept off the page's Elsewhere rail; reviews/, one file per
 *       review), outside the checkout
 *     - Security: listens on 127.0.0.1 only and answers a Host of
 *       127.0.0.1, localhost or a name given with --allow-host; it reads
 *       Claude's transcripts, which hold prompts and tool output
 * ----------------------------------------------------------------------------
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { spawn, execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { startServer } from './lib/server.mjs';
import { listProjects, listAllProjects, createCollector, folderName } from './lib/collect.mjs';
import { createSessions, slugFor, readRegistry, SESSION_ID } from './lib/sessions.mjs';
import { create as createReview, read as readReview, list as listReviews, close as closeReview, waitFor, showText, showJson, validId, LIMITS as REVIEW_LIMITS, when as reviewWhen } from './lib/reviews.mjs';
import { createDesktop, desktopPaths } from './lib/desktop.mjs';
import { createArchive } from './lib/archive.mjs';
import { createHealth } from './lib/read.mjs';
import { incidents } from './lib/investigate.mjs';
import { casesOf } from './lib/compare.mjs';
import { fileMap } from './lib/files.mjs';
import { loadCriteria, evaluate, report, writeStarter, TYPES } from './lib/handoff.mjs';

export const VERSION = '1.20.0';
const SELF = fileURLToPath(import.meta.url);
const STATE_DIR = process.env.AGENT_WATCH_STATE
  || (process.platform === 'win32'
    ? path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local'), 'agent-watch')
    : path.join(os.homedir(), '.local', 'state', 'agent-watch'));
const STATE = path.join(STATE_DIR, 'state.json');
const LOG = path.join(STATE_DIR, 'agent-watch.log');
const REVIEWS = path.join(STATE_DIR, 'reviews');
/** What review exits with: 0 done, 1 an error or no such review, 2 a usage error, 3 a review that
 *  does not validate, 4 wait timed out, 5 the review was closed without being handed off. */
export const REVIEW_EXIT = { ok: 0, error: 1, usage: 2, invalid: 3, timeout: 4, closed: 5 };

const HELP = `
  agent-watch ${VERSION}: follow Claude Code live in a local page: every terminal
  session on this machine, its agents and background tasks, and its workflow runs.

  Usage: node agent-watch.mjs <command> [options]

  Commands
    serve       Run the page in this terminal until Ctrl+C
    start       Run it in the background and print its address
    stop        Stop the background service
    status      The service's address, the open sessions and the current run
    sessions    Every Claude Code session open on this machine and those closed
                in the last day: what each is doing, its agents and workflows
    projects    The Claude projects that hold workflow runs, newest first
    index       Build or bring up to date a project's archive of every run
    runs        Every run of a project from its archive, newest first
    search      Runs whose title, commands, files, tests, commits or errors
                hold every word given; field:value narrows (status, workflow,
                branch, agent, file, test, cmd, commit, error)
    notices     What the watchpoints noticed: runs finishing, errors, failing
                tests, quiet agents, the weekly usage passing 50, 75, 90 and
                100 %, newest first
    handoff     A run against its workflow's completion criteria, as a report
    criteria    Where a workflow's criteria are kept; writes a starter set to
                edit when there is none
    review      Ask the person at the page for decisions, and read the answers:
                  review new <file.json | ->   validate and post a review; prints
                                               its id and its page
                  review list [--open] [--json]  every review, open first
                  review show <id> [--json]    its answers, defaults applied
                  review wait <id> [--timeout <s>]  until it is handed off
                  review close <id>            done with it
                Exits 0 done, 1 error or no such review, 2 usage, 3 the review
                does not validate, 4 wait timed out, 5 closed, never handed off

  Options
    --project <slug|path|name>  The project (default: newest activity)
    --root <dir>            Claude's projects folder (default ~/.claude/projects)
    --port <n>              Port on 127.0.0.1 (default 4300)
    --allow-host <name>     serve, start: also answer requests for this host name, as
                            a preview pane or port forward sends them (repeatable;
                            AGENT_WATCH_HOSTS takes a comma-separated list)
    --open                  Open the page in the default browser
    --lines <n>             status, sessions: recent actions (default 5); runs, search:
                            how many runs (default 20)
    --status <name>         runs: only runs with this status
    --quiet-alert <min>     serve, start: minutes before a quiet agent is
                            noticed (default 10; 0 turns it off)
    --no-watch              serve, start: raise no notices
    --run <wf_id>           handoff: the run (default: the current run)
    --format md|json        handoff: the report's form (default md)
    --out <file>            handoff: write the report to a file
    --workflow <name>       criteria: the workflow (default: the current run's)
    --open                  review list: only the reviews still open
    --json                  review new, list, show, wait: JSON instead of text
    --timeout <s>           review wait: give up after this many seconds
                            (default 43200, 12 hours; 0 waits for good)
    --session <id>          review new: the asking session (default: this
                            Claude Code session, from CLAUDE_CODE_SESSION_ID)
    --help, --version

  The page's Usage view (http://127.0.0.1:4300/#usage) watches the weekly
  allotment from the status line's readings (~/.claude/state/usage) and counts
  this machine's tokens from every transcript; the masthead's Week meter opens it.
`;

function parseArgs(argv) {
  const out = { cmd: null, port: 4300, project: null, root: path.join(os.homedir(), '.claude', 'projects'), open: false, lines: null, status: null, words: [], quietAlert: null, watch: true, run: null, format: 'md', out: null, workflow: null, allowHosts: [], json: false, timeout: null, session: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const val = () => {
      const v = argv[++i];
      if (v === undefined) throw new Error(`${a} needs a value.`);
      return v;
    };
    if (a === '--help' || a === '-h') out.cmd = 'help';
    else if (a === '--version' || a === '-v') out.cmd = 'version';
    else if (a === '--port') out.port = Number(val());
    else if (a === '--project') out.project = val();
    else if (a === '--root') out.root = path.resolve(val());
    else if (a === '--lines') out.lines = Number(val());
    else if (a === '--open') out.open = true;
    else if (a === '--allow-host') out.allowHosts.push(hostArg(val(), a));
    else if (a === '--status') out.status = val();
    else if (a === '--quiet-alert') out.quietAlert = Number(val());
    else if (a === '--no-watch') out.watch = false;
    else if (a === '--run') out.run = val();
    else if (a === '--format') out.format = val();
    else if (a === '--out') out.out = path.resolve(val());
    else if (a === '--workflow') out.workflow = val();
    else if (a === '--json') out.json = true;
    else if (a === '--timeout') out.timeout = Number(val());
    else if (a === '--session') out.session = val();
    else if (a === '-' && out.cmd === 'review') out.words.push(a);
    else if (a.startsWith('-')) throw new Error(`Unknown option ${a}. See --help.`);
    else if (!out.cmd) out.cmd = a;
    else if (out.cmd === 'search' || out.cmd === 'review') out.words.push(a);
    else throw new Error(`Unexpected argument ${a}. See --help.`);
  }
  if (out.timeout !== null && (!Number.isInteger(out.timeout) || out.timeout < 0 || out.timeout > 604800)) throw new Error('--timeout takes a whole number of seconds from 0 to 604800 (a week); 0 waits for good.');
  if (out.session !== null && !SESSION_ID.test(out.session)) throw new Error('--session takes a Claude Code session id, a UUID.');
  for (const h of String(process.env.AGENT_WATCH_HOSTS || '').split(',').map((x) => x.trim()).filter(Boolean)) out.allowHosts.push(hostArg(h, 'AGENT_WATCH_HOSTS'));
  out.allowHosts = [...new Set(out.allowHosts)];
  if (!Number.isInteger(out.port) || out.port < 1 || out.port > 65535) throw new Error('--port takes a whole number from 1 to 65535.');
  if (out.lines !== null && (!Number.isInteger(out.lines) || out.lines < 0 || out.lines > 200)) throw new Error('--lines takes a whole number from 0 to 200.');
  if (out.quietAlert !== null && (!Number.isInteger(out.quietAlert) || out.quietAlert < 0 || out.quietAlert > 1440)) throw new Error('--quiet-alert takes a whole number of minutes from 0 to 1440.');
  if (out.run !== null && !/^wf_[\w-]{4,64}$/.test(out.run)) throw new Error('--run takes a run id such as wf_1a2b3c4d.');
  if (!['md', 'json'].includes(out.format)) throw new Error('--format takes md or json.');
  if (out.workflow !== null && !/^[\w. -]{1,100}$/.test(out.workflow)) throw new Error('--workflow takes a workflow name.');
  if (out.status !== null && !/^[a-z]{3,20}$/.test(out.status)) throw new Error('--status takes a status such as completed, killed, unfinished or running.');
  return out;
}

/** A name for --allow-host or AGENT_WATCH_HOSTS: one host name or IPv4 address, lower-cased, its port dropped. */
function hostArg(v, from) {
  const name = String(v).trim().toLowerCase().replace(/:\d{1,5}$/, '');
  if (!/^(?=.{1,253}$)[a-z0-9_]([a-z0-9_-]*[a-z0-9_])?(\.[a-z0-9_]([a-z0-9_-]*[a-z0-9_])?)*$/.test(name)) {
    throw new Error(`${from} takes host names such as preview.example.com, not "${String(v).slice(0, 60)}"; there is no wildcard.`);
  }
  return name;
}

/** A project given as a slug, its folder path or its folder's name, matched against what exists. */
export function resolveProject(root, given) {
  if (!given) return null;
  const asSlug = given.replace(/[:\\/]/g, '-');
  const match = (projects) => {
    const byName = projects.filter((p) => p.name.toLowerCase() === given.toLowerCase());
    return projects.find((p) => p.slug === given) || projects.find((p) => p.slug.toLowerCase() === asSlug.toLowerCase()) || (byName.length === 1 ? byName[0] : null);
  };
  // A project that has sessions but has not run a workflow yet is still a project: its Sessions
  // view works now, and its runs appear as soon as one starts.
  const hit = match(listProjects(root)) || match(listAllProjects(root));
  if (!hit) throw new Error(`No Claude project matches "${given}". Run projects to list them.`);
  return hit.slug;
}

const readState = () => {
  try {
    return JSON.parse(fs.readFileSync(STATE, 'utf8'));
  } catch {
    return null;
  }
};

function request(port, pathname, { method = 'GET', headers = {}, timeout = 2500 } = {}) {
  return new Promise((resolve) => {
    const req = http.request({ host: '127.0.0.1', port, path: pathname, method, headers, timeout }, (res) => {
      let body = '';
      res.on('data', (d) => { body += d; });
      res.on('end', () => resolve({ status: res.statusCode, body }));
    });
    req.on('timeout', () => req.destroy());
    req.on('error', () => resolve(null));
    req.end();
  });
}

async function health(port) {
  const r = await request(port, '/api/health');
  if (!r || r.status !== 200) return null;
  try {
    return JSON.parse(r.body);
  } catch {
    return null;
  }
}

function openPage(url) {
  if (process.platform === 'win32') execFile('cmd', ['/c', 'start', '', url], { windowsHide: true });
  else execFile(process.platform === 'darwin' ? 'open' : 'xdg-open', [url]);
}

/** MM/DD/YYYY h:mm AM, the house form for a date a person reads. */
export function stamp(ms) {
  const d = new Date(ms);
  const p = (n) => String(n).padStart(2, '0');
  const h = d.getHours() % 12 || 12;
  return `${p(d.getMonth() + 1)}/${p(d.getDate())}/${d.getFullYear()} ${h}:${p(d.getMinutes())} ${d.getHours() >= 12 ? 'PM' : 'AM'}`;
}

const ago = (ms) => {
  const s = Math.max(0, Math.round(ms / 1000));
  if (s < 60) return `${s} s`;
  if (s < 3600) return `${Math.round(s / 60)} min`;
  return `${Math.floor(s / 3600)} h ${Math.round((s % 3600) / 60)} min`;
};

async function serve(opts) {
  const project = resolveProject(opts.root, opts.project);
  const token = process.env.AGENT_WATCH_TOKEN || crypto.randomBytes(24).toString('base64url');
  const s = await startServer({ port: opts.port, root: opts.root, project, token, version: VERSION, onStop: () => finish(0), stateDir: STATE_DIR, watch: opts.watch, rules: opts.quietAlert === null ? {} : { quiet: opts.quietAlert > 0, quietMinutes: opts.quietAlert }, allowHosts: opts.allowHosts, desktop: 'auto', onRefused: (name) => console.log(`  Refused a request for host ${name}. If it is your own preview or port forward, --allow-host ${name} answers it.`) });
  fs.mkdirSync(STATE_DIR, { recursive: true });
  fs.writeFileSync(STATE, JSON.stringify({ pid: process.pid, port: s.port, token, project, started: Date.now(), log: LOG }, null, 2));
  const finish = (code) => {
    const st = readState();
    if (st && st.pid === process.pid) fs.rmSync(STATE, { force: true });
    process.exit(code);
  };
  process.on('SIGINT', () => s.close().then(() => finish(0)));
  process.on('SIGTERM', () => s.close().then(() => finish(0)));
  const also = opts.allowHosts.length ? `  Answers  : 127.0.0.1, localhost, ${opts.allowHosts.join(', ')}\n` : '';
  console.log(`\n  agent-watch ${VERSION}\n  Projects : ${opts.root}\n  Project  : ${project || 'the one with the newest activity'}\n  Open     : ${s.url}\n${also}\n  Ctrl+C to stop.\n`);
  if (opts.open) openPage(s.url);
}

async function start(opts) {
  const st = readState();
  if (st) {
    const h = await health(st.port);
    if (h && h.pid === st.pid) {
      console.log(`  agent-watch is already running: http://127.0.0.1:${st.port}/ (pid ${st.pid})`);
      if (opts.open) openPage(`http://127.0.0.1:${st.port}/`);
      return 0;
    }
  }
  resolveProject(opts.root, opts.project);
  fs.mkdirSync(STATE_DIR, { recursive: true });
  const log = fs.openSync(LOG, 'a');
  const token = crypto.randomBytes(24).toString('base64url');
  const args = [SELF, 'serve', '--port', String(opts.port), '--root', opts.root];
  if (opts.project) args.push('--project', opts.project);
  if (opts.quietAlert !== null) args.push('--quiet-alert', String(opts.quietAlert));
  if (!opts.watch) args.push('--no-watch');
  for (const h of opts.allowHosts) args.push('--allow-host', h);
  const child = spawn(process.execPath, args, {
    detached: true, windowsHide: true, stdio: ['ignore', log, log], env: { ...process.env, AGENT_WATCH_TOKEN: token },
  });
  child.unref();
  for (let i = 0; i < 40; i++) {
    await new Promise((r) => setTimeout(r, 250));
    const h = await health(opts.port);
    if (h && h.pid === child.pid) {
      console.log(`  agent-watch ${VERSION} is running in the background: http://127.0.0.1:${opts.port}/ (pid ${child.pid})`);
      if (opts.allowHosts.length) console.log(`  It also answers requests for: ${opts.allowHosts.join(', ')}`);
      console.log(`  Stop it with: node agent-watch.mjs stop`);
      if (opts.open) openPage(`http://127.0.0.1:${opts.port}/`);
      return 0;
    }
  }
  console.error(`  agent-watch did not answer on port ${opts.port} within 10 s. Its log: ${LOG}`);
  return 1;
}

async function stop() {
  const st = readState();
  if (!st) {
    console.log('  agent-watch is not running (no state file).');
    return 0;
  }
  const r = await request(st.port, '/api/stop', { method: 'POST', headers: { 'X-Agent-Watch-Token': st.token } });
  if (r && r.status === 200) {
    for (let i = 0; i < 20 && (await health(st.port)); i++) await new Promise((res) => setTimeout(res, 150));
    fs.rmSync(STATE, { force: true });
    console.log(`  agent-watch stopped (pid ${st.pid}, port ${st.port}).`);
    return 0;
  }
  if (!(await health(st.port))) {
    fs.rmSync(STATE, { force: true });
    console.log('  agent-watch was not answering; its stale state file is removed.');
    return 0;
  }
  console.error(`  agent-watch on port ${st.port} refused the stop token. Stop it from its own terminal.`);
  return 1;
}

async function status(opts) {
  const st = readState();
  const h = st ? await health(st.port) : null;
  if (!h) {
    console.log('  agent-watch is not running. Start it with: node agent-watch.mjs start');
    return 0;
  }
  console.log(`  agent-watch ${h.version} at http://127.0.0.1:${st.port}/ (pid ${h.pid}, up ${ago(Date.now() - h.started)})`);
  const ss = await request(st.port, '/api/sessions?closed=0', { timeout: 15000 });
  if (ss && ss.status === 200) {
    const v = JSON.parse(ss.body);
    for (const x of v.sessions) console.log(`  Session : ${x.project}${x.name ? ` · ${x.name}` : ''}, ${x.state}${x.id === v.focus && v.detail ? `: ${v.detail.now.text}` : ''}`);
  }
  const r = await request(st.port, `/api/state${st.project ? `?project=${encodeURIComponent(st.project)}` : ''}`, { timeout: 15000 });
  if (!r || r.status !== 200) return 0;
  const s = JSON.parse(r.body);
  const run = s.runs.find((x) => x.id === s.current);
  console.log(`  Project : ${s.project?.name || '-'}`);
  if (!run) return 0;
  console.log(`  Run     : ${run.title} (${run.status}, ${run.id}${run.branch ? `, branch ${run.branch}` : ''})`);
  console.log(`  Phases  : ${run.phases.map((p) => `${p.title} ${{ done: '✓', active: '▶', pending: '·', stopped: '■' }[p.state] || '?'}`).join('   ')}`);
  for (const a of run.agents.filter((x) => x.status === 'running')) {
    console.log(`  Agent   : ${a.label}, ${a.stats?.tools ?? 0} tool calls, last active ${ago(Date.now() - a.last)} ago${a.quiet ? ' (quiet)' : ''}`);
    for (const e of a.feed.slice(-(opts.lines ?? 5))) console.log(`            ${e.kind.padEnd(6)} ${e.status === 'error' ? '✗' : e.status === 'ok' ? '✓' : ' '} ${e.text}`);
  }
  return 0;
}

/** The archive of a project, opened in this process and brought up to date. */
async function openArchive(opts, { quiet = false } = {}) {
  const slug = resolveProject(opts.root, opts.project) || listProjects(opts.root)[0]?.slug;
  if (!slug) throw new Error(`No Claude project under ${opts.root} holds workflow runs.`);
  const collector = createCollector({ root: opts.root, health: createHealth() });
  const archive = createArchive({ dir: path.join(STATE_DIR, 'archive'), collector, pauseMs: 0 });
  const before = archive.status(slug);
  let shown = 0;
  const r = await archive.refresh(slug, {
    onProgress: quiet ? null : (done, total) => {
      if (done === total || Date.now() - shown > 1000) {
        shown = Date.now();
        process.stdout.write(`\r  Indexing ${done} of ${total} new or changed runs...`);
      }
    },
  });
  if (!quiet && r.updated) process.stdout.write('\n');
  collector.close();
  return { slug, archive, before, updated: r.updated, project: collector.projects().find((p) => p.slug === slug) };
}

const runLine = (e) => {
  const took = e.ended && e.started ? ago(e.ended - e.started) : e.last && e.started ? ago(e.last - e.started) : '-';
  const o = e.outcomes || {};
  return `  ${stamp(e.started).padEnd(20)} ${String(e.status).padEnd(10)} ${took.padStart(11)}  ${String(e.agents).padStart(2)} agents  ${(o.errors ? `${o.errors} err` : '').padEnd(7)} ${e.title}${e.available === false ? '  (source gone)' : ''}\n${' '.repeat(23)}${e.id}${e.name ? `  ${e.name}` : ''}`;
};

async function index(opts) {
  const { archive, slug, updated, project } = await openArchive(opts);
  const st = archive.status(slug);
  console.log(`  ${project?.name || slug}: ${st.indexed} runs indexed${st.gone ? `, ${st.gone} whose files are gone` : ''}; ${updated} read this time. Kept in ${path.join(STATE_DIR, 'archive')}`);
  return 0;
}

async function runs(opts) {
  const { archive, slug, project } = await openArchive(opts);
  const page = archive.list(slug, { limit: opts.lines ?? 20, status: opts.status });
  console.log(`  ${project?.name || slug}: ${page.total} runs${opts.status ? ` ${opts.status}` : ''}, newest first${page.total > page.rows.length ? ` (the first ${page.rows.length}; --lines shows more)` : ''}`);
  for (const e of page.rows) console.log(runLine(e));
  return 0;
}

async function search(opts) {
  if (!opts.words.length) throw new Error('search needs words to look for, such as: search file:shader.js status:killed');
  const { archive, slug, project } = await openArchive(opts, { quiet: true });
  const r = archive.search(slug, opts.words.join(' '), { limit: opts.lines ?? 20 });
  console.log(`  ${project?.name || slug}: ${r.total} ${r.total === 1 ? 'run matches' : 'runs match'} "${r.q}"`);
  for (const e of r.rows) {
    console.log(runLine(e));
    for (const h of e.hits || []) console.log(`${' '.repeat(23)}${h.field.padEnd(7)} ${h.text}`);
  }
  return 0;
}

function projects(opts) {
  const list = listProjects(opts.root);
  if (!list.length) {
    console.log(`  No Claude project under ${opts.root} holds workflow runs.`);
    return 0;
  }
  for (const p of list) console.log(`  ${p.name.padEnd(22)} ${String(p.runs).padStart(3)} ${p.runs === 1 ? 'run ' : 'runs'}   last ${stamp(p.last)}   ${p.cwd || p.slug}`);
  return 0;
}

const STATE_MARK = { working: '●', waiting: '○', closed: '·' };

/** Every session on the machine in the terminal, and the newest actions of the one in focus. */
async function sessionsCmd(opts) {
  const collector = createCollector({ root: opts.root });
  try {
    const desktop = createDesktop({ ...desktopPaths(), projectsRoot: opts.root });
    const v = await createSessions({ root: opts.root, collector, desktop }).view({});
    const open = v.sessions.filter((x) => x.open);
    const fromApp = open.filter((x) => x.source === 'desktop').length;
    console.log(`  ${open.length ? `${open.length} Claude ${open.length === 1 ? 'session is' : 'sessions are'} open` : 'No Claude session is open'} on this machine${fromApp ? `, ${fromApp} of them in the desktop app` : ''}${v.counts.closed ? `; ${v.counts.closed} closed in the last day` : ''}.`);
    if (v.desktop?.running) console.log('  Claude desktop app: running. Its chats run in the cloud; only their work in this machine\'s folders shows here.');
    const shown = [...open, ...v.sessions.filter((x) => !x.open).slice(0, 6)];
    for (const x of shown) {
      const mark = x.via === 'bridge' ? ' [desktop chat]' : x.source === 'desktop' ? ' [desktop]' : '';
      console.log(`\n  ${STATE_MARK[x.state] || '○'} ${x.project}${x.name ? ` · ${x.name}` : ''}${mark}   ${x.state}${x.last ? `, last active ${ago(Date.now() - x.last)} ago` : ''}`);
      if (x.bridge?.lastChange) console.log(`      last change ${ago(Date.now() - x.bridge.lastChange)} ago, ${x.bridge.changed} files saved in the last day`);
      if (x.title || x.lastPrompt) console.log(`      ${x.title || x.lastPrompt}`);
      const parts = [x.subagents ? `agents ${x.subagentsRunning} running of ${x.subagents}` : null, x.workflows ? `workflows ${x.workflowsRunning} running of ${x.workflows}` : null, x.branch ? `branch ${x.branch}` : null, x.pid ? `pid ${x.pid}` : null, x.short].filter(Boolean);
      console.log(`      ${parts.join(' · ')}`);
    }
    const d = v.detail;
    if (d) {
      console.log(`\n  Now in ${d.session.project}${d.session.name ? ` · ${d.session.name}` : ''}: ${d.now.text}`);
      for (const e of d.feed.slice(-(opts.lines ?? 5))) console.log(`      ${e.kind.padEnd(6)} ${e.status === 'error' ? '✗' : e.status === 'ok' ? '✓' : ' '} ${e.lane && e.lane !== 'main' ? `[${e.laneLabel}] ` : ''}${e.text}`);
    }
    return 0;
  } finally {
    collector.close();
  }
}

const NOTICE_MARK = { 'run-finished': '✓', 'run-ended': '■', error: '✗', 'test-failed': '✗', quiet: '…' };

async function notices(opts) {
  const st = readState();
  const h = st ? await health(st.port) : null;
  let list = null;
  let from = '';
  if (h) {
    const r = await request(st.port, '/api/notices?limit=200', { timeout: 5000 });
    if (r && r.status === 200) {
      const body = JSON.parse(r.body);
      list = body.notices;
      from = body.watching ? 'the running service' : 'the running service, which was started with --no-watch';
    }
  }
  if (!list) {
    try {
      list = JSON.parse(fs.readFileSync(path.join(STATE_DIR, 'notices.json'), 'utf8')).notices || [];
      from = 'the notices kept from the last time the service ran';
    } catch {
      console.log('  No notices yet. The service raises them while it runs: node agent-watch.mjs start');
      return 0;
    }
  }
  const shown = list.slice(0, opts.lines ?? 20);
  console.log(`  ${list.length} notices from ${from}${list.length > shown.length ? `, the newest ${shown.length}` : ''}`);
  for (const n of shown) console.log(`  ${stamp(n.at).padEnd(20)} ${NOTICE_MARK[n.kind] || '·'} ${String(n.projectName || n.project).padEnd(16)} ${n.text}${n.basis === 'inferred' ? ' (inferred)' : ''}`);
  return 0;
}

/** One run of a project read in full, for handoff: the run asked for, else the current one. */
async function bundleFor(opts) {
  const slug = resolveProject(opts.root, opts.project) || listProjects(opts.root)[0]?.slug;
  if (!slug) throw new Error(`No Claude project under ${opts.root} holds workflow runs.`);
  const collector = createCollector({ root: opts.root, health: createHealth() });
  let id = opts.run;
  if (!id) id = (await collector.state(slug)).focus;
  const b = id ? await collector.runBundle(slug, id) : null;
  collector.close();
  if (!b) throw new Error(opts.run ? `No run ${opts.run} in this project. Run runs to list them.` : 'This project has no runs yet.');
  return b;
}

async function handoff(opts) {
  const b = await bundleFor(opts);
  const crit = loadCriteria(path.join(STATE_DIR, 'criteria'), b.run.name);
  const extras = { incidents: incidents(b), cases: casesOf(b), files: fileMap(b).files };
  const ev = evaluate(b, crit.criteria, extras);
  const body = opts.format === 'json' ? JSON.stringify(report(b, crit, ev, extras, 'json'), null, 2) : report(b, crit, ev, extras, 'md');
  if (opts.out) {
    fs.writeFileSync(opts.out, body);
    console.log(`  Handoff for ${b.run.title} written to ${opts.out}: ${ev.filter((x) => x.state === 'satisfied').length} of ${ev.length} criteria satisfied${crit.source === 'file' ? '' : ' (the starter set, not adopted)'}.`);
  } else process.stdout.write(`${body}\n`);
  return 0;
}

async function criteria(opts) {
  let workflow = opts.workflow;
  if (!workflow) workflow = (await bundleFor(opts)).run.name;
  if (!workflow) throw new Error('The current run names no workflow; give one with --workflow.');
  const r = writeStarter(path.join(STATE_DIR, 'criteria'), workflow);
  console.log(r.written ? `  Wrote the starter criteria for ${workflow} to ${r.path}. Edit it to set what a finished run of this workflow must show.` : `  ${workflow}'s criteria are in ${r.path}.`);
  console.log(`  Types: ${TYPES.join(', ')}.`);
  return 0;
}

/* ---------- reviews ---------- */

const REVIEW_USAGE = '  Usage: review new <file.json | ->, review list [--open] [--json], review show <id> [--json], review wait <id> [--timeout <s>], review close <id>';

/** Everything piped in, up to limit bytes. */
function readStdin(limit) {
  return new Promise((resolve, reject) => {
    if (process.stdin.isTTY) {
      reject(new Error('review new - reads the review from a pipe; give it a file, or pipe the JSON in.'));
      return;
    }
    const chunks = [];
    let size = 0;
    process.stdin.on('data', (d) => {
      size += d.length;
      if (size <= limit) chunks.push(d);
    });
    process.stdin.on('end', () => (size > limit ? reject(new Error(`The review is ${size} bytes; the most is ${limit}.`)) : resolve(Buffer.concat(chunks).toString('utf8'))));
    process.stdin.on('error', reject);
  });
}

/**
 * Who is asking: the session (--session, else the review's own, else this Claude Code session
 * from CLAUDE_CODE_SESSION_ID) and its project (--project, else the review's own, else the
 * project folder holding that session's transcript, else the folder this runs in).
 */
function askerOf(opts, input) {
  const env = String(process.env.CLAUDE_CODE_SESSION_ID || '');
  if (opts.session) input.session = opts.session.toLowerCase();
  const session = typeof input.session === 'string' ? input.session : SESSION_ID.test(env) ? env.toLowerCase() : null;
  if (opts.project) {
    input.project = resolveProject(opts.root, opts.project);
    return { session, projectName: listAllProjects(opts.root).find((p) => p.slug === input.project)?.name || null };
  }
  // The session's own folder, from Claude Code's registry entry for the process running it.
  const pid = Number(process.env.CLAUDE_PID);
  const own = Number.isInteger(pid) && pid > 0 ? readRegistry(path.join(os.homedir(), '.claude', 'sessions')).find((e) => e.pid === pid && (!session || e.sessionId.toLowerCase() === session)) : null;
  const cwd = own?.cwd || process.cwd();
  if (input.project) return { session, projectName: null };
  let project = null;
  if (session) {
    try {
      project = fs.readdirSync(opts.root).find((d) => fs.existsSync(path.join(opts.root, d, `${session}.jsonl`))) || null;
    } catch { /* no projects folder */ }
  }
  return { session, project: project || slugFor(cwd), projectName: folderName(cwd) };
}

/** The page's address for a review: the running service's port, else the one given. */
async function reviewUrl(opts, id) {
  const st = readState();
  const h = st ? await health(st.port) : null;
  return { url: `http://127.0.0.1:${h ? st.port : opts.port}/#reviews/${id}`, running: !!h };
}

const countLine = (c, status) => `${c.answered} of ${c.items} answered${c.toDefault ? `, ${c.toDefault} ${status === 'open' ? `to take ${c.toDefault === 1 ? 'its default' : 'their defaults'}` : `on ${c.toDefault === 1 ? 'its default' : 'their defaults'}`}` : ''}${c.flagged ? `, ${c.flagged} flagged` : ''}`;

async function reviewNew(opts, src) {
  let text;
  if (src === '-') text = await readStdin(REVIEW_LIMITS.input);
  else {
    const file = path.resolve(src);
    let st;
    try {
      st = fs.statSync(file);
    } catch {
      throw new Error(`No file ${file}.`);
    }
    if (st.size > REVIEW_LIMITS.input) {
      console.error(`  The review is ${st.size} bytes; the most is ${REVIEW_LIMITS.input}.`);
      return REVIEW_EXIT.invalid;
    }
    text = fs.readFileSync(file, 'utf8');
  }
  let input;
  try {
    input = JSON.parse(text.replace(/^﻿/, ''));
  } catch (err) {
    console.error(`  The review is not valid JSON: ${err.message}`);
    return REVIEW_EXIT.invalid;
  }
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    console.error('  A review is a JSON object with a title and sections.');
    return REVIEW_EXIT.invalid;
  }
  let r;
  try {
    r = createReview(REVIEWS, input, askerOf(opts, input));
  } catch (err) {
    if (err.code === 'invalid') {
      console.error(`  ${err.message}`);
      return REVIEW_EXIT.invalid;
    }
    throw err;
  }
  const { url, running } = await reviewUrl(opts, r.id);
  if (opts.json) {
    console.log(JSON.stringify({ id: r.id, url, file: path.join(REVIEWS, `${r.id}.json`), status: r.status, project: r.project, session: r.session, service: running }, null, 2));
    return REVIEW_EXIT.ok;
  }
  const kinds = { question: 0, approval: 0, check: 0 };
  for (const s of r.sections) for (const it of s.items) kinds[it.kind]++;
  console.log(`  Review ${r.id} is waiting: ${[['question', 'questions'], ['approval', 'approvals'], ['check', 'checks']].filter(([k]) => kinds[k]).map(([k, many]) => `${kinds[k]} ${kinds[k] === 1 ? k : many}`).join(', ')}.`);
  console.log(`  Page: ${url}`);
  if (!running) console.log('  agent-watch is not running, so nobody sees it yet. Start it with: node agent-watch.mjs start');
  console.log(`  Wait for the hand-off: node agent-watch.mjs review wait ${r.id}`);
  return REVIEW_EXIT.ok;
}

function reviewList(opts) {
  const bad = [];
  const rows = listReviews(REVIEWS, { onBad: (file, err) => bad.push(`${file}: ${err.message.split('\n')[0]}`) }).filter((r) => !opts.open || r.status === 'open');
  for (const b of bad) console.error(`  Skipped, unreadable: ${b}`);
  if (opts.json) {
    console.log(JSON.stringify(rows, null, 2));
    return REVIEW_EXIT.ok;
  }
  if (!rows.length) {
    console.log(opts.open ? '  No review is waiting.' : '  No reviews yet. A session posts one with: review new <file.json>');
    return REVIEW_EXIT.ok;
  }
  const open = rows.filter((r) => r.status === 'open').length;
  console.log(`  ${rows.length} ${rows.length === 1 ? 'review' : 'reviews'}${opts.open ? '' : `, ${open} open`}, open first`);
  for (const r of rows) {
    const at = r.status === 'open' ? `asked ${reviewWhen(r.createdAt)}` : r.status === 'handed-off' ? `handed off ${reviewWhen(r.handedOffAt)}` : `closed ${reviewWhen(r.closedAt)}`;
    console.log(`  ${r.status.padEnd(10)} ${r.id}\n             ${r.title}\n             ${countLine(r.counts, r.status)} · ${r.projectName || r.project || 'no project'} · ${at}`);
  }
  return REVIEW_EXIT.ok;
}

/** A review by id from the command line, or the exit code that says why there is none. */
function reviewById(id, sub) {
  if (!id) {
    console.error(`  review ${sub} needs a review's id. List them with: review list`);
    return REVIEW_EXIT.usage;
  }
  if (!validId(id)) {
    console.error(`  "${String(id).slice(0, 80)}" is no review id; one looks like 2026-11-19-1205-a-slug.`);
    return REVIEW_EXIT.usage;
  }
  const r = readReview(REVIEWS, id);
  if (!r) {
    console.error(`  No review ${id}. List them with: review list`);
    return REVIEW_EXIT.error;
  }
  return r;
}

const printReview = (opts, r) => console.log(opts.json ? JSON.stringify(showJson(r), null, 2) : showText(r));

async function reviewWait(opts, id) {
  const r0 = reviewById(id, 'wait');
  if (typeof r0 === 'number') return r0;
  const seconds = opts.timeout ?? 43200;
  if (r0.status === 'open') console.error(`  Waiting for review ${id} to be handed off${seconds ? `, for up to ${ago(seconds * 1000)}` : ''}...`);
  const { state, review } = await waitFor(REVIEWS, id, { timeoutMs: seconds * 1000 });
  if (state === 'timeout') {
    console.error(`  Review ${id} is still open after ${ago(seconds * 1000)}. Run review wait again, or read it as it stands with review show.`);
    return REVIEW_EXIT.timeout;
  }
  if (state === 'missing') {
    console.error(`  Review ${id} is gone from ${REVIEWS}.`);
    return REVIEW_EXIT.error;
  }
  printReview(opts, review);
  if (state === 'closed' && !review.handoff) {
    console.error(`  Review ${id} was closed without being handed off.`);
    return REVIEW_EXIT.closed;
  }
  return REVIEW_EXIT.ok;
}

async function reviewCmd(opts) {
  const [sub, arg, extra] = opts.words;
  if (extra !== undefined || (['list'].includes(sub) && arg !== undefined)) {
    console.error(`  Unexpected argument ${extra ?? arg}.\n${REVIEW_USAGE}`);
    return REVIEW_EXIT.usage;
  }
  switch (sub) {
    case 'new':
      if (!arg) {
        console.error('  review new needs a file, or - to read the JSON from a pipe.');
        return REVIEW_EXIT.usage;
      }
      return reviewNew(opts, arg);
    case 'list':
      return reviewList(opts);
    case 'show': {
      const r = reviewById(arg, 'show');
      if (typeof r === 'number') return r;
      printReview(opts, r);
      return REVIEW_EXIT.ok;
    }
    case 'wait':
      return reviewWait(opts, arg);
    case 'close': {
      const r = reviewById(arg, 'close');
      if (typeof r === 'number') return r;
      if (r.status === 'closed') console.log(`  Review ${r.id} was closed already, ${reviewWhen(r.closedAt)}.`);
      else {
        closeReview(REVIEWS, r.id);
        console.log(`  Review ${r.id} is closed${r.handoff ? '' : ' without a hand-off'}.`);
      }
      return REVIEW_EXIT.ok;
    }
    default:
      console.error(`  ${sub ? `Unknown review command ${sub}.` : 'review needs a command.'}\n${REVIEW_USAGE}`);
      return REVIEW_EXIT.usage;
  }
}

async function main(argv) {
  let opts;
  try {
    opts = parseArgs(argv);
  } catch (err) {
    console.error(`  ${err.message}`);
    return 2;
  }
  try {
    switch (opts.cmd) {
      case 'serve': await serve(opts); return null;
      case 'start': return await start(opts);
      case 'stop': return await stop();
      case 'status': return await status(opts);
      case 'sessions': return await sessionsCmd(opts);
      case 'projects': return projects(opts);
      case 'index': return await index(opts);
      case 'runs': return await runs(opts);
      case 'search': return await search(opts);
      case 'notices': return await notices(opts);
      case 'handoff': return await handoff(opts);
      case 'criteria': return await criteria(opts);
      case 'review': return await reviewCmd(opts);
      case 'version': console.log(VERSION); return 0;
      case 'help': case null: console.log(HELP); return 0;
      default: console.error(`  Unknown command ${opts.cmd}. See --help.`); return 2;
    }
  } catch (err) {
    console.error(`  ${err.message}`);
    return 1;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === SELF) {
  main(process.argv.slice(2)).then((code) => {
    if (code !== null) process.exitCode = code;
  });
}

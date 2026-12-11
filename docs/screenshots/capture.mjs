#!/usr/bin/env node
/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch Screenshot Capture (dd1 Tools Edition - v1.0)
 *     - File Name: capture.mjs
 *     - Relative Path: docs/screenshots/capture.mjs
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
 *       the PR review of 1.18.3: the world and its server run in an
 *       environment of their own, the desktop app's folders, the temp
 *       folder, git's config and the state folder all inside the demo home
 *       and nothing else inherited; a port that already answers is refused,
 *       and the server counts as up only when /api/health names the pid
 *       started here; each shot waits for its view's demo text before a PNG
 *       is written; what is made is undone as it was made, on success, on
 *       failure (a browser that will not start included) and on a signal.
 *     - 1.0.0 (12/10/2026) [dendogg + Anthropic - Claude Opus 5.5] — Nine
 *       views of the demo world, each framed in its theme, for the README.
 *
 * ✒ Description:
 *     Makes the README's screenshots. It builds the invented home folder
 *     (demo-world.mjs), serves agent-watch from it, opens each view in a
 *     headless Chromium and sets the picture in a frame drawn in the page's
 *     own palette and type: the view's name, a line on what it shows, and a
 *     window with the page's address. Run it again whenever the page changes.
 *
 * ✒ Key Features:
 *     - Nine views, each in the theme that suits it: Sentinel for most,
 *       Parchment for Reviews, Tests and Handoff
 *     - The frame takes the shot's theme: a dark stage for Sentinel, a paper
 *       one for Parchment, hairlines in the brand gold, and a soft shadow
 *     - No real machine's data: every name, prompt and path comes from
 *       demo-world.mjs, and the home folder is a new one
 *     - An environment of its own (isolatedEnv): only PATH and the locale
 *       pass from the shell; HOME, the desktop app's config folders, the
 *       temp folder, git's config and agent-watch's state are the demo's
 *     - Shoots only its own server: a port that already answers is
 *       refused, as is a port in the demo run's range (those are read from
 *       the whole machine), and /api/health must name the pid started here
 *     - Each view must show its demo text before its PNG is written, so a
 *       view that failed to draw is an error, not a picture of an error
 *     - The world is built just before the shots, so live cards read live
 *     - Cleans up after itself, as each thing is made: the browser, the
 *       server, the placeholder session processes and the home folder,
 *       whether the shots finish, fail or are interrupted; --keep leaves a
 *       world whose server came up
 *     - --only re-shoots some views; --phosphor serves the icon font from a
 *       local copy where the CDN cannot be reached
 *
 * ✒ Usage Instructions:
 *     Needs Playwright with its Chromium, which agent-watch does not depend
 *     on: install it where Node can find it, or run where it is installed.
 *     node docs/screenshots/capture.mjs [--home <dir>] [--only now,usage]
 *     The PNGs are written next to this script, under the names the README
 *     uses. Imported (the test suite does), it runs nothing and exports
 *     isolatedEnv, portInUse and healthAt.
 *
 * ✒ Examples:
 *     node docs/screenshots/capture.mjs
 *     node docs/screenshots/capture.mjs --home /home/demo --tz America/Chicago
 *     node docs/screenshots/capture.mjs --only sessions,review
 *     node docs/screenshots/capture.mjs --phosphor ./node_modules/@phosphor-icons/web
 *     node docs/screenshots/capture.mjs --keep   # leaves the demo served on --port
 *
 * ✒ Command-Line Arguments:
 *     Input:
 *       --home <dir>       The demo's home folder, shown in the shots' paths
 *                          (default: <os temp>/agent-watch-demo); emptied first
 *       --tz <zone>        Time zone for the world and the page (default: TZ,
 *                          else America/Chicago)
 *       --phosphor <dir>   A local @phosphor-icons/web 2.1.2 package folder
 *     Processing:
 *       --port <n>         Port for the demo server (default: 4391); must
 *                          be free
 *       --only <a,b>       Shoot only these (now, sessions, usage, review,
 *                          notices, timeline, insights, tests, handoff)
 *       --scale <n>        Device pixels per CSS pixel (default: 1.25)
 *     Output:
 *       --out <dir>        Where the PNGs go (default: this script's folder)
 *     Safety:
 *       --keep             Leave the server, its processes and the folder,
 *                          once the server has come up
 *
 * ✒ Other Important Information:
 *     - Dependencies: Node 20 or newer, git, Playwright 1.51 or newer with
 *       Chromium (development only), demo-world.mjs, network access to
 *       Google Fonts and, without --phosphor, cdn.jsdelivr.net
 *     - Compatible platforms: Linux, where the shots were made (the desktop
 *       app's session needs Linux's file layout)
 *     - Each shot is the view at 1440 CSS pixels wide in a window the height
 *       given; the framed PNG is about 1960 pixels wide at the default scale
 *     - Security: the home folder is deleted only if demo-world.mjs marked
 *       it as its own; the processes stopped are the server started here
 *       and the pids demo-world.mjs wrote to pids.json
 *     - Exit status: 0 when every shot was written, 1 otherwise; an error
 *       names what was refused or failed
 * ----------------------------------------------------------------------------
 */
import fs from 'node:fs';
import os from 'node:os';
import net from 'node:net';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
import { execFileSync, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '..', '..');
// demo-world.mjs leaves this in a folder it built; only such a folder is ever deleted here.
const MARK = '.agent-watch-demo';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- isolation ---------- */

// What a child needs from this shell to find node, git and ss and to run at all, and demo-world's
// STRESS. Nothing else passes.
const PASS = ['PATH', 'PATHEXT', 'SystemRoot', 'WINDIR', 'ComSpec', 'LANG', 'LC_ALL', 'STRESS'];

/**
 * The environment the world and its server run in: the variables in PASS from this shell and
 * nothing else, so no CLAUDE_* or AGENT_WATCH_* of the shell running this leaks in; and every
 * folder agent-watch reads outside ~/.claude moved inside the demo home. Those are the desktop
 * app's (XDG_CONFIG_HOME on Linux, APPDATA and LOCALAPPDATA on Windows), the temp folder the
 * newest scratchpad is looked for in, agent-watch's state folder, and git's global and system
 * config. Left to the shell, each would put this machine's chats, logs or settings in the shots.
 */
export function isolatedEnv(home, { tz = 'UTC', from = process.env } = {}) {
  const env = {};
  for (const k of PASS) if (from[k] != null) env[k] = from[k];
  const tmp = path.join(home, 'tmp');
  return {
    ...env,
    TZ: tz,
    HOME: home,
    USERPROFILE: home,
    TMPDIR: tmp,
    TMP: tmp,
    TEMP: tmp,
    XDG_CONFIG_HOME: path.join(home, '.config'),
    XDG_DATA_HOME: path.join(home, '.local', 'share'),
    XDG_STATE_HOME: path.join(home, '.local', 'state'),
    XDG_CACHE_HOME: path.join(home, '.cache'),
    APPDATA: path.join(home, 'AppData', 'Roaming'),
    LOCALAPPDATA: path.join(home, 'AppData', 'Local'),
    AGENT_WATCH_STATE: path.join(home, '.local', 'state', 'agent-watch'),
    AGENT_WATCH_READ_PAUSE: '0',
    AGENT_WATCH_INDEX_PAUSE: '0',
    GIT_CONFIG_NOSYSTEM: '1',
    GIT_CONFIG_GLOBAL: os.devNull,
  };
}

/** Whether anything takes a connection on 127.0.0.1 at this port; no answer in time counts as taken. */
export function portInUse(port, { host = '127.0.0.1', timeoutMs = 2000 } = {}) {
  return new Promise((resolve) => {
    const s = net.connect({ host, port });
    const done = (v) => {
      s.destroy();
      resolve(v);
    };
    s.once('connect', () => done(true));
    s.once('error', () => done(false));
    s.setTimeout(timeoutMs, () => done(true));
  });
}

/** /api/health on the port, parsed; null when nothing answers there or the answer is not JSON. */
export function healthAt(port, { timeoutMs = 2000 } = {}) {
  return new Promise((resolve) => {
    const req = http.get({ host: '127.0.0.1', port, path: '/api/health', timeout: timeoutMs }, (res) => {
      let body = '';
      res.setEncoding('utf8');
      res.on('data', (c) => {
        if (body.length < 8192) body += c;
      });
      res.on('end', () => {
        try {
          const j = JSON.parse(body);
          resolve(res.statusCode === 200 && j && typeof j === 'object' ? j : null);
        } catch {
          resolve(null);
        }
      });
    });
    req.on('timeout', () => req.destroy());
    req.on('error', () => resolve(null));
  });
}

/** The ports a range such as "5390-5392" names, at most 201 of them. */
const portsOf = (range) => {
  const m = /^(\d{2,5})-(\d{2,5})$/.exec(range || '');
  if (!m) return [];
  const out = [];
  for (let p = Number(m[1]); p <= Math.min(Number(m[2]), Number(m[1]) + 200); p++) out.push(p);
  return out;
};

/* ---------- the shots ---------- */

// Each is one view in a window `height` CSS pixels tall, 1440 wide. `go` is the address after the
// host; `before` runs once the view has drawn. `expect` is text only the demo world has, which must
// be showing (inside `within`, where given) before the PNG is written.
const SHOTS = [
  {
    name: 'now', theme: 'sentinel', height: 1110, view: 'Now', go: (w) => `#project=${w.orbital}&view=live`,
    expect: 'Offline sync for the mobile client',
    eyebrow: '01 · Now', title: 'The project at work, as it happens',
    line: 'What is live, up next and done today; the other projects at work; the run in focus, phase by phase.',
  },
  {
    name: 'sessions', theme: 'sentinel', height: 1160, view: 'Sessions', go: (w) => `#project=${w.orbital}&view=sessions`,
    expect: 'Tune the sprite atlas packer',
    eyebrow: '02 · Sessions', title: 'Every Claude on this machine',
    line: 'Terminal, IDE and desktop-app sessions and what each is doing; the one at work followed turn by turn.',
  },
  {
    name: 'usage', theme: 'sentinel', height: 1160, view: 'Usage', go: () => '#usage', wait: 4000,
    expect: 'lumen-docs',
    eyebrow: '03 · Usage', title: 'The weekly allotment, and where the week is headed',
    line: "The status line's readings against an even week, the five-hour window, and a projection to the reset.",
  },
  {
    name: 'review', theme: 'parchment', height: 1040, view: 'Reviews', go: (w) => `#reviews/${w.review}`,
    expect: 'v2 rollout decisions',
    eyebrow: '04 · Reviews', title: 'Decisions a session asked you for',
    line: 'Each answer saves as it is given; Hand off tells the session you are done, and a question left open takes its default.',
  },
  {
    name: 'notices', theme: 'sentinel', height: 1040, view: 'Now', go: (w) => `#project=${w.orbital}&view=live`,
    before: async (page) => { await page.click('#bell'); await page.waitForTimeout(700); },
    expect: 'Quarterly dependency audit', within: '#notices',
    eyebrow: '05 · Notices', title: 'What changed while you looked away',
    line: 'Failed tests, errors, finished or killed runs and usage thresholds, each with where it was read.',
  },
  {
    name: 'timeline', theme: 'sentinel', height: 960, view: 'Timeline', go: (w) => `#project=${w.orbital}&view=timeline`,
    expect: 'build:queue',
    eyebrow: '06 · Timeline', title: 'Every agent on one time axis',
    line: "Every agent's calls on one axis, the phases above, and a playhead that steps to the next failure.",
  },
  {
    name: 'insights', theme: 'sentinel', height: 960, view: 'Insights', go: (w) => `#project=${w.orbital}&view=insights`,
    expect: 'build:queue',
    eyebrow: '07 · Insights', title: 'One run, read as charts',
    line: "What the run did over time, its agents at work, and each agent's tool calls by what came back.",
  },
  {
    name: 'tests', theme: 'parchment', height: 940, view: 'Tests', go: (w) => `#project=${w.orbital}&view=tests`,
    expect: 'syncs the queue on reconnect',
    eyebrow: '08 · Tests', title: 'Each test case across runs',
    line: "Each case against the workflow's earlier runs: flaky, new or flipped, and where its result was read.",
  },
  {
    name: 'handoff', theme: 'parchment', height: 940, view: 'Handoff', go: (w) => `#project=${w.orbital}&view=handoff`,
    expect: 'The spec was written',
    eyebrow: '09 · Handoff', title: 'Done, checked against what done means',
    line: "The workflow's completion criteria with their evidence, and a report to hand on as Markdown or JSON.",
  },
];

/* ---------- the frame ---------- */

const STAGE = {
  sentinel: {
    stage: '#0B0D11', glow: 'rgba(127, 182, 224, 0.075)', glow2: 'rgba(127, 182, 224, 0.045)', dot: 'rgba(232, 223, 204, 0.06)', rule: '#D4B15C',
    eyebrow: '#D4B15C', title: '#E8DFCC', line: '#8E8676', mark: '#6B6454',
    edge: 'rgba(212, 177, 92, 0.32)', shadow: '0 32px 80px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(0, 0, 0, 0.5)',
    bar: '#12151B', barEdge: '#232932', pill: '#0E1014', pillEdge: '#2E3540', pillInk: '#8E8676', ring: '#2E3540',
  },
  parchment: {
    stage: '#EAE3D5', glow: 'rgba(255, 253, 248, 0.7)', glow2: 'rgba(255, 253, 248, 0.45)', dot: 'rgba(44, 36, 24, 0.07)', rule: '#8B6914',
    eyebrow: '#8B6914', title: '#2C2418', line: '#6B5D4F', mark: '#9C8E7C',
    edge: 'rgba(139, 105, 20, 0.38)', shadow: '0 28px 70px rgba(60, 45, 20, 0.22), 0 0 0 1px rgba(60, 45, 20, 0.06)',
    bar: '#F5F0E8', barEdge: '#E4DCCD', pill: '#FBF8F2', pillEdge: '#D4C9B5', pillInk: '#6B5D4F', ring: '#D4C9B5',
  },
};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function frame(shot, png, version) {
  const c = STAGE[shot.theme];
  return `<!DOCTYPE html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@600&family=Inter:wght@400;500&family=JetBrains+Mono:wght@500;600&display=block">
<style>
  html, body { margin: 0; background: ${c.stage}; }
  .stage { position: relative; width: 1568px; box-sizing: border-box; padding: 52px 64px 64px; overflow: hidden;
    background: radial-gradient(1100px 520px at 8% -8%, ${c.glow}, transparent 62%), radial-gradient(900px 480px at 104% 108%, ${c.glow2}, transparent 60%), ${c.stage}; }
  .stage::after { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; pointer-events: none;
    background: linear-gradient(90deg, transparent, ${c.rule} 22%, ${c.rule} 78%, transparent); opacity: 0.55; }
  .stage::before { content: ''; position: absolute; inset: 0; pointer-events: none;
    background-image: radial-gradient(${c.dot} 1px, transparent 1.2px); background-size: 22px 22px;
    -webkit-mask-image: linear-gradient(to bottom, #000 0, transparent 360px); mask-image: linear-gradient(to bottom, #000 0, transparent 360px); }
  .head { position: relative; display: flex; align-items: flex-end; justify-content: space-between; gap: 48px; margin: 0 4px 26px; }
  .eyebrow { display: flex; align-items: center; gap: 12px; font: 600 13px/1 'JetBrains Mono', monospace; letter-spacing: 0.2em; text-transform: uppercase; color: ${c.eyebrow}; }
  .eyebrow::after { content: ''; width: 56px; height: 1px; background: ${c.eyebrow}; opacity: 0.6; }
  h1 { margin: 12px 0 0; font: 600 42px/1.1 'Crimson Pro', Georgia, serif; color: ${c.title}; letter-spacing: -0.005em; }
  p { margin: 10px 0 0; max-width: 1140px; font: 400 17px/1.5 Inter, system-ui, sans-serif; color: ${c.line}; }
  .mark { flex: none; font: 500 12px/1.6 'JetBrains Mono', monospace; letter-spacing: 0.14em; text-transform: uppercase; color: ${c.mark}; text-align: right; }
  .window { position: relative; border-radius: 14px; overflow: hidden; border: 1px solid ${c.edge}; box-shadow: ${c.shadow}; }
  .bar { height: 38px; display: flex; align-items: center; gap: 8px; padding: 0 16px; background: ${c.bar}; border-bottom: 1px solid ${c.barEdge}; }
  .ring { width: 10px; height: 10px; border-radius: 50%; box-sizing: border-box; border: 1.5px solid ${c.ring}; }
  .addr { margin: 0 auto; transform: translateX(-21px); padding: 4px 18px; border-radius: 999px; border: 1px solid ${c.pillEdge}; background: ${c.pill};
    font: 500 12px/1.4 'JetBrains Mono', monospace; color: ${c.pillInk}; letter-spacing: 0.02em; }
  .addr b { font-weight: 600; color: ${c.eyebrow}; }
  img { display: block; width: 1440px; }
</style></head><body>
<div class="stage">
  <div class="head">
    <div><div class="eyebrow">${esc(shot.eyebrow)}</div><h1>${esc(shot.title)}</h1><p>${esc(shot.line)}</p></div>
    <div class="mark">agent-watch ${esc(version)}<br>${shot.theme === 'sentinel' ? 'Sentinel' : 'Parchment'} theme</div>
  </div>
  <div class="window">
    <div class="bar"><span class="ring"></span><span class="ring"></span><span class="ring"></span>
      <span class="addr">127.0.0.1:4300 · <b>${esc(shot.view)}</b></span></div>
    <img src="data:image/png;base64,${png.toString('base64')}" alt="">
  </div>
</div></body></html>`;
}

/* ---------- processes ---------- */

/** Whether a pid is a running process; one that has ended but not been reaped is not. */
function alive(pid) {
  try {
    process.kill(pid, 0);
  } catch (err) {
    return err.code === 'EPERM';
  }
  if (process.platform !== 'linux') return true;
  try {
    return !/^\d+ \(.*\) Z/s.test(fs.readFileSync(`/proc/${pid}/stat`, 'utf8'));
  } catch (err) {
    return err.code !== 'ENOENT';
  }
}

/** Ends processes this script did not start itself: TERM, a short wait, then KILL for any still there. */
async function stopPids(pids, waitMs = 3000) {
  for (const pid of pids) {
    try { process.kill(pid, 'SIGTERM'); } catch { /* already gone */ }
  }
  for (let t = 0; t < waitMs && pids.some(alive); t += 100) await sleep(100);
  for (const pid of pids.filter(alive)) {
    try { process.kill(pid, 'SIGKILL'); } catch { /* already gone */ }
  }
}

/** Ends a child this script started, and waits for it to be gone. */
async function stopChild(child, waitMs = 5000) {
  if (child.exitCode !== null || child.signalCode !== null) return;
  const gone = new Promise((r) => child.once('exit', () => r(true)));
  child.kill('SIGTERM');
  if (await Promise.race([gone, sleep(waitMs).then(() => false)])) return;
  child.kill('SIGKILL');
  await Promise.race([gone, sleep(2000)]);
}

/** The placeholder sessions' pids, as demo-world.mjs wrote them so far. */
function pidsIn(home) {
  try {
    return JSON.parse(fs.readFileSync(path.join(home, 'pids.json'), 'utf8')).filter((p) => Number.isInteger(p) && p > 0);
  } catch {
    return [];
  }
}

// What has been made, each with how to undo it; undone last first, once, each step whatever the
// steps before it did, so a browser that will not close still leaves no server or folder behind.
const undo = [];
let tidying = null;
function tidy() {
  tidying ||= (async () => {
    for (const step of undo.splice(0).reverse()) {
      try {
        await step.run();
      } catch (err) {
        console.error(`Cleanup: could not ${step.what}: ${err.message}`);
      }
    }
  })();
  return tidying;
}

function loadChromium() {
  for (const from of [import.meta.url, path.join(process.cwd(), 'noop.js')]) {
    try {
      return createRequire(from)('playwright').chromium;
    } catch { /* try the next place */ }
  }
  throw new Error('Playwright is not installed where Node can find it; install it outside this repository, or run from a folder that has it.');
}

/* ---------- a run ---------- */

function options(argv) {
  const opt = (name, fallback) => {
    const i = argv.indexOf(`--${name}`);
    return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : fallback;
  };
  return {
    home: path.resolve(opt('home', path.join(os.tmpdir(), 'agent-watch-demo'))),
    tz: opt('tz', process.env.TZ || 'America/Chicago'),
    port: Number(opt('port', '4391')),
    scale: Number(opt('scale', '1.25')),
    out: path.resolve(opt('out', HERE)),
    phosphor: opt('phosphor', null),
    only: (opt('only', '') || '').split(',').filter(Boolean),
    keep: argv.includes('--keep'),
  };
}

async function main(o) {
  const shots = SHOTS.filter((s) => !o.only.length || o.only.includes(s.name));
  if (!shots.length) throw new Error(`--only names no shot; the shots are ${SHOTS.map((s) => s.name).join(', ')}.`);
  if (!Number.isInteger(o.port) || o.port < 1 || o.port > 65535) throw new Error(`--port ${o.port} is not a port.`);
  // Checked before anything is made: shots of whatever already answers there would not be the demo.
  if (await portInUse(o.port)) throw new Error(`Something already answers on port ${o.port}; stop it or give --port another. Nothing was made.`);
  const chromium = loadChromium();
  const version = (/export const VERSION = '([^']+)'/.exec(fs.readFileSync(path.join(REPO, 'agent-watch.mjs'), 'utf8')) || [])[1] || '';
  const env = isolatedEnv(o.home, { tz: o.tz });

  // From here, each thing made is registered as it is made. --keep keeps them once the server is up.
  let keep = false;
  undo.push({ what: `delete ${o.home}`, run: () => {
    if (!keep && fs.existsSync(path.join(o.home, MARK))) fs.rmSync(o.home, { recursive: true, force: true, maxRetries: 3 });
  } });
  undo.push({ what: 'stop the placeholder sessions', run: () => (keep ? null : stopPids(pidsIn(o.home))) });

  console.log(`Building the demo world in ${o.home}`);
  const world = JSON.parse(execFileSync(process.execPath, [path.join(HERE, 'demo-world.mjs'), o.home], { env, encoding: 'utf8' }));
  fs.mkdirSync(env.TMPDIR, { recursive: true });
  // The page lists what listens in a run's port range from the whole machine, not the home folder.
  for (const p of portsOf(world.ports)) {
    if (await portInUse(p)) throw new Error(`Port ${p}, in the demo run's range ${world.ports}, is in use on this machine, and the page would show what holds it; free it and run again.`);
  }

  const server = spawn(process.execPath, [path.join(REPO, 'agent-watch.mjs'), 'serve', '--port', String(o.port)], {
    env,
    stdio: 'ignore',
    // Kept, it must outlive this script: its own process group, and not holding this one open.
    detached: o.keep,
  });
  if (o.keep) server.unref();
  undo.push({ what: 'stop the demo server', run: () => (keep ? null : stopChild(server)) });
  undo.push({ what: 'say what was left', run: () => {
    if (keep) console.log(`Left running: http://127.0.0.1:${o.port}/ (server pid ${server.pid}; session pids in ${path.join(o.home, 'pids.json')}; files in ${o.home})`);
  } });

  // Up only when the answer names the process started here: anything else on the port is not the demo.
  let health = null;
  for (let i = 0; i < 60 && !health && server.exitCode === null && server.signalCode === null; i++) {
    health = await healthAt(o.port);
    if (!health) await sleep(500);
  }
  if (!health) {
    throw new Error(server.exitCode !== null || server.signalCode !== null
      ? `The demo server stopped (${server.signalCode || `exit ${server.exitCode}`}) before it answered on port ${o.port}.`
      : `The demo server did not answer on port ${o.port}.`);
  }
  if (health.pid !== server.pid || health.version !== version) {
    throw new Error(`What answers on port ${o.port} is not the server started here (pid ${health.pid}, version ${health.version}; expected pid ${server.pid}, version ${version}). Nothing was shot.`);
  }
  console.log(`Serving the demo world: server pid ${server.pid}; session pids ${pidsIn(o.home).join(', ')}`);
  keep = o.keep;

  const browser = await chromium.launch();
  undo.push({ what: 'close the browser', run: () => Promise.race([browser.close(), sleep(15000).then(() => { throw new Error('it did not close within 15 s'); })]) });
  const routeIcons = async (ctx) => {
    if (!o.phosphor) return;
    await ctx.route('https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/**', (route) => {
      const rel = new URL(route.request().url()).pathname.replace('/npm/@phosphor-icons/web@2.1.2/', '');
      const file = path.join(path.resolve(o.phosphor), rel);
      const type = file.endsWith('.css') ? 'text/css' : file.endsWith('.woff2') ? 'font/woff2' : file.endsWith('.woff') ? 'font/woff' : 'application/octet-stream';
      route.fulfill({ status: 200, path: file, headers: { 'content-type': type, 'access-control-allow-origin': '*' } });
    });
  };

  const stage = await (await browser.newContext({ viewport: { width: 1568, height: 900 }, deviceScaleFactor: o.scale })).newPage();
  for (const shot of shots) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: shot.height }, deviceScaleFactor: o.scale, timezoneId: o.tz, colorScheme: shot.theme === 'sentinel' ? 'dark' : 'light' });
    await routeIcons(ctx);
    await ctx.addInitScript((t) => { try { localStorage.setItem('agent-watch.theme', t); } catch { /* private mode */ } }, shot.theme);
    const page = await ctx.newPage();
    await page.goto(`http://127.0.0.1:${o.port}/${shot.go(world)}`);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(shot.wait || 2600);
    if (shot.before) await shot.before(page);
    // Visible copies only: a view not shown keeps its last drawing, and may hold the same text.
    const want = (shot.within ? page.locator(shot.within) : page).getByText(shot.expect, { exact: false }).filter({ visible: true }).first();
    try {
      await want.waitFor({ state: 'visible', timeout: 20000 });
    } catch {
      throw new Error(`${shot.name}: the demo's "${shot.expect}" never showed${shot.within ? ` in ${shot.within}` : ''}, so the view did not draw the demo world; no PNG was written for it.`);
    }
    const png = await page.screenshot();
    await ctx.close();

    await stage.setContent(frame(shot, png, version), { waitUntil: 'load' });
    await stage.evaluate(() => document.fonts.ready);
    const file = path.join(o.out, `${shot.name}.png`);
    await stage.locator('.stage').screenshot({ path: file });
    console.log(`${shot.name}.png  ${Math.round(fs.statSync(file).size / 1024)} KB`);
  }
}

const isMain = !!process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
    process.once(sig, () => {
      console.error(`\n${sig}: cleaning up`);
      tidy().finally(() => process.exit(130));
    });
  }
  try {
    await main(options(process.argv.slice(2)));
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  } finally {
    await tidy();
  }
}

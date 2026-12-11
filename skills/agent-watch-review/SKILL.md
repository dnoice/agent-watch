---
name: agent-watch-review
description: Ask the person for several decisions, approvals or confirmations at once through agent-watch's Reviews page, wait in the background, then read every answer back. Use when Claude needs more than one decision or sign-off before it can go on and the person may be away from the terminal, so the questions wait in one place, save as they are answered, and come back when the person hands the review off. Not for a single quick yes or no while the person is at the keyboard.
---

<!--
✒ Metadata
    - Title: Agent Watch Review Skill (digiSpace Edition - v1.0)
    - File Name: SKILL.md
    - Relative Path: skills/agent-watch-review/SKILL.md
    - Artifact Type: docs
    - Version: 1.0.1
    - Date: 12/10/2026
    - Update: Thursday, December 10, 2026
    - Author: Dennis 'dendogg' Smaltz
    - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
    - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!

✒ Changelog:
    - 1.0.1 (12/10/2026) [dendogg + Anthropic - Claude Opus 5.5] — The command table drops the tool
      collection's launcher.
    - 1.0.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — First
      version, with agent-watch 1.16.0's review command.

✒ Description:
    How a Claude session asks the person at agent-watch's page for decisions:
    the review's JSON, the commands that post it, wait on it and read it back,
    and the rule that an open question takes its default at hand-off.

✒ Key Features:
    - When to ask through a review, and when not to
    - The review format: sections of questions, approvals and checks
    - A minimal example that validates
    - The commands and their exit codes
    - Waiting in the background and reading the answers after
    - What each answer means for the work that follows

✒ Other Important Information:
    - Dependencies: agent-watch 1.16.0 or later, Node.js 20
    - Compatible platforms: Windows 11, macOS, Linux
-->

# Asking for decisions through agent-watch

agent-watch has a Reviews page. A review is a short set of questions, approvals and checks that
a session posts; the person answers them on the page, each answer saving as it is given, and
presses **Hand off** when done. The session waits in the background and reads every answer back.

## When to use it

- Several decisions or sign-offs are needed before the work can go on, and the person may not
  be watching the terminal.
- The choices are real: each question has two or more options you would act on, and one you
  would take if nobody answers.

Do not use it for one quick question while the person is at the keyboard; ask in the chat. Do
not put secrets, tokens, or anyone's personal information (a client's above all) in a review.

## The command

Run agent-watch's `review` command from any folder:

```text
agent-watch review <command>                  when agent-watch is on the PATH
node <checkout>/agent-watch.mjs review ...    from a clone of the repository
```

`agent-watch --version` (or `node <checkout>/agent-watch.mjs --version`) says whether it is
there and new enough: 1.16.0 or later. The commands work whether or not the agent-watch service
is running; the person sees the review once it is (`agent-watch start`).

| Command | What it does |
| ------- | ------------ |
| `review new <file.json>` or `review new -` | Validates the review, writes it, prints its id and its page |
| `review wait <id> [--timeout <s>]` | Blocks until the review is handed off, then prints every answer |
| `review show <id> [--json]` | The answers as they stand, an open question on its default |
| `review list [--open] [--json]` | Every review, open first |
| `review close <id>` | Done with it: it leaves the list of those waiting |

Exit codes: 0 done; 1 an error or no such review; 2 a usage error; 3 the review does not
validate (each error is listed with where it is); 4 `wait` timed out; 5 the review was closed
without being handed off. `--json` works with `new`, `list`, `show` and `wait`. `wait` gives up
after 12 hours unless `--timeout` says otherwise; `--timeout 0` waits for good.

## The review

```json
{
  "title": "Plate pages before the build",
  "summary": "Two calls and one change to approve before I build the plate pages.",
  "sections": [
    {
      "title": "Layout",
      "items": [
        {
          "id": "columns",
          "kind": "question",
          "title": "How many columns on a wide screen?",
          "why": "Two leave wide gutters at 2560 px; three fit but each card gets tighter.",
          "options": [
            { "k": "two", "label": "Two columns", "default": true },
            { "k": "three", "label": "Three columns", "detail": "Everything above the fold." }
          ]
        },
        {
          "id": "rename",
          "kind": "approval",
          "title": "Rename plates.js to plate-view.js",
          "detail": "It draws one plate at a time now; two imports change.",
          "depends": ["columns"]
        },
        { "id": "backup", "kind": "check", "title": "The sample data is backed up?" }
      ]
    }
  ]
}
```

- **Top level:** `title` (required), `summary`, and `sections` (1 to 20). `project`, `session`
  and `slug` are optional: the session and its project are found from Claude Code's own
  environment, and `--session` or `--project` override them.
- **A section:** `title` (required), `blurb`, and `items`. A review holds 100 items at most.
- **Every item:** `id` (letters, digits, `.`, `-`, `_`; unique; given one if left out, but give
  your own so the answers are easy to read), `kind` and `title`.
- **question:** `why` (required: what changes with each option), `hint`, and `options`, 2 to 12
  of `{ "k", "label", "detail", "default" }`, with exactly one `"default": true`. The page adds
  **Something else**, which needs a note; `"other": false` leaves it out.
- **approval:** `detail` (required), `depends` (ids of items this follows from), `links`
  (web addresses or file paths). Answered approve, flag or defer.
- **check:** `detail`. Answered yes or no.
- Every item takes a note. Text is shown as text; no Markdown, no HTML.

## Asking and waiting

1. Write the review to a file, then post it: `agent-watch review new review.json`. Note the id
   it prints and give the person the page link it prints, in one line.
2. Start `agent-watch review wait <id>` as a background command (`run_in_background: true`).
   It blocks without polling and exits when the person hands the review off; you are notified
   then, and its output holds every answer.
3. Go on with work that does not depend on the answers, or stop and say what you are waiting on.
4. When it finishes, read its output, or run `agent-watch review show <id> --json` for the
   answers as data: `answers.<item id>` has `pick`, `label`, `note` and `source`.
5. Act on the answers, then `agent-watch review close <id>`.

## Reading the answers

- **An open question takes its default at hand-off.** Its `source` is `default`, and the hand-off
  record lists it under `defaulted`. Make the default the option you would choose yourself, so a
  question nobody answered still leads somewhere you can stand behind.
- `other` is **Something else**: the note says what to do instead. Follow the note.
- `approve` goes ahead. `flag` does not: read the note and fix or ask again. `defer` leaves it
  for later; do not do it now.
- A check answered `no`, or an approval or check with no answer (`pick` null, listed under
  `unanswered`), is not consent. Do not do what it guarded.
- Exit 5 means the person closed the review without handing it off: treat nothing in it as
  answered.

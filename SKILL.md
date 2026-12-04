---
name: overnight
description: "Use when the user says they're leaving for a while: going to sleep or to bed, going out, going to work, going to school, going on vacation, going out of town or on a trip, or asks for work to be finished by the time they're back."
allowed_tools:
  - Read
  - Write
  - Edit
  - Bash
  - TaskStop
  - AskUserQuestion
  - mcp__ccd_session_mgmt__get_usage
  - mcp__ccd_session_mgmt__list_sessions
  - mcp__ccd_session_mgmt__get_session
  - mcp__ccd_session_mgmt__list_events
  - mcp__ccd_session_mgmt__send_message
  - mcp__ccd_session__start_session
  - mcp__ccd_host__request_keep_awake
  - mcp__scheduled-tasks__create_scheduled_task
  - mcp__scheduled-tasks__update_scheduled_task
  - mcp__scheduled-tasks__delete_scheduled_task
  - mcp__scheduled-tasks__list_task_runs
---

# Overnight: keep working while the user is away

The user leaving is the whole instruction: everything in progress, in this session and every linked session, keeps going
through usage limits until it's done. The user should only have to say they're leaving: don't ask whether to keep
going.

## Which kind of away

| The user says | Ask first? | Away page | Checker every |
|---|---|---|---|
| going to sleep, to bed | No | `NIGHT-<date>.md` | 30 min |
| going out, to work, to school | No | `AWAY-<date>.md` | 30 min |
| going on vacation, out of town, on a trip, away for days | **Yes: the two questions below** | `VACATION-<date>/` | 60 min |

**"Going out of town" is a vacation,** not "going out": ask the two questions.

**Short absences (no questions):** finish what's in progress and what they just asked for. Back by: the time they gave,
or else 12 hours from now. Write that time on the away page; the checker stops there.

**Vacation: ask these two in one message, then wait for the answer:**
1. "How long will you be gone? When should everything be done by?"
2. "What do you want completely finished by the time you get back? List everything, big or small."

If they leave without answering, treat it as a short absence for what's in progress, and say so on the away page.

## Vacation: plan every task in depth before any work

1. **Make the vacation folder** in the project's plans folder (`docs/02-plans/VACATION-<date>/`, or the project's own
   place for plans): `README.md` from [templates/away-plan.md](templates/away-plan.md), plus one plan per task from
   [templates/task-plan.md](templates/task-plan.md).
2. **Each task plan is complete enough for a fresh session with no memory to finish it:** the user's words quoted, what
   "done" means and how it's checked, every step with its own check, the files it touches, risks, the calls made for the
   user, what waits for them, an hour estimate, and a progress log.
3. **Order the tasks and size the time:** add the estimates and compare them with the days away and the usage left
   (`get_usage`). If it won't all fit, say which tasks come first now, while the user can still answer.
4. **Show the user the folder and the order before they leave,** in one short message. Their reply, or their leaving,
   is the go-ahead.
5. **Log as you go:** every step updates that task plan's progress log and %; every session start and end, and each day,
   gets a line in the folder's `README.md`. Follow the project's own logging rules too.

## Set up before any more work (every kind)

**Always, all five steps, however small the work looks.** A session that skipped
setup because "the remaining work was two one-line functions I could finish immediately" broke this rule: work that
looks finished at once can still hit a limit, a permission prompt or a failing test, and then nothing restarts it.

1. **The away page** from [templates/away-plan.md](templates/away-plan.md): "Resume here", the user's words quoted, back
   by, the order of work, which session owns which part, who may change which shared files, and what waits for the user.
2. **Each session's go-ahead, up front.** Forward the user's own words to every linked session now. Never leave a step
   waiting only on this session's later "go": if this session hits the limit, nobody gives it.
3. **Keep the computer awake:** `mcp__ccd_host__request_keep_awake`, or a background `caffeinate -i -s -t <seconds until
   back by>`, stopped with TaskStop at the end. For days away, tell the user to leave it plugged in.
4. **The checker:** a scheduled task from [templates/checker.md](templates/checker.md), `notifyOnCompletion: false`. A
   checker inside this session dies with it at the limit; a scheduled task survives.
5. **Test the checker once before the user leaves:** run it, then read its transcript with `list_events`. Never trust
   `list_task_runs`' status. If it can't run, tell the user now.

## While they're away

- **Pick the recommended option** on any choice still waiting, and write the call down for their return.
- **Keep Resume here current** after every step: whoever picks it up next reads only that.
- **Check each session's result** (its files, tests, build), never only its report.
- **Restart a stalled session on its task:** message it first; if that fails, start a new session whose prompt is "read
  and follow the away page".

## Still waits for the user

Publishing to a live site, payments, deleting their data, and anything with no undo that the project's own rules don't
already cover. Prepare it, leave it ready, and put it first in the report.

## When it's done, or they're back

1. Write the final state and "DONE at HH:MM" in Resume here.
2. Turn the checker off (`update_scheduled_task` enabled false) **before the last commit**, so the tree stays clean.
3. Stop the keep-awake.
4. **The report** (morning report, or welcome-back report): what finished, where each deliverable is, what was verified
   and what wasn't, every call made for them, and what's left or waiting. For a vacation, one line per task with its %.

## Gotchas

- **The checker must not write files.** A scheduled run can't approve an edit, so it waits until it times out. It ends
  with one summary line instead.
- **A run that "succeeded" may have done nothing:** runs have hung on a permission prompt for 49 minutes and still been
  listed as succeeded. Read the first run's transcript.
- **"It's too small to need a checker" is the excuse to watch for.** Set up anyway; turn it off when the work is done.
- **A resume message that needs a person's approval restarts nothing,** so the work sits until they're back.
- **`notifyOnCompletion` left on wakes the worker every run** and spends the limit.
- **A week away crosses the weekly limit.** Order the vacation tasks so the most important finish first, and note the
  weekly reset on the away page.
- **When the limits are full,** check for another account's reset (Claude Graft, if installed: see
  [reference/setup.md](reference/setup.md)) before giving up.
- **After a limit, find where a session stopped from its transcript,** not the session list, which may not show it.

More: [reference/lessons.md](reference/lessons.md), [reference/setup.md](reference/setup.md), originals in [sources/](sources/).

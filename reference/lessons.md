# Lessons from real nights away

Each comes from a real night this workflow ran, newest first.

## A checker that only reads

The best-behaved checker writes no file at all and ends each run with one summary line, because a scheduled run can't
approve an edit and would wait until it timed out. It checks other accounts' reset times when usage is full, restarts a
stalled part by message or by a new session, and nudges the report when every part is done. That night closed with every
part done and checked. **The checker template is based on it.**

## Runs that "succeeded" but did nothing

Seven hourly checker runs hung after loading their tools, before they read usage, most likely on a permission prompt.
Each errored after about 49 minutes, and the task list still called them succeeded. **Lesson:** after the first run,
read its transcript with `list_events`; if it can't run, tell the user at once.

## The pattern that worked

One task every 30 minutes checked the limits, the build and the worker session, messaged the worker only if it had
stopped with work left, and stopped on "DONE" in Resume here. **Lessons:**
- `notifyOnCompletion: false`, or every run wakes the worker and spends the limit.
- Runs inside a hit limit leave no trace.
- Write the final state and "DONE", and turn the checker off, before the last commit, so the tree is clean after the push.

## The night that didn't finish

The 5-hour limit stopped the coordinating session in the early morning. After the reset, the checker's resume message
needed a person's approval, so nothing restarted, and the work wasn't ready by morning. **Lessons:** test once, while
the user is still there, that the checker can really restart a session; give every session its go-ahead up front, never
only through the coordinator.

## Where did it stop?

After a usage limit, the session tools may not list the session that stopped. Its record is on disk: the transcript in
`~/.claude/projects/<project>/<session-id>.jsonl` (the last `isCompactSummary` row has the summary and its pending tasks),
`~/.claude/file-history/<session-id>/` (each file from before that session changed it), and its scratchpad. Check each
fix the stopped session queued before applying it.

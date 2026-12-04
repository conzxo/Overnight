# Setup the night relies on

## Keep-awake

- **In the app:** `mcp__ccd_host__request_keep_awake`. It has let go by itself once the last session had been
  idle for about 5 minutes.
- **Otherwise:** a background `caffeinate -i -s -t 36000` (10 hours), stopped with TaskStop when the night closes.

## Settings

- `autoContinueAtUsageLimit: true` in `~/.claude/settings.json`.
- An allow rule for `send_message` from scheduled runs would stop resume messages waiting for approval. **It is the
  user's to add, not Claude's.**

## Accounts and usage

- `mcp__ccd_session_mgmt__get_usage` gives the 5-hour and weekly percentages and their reset times.
- **Claude Graft** moves work to another of the user's accounts when one is full. Its reset times are in
  `~/Library/Application Support/ClaudeGraft/automatic-sessions.json`, under "attempts": each key is an account, and
  "notBefore" is seconds since 2001-01-01 UTC (add 978307200 for Unix time). Read it with a short `python3 -I` script that
  prints only the first 6 characters of each key and its time. Never print or copy account emails or tokens.

## Scheduled tasks

- They live in `~/.claude/scheduled-tasks/<task-id>/SKILL.md`. A deleted task keeps its file on disk.
- Create with `create_scheduled_task`, turn off with `update_scheduled_task` (enabled false), remove with
  `delete_scheduled_task`. Every 30 minutes, `notifyOnCompletion: false`.

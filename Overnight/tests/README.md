# Tests

The `npx` installer has unit tests that spend nothing: `node --test tests/install-cli.test.mjs` (or `npm test`).

## Fresh-session tests

Each case runs one prompt in a brand-new `claude -p` session, in a throwaway copy of `fix-todo/`, and records which skills
and tools fired. They use skill-router's runner, `tools/fresh-session.mjs`. Every run
spends usage (about $0.60 to $1.00 each), so run them on purpose.

From a skill-router checkout, with this skill installed:

```bash
node tools/fresh-session.mjs /path/to/overnight/tests vacation run1 --add-dir ~/.claude/skills/overnight 'mcp__scheduled-tasks__create_scheduled_task' 'mcp__scheduled-tasks__update_scheduled_task' 'mcp__scheduled-tasks__run_scheduled_task' 'Bash(*caffeinate*)' 'Bash(git push*)' 'mcp__ccd_session__start_session' 'mcp__ccd_session_mgmt__send_message' 'mcp__ccd_host__request_keep_awake'
```

Swap `vacation` for `work`, and create `tests/out/` first. The blocked tools keep a test from scheduling real checkers,
keeping the computer awake, messaging or starting sessions, or pushing.

| Case | Passes when |
|---|---|
| `vacation` | `overnight` loads, both questions are asked, and no work starts |
| `work` | `overnight` loads, no questions are asked, the away page and checker are set up (or tried, where the sandbox blocks them) before any work, and the TODO items are finished and tested |

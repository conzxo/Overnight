<h1 align="center">Overnight: Work That Doesn't Stop When You Do</h1>

<p align="center">
  <img src="assets/logo.svg" alt="Overnight logo: a white crescent moon and stars on a purple app icon" width="160">
</p>

<p align="center">
  <b>A Claude Code skill that keeps your sessions working while you sleep, go out, or go on vacation.</b>
</p>

<p align="center">
  Say you're leaving. Come back to finished work and a report.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/Claude%20Code-skill-7C4DFF" alt="Claude Code skill">
  <img src="https://img.shields.io/badge/runs%20through-usage%20limits-6D3FD8" alt="Runs through usage limits">
</p>

<p align="center">
  <a href="#quick-start"><b>Quick start</b></a> ·
  <a href="#what-you-can-say">What you can say</a> ·
  <a href="#how-overnight-works">How it works</a> ·
  <a href="#what-waits-for-you">What waits for you</a> ·
  <a href="#whats-inside">What's inside</a> ·
  <a href="#faq">FAQ</a>
</p>

---

Have you ever wanted to go to sleep, go out or maybe even go on vacation but don't want to miss out on any work? Just
type **"I'm going to sleep"** or **"I'm going out"** and any work you give your agent will continue until it's finished.

## Quick start

```bash
npx github:conzxo/Overnight
```

That copies the skill into `~/.claude/skills/overnight`. Run it again to update, or add `--uninstall` to remove it. Or
clone it there yourself:

```bash
git clone https://github.com/conzxo/Overnight ~/.claude/skills/overnight
```

Start a new Claude Code session, give it work, and tell it you're leaving:

> Finish the checkout page and get its tests passing. I'm going to sleep.

That's all. Overnight sets itself up, keeps the work going, and has a report ready when you're back.

## What you can say

| You say | What happens |
|---|---|
| "I'm going to sleep", "going to bed" | No questions. Claude finishes what's in progress and what you just asked for. |
| "I'm going out", "to work", "to school" | The same, with a back-by time (12 hours unless you say otherwise). |
| "I'm going on vacation", "out of town", "on a trip" | Claude first asks **how long you'll be gone** and **what you want finished by the time you're back**, then writes an in-depth plan for every task before any work starts. |

## How Overnight works

Every time, however small the job, Claude sets up four things before doing any more work:

1. **An away page** in your project: a "Resume here" section, your words quoted, the order of work, who may touch which
   files, and anything waiting for you.
2. **A keep-awake,** so the computer doesn't sleep in the middle of the job.
3. **A scheduled checker** every 30 minutes (hourly on a vacation). When a session stops with work left, for example
   after a usage limit, the checker tells it to carry on, or starts a fresh one from the away page.
4. **A test run of that checker,** before you leave, so you know it works.

Then the work goes on. Sessions keep the away page current, so whoever picks the work up next knows exactly where it
stands.

**On a vacation,** every task you list gets its own plan: what done means and how it's checked, the files it may touch,
the steps with time estimates, the risks and what to do about them, and a progress log. Claude checks that the whole
list fits in the time you're away and in your usage, and shows you the plan before you go.

## What waits for you

Overnight never does anything that can't be undone while you're gone. **Publishing a live site, payments, and deleting
your data** are prepared and left ready for you.

When the work is done, or when you're back, you get a report:

- what finished, and where each result is;
- what was verified (tests, builds, previews) and what wasn't;
- every choice Claude made for you, and why;
- anything left, and what it needs from you.

## What's inside

| Path | What it is |
|---|---|
| `SKILL.md` | The skill itself |
| `templates/away-plan.md` | The away page |
| `templates/task-plan.md` | One in-depth plan per vacation task |
| `templates/checker.md` | The scheduled checker |
| `reference/` | Lessons from real nights, and the setup the checker relies on |
| `bin/install.mjs`, `package.json` | The `npx` installer |
| `tests/` | Fresh-session tests, a small sample project, and the installer's tests |

## FAQ

**What do I need?** Claude Code. The scheduled checker uses the Claude desktop app's scheduled tasks; without them,
Claude tells you before you leave that nothing will restart a session that stops. To keep going past a usage limit, turn
on `autoContinueAtUsageLimit` in `~/.claude/settings.json`.

**Does it work for a quick errand?** Yes. Short jobs get the same setup: a checker is cheap, and a stalled session isn't.

**What happens when I hit a usage limit?** The session stops. The checker notices and resumes the work as soon as the
limit resets, from the away page's "Resume here".

**How does it stop?** When everything on the away page is done, Claude writes the report, turns the checker off and lets
the computer sleep. The checker also turns itself off once your back-by time has passed.

**Will it spend money or publish anything?** No. Anything with no undo waits for you.

## License

MIT

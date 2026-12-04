#!/usr/bin/env node
// npx github:conzxo/Overnight              installs the skill into ~/.claude/skills/overnight
// npx github:conzxo/Overnight --uninstall  removes it
// It only ever replaces or removes a folder it made itself (it leaves a marker file in it), never a clone or a link.
import { cpSync, existsSync, lstatSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = 'conzxo/Overnight';
const SKILL_FILES = ['SKILL.md', 'reference', 'templates'];
const MARKER = '.installed-by-npx';
const source = fileURLToPath(new URL('..', import.meta.url));
const target = join(process.env.CLAUDE_CONFIG_DIR || join(homedir(), '.claude'), 'skills', 'overnight');

const args = process.argv.slice(2);
const action = args.length === 0 ? 'install' : args.length === 1 && args[0] === '--uninstall' ? 'uninstall' : null;
if (!action) {
  console.error(`Usage: npx github:${REPO} [--uninstall]`);
  process.exit(2);
}

const present = existsSync(target) || isLink(target);
const ours = present && !isLink(target) && existsSync(join(target, MARKER));

if (present && !ours) {
  console.error(`${target} already exists and wasn't installed by this command (a git clone or a link, perhaps). `
    + `It was left as it is: ${action === 'install' ? 'update' : 'remove'} it the way you installed it.`);
  process.exit(1);
}

if (action === 'uninstall') {
  if (!present) {
    console.log('Overnight is not installed; nothing to remove.');
  } else {
    rmSync(target, { recursive: true, force: true });
    console.log(`Overnight is removed from ${target}.`);
  }
  process.exit(0);
}

// A fresh copy each time, so files a new version drops don't linger.
if (ours) rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });
for (const f of SKILL_FILES) cpSync(join(source, f), join(target, f), { recursive: true });
writeFileSync(join(target, MARKER), `Installed by npx github:${REPO}. Re-run it to update; add --uninstall to remove.\n`);
console.log(`Overnight is ${ours ? 'updated' : 'installed'} in ${target}.`);
console.log('Start a new Claude Code session, give it work, and tell it you\'re leaving.');

function isLink(path) {
  try {
    return lstatSync(path).isSymbolicLink();
  } catch {
    return false;
  }
}

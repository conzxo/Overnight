import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = fileURLToPath(new URL('..', import.meta.url));
const installer = join(repo, 'bin', 'install.mjs');
const pkg = JSON.parse(readFileSync(join(repo, 'package.json')));
let config;
let target;

beforeEach(() => {
  config = mkdtempSync(join(tmpdir(), 'ov-install-'));
  target = join(config, 'skills', 'overnight');
});
afterEach(() => rmSync(config, { recursive: true, force: true }));

const run = (...args) => spawnSync(process.execPath, [installer, ...args], {
  encoding: 'utf8',
  env: { PATH: process.env.PATH, CLAUDE_CONFIG_DIR: config },
});

test('package.json gives npx one bin, the installer, and ships the skill with it', () => {
  assert.deepEqual(Object.values(pkg.bin), ['bin/install.mjs']);
  assert.deepEqual(pkg.files, ['bin/install.mjs', 'SKILL.md', 'reference/', 'templates/']);
});

test('installs the skill into the Claude Code skills folder', () => {
  const r = run();
  assert.equal(r.status, 0, r.stderr);
  assert.equal(readFileSync(join(target, 'SKILL.md'), 'utf8'), readFileSync(join(repo, 'SKILL.md'), 'utf8'));
  assert.ok(existsSync(join(target, 'reference', 'setup.md')));
  assert.ok(existsSync(join(target, 'templates', 'checker.md')));
  assert.equal(existsSync(join(target, 'tests')), false);
  assert.match(r.stdout, new RegExp(target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  assert.match(r.stdout, /Start a new Claude Code session/);
});

test('running it again updates its own install, dropping files the new version no longer has', () => {
  run();
  writeFileSync(join(target, 'reference', 'old.md'), 'gone in the new version');
  const r = run();
  assert.equal(r.status, 0, r.stderr);
  assert.equal(existsSync(join(target, 'reference', 'old.md')), false);
  assert.ok(existsSync(join(target, 'SKILL.md')));
});

test('a folder it did not install is left alone', () => {
  mkdirSync(target, { recursive: true });
  writeFileSync(join(target, 'SKILL.md'), 'my own copy');
  const r = run();
  assert.equal(r.status, 1);
  assert.match(r.stderr, /already exists/);
  assert.equal(readFileSync(join(target, 'SKILL.md'), 'utf8'), 'my own copy');
});

test('a link at the target, such as a developer checkout, is left alone', () => {
  const elsewhere = join(config, 'checkout');
  mkdirSync(elsewhere);
  mkdirSync(join(config, 'skills'));
  symlinkSync(elsewhere, target);
  const r = run();
  assert.equal(r.status, 1);
  assert.ok(lstatSync(target).isSymbolicLink());
  assert.equal(existsSync(join(elsewhere, 'SKILL.md')), false);
});

test('--uninstall removes its own install', () => {
  run();
  const r = run('--uninstall');
  assert.equal(r.status, 0, r.stderr);
  assert.equal(existsSync(target), false);
});

test('--uninstall leaves a folder it did not install', () => {
  mkdirSync(target, { recursive: true });
  writeFileSync(join(target, 'SKILL.md'), 'my own copy');
  const r = run('--uninstall');
  assert.equal(r.status, 1);
  assert.ok(existsSync(join(target, 'SKILL.md')));
});

test('--uninstall with nothing installed says so', () => {
  const r = run('--uninstall');
  assert.equal(r.status, 0);
  assert.match(r.stdout, /not installed/);
});

test('an unknown option prints usage and changes nothing', () => {
  const r = run('--force');
  assert.equal(r.status, 2);
  assert.match(r.stderr, /Usage/);
  assert.equal(existsSync(target), false);
});

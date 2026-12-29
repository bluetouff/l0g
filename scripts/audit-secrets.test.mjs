import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, rm, symlink, unlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

async function fixture(t) {
  const cwd = await mkdtemp(join(tmpdir(), 'l0g-secrets-'));
  t.after(() => rm(cwd, { recursive: true, force: true }));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith('GIT_')));
  const options = { cwd, env, encoding: 'utf8' };
  const git = (...args) => execFileSync('git', args, options);
  const write = (name, value) => writeFile(join(cwd, name), value);
  const scan = () => spawnSync(process.execPath, ['scripts/audit-secrets.mjs'], options);
  await mkdir(join(cwd, 'scripts'));
  await copyFile(new URL('./audit-secrets.mjs', import.meta.url), join(cwd, 'scripts/audit-secrets.mjs'));
  await write('.gitignore', 'dist/\nignored/\n');
  await write('tracked.txt', 'ok');
  git('init', '--quiet');
  git('add', '.gitignore', 'tracked.txt', 'scripts/audit-secrets.mjs');
  return { cwd, write, scan };
}

test('a deleted tracked file does not hide new files or disclose matched values', async t => {
  const { cwd, write, scan } = await fixture(t);
  await unlink(join(cwd, 'tracked.txt'));
  await mkdir(join(cwd, 'ignored'));
  const marker = 'ghp_' + 'x'.repeat(36);
  await write('ignored/local.txt', marker);
  await write('.env.example', 'sample');
  const clean = scan();
  assert.equal(clean.status, 0, clean.stderr);
  assert.match(clean.stdout, /dist absent/);
  await write('new file.txt', 'header\n' + marker);
  const result = scan();
  assert.equal(result.status, 1);
  assert.match(result.stderr, /new file\.txt:2 \(github-token\)/);
  assert.ok(!(result.stdout + result.stderr).includes(marker));
});

test('tracked changes and sensitive filenames in ignored build output both block', async t => {
  const { cwd, write, scan } = await fixture(t);
  await write('tracked.txt', 'ghp_' + 'x'.repeat(36));
  await mkdir(join(cwd, 'dist'));
  await write('dist/private.PEM', 'placeholder');
  const result = scan();
  assert.equal(result.status, 1);
  assert.match(result.stderr, /tracked\.txt:1 \(github-token\)/);
  assert.match(result.stderr, /private\.PEM \(sensitive-filename\)/);
});

test('a symbolic link in the build output blocks the scan', async t => {
  const { cwd, scan } = await fixture(t);
  await mkdir(join(cwd, 'dist'));
  await symlink('../tracked.txt', join(cwd, 'dist', 'link'));
  const result = scan();
  assert.equal(result.status, 1);
  assert.match(result.stderr, /non ordinaire dans dist/);
});

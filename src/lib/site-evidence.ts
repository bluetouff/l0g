import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

function readJSON<T>(rel: string, fallback: T): T {
  try {
    return JSON.parse(readFileSync(join(process.cwd(), rel), 'utf-8')) as T;
  } catch {
    return fallback;
  }
}

export function fileMeta(rel: string, href: string, label: string, role: string) {
  const abs = join(process.cwd(), rel);
  if (!existsSync(abs)) return { rel, href, label, role, ok: false, size: null, mtime: null };
  const st = statSync(abs);
  return { rel, href, label, role, ok: true, size: st.size, mtime: st.mtime };
}

function gitLog() {
  try {
    const raw = execFileSync('git', [
      'log',
      '-n',
      '12',
      '--date=short',
      '--pretty=format:%H%x1f%h%x1f%ad%x1f%s',
    ], { cwd: process.cwd(), encoding: 'utf-8' });
    return raw
      .split('\n')
      .filter(Boolean)
      .map((line) => {
        const [hash, shortHash, date, subject] = line.split('\x1f');
        return { hash, shortHash, date, subject };
      });
  } catch {
    return [];
  }
}

export function evidenceSnapshot() {
  const risk = readJSON<{ updated?: string }>('public/risk.json', {});
  const confluence = readJSON<{ updated?: string }>('public/confluence.json', {});
  const events = readJSON<{ updated?: string }>('public/risk-events.json', {});
  const pkg = readJSON<{ overrides?: Record<string, string> }>('package.json', {});

  const commits = gitLog();
  const latestCommit = commits[0];
  return { risk, confluence, events, pkg, commits, latestCommit };
}

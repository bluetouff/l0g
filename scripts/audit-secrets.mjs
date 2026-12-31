import { execFile } from 'node:child_process';
import { constants } from 'node:fs';
import { lstat, open, readdir } from 'node:fs/promises';
import { basename, extname, join, relative } from 'node:path';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);
const ROOT = fileURLToPath(new URL('../', import.meta.url));
const MAX_TEXT_BYTES = 5 * 1024 * 1024;
const findings = [];

const rules = [
  ['private-key', /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/g],
  ['aws-access-key', /(?<![A-Z0-9])AKIA[0-9A-Z]{16}(?![A-Z0-9])/g],
  ['github-token', /(?<![A-Za-z0-9_])(?:gh[pousr]_[A-Za-z0-9_]{30,}|github_pat_[A-Za-z0-9_]{30,})/g],
  ['openai-key', /(?<![A-Za-z0-9])(?:sk-proj-[A-Za-z0-9_-]{80,}|sk-[A-Za-z0-9]{40,})(?![A-Za-z0-9])/g],
  ['slack-token', /(?<![A-Za-z0-9])xox[baprs]-[A-Za-z0-9-]{10,}/g],
  ['stripe-live-key', /(?<![A-Za-z0-9])(?:sk|rk)_live_[A-Za-z0-9]{20,}/g],
  ['google-api-key', /(?<![A-Za-z0-9_-])AIza[0-9A-Za-z_-]{30,}(?![A-Za-z0-9_-])/g],
];

function lineNumber(source, index) {
  return source.slice(0, index).split('\n').length;
}

async function scanFile(path, displayName) {
  const file = basename(displayName).toLowerCase();
  if ((file === '.env' || (file.startsWith('.env.') && file !== '.env.example'))
      || ['.key', '.pem', '.p12', '.pfx', '.keystore'].includes(extname(file))
      || /^id_(?:rsa|ed25519)$/.test(file)) {
    findings.push(`${displayName} (sensitive-filename)`);
  }
  // Never follow a local link or wait on a pipe when scanning untracked files.
  const handle = await open(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
  try {
    const metadata = await handle.stat();
    if (!metadata.isFile()) throw new Error(`Fichier non ordinaire : ${displayName}`);
    if (metadata.size > MAX_TEXT_BYTES) return;
    const buffer = await handle.readFile();
    if (buffer.length > MAX_TEXT_BYTES || buffer.includes(0)) return;
    const source = buffer.toString('utf8');
    for (const [rule, pattern] of rules) {
      pattern.lastIndex = 0;
      for (const match of source.matchAll(pattern)) {
        findings.push(`${displayName}:${lineNumber(source, match.index)} (${rule})`);
      }
    }
  } finally {
    await handle.close();
  }
}

async function filesUnder(path) {
  const files = [];
  for (const entry of await readdir(path, { withFileTypes: true })) {
    const child = join(path, entry.name);
    if (entry.isDirectory()) files.push(...await filesUnder(child));
    else if (entry.isFile()) files.push(child);
    else throw new Error(`Entrée non ordinaire dans dist : ${relative(ROOT, child)}`);
  }
  return files;
}

async function gitFiles(...options) {
  const { stdout } = await execFileAsync('git', ['ls-files', '-z', ...options], {
    cwd: ROOT,
    encoding: 'utf8',
    maxBuffer: 20 * 1024 * 1024,
  });
  return new Set(stdout.split('\0').filter(Boolean));
}

// Only subtract paths Git identifies as deleted. Unexpected read failures must still block.
const files = await gitFiles('--cached', '--others', '--exclude-standard');
for (const name of await gitFiles('--deleted')) files.delete(name);
for (const name of files) await scanFile(join(ROOT, name), name);

const distRoot = join(ROOT, 'dist');
const dist = await lstat(distRoot).catch(error => {
  if (error.code !== 'ENOENT') throw error;
});
if (dist) {
  if (!dist.isDirectory()) throw new Error('dist doit être un répertoire local');
  for (const path of await filesUnder(distRoot)) {
    await scanFile(path, relative(ROOT, path));
  }
}

if (findings.length) {
  throw new Error(`Secrets potentiels détectés sans afficher leur valeur :\n${findings.join('\n')}`);
}

process.stdout.write(`Secret scan OK: ${files.size} fichiers de travail, artefact dist ${dist ? 'inclus' : 'absent'}.\n`);

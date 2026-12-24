import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

function readMain() {
  return execFileSync('git', ['ls-remote', '--exit-code', '--refs', 'origin', 'refs/heads/main'], {
    encoding: 'utf8', timeout: 8000, stdio: ['ignore', 'pipe', 'ignore'],
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
  });
}

// An advisory read during computation. Only the publisher can authorize a
// release, and still has to verify the exact main revision and archive base.
export function checkCurrentPublication(env, read = readMain) {
  if (env.L0G_APPEND_BLACK_BOX_FRAME !== '1' || env.GITHUB_ACTIONS !== 'true'
    || env.GITHUB_REPOSITORY !== 'bluetouff/l0g' || env.GITHUB_REF !== 'refs/heads/main'
    || !['push', 'workflow_dispatch'].includes(env.GITHUB_EVENT_NAME)) return;
  if (!/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(env.GITHUB_SHA ?? '')) {
    throw new Error('Révision de publication invalide.');
  }
  let head;
  try {
    const output = read().trimEnd();
    head = /^(?<sha>[a-f0-9]{40}|[a-f0-9]{64})\trefs\/heads\/main$/.exec(output)?.groups.sha;
  } catch {
    // A transient read failure is inconclusive; the mandatory final check remains.
  }
  if (!head || head.length !== env.GITHUB_SHA.length) {
    console.log('Lecture de main indisponible. Le contrôle final reste obligatoire.');
  } else if (head !== env.GITHUB_SHA) {
    throw new Error('Une nouvelle révision de main remplace ce build. Arrêt avant la prochaine étape.');
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  checkCurrentPublication(process.env);
}

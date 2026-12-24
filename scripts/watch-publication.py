"""Run a read-only Actions step while its canonical publication is current."""
import json
import os
import re
import signal
import subprocess
import sys

REPO = "bluetouff/l0g"
LIVE = {"queued", "in_progress", "pending", "requested", "waiting"}


def newer_run(runs, env, head):
    return any(
        run.get("head_branch") == "main" and run.get("event") in {"push", "workflow_dispatch"}
        and (run.get("head_repository") or {}).get("full_name") == REPO
        and type(run.get("id")) is int and run["id"] > int(env["GITHUB_RUN_ID"])
        and run.get("head_sha") == head and head != env["GITHUB_SHA"]
        and (run.get("status") in LIVE or run.get("conclusion") == "success")
        for run in runs
    )


def superseded(env, token):
    try:
        # A docs-only push does not necessarily schedule a replacement workflow.
        refs = subprocess.check_output(
            ["git", "ls-remote", "--refs", "origin", "refs/heads/main"],
            timeout=6, text=True, stderr=subprocess.DEVNULL).strip()
        match = re.fullmatch(r"([0-9a-f]{40})\trefs/heads/main", refs)
        if not match or match[1] == env["GITHUB_SHA"]:
            return False
        path = f"repos/{REPO}/actions/workflows/build.yml/runs?branch=main&per_page=10"
        data = subprocess.check_output(["gh", "api", path], timeout=6, text=True,
                                       env={**env, "GH_TOKEN": token}, stderr=subprocess.DEVNULL)
        return newer_run(json.loads(data)["workflow_runs"], env, match[1])
    except (OSError, ValueError, KeyError, TypeError, AttributeError, subprocess.SubprocessError):
        return False


def stop_group(process):
    for sig, timeout in [(signal.SIGTERM, 2), (signal.SIGKILL, 2)]:
        try:
            os.killpg(process.pid, sig)
            process.wait(timeout=timeout)
        except ProcessLookupError:
            break
        except subprocess.TimeoutExpired:
            continue


def watch(command, env, displaced, interval=30):
    if displaced():
        return 1
    process = subprocess.Popen(command, env=env, start_new_session=True)
    try:
        while True:
            try:
                return process.wait(timeout=interval)
            except subprocess.TimeoutExpired:
                if displaced():
                    print("Une publication plus récente attend. Calcul interrompu.", flush=True)
                    return 1
    finally:
        if process.poll() is None:
            stop_group(process)


if __name__ == "__main__":
    env = os.environ.copy()
    token = env.pop("L0G_RUN_READ_TOKEN", "")
    command = ["bash", "--noprofile", "--norc", "-eo", "pipefail", sys.argv[1]]
    if (token and env.get("GITHUB_ACTIONS") == "true" and env.get("GITHUB_REPOSITORY") == REPO
            and env.get("GITHUB_REF") == "refs/heads/main"
            and env.get("GITHUB_EVENT_NAME") in {"push", "workflow_dispatch"}):
        sys.exit(watch(command, env, lambda: superseded(env, token)))
    os.execvpe("bash", command, env)

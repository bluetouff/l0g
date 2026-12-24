"""Generate and materialize an attested static file inventory (Python stdlib)."""
import gzip
import hashlib
import json
import os
from pathlib import Path
import re
import stat
import subprocess
import sys
import tarfile

MANIFEST = "site-manifest.json.gz"
ARCHIVE = "l0g-site.tar.gz"
TAG = re.compile(r"static-([a-f0-9]{40})-([1-9][0-9]{0,19})-([1-9][0-9]{0,9})")
BUNDLE = ARCHIVE + ".sigstore.jsonl"
MAX_ARCHIVE = 16 * 94371840
MAX_TREE = 4 * 1024**3
MAX_JSON = 16 * 1024**2
BLOCK = 1024**2


def checked(ok, message):
    if not ok:
        raise ValueError(message)


def safe_path(name):
    return (isinstance(name, str) and len(name) <= 1024 and "\\" not in name
            and all(part not in ("", ".", "..", ".git") for part in name.split("/"))
            and all(c.isprintable() for c in name))


def unique(pairs):
    result = dict(pairs)
    checked(len(pairs) == len(result), "Duplicate manifest keys")
    return result


def load_manifest(file, tag):
    checked(file.is_file() and not file.is_symlink() and file.stat().st_size <= 4 * BLOCK,
            "Invalid compressed manifest")
    with gzip.open(file, "rb") as stream:
        raw = stream.read(MAX_JSON + 1)
    checked(len(raw) <= MAX_JSON, "Manifest exceeds limit")
    m = json.loads(raw, object_pairs_hook=unique)
    checked(set(m) == {"version", "tag", "checkpoint", "epoch", "files"} and m["version"] == 1
            and TAG.fullmatch(tag) and m["tag"] == tag and TAG.fullmatch(m["checkpoint"])
            and type(m["epoch"]) is int and m["epoch"] >= 0, "Invalid release coordinates")
    files = m["files"]
    checked(isinstance(files, dict) and 2 <= len(files) <= 60000
            and {"index.html", "source.env"} <= files.keys(), "Incomplete file inventory")
    total = 0
    for name, row in files.items():
        checked(safe_path(name) and isinstance(row, list) and len(row) == 2
                and type(row[0]) is int and 0 <= row[0] <= MAX_ARCHIVE
                and re.fullmatch(r"[a-f0-9]{64}", row[1]), "Invalid file inventory")
        total += row[0]
    checked(total <= MAX_TREE, "Tree exceeds limit")
    return m


def fingerprint(stream, output=None):
    total = 0
    digest = hashlib.sha256()
    while block := stream.read(BLOCK):
        digest.update(block)
        total += len(block)
        if output is not None:
            output.write(block)
    return [total, digest.hexdigest()]


def inventory(root):
    files = {}
    for folder, dirs, names in os.walk(root, onerror=raise_error):
        for d in dirs:
            checked(not (Path(folder) / d).is_symlink(), "Linked directory in build")
        for name in names:
            path = Path(folder) / name
            relative = path.relative_to(root).as_posix()
            checked(safe_path(relative) and stat.S_ISREG(path.lstat().st_mode), "Unsafe build entry")
            with path.open("rb") as stream:
                files[relative] = fingerprint(stream)
    return files


def raise_error(error):
    raise error


def prepare(root, output, tag, epoch, checkpoint=None):
    files = inventory(root)
    base = checkpoint
    if base and (not 0 <= epoch - base["epoch"] < 7 * 86400 or base["checkpoint"] != base["tag"]
                 or base["tag"] == tag):
        base = None
    changed = sorted(name for name, row in files.items() if not base or base["files"].get(name) != row)
    if base and sum(files[n][0] for n in changed) * 2 > sum(row[0] for row in files.values()):
        base = None
    m = {"version": 1, "tag": tag, "checkpoint": base["tag"] if base else tag,
         "epoch": epoch, "files": files}
    target = output / MANIFEST
    with target.open("xb") as file:
        with gzip.GzipFile(filename="", fileobj=file, mode="wb", compresslevel=3, mtime=0) as zipped:
            zipped.write(json.dumps(m, sort_keys=True, separators=(",", ":")).encode())
    load_manifest(target, tag)
    if base:
        # Legacy readers require an embedded source.env to switch. A delta never has one.
        names = [("./" + n).encode() + b"\0" for n in changed if n != "source.env"]
        (output / "members.nul").write_bytes(b"".join(names))
    print(f"Static transport {'delta' if base else 'full'}: {len(changed) if base else len(files)} / {len(files)} files")


def download(repo, tag, name, directory, maximum):
    checked(re.fullmatch(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+", repo) and TAG.fullmatch(tag),
            "Invalid checkpoint repository or tag")
    path = directory / name
    subprocess.run(["curl", "--proto", "=https", "--proto-redir", "=https", "--tlsv1.2",
                    "--silent", "--show-error", "--fail", "--location", "--retry", "2",
                    "--connect-timeout", "10", "--max-time", "180", "--max-filesize", str(maximum),
                    "--output", str(path), f"https://github.com/{repo}/releases/download/{tag}/{name}"],
                   check=True)
    checked(0 < path.stat().st_size <= maximum, "Invalid checkpoint asset size")
    return path


def verify(file, bundle, repo, tag, gh):
    subprocess.run([gh, "attestation", "verify", str(file), "--bundle", str(bundle), "--repo", repo,
                    "--signer-workflow", f"{repo}/.github/workflows/build.yml",
                    "--source-ref", "refs/heads/main", "--source-digest", TAG.fullmatch(tag)[1],
                    "--deny-self-hosted-runners"], check=True)


def checkpoint_inventory(directory, tag, repo):
    manifest = download(repo, tag, MANIFEST, directory, 4 * BLOCK)
    bundle = download(repo, tag, BUNDLE, directory, 5_000_000)
    verify(manifest, bundle, repo, tag, "gh")
    data = load_manifest(manifest, tag)
    checked(data["checkpoint"] == tag, "Expected a complete checkpoint")
    return data


def write_checked(stream, dest, expected):
    dest.parent.mkdir(parents=True, exist_ok=True)
    with dest.open("xb") as output:
        actual = fingerprint(stream, output)
    if actual != expected:
        dest.unlink()
        return False
    return True


def unpack(archive, stage, remaining, recovery=False):
    seen = set()
    expanded = 0
    with tarfile.open(archive, mode="r|gz") as tar:
        for member in tar:
            name = member.name.removeprefix("./")
            if member.isdir() and (name == "." or safe_path(name)):
                continue
            checked(safe_path(name) and member.isreg() and not member.issparse()
                    and name not in seen and len(seen) < 60000, "Invalid archive entry")
            seen.add(name)
            expanded += member.size
            checked(expanded <= MAX_TREE, "Archive exceeds tree limit")
            if recovery and name not in remaining:
                continue
            checked(name in remaining and member.size == remaining[name][0], "Unexpected payload file")
            with tar.extractfile(member) as stream:
                checked(write_checked(stream, stage / name, remaining.pop(name)), "Payload digest mismatch")


def complete(manifest, archive, coordinates, previous, stage, tmp, repo, gh):
    remaining = manifest["files"].copy()
    checked(not any(stage.iterdir()), "Staging directory must be empty")
    checked(manifest["checkpoint"] != manifest["tag"], "Expected a delta")
    with coordinates.open("rb") as stream:
        checked(write_checked(stream, stage / "source.env", remaining.pop("source.env")),
                "Source coordinates differ from the signed manifest")
    unpack(archive, stage, remaining)
    for name in list(remaining):
        candidate = previous / name
        try:
            if (candidate.resolve(strict=True) != candidate or not candidate.is_file()
                    or candidate.stat().st_size != remaining[name][0]):
                continue
            with candidate.open("rb") as stream:
                if write_checked(stream, stage / name, remaining[name]):
                    del remaining[name]
        except (FileNotFoundError, NotADirectoryError):
            continue
    if remaining:
        tag = manifest["checkpoint"]
        recovery = tmp / "checkpoint"
        recovery.mkdir()
        payload = download(repo, tag, ARCHIVE, recovery, MAX_ARCHIVE)
        bundle = download(repo, tag, BUNDLE, recovery, 5_000_000)
        verify(payload, bundle, repo, tag, gh)
        unpack(payload, stage, remaining, recovery=True)
        checked(not remaining, "Checkpoint did not reconstruct the complete release")
        print("Verified checkpoint used for missing files")
    print(f"Verified {len(manifest['files'])} static files")


def main(argv):
    command, *args = argv
    if command == "prepare":
        root, output, tag, epoch, pointer, temp, repo = args
        base = None
        if Path(pointer).exists():
            try:
                checked(Path(pointer).stat().st_size <= 128, "Invalid checkpoint hint")
                checkpoint = Path(pointer).read_text().strip()
                base = checkpoint_inventory(Path(temp), checkpoint, repo)
            except (OSError, ValueError, TypeError, KeyError, EOFError, subprocess.SubprocessError):
                print("Verified checkpoint unavailable. Creating a fresh full release.", flush=True)
        prepare(Path(root), Path(output), tag, int(epoch), base)
    elif command == "restore":
        manifest, tag, archive, coordinates, current, staging, tmp, repo, gh = args
        complete(load_manifest(Path(manifest), tag), Path(archive), Path(coordinates),
                 Path(current), Path(staging), Path(tmp), repo, gh)
    elif command == "checkpoint":
        manifest, tag = args
        data = load_manifest(Path(manifest), tag)
        with (Path(manifest).parent / "source.env").open("rb") as stream:
            checked(fingerprint(stream) == data["files"]["source.env"], "Foreign manifest coordinates")
        print(data["checkpoint"])
    else:
        raise ValueError("Unknown static transport command")


if __name__ == "__main__":
    main(sys.argv[1:])


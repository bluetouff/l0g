import gzip
import importlib.util
import json
import os
from pathlib import Path
import shutil
import sys
import tarfile
import tempfile
import time
import unittest
from unittest.mock import patch


def module(path):
    spec = importlib.util.spec_from_file_location(path.stem, path)
    result = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(result)
    return result


root = Path(__file__).resolve().parents[1]
release = module(root / "deploy/l0g-static-release.py")
watcher = module(root / "scripts/watch-publication.py")
base_tag = "static-" + "a" * 40 + "-1-1"
tag = "static-" + "b" * 40 + "-2-1"


class Delta(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name).resolve()
        self.old = self.root / "old"
        self.new = self.root / "new"
        self.base = self.root / "base"
        self.bundle = self.root / "delta"
        self.stage = self.root / "stage"
        for directory in [self.old, self.base, self.bundle, self.stage]:
            directory.mkdir()
        (self.old / "index.html").write_text("first")
        (self.old / "source.env").write_text("first coordinates")
        (self.old / "keep").write_text("unchanged" * 1000)
        (self.old / "gone").write_text("obsolete")
        shutil.copytree(self.old, self.new)
        (self.new / "index.html").write_text("second")
        (self.new / "source.env").write_text("second coordinates")
        (self.new / "gone").unlink()
        (self.new / "new").write_text("added")
        release.prepare(self.old, self.base, base_tag, 1)
        self.checkpoint = release.load_manifest(self.base / release.MANIFEST, base_tag)
        with tarfile.open(self.base / release.ARCHIVE, "w:gz") as tar:
            tar.add(self.old, arcname=".")
        release.prepare(self.new, self.bundle, tag, 2, self.checkpoint)
        self.manifest = release.load_manifest(self.bundle / release.MANIFEST, tag)
        members = (self.bundle / "members.nul").read_bytes().split(b"\0")[:-1]
        self.assertEqual(members, [b"./index.html", b"./new"])
        with tarfile.open(self.bundle / release.ARCHIVE, "w:gz") as tar:
            for entry in members:
                tar.add(self.new / entry.decode(), arcname=entry.decode())
        self.original = release.inventory(self.old)

    def complete(self):
        release.complete(self.manifest, self.bundle / release.ARCHIVE, self.new / "source.env",
                         self.old, self.stage, self.root, "fixture/l0g", "gh")

    def test_exact_target_and_immutable_previous(self):
        with patch.object(release, "download", side_effect=AssertionError("unexpected download")):
            self.complete()
        self.assertEqual(release.inventory(self.stage), release.inventory(self.new))
        self.assertEqual(release.inventory(self.old), self.original)

    def test_skipped_release_recovers_with_one_verified_checkpoint(self):
        (self.old / "keep").write_text("incorrect" * 1000)
        with patch.object(release, "download", side_effect=lambda r,t,n,d,m: self.base / n) as fetch:
            with patch.object(release, "verify") as verify:
                self.complete()
                verify.assert_called_once_with(self.base / release.ARCHIVE, self.base / release.BUNDLE,
                                               "fixture/l0g", base_tag, "gh")
        self.assertEqual(fetch.call_count, 2)
        self.assertEqual(release.inventory(self.stage), release.inventory(self.new))
        self.assertEqual((self.old / "keep").read_text(), "incorrect" * 1000)

    def test_bad_checkpoint_is_refused_before_reuse(self):
        (self.old / "keep").unlink()
        with patch.object(release, "download", return_value=self.base / release.ARCHIVE):
            with patch.object(release, "verify", side_effect=ValueError("invalid signature")):
                with self.assertRaisesRegex(ValueError, "signature"):
                    self.complete()
        self.assertFalse((self.stage / "keep").exists())

    def test_changed_payload_refused(self):
        (self.new / "index.html").write_text("broken")
        with tarfile.open(self.bundle / release.ARCHIVE, "w:gz") as tar:
            tar.add(self.new / "index.html", arcname="./index.html")
        with self.assertRaisesRegex(ValueError, "digest"):
            self.complete()
        self.assertEqual(release.inventory(self.old), self.original)

    def test_non_regular_entry_is_refused(self):
        with tarfile.open(self.bundle / release.ARCHIVE, "w:gz") as tar:
            entry = tarfile.TarInfo("./index.html")
            entry.type = tarfile.SYMTYPE
            entry.linkname = "keep"
            tar.addfile(entry)
        with self.assertRaisesRegex(ValueError, "entry"):
            self.complete()

    def test_expired_checkpoint_rotates(self):
        target = self.root / "rotated"
        target.mkdir()
        release.prepare(self.new, target, tag, 1 + 7 * 86400, self.checkpoint)
        self.assertEqual(release.load_manifest(target / release.MANIFEST, tag)["checkpoint"], tag)
        self.assertFalse((target / "members.nul").exists())

    def test_unavailable_remote_checkpoint_creates_a_complete_release(self):
        target = self.root / "replacement"
        target.mkdir()
        pointer = self.root / "checkpoint.tag"
        pointer.write_text(base_tag)
        with patch.object(release, "checkpoint_inventory", side_effect=ValueError("not verified")):
            release.main(["prepare", self.new, target, tag, "2", pointer, self.root, "fixture/l0g"])
        self.assertEqual(release.load_manifest(target / release.MANIFEST, tag)["checkpoint"], tag)
        self.assertFalse((target / "members.nul").exists())

    def test_bad_inventory_and_wrong_target_refused(self):
        with self.assertRaisesRegex(ValueError, "coordinates"):
            release.load_manifest(self.bundle / release.MANIFEST, base_tag)
        self.manifest["files"]["../unlisted"] = [0, "0" * 64]
        bad = self.root / "bad.gz"
        bad.write_bytes(gzip.compress(json.dumps(self.manifest).encode()))
        with self.assertRaisesRegex(ValueError, "inventory"):
            release.load_manifest(bad, tag)


class Queue(unittest.TestCase):
    def test_confirm_newer_qualifying_run(self):
        head = "b" * 40
        env = {"GITHUB_SHA": "a" * 40, "GITHUB_RUN_ID": "2"}
        run = dict(head_branch="main", event="push", head_repository={"full_name": watcher.REPO},
                   id=3, head_sha=head, status="queued")
        self.assertTrue(watcher.newer_run([run], env, head))
        for changes in [dict(event="pull_request"), dict(head_branch="elsewhere"),
                        dict(id=1), dict(head_sha="c" * 40), dict(head_repository=None),
                        dict(status="completed", conclusion="cancelled")]:
            self.assertFalse(watcher.newer_run([{**run, **changes}], env, head))

    def test_interrupted_tree_never_finishes_publication(self):
        with tempfile.TemporaryDirectory() as tmp:
            marker = Path(tmp) / "finished"
            ready = Path(tmp) / "started"
            code = 'touch "$1"; (sleep .4; touch "$2") & wait'
            result = watcher.watch(["bash", "-c", code, "_", str(ready), str(marker)],
                                   os.environ.copy(), ready.exists, interval=.03)
            self.assertEqual(result, 1)
            time.sleep(.5)
            self.assertFalse(marker.exists())

    def test_natural_exit_propagates(self):
        self.assertEqual(watcher.watch([sys.executable, "-c", "raise SystemExit(7)"],
                                       os.environ.copy(), lambda: False, interval=.02), 7)


if __name__ == "__main__":
    unittest.main()

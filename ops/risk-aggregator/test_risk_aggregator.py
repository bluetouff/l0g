#!/usr/bin/env python3

from __future__ import annotations

import importlib.util
import io
import json
import pathlib
import tempfile
import unittest
from types import SimpleNamespace
from unittest.mock import patch


ROOT = pathlib.Path(__file__).parent
SPEC = importlib.util.spec_from_file_location("l0g_risk", ROOT / "l0g-risk.py")
RISK = importlib.util.module_from_spec(SPEC)
assert SPEC.loader
SPEC.loader.exec_module(RISK)

API_SPEC = importlib.util.spec_from_file_location("risk_api_build", ROOT / "api-build.py")
API_BUILD = importlib.util.module_from_spec(API_SPEC)
assert API_SPEC.loader
API_SPEC.loader.exec_module(API_BUILD)


def item(key, value, source_updated="2026-07-18T08:00:00Z"):
    return RISK.quality_fields(
        {"key": key, "value": value, "scale": 100, "level": "Modéré", "tone": "moderate"},
        key,
        "2026-07-18T09:00:00Z",
        source_updated,
        f"https://{key}.example/snapshot.json",
    )


class AggregatorContractTest(unittest.TestCase):
    def test_debt_calendar_policy_preserves_cached_and_delayed_qualification(self):
        for status in ("cached", "official-delayed"):
            snapshot = self.debt_v2()
            snapshot["quality"] = {"status": status, "policy_version": "4", "cached_signals": ["GFDEGDQ188S"]}
            with patch.object(RISK, "fetch_json", return_value=snapshot):
                current = RISK.idx_debt({"url": "https://debt.l0g.fr/latest.json"}, "2026-10-08T10:05:00Z")
            self.assertEqual(current["value"], 54)
            self.assertEqual(current["freshnessPolicyVersion"], "4")
            self.assertEqual(current["qualityStatus"], "degraded" if status == "cached" else "official-delayed")
            self.assertEqual(current.get("cacheUsed", False), status == "cached")

    def test_debt_validated_cache_remains_visible_without_becoming_nominal(self):
        snapshot = self.debt_v2()
        snapshot["quality"] = {"status": "cached", "policy_version": "3", "cached_signals": ["TEST"]}
        with patch.object(RISK, "fetch_json", return_value=snapshot):
            current = RISK.idx_debt({"url": "https://debt.l0g.fr/latest.json"}, "2026-10-08T10:05:00Z")
        self.assertEqual(current["value"], 54)
        self.assertEqual(current["qualityStatus"], "degraded")
        self.assertEqual(current["sourceStatus"], "ok")
        self.assertTrue(current["cacheUsed"])
        self.assertTrue(current["fallbackUsed"])
        self.assertEqual(current["fallbackLayer"], "producer")
        self.assertEqual(current["validUntil"], snapshot["valid_until"])
        for change in ({"valid_until": "2026-10-08T10:05:00Z"},
                       {"quality": {"status": "cached", "policy_version": "3"}},
                       {"quality": {"status": "cached", "policy_version": "3", "cached_signals": "TEST"}},
                       {"score": {"current_stress": None, "overall": 54}}):
            with self.subTest(change=change), patch.object(RISK, "fetch_json", return_value={**snapshot, **change}):
                with self.assertRaises(ValueError):
                    RISK.idx_debt({"url": "https://debt.l0g.fr/latest.json"}, "2026-10-08T10:05:00Z")

    def test_debt_confirmed_delayed_publication_is_visible_not_a_fake_nominal_or_outage(self):
        snapshot = self.debt_v2()
        snapshot["quality"] = {"status": "official-delayed", "policy_version": "2"}
        with patch.object(RISK, "fetch_json", return_value=snapshot):
            current = RISK.idx_debt({"url": "https://debt.l0g.fr/latest.json"}, "2026-10-08T10:05:00Z")
        self.assertEqual(current["value"], 54)
        self.assertEqual(current["qualityStatus"], "official-delayed")
        self.assertEqual(current["freshnessPolicyVersion"], "2")
        self.assertEqual(current["sourceStatus"], "ok")
        self.assertFalse(current["fallbackUsed"])
        self.assertTrue(current["warnings"])
        snapshot["valid_until"] = "2026-10-08T10:05:00Z"
        with patch.object(RISK, "fetch_json", return_value=snapshot), self.assertRaises(ValueError):
            RISK.idx_debt({"url": "https://debt.l0g.fr/latest.json"}, "2026-10-08T10:05:00Z")

    def test_debt_v2_carries_method_and_snapshot_revision(self):
        snapshot = self.debt_v2()
        with patch.object(RISK, "fetch_json", return_value=snapshot):
            current = RISK.idx_debt({"url": "https://debt.l0g.fr/latest.json"}, "2026-10-08T10:05:00Z")
        self.assertEqual(current["value"], 54)
        self.assertEqual(current["methodologyVersion"], "2.0")
        self.assertEqual(current["producerRevision"], "a" * 40)
        self.assertEqual(current["validUntil"], snapshot["valid_until"])
        fallback = RISK.fallback_item(current, "debt", "2026-10-08T11:00:00Z", "unavailable")
        self.assertEqual(fallback["methodologyVersion"], "2.0")
        self.assertEqual(fallback["producerRevision"], current["producerRevision"])

    @staticmethod
    def debt_v2():
        return {
            "schema_version": "1.2", "source_sha": "a" * 40,
            "methodology": {"id": "us-debt-institutional", "version": "2.0"},
            "generated_at": "2026-10-08T10:00:00Z", "valid_until": "2026-10-08T10:30:00Z",
            "score": {"current_stress": 54.1, "coverage": 1, "expected_signals": 31, "eligible_signals": 31},
            "sources": [{"source": "Treasury", "latest_date": "2026-10-07"}],
        }

    def test_debt_rejects_invalid_current_score_even_with_overall(self):
        for score in (None, True, float("nan"), float("inf"), -1, 101):
            snapshot = self.debt_v2()
            snapshot["score"].update(current_stress=score, overall=50)
            with self.subTest(score=score), patch.object(RISK, "fetch_json", return_value=snapshot):
                with self.assertRaises(ValueError):
                    RISK.idx_debt({"url": "https://debt.l0g.fr/latest.json"}, "2026-10-08T10:05:00Z")

    def test_debt_rejects_expired_future_unknown_or_incomplete_publication(self):
        cases = [
            ("valid_until", "2026-10-08T10:05:00Z"),
            ("generated_at", "2026-10-08T10:07:00Z"),
            ("valid_until", "invalid"),
            ("valid_until", "2026-10-09T10:30:00Z"),
            ("methodology", {"id": "us-debt-institutional", "version": "3.0"}),
            ("score", {"current_stress": 54.1, "coverage": 0.99, "expected_signals": 31, "eligible_signals": 30}),
        ]
        for field, value in cases:
            snapshot = self.debt_v2()
            snapshot[field] = value
            with self.subTest(field=field, value=value), patch.object(RISK, "fetch_json", return_value=snapshot):
                with self.assertRaises(ValueError):
                    RISK.idx_debt({"url": "https://debt.l0g.fr/latest.json"}, "2026-10-08T10:05:00Z")

    def test_debt_publication_during_the_request_is_not_a_false_outage(self):
        snapshot = self.debt_v2()
        snapshot["generated_at"] = "2026-10-08T10:05:05Z"
        with patch.object(RISK, "fetch_json", return_value=snapshot):
            current = RISK.idx_debt({"url": "https://debt.l0g.fr/latest.json"}, "2026-10-08T10:05:00Z")
        self.assertEqual(current["sourceStatus"], "ok")

    def test_public_api_carries_health_contracts_instead_of_presence_only(self):
        risk = {
            "generated": "2026-08-26T18:00:00Z",
            "status": "ok",
            "summary": {"expected": 5, "present": 5},
            "indices": [
                {
                    "key": "us",
                    "value": 30,
                    "observedAt": "2026-08-25T00:00:00Z",
                    "sourceStatus": "ok",
                }
            ],
        }
        confluence = {
            "generated": "2026-08-26T18:00:00Z",
            "updated": "2026-08-26T18:00:00Z",
            "retrievedAt": "2026-08-26T18:00:00Z",
            "lastAttemptAt": "2026-08-26T18:00:00Z",
            "lastSuccessAt": "2026-08-26T18:00:00Z",
            "sourceStatus": "ok",
            "qualityStatus": "limited",
            "fallbackUsed": False,
            "fallbackReason": None,
            "staleAfter": "PT26H",
            "ageSeconds": 0,
            "timelinessStatus": "fresh",
            "provenanceStatus": "partial",
            "freshness": {"edgarRefreshVerified": False},
            "items": [{"ticker": "TEST", "score": 70, "quadrant": "conviction"}],
            "note": "récupération l0g distincte de la publication EDGAR",
        }
        payload = API_BUILD.build_api_json(risk, confluence)
        self.assertEqual(payload["staleAfter"], "PT30M")
        self.assertEqual(payload["indices"]["us"]["observedAt"], "2026-08-25T00:00:00Z")
        self.assertEqual(payload["confluence"]["provenanceStatus"], "partial")
        self.assertFalse(payload["confluence"]["freshness"]["edgarRefreshVerified"])

    def test_us_normalization_keeps_methodology_anchors(self):
        self.assertEqual(RISK._us_zscore_to_100(0.0), 30)
        self.assertEqual(RISK._us_zscore_to_100(0.04), 31)
        self.assertEqual(RISK._us_zscore_to_100(1.5), 55)
        self.assertEqual(RISK._us_zscore_to_100(2.5), 75)

    def test_us_index_exposes_native_zscore_before_normalization(self):
        result = SimpleNamespace(
            returncode=0,
            stdout='{"score": 0.04, "oldest": "2026-04-01", "newest": "2026-08-01"}\n',
            stderr="",
        )
        with (
            patch.object(RISK, "US_VENV", "/usr/bin/python3"),
            patch.object(RISK, "US_PARQUET", "/srv/fixture/snapshot.parquet"),
            patch.object(RISK.subprocess, "run", return_value=result),
            patch.object(RISK.os.path, "getmtime", return_value=1_785_728_197),
        ):
            current = RISK.idx_us(
                {"key": "us", "url": "file:///snapshot.parquet"},
                "2026-08-03T08:00:00Z",
            )
        self.assertIsNone(current["sourceSnapshotUrl"])
        self.assertEqual(current["rawValue"], 0.04)
        self.assertEqual(current["value"], 31)
        self.assertEqual(current["sourceStatus"], "ok")
        self.assertEqual(current["observedAt"], "2026-08-01T00:00:00Z")
        self.assertEqual(current["observationWindow"]["oldest"], "2026-04-01T00:00:00Z")
        self.assertEqual(current["observationTimePrecision"], "date")

    def test_us_delayed_publication_expires_at_its_earliest_confirmation_deadline(self):
        result = SimpleNamespace(
            returncode=0,
            stdout=json.dumps({
                "score": 0.04, "oldest": "2026-04-01", "newest": "2026-11-27",
                "fredDelayDeadlines": ["2026-12-01T08:00:00Z", "2026-12-01T06:00:00Z"],
            }),
            stderr="",
        )
        with (
            patch.object(RISK, "US_VENV", "/usr/bin/python3"),
            patch.object(RISK, "US_PARQUET", "/srv/fixture/snapshot.parquet"),
            patch.object(RISK.subprocess, "run", return_value=result),
            patch.object(RISK.os.path, "getmtime", return_value=1796061600),
        ):
            for attempt, expected in (("2026-12-01T05:59:59Z", "fresh"), ("2026-12-01T06:00:00Z", "stale")):
                item = RISK.idx_us({"key": "us", "url": "file:///snapshot.parquet"}, attempt)
                self.assertEqual(item["timelinessStatus"], expected)
                self.assertEqual(item["qualityStatus"], "official-delayed")
                self.assertEqual(item["validUntil"], "2026-12-01T06:00:00Z")
                self.assertEqual(item["value"], 31)

    def test_euro_revision_matches_the_public_snapshot(self):
        revision = "f" * 40
        snapshot = {
            "generated_at": "2026-08-03T05:55:26Z",
            "source_sha": revision,
            "global_score": 41.4,
            "regime": {"label": "Expansion", "color": "#00a878"},
            "families": [
                {"key": "stress", "indicators": [{"code": "CISS", "as_of": "2026-08-01"}]}
            ],
        }
        with (
            patch.object(RISK, "fetch_json", return_value=snapshot),
            patch.dict(RISK.os.environ, {"L0G_EU_REVISION": revision}),
        ):
            current = RISK.idx_euro(
                {"key": "eu", "url": "https://euro.example/snapshot.json"},
                "2026-08-03T08:00:00Z",
            )
        self.assertEqual(current["sourceRevision"], revision)
        self.assertEqual(current["producerRevision"], revision)
        self.assertEqual(current["observedAt"], "2026-08-01T00:00:00Z")

    def test_euro_revision_drift_fails_closed(self):
        snapshot = {
            "generated_at": "2026-08-03T05:55:26Z",
            "source_sha": "e" * 40,
            "global_score": 41.4,
            "regime": {"label": "Expansion", "color": "#00a878"},
        }
        with (
            patch.object(RISK, "fetch_json", return_value=snapshot),
            patch.dict(RISK.os.environ, {"L0G_EU_REVISION": "f" * 40}),
        ):
            with self.assertRaisesRegex(ValueError, "différente du manifeste"):
                RISK.idx_euro(
                    {"key": "eu", "url": "https://euro.example/snapshot.json"},
                    "2026-08-03T08:00:00Z",
                )

    def yen_fixture(self):
        data = {
            "generated": "2026-08-02T16:15:24Z",
            "cot": [{"d": "2026-07-28", "net": -100, "oi": 200}],
            "tff": [{"d": "2026-07-28", "net": -50, "oi": 200}],
            "data_as_of": {"cot": "2026-07-28", "tff": "2026-07-28", "fx": "2026-07-31"},
            "rates": {"fed": 3.625, "boj": 1.0},
            "fx": [
                {"d": "2026-06-30", "v": 162.4},
                {"d": "2026-07-31", "v": 160.2},
            ],
        }
        status = {
            "checked_at": "2026-08-03T08:03:22Z",
            "status": "ok",
            "sources": {
                "cot": {"status": "fresh"},
                "tff": {"status": "fresh"},
                "fed": {"status": "fresh"},
                "fx": {"status": "fresh"},
                "boj": {"status": "verified-config"},
            },
        }
        source = {
            "key": "yen", "type": "yct",
            "url": "https://yct.example/data.json",
            "status_url": "https://yct.example/status.json",
        }
        status["last_successful_publication_at"] = data["generated"]
        for key, day in data["data_as_of"].items():
            status["sources"][key]["data_as_of"] = day
        return source, data, status

    def test_yen_freshness_uses_verified_check_without_republishing_unchanged_data(self):
        source, data, status = self.yen_fixture()
        with patch.object(RISK, "fetch_json", side_effect=[data, status]):
            current = RISK.idx_yct(source, "2026-08-03T08:30:00Z")

        self.assertEqual(current["sourceUpdatedAt"], "2026-08-02T16:15:24Z")
        self.assertEqual(current["sourceCheckedAt"], "2026-08-03T08:03:22Z")
        self.assertEqual(current["ageSeconds"], 1598)
        self.assertEqual(current["timelinessStatus"], "fresh")

    def test_yen_delay_retains_one_verified_reading_without_renewing_its_deadline(self):
        source, data, status = self.yen_fixture()

        def collect(previous, when, response):
            with patch.object(RISK, "fetch_json", side_effect=[data, response]):
                aggregate = RISK.collect_indices({"yen": previous}, [source], attempt_at=when)
            return API_BUILD.build_api_json(aggregate, {})["indices"]["yen"]

        good = collect(None, "2026-08-03T08:30:00Z", status)
        delay = {**status, "status": "degraded", "error_code": "required-source-failed",
                 "sources": {**status["sources"], "fx": {"status": "failed", "error_code": "fx-stale"}}}
        held = collect(good, "2026-08-03T10:00:00Z", delay)
        self.assertIn("BCE", held["fallbackReason"])
        self.assertTrue(held["fallbackUsed"])
        self.assertFalse(held["backtestUsable"])
        self.assertEqual(held["qualityStatus"], "degraded")
        for key in ("sourcePublishedAt", "sourceCheckedAt", "observedAt", "lastSuccessAt", "value"):
            self.assertEqual(held[key], good[key])
        self.assertEqual(held["validUntil"], "2026-08-03T20:03:22Z")
        again = collect(held, "2026-08-03T19:00:00Z", TimeoutError())
        self.assertEqual(again["validUntil"], held["validUntil"])
        self.assertEqual(again["timelinessStatus"], "fresh")
        expired = collect(again, "2026-08-03T20:03:23Z", delay)
        self.assertEqual(expired["timelinessStatus"], "stale")
        recovered = collect(expired, "2026-08-03T20:15:00Z", {**status, "checked_at": "2026-08-03T20:14:00Z"})
        self.assertFalse(recovered["fallbackUsed"])
        self.assertNotIn("validUntil", recovered)
        self.assertEqual(recovered["qualityStatus"], "nominal")
        for invalid in (
            {**delay, "sources": {**delay["sources"], "boj": {"status": "failed"}}},
            {**delay, "error_code": "historical-revision"},
            {**status, "last_successful_publication_at": "2026-08-01T10:00:00Z"},
            {**status, "sources": {**status["sources"], "fx": {"status": "fresh", "data_as_of": "2026-07-30"}}},
        ):
            blocked = collect(held, "2026-08-03T11:00:00Z", invalid)
            self.assertNotIn("validUntil", blocked)
            self.assertNotIn("validUntil", collect(blocked, "2026-08-03T11:15:00Z", delay))
        with patch.object(RISK, "fetch_json", side_effect=[data, delay]):
            self.assertFalse(RISK.collect_indices({}, [source], attempt_at="2026-08-03T10:00:00Z")["indices"])

    def test_yen_does_not_replace_missing_inputs_with_zero_risk(self):
        source, data, status = self.yen_fixture()
        for change in ({"rates": {"fed": 4}}, {"rates": {"fed": 4, "boj": float("nan")}},
                       {"fx": data["fx"][-1:]}, {"tff": [{"d": "2026-07-21"}]}):
            with patch.object(RISK, "fetch_json", side_effect=[{**data, **change}, status]):
                with self.assertRaises(ValueError):
                    RISK.idx_yct(source, "2026-08-03T08:30:00Z")

    def test_producer_timestamp_keeps_subsecond_precision_across_utc_conversion(self):
        for field in ("generated", "generated_at", "generatedAt"):
            with self.subTest(field=field):
                value = RISK.source_date({field: "2026-12-16T22:41:11.697+01:00"})
                self.assertEqual(value, "2026-12-16T21:41:11.697000Z")
                self.assertEqual(RISK.parse_iso(value).microsecond, 697000)
        self.assertEqual(RISK.iso_z("2026-12-16T21:41:11.123456Z"), "2026-12-16T21:41:11.123456Z")
        self.assertEqual(RISK.iso_z("2026-12-16T21:41:11.000Z"), "2026-12-16T21:41:11Z")
        self.assertIsNone(RISK.iso_z("2026-12-16T21:41:11.697"))

    def test_naive_timestamp_is_rejected(self):
        self.assertIsNone(RISK.iso_z("2026-07-21 07:53"))

    def test_explicit_offset_is_normalized_to_utc(self):
        self.assertEqual(RISK.iso_z("2026-07-21T07:53:00+02:00"), "2026-07-21T05:53:00Z")

    def test_failure_keeps_value_but_exposes_fallback(self):
        previous = {"us": item("us", 42)}

        def broken(_source, _attempt):
            raise RuntimeError("HTTP 503 token=secret")

        payload = RISK.collect_indices(
            previous,
            sources=[{"key": "us", "type": "broken", "url": "https://us.example"}],
            builders={"broken": broken},
            attempt_at="2026-07-18T10:00:00Z",
        )
        current = payload["indices"][0]
        self.assertEqual(current["value"], 42)
        self.assertEqual(current["sourceStatus"], "fallback")
        self.assertTrue(current["fallbackUsed"])
        self.assertEqual(current["lastSuccessAt"], "2026-07-18T09:00:00Z")
        self.assertEqual(current["lastAttemptAt"], "2026-07-18T10:00:00Z")
        self.assertNotIn("secret", current["fallbackReason"])
        self.assertEqual(payload["status"], "degraded")

    def test_public_diagnostics_drop_internal_locations_and_retain_safe_metadata(self):
        source = {"key": "us", "type": "fixture"}
        public_url = "https://us.l0g.fr/snapshot.json"
        old = {
            **item("us", 42),
            "sourceSnapshotUrl": "file:///srv/fixture/snapshot.parquet",
            "warnings": ["Lecture de /srv/fixture/report", "Donnée officielle différée"],
        }
        attempt = "2026-07-18T10:00:00Z"
        payload = RISK.collect_indices({}, [source], {"fixture": lambda *_: {
            **old, "sourceSnapshotUrl": public_url,
            "fallbackReason": "Source indisponible sur http://cache.internal/report",
        }}, attempt)
        current = payload["indices"][0]
        self.assertEqual(current["sourceSnapshotUrl"], public_url)
        self.assertEqual(current["fallbackReason"], "Détail technique retiré de la publication.")
        self.assertIn("Donnée officielle différée", current["warnings"])
        self.assertNotIn("/srv/fixture", json.dumps(current))

        def broken(*_):
            raise FileNotFoundError("Lecture de /srv/fixture/snapshot.parquet")

        payload = RISK.collect_indices({"us": old}, [source], {"fixture": broken}, attempt)
        current = payload["indices"][0]
        self.assertIsNone(current["sourceSnapshotUrl"])
        self.assertEqual(current["value"], 42)
        self.assertIn("Donnée officielle différée", current["warnings"])
        self.assertNotIn("/srv/fixture", json.dumps(current))

    def test_missing_source_is_counted_without_fabricated_value(self):
        def broken(_source, _attempt):
            raise RuntimeError("timeout")

        payload = RISK.collect_indices(
            {},
            sources=[{"key": "debt", "type": "broken", "url": "https://debt.example"}],
            builders={"broken": broken},
            attempt_at="2026-07-18T10:00:00Z",
        )
        self.assertEqual(payload["indices"], [])
        self.assertEqual(payload["status"], "failed")
        self.assertEqual(payload["summary"]["missing"][0]["key"], "debt")

    def test_history_archives_five_signals_and_provenance(self):
        history_spec = importlib.util.spec_from_file_location("risk_history", ROOT / "risk_history.py")
        history = importlib.util.module_from_spec(history_spec)
        assert history_spec.loader
        history_spec.loader.exec_module(history)
        payload = {
            "generated": "2026-07-18T10:00:00Z",
            "status": "degraded",
            "indices": [item("us", 42), item("eu", 41), item("yen", 39), item("energie", 43), item("debt", 54)],
        }
        for current in payload["indices"]:
            current["observedAt"] = "2026-07-17T00:00:00Z"
            current["producerRevision"] = f"{current['key']}-revision"
            current["producerRevisionStatus"] = "reported"
            current["sourceRevision"] = f"{current['key']}-source-revision"
        payload["indices"][-1].update(methodologyId="us-debt-institutional", methodologyVersion="2.0")
        with tempfile.TemporaryDirectory() as directory:
            self.assertTrue(history.append_snapshot(directory, payload))
            self.assertFalse(history.append_snapshot(directory, payload))
            row = json.loads((pathlib.Path(directory) / "history.ndjson").read_text().strip())
            self.assertEqual(row["debt"], 54)
            self.assertEqual(row["energie_source_status"], "ok")
            self.assertIn("debt_source_updated_at", row)
            self.assertEqual(row["us_observed_at"], "2026-07-17T00:00:00Z")
            self.assertEqual(row["us_producer_repository"], "https://github.com/bluetouff/macro_dashboard")
            self.assertEqual(row["us_producer_revision"], "us-revision")
            self.assertEqual(row["us_producer_revision_status"], "reported")
            self.assertEqual(row["us_source_revision"], "us-source-revision")
            manifest = json.loads((pathlib.Path(directory) / "index.json").read_text())
            self.assertEqual(manifest["schema"], "5")
            self.assertEqual(row["debt_methodology_id"], "us-debt-institutional")
            self.assertEqual(row["debt_methodology_version"], "2.0")
            self.assertIn("us_observed_at", manifest["columns"])
            self.assertIn("us_producer_revision", manifest["columns"])

            original = (pathlib.Path(directory) / "history.ndjson").read_bytes()
            self.assertNotIn("energie_components", row)
            payload["generated"] = "2026-07-18T10:30:00Z"
            payload["indices"][3]["componentSources"] = {"energy": {
                "brent": {"status": "cached-current", "date": "2026-07-13", "fallbackUsed": True,
                          "checkStatus": "divergent", "recentDate": "2026-07-17",
                          "historyDate": "2026-07-13", "error": "internal diagnostic"},
                "wti": {"status": "official-delayed", "date": "2026-07-13"},
                "henry_hub": {"status": "stale", "date": "internal diagnostic"},
                "other": {"status": "nominal", "error": "internal diagnostic"},
            }}
            self.assertTrue(history.append_snapshot(directory, payload))
            updated = (pathlib.Path(directory) / "history.ndjson").read_bytes()
            self.assertTrue(updated.startswith(original))
            self.assertNotIn(b"internal diagnostic", updated)
            components = json.loads(updated.splitlines()[-1])["energie_components"]
            self.assertEqual(components["brent"]["checkStatus"], "divergent")
            self.assertEqual(components["brent"]["recentDate"], "2026-07-17")
            self.assertTrue(components["brent"]["fallbackUsed"])
            self.assertEqual(components["wti"]["status"], "official-delayed")
            self.assertNotIn("other", components)

    def test_energy_eia_daily_delay_is_distinct_from_a_fallback(self):
        original_fetch = RISK.fetch_json
        RISK.fetch_json = lambda _url: {
            "generated": "2026-07-18T10:00:00Z",
            "composite": {"score": 42.1, "regime": "normal"},
            "series": {
                "brent": {"date": "2026-07-13", "tip_source": "eia", "quality_status": "official-delayed", "source_warning": "Brent EIA différé"},
                "wti": {"date": "2026-07-13", "tip_source": "eia", "quality_status": "official-delayed"},
            },
            "notes": ["Brent EIA différé"],
        }
        try:
            current = RISK.idx_energie(
                {"key": "energie", "url": "https://energie.example/snapshot.json"},
                "2026-07-18T10:05:00Z",
            )
        finally:
            RISK.fetch_json = original_fetch
        self.assertEqual(current["qualityStatus"], "official-delayed")
        self.assertFalse(current["fallbackUsed"])
        self.assertIsNone(current["fallbackLayer"])
        self.assertIsNone(current["fallbackReason"])
        self.assertEqual(current["componentDates"]["brent"], "2026-07-13")
        self.assertEqual(current["observedAt"], "2026-07-13T00:00:00Z")
        self.assertIn("publication officielle différée", current["warnings"][0])

    def test_energy_official_delay_never_masks_component_failures(self):
        for broken in (
            {"brent": {"stale": True}},
            {"brent_wti_spread": {"quality_status": "stale"}},
            {"henry_hub": {"quality_status": "cached-current", "source_warning": "EIA timeout"}},
            {"elec_fr": {"stale": True}},
            {"brent": None},
        ):
            with self.subTest(broken=broken):
                series = {
                    "brent": {"date": "2026-07-13", "tip_source": "eia", "quality_status": "official-delayed"},
                    "wti": {"date": "2026-07-13", "tip_source": "eia", "quality_status": "official-delayed"},
                }
                for name, fields in broken.items():
                    if fields is None:
                        series.pop(name)
                    else:
                        series[name] = {**series.get(name, {}), **fields}
                with patch.object(RISK, "fetch_json", return_value={
                    "generated": "2026-07-18T10:00:00Z",
                    "composite": {"score": 42.1}, "series": series,
                }):
                    current = RISK.idx_energie({"url": "https://energie.example/snapshot.json"}, "2026-07-18T10:05:00Z")
                self.assertEqual(current["sourceStatus"], "ok")
                self.assertEqual(current["qualityStatus"], "degraded")
                cached = "henry_hub" in broken
                self.assertEqual(current["fallbackLayer"], "producer" if cached else None)
                self.assertEqual(current["fallbackUsed"], cached)
                self.assertIn(next(iter(broken)), current["warnings"][0])
                self.assertTrue(any("différée" in warning for warning in current["warnings"]))

    def test_energy_nominal_oil_is_not_reported_as_delayed(self):
        payload = {
            "generated": "2026-07-18T10:00:00Z", "composite": {"score": 42.1},
            "series": {name: {"date": "2026-07-17", "tip_source": "eia", "quality_status": "nominal"}
                       for name in ("brent", "wti")},
        }
        with patch.object(RISK, "fetch_json", return_value=payload):
            current = RISK.idx_energie({"url": "https://energie.example/snapshot.json"}, "2026-07-18T10:05:00Z")
        self.assertEqual(current["qualityStatus"], "nominal")
        self.assertFalse(current["fallbackUsed"])
        payload["notes"] = ["CFTC indisponible"]
        with patch.object(RISK, "fetch_json", return_value=payload):
            current = RISK.idx_energie({"url": "https://energie.example/snapshot.json"}, "2026-07-18T10:05:00Z")
        self.assertEqual(current["qualityStatus"], "degraded")
        self.assertFalse(current["fallbackUsed"])
        self.assertTrue(current["warnings"])

    def test_energy_delayed_summary_and_return_to_nominal(self):
        source = {"key": "energie", "type": "energie", "url": "https://energie.example/snapshot.json"}
        data = {
            "generated": "2026-07-18T10:00:00Z",
            "composite": {"score": 42.1},
            "series": {
                "brent": {"date": "2026-07-13", "tip_source": "eia",
                          "quality_status": "official-delayed", "source_refresh_mode": "cache",
                          "source_check_status": "confirmed", "source_history_date": "2026-07-13",
                          "source_recent_date": "2026-07-13"},
                "wti": {"date": "2026-07-17", "tip_source": "eia", "source_check_status": "unavailable"},
            },
        }
        with patch.object(RISK, "fetch_json", return_value=data):
            delayed = RISK.collect_indices({}, [source], attempt_at="2026-07-18T10:05:00Z")
            item = delayed["indices"][0]
            self.assertEqual(delayed["summary"]["delayed"], 1)
            self.assertEqual(delayed["summary"]["fallback"], 0)
            self.assertEqual(delayed["status"], "degraded")
            self.assertEqual(item["componentSources"]["energy"]["brent"]["recentDate"], "2026-07-13")
            self.assertEqual(item["componentSources"]["energy"]["wti"]["checkStatus"], "unavailable")
            data["series"]["brent"] = dict(data["series"]["wti"])
            current = RISK.collect_indices({"energie": item}, [source], attempt_at="2026-07-18T10:25:00Z")
        self.assertEqual(current["status"], "ok")
        self.assertEqual(current["summary"]["delayed"], 0)
        self.assertEqual(current["summary"]["fallback"], 0)

    def test_energy_expired_cache_preserves_fallback_but_cannot_date_the_score(self):
        data = {
            "generated": "2026-07-18T10:00:00Z", "composite": {"score": 42.1},
            "series": {
                "brent": {"date": "2026-07-18", "quality_status": "stale", "fallback_used": True,
                          "source_check_status": "regressed", "source_history_date": "2026-07-11",
                          "source_warning": "internal diagnostic"},
                "wti": {"date": "2026-07-17", "quality_status": "cached-current", "score": 0.0},
                "fossil_share_fr": {"date": "2026-07-18T09:30:00Z", "score": None},
                "co2_fr": {"date": "2026-07-18T09:30:00Z", "score": None},
                "unknown": {"date": "2026-07-18", "source_warning": "internal diagnostic"},
            }, "notes": ["internal diagnostic"],
        }
        with patch.object(RISK, "fetch_json", return_value=data):
            current = RISK.idx_energie({"url": "https://energie.example/snapshot.json"}, "2026-07-18T10:05:00Z")
        self.assertTrue(current["fallbackUsed"])
        self.assertEqual(current["fallbackLayer"], "producer")
        self.assertIn("brent", current["fallbackReason"])
        self.assertNotIn("internal diagnostic", json.dumps(current))
        self.assertEqual(current["observedAt"], "2026-07-17T00:00:00Z")
        self.assertEqual(current["componentDates"], {"wti": "2026-07-17"})
        self.assertEqual(current["componentSources"]["energy"]["brent"]["status"], "stale")

    def test_energy_unavailable_eia_is_not_stale_cache_and_cannot_date_the_score(self):
        data = {
            "generated": "2026-07-18T10:00:00Z", "composite": {"score": 42.1},
            "series": {
                key: {"date": None, "score": None, "stale": True, "quality_status": "unavailable",
                      "fallback_used": False, "source_check_status": "unavailable"}
                for key in ("brent", "wti", "crude_stocks_us", "henry_hub")
            },
        }
        data["series"].update({
            "gas_storage_eu": {"date": "2026-07-16", "score": 42.1},
            "elec_fr": {"date": "2026-07-17"},
            "fossil_share_fr": {"date": "2026-07-18T09:00:00Z", "score": None},
        })
        with patch.object(RISK, "fetch_json", return_value=data):
            current = RISK.idx_energie({"url": "https://energie.example/snapshot.json"}, "2026-07-18T10:05:00Z")
        self.assertEqual(current["componentDates"], {"gas_storage_eu": "2026-07-16"})
        self.assertEqual(current["observedAt"], "2026-07-16T00:00:00Z")
        self.assertEqual(current["qualityStatus"], "degraded")
        self.assertFalse(current["fallbackUsed"])
        for key in ("brent", "wti", "crude_stocks_us", "henry_hub"):
            self.assertEqual(current["componentSources"]["energy"][key]["status"], "unavailable")

    def test_energy_observation_follows_only_published_contributions(self):
        data = {
            "generated": "2026-07-18T10:00:00Z", "composite": {"score": 42.1},
            "series": {
                "brent": {"date": "2026-07-16", "score": 42.1},
                "wti": {"date": "2026-07-17", "score": 18.5},
            },
            "subindices": {"petrole": {"included": ["brent"]}, "gaz": {"included": []}},
        }
        with patch.object(RISK, "fetch_json", return_value=data):
            source = {"url": "https://energie.example/snapshot.json"}
            current = RISK.idx_energie(source, "2026-07-18T10:05:00Z")
            self.assertEqual(current["componentDates"], {"brent": "2026-07-16"})
            data["subindices"]["petrole"]["included"] = []
            with self.assertRaises(ValueError):
                RISK.idx_energie(source, "2026-07-18T10:05:00Z")

    def test_energy_all_excluded_falls_back_to_the_previous_aggregate(self):
        data = {
            "generated": "2026-07-18T10:00:00Z", "composite": {"score": 42.1},
            "series": {key: {"date": "2026-07-07", "stale": True} for key in ("brent", "wti")},
        }
        source = {"key": "energie", "type": "energie", "url": "https://energie.example/snapshot.json"}
        previous = item("energie", 40)
        previous["observedAt"] = "2026-07-06T00:00:00Z"
        with patch.object(RISK, "fetch_json", return_value=data):
            result = RISK.collect_indices({"energie": previous}, [source], attempt_at="2026-07-18T10:05:00Z")
        current = result["indices"][0]
        self.assertEqual(current["sourceStatus"], "fallback")
        self.assertEqual(current["fallbackLayer"], "aggregator")
        self.assertEqual(current["observedAt"], previous["observedAt"])
        self.assertEqual(current["value"], previous["value"])

    def test_large_confluence_keeps_top_15_and_independent_journal(self):
        upstream = {
            "generated_at": "2026-09-16T11:04:00.123456Z",
            "metadata": {"edgar_refresh_verified": True},
            "kpis": {"n_signals": 16},
            "signals": [{"ticker": f"TEST{i}", "score": i} for i in range(16)],
        }
        raw = json.dumps(upstream).encode()
        journal = json.dumps(page()).encode()
        with tempfile.TemporaryDirectory() as directory:
            output = str(pathlib.Path(directory, "confluence.json"))
            for size in (5_000_001, 16_000_000):
                with self.subTest(size=size), patch.object(
                    RISK.urllib.request, "urlopen", side_effect=[io.BytesIO(raw.ljust(size)), io.BytesIO(journal)]
                ):
                    result = RISK.build_confluence({}, NOW, output)
                    self.assertEqual(result["sourceStatus"], "ok")
                    self.assertEqual([item["score"] for item in result["items"]], list(range(15, 0, -1)))
                    self.assertEqual(result["freshness"]["upstreamGeneratedAt"], upstream["generated_at"])
                    self.assertEqual(result["filingEvents"]["status"], "ok")
                    self.assertEqual(API_BUILD.build_api_json({}, result)["confluence"]["count"], 15)

    def test_confluence_size_exception_never_applies_to_the_journal_or_other_sources(self):
        with patch.object(RISK.urllib.request, "urlopen", return_value=io.BytesIO(b"{}".ljust(5_000_001))):
            with self.assertRaisesRegex(ValueError, "volumineuse"):
                RISK.fetch_json("https://example.test/other")
        scores = b'{"signals":[{"ticker":"TEST","score":1}]}'
        journal = json.dumps(page()).encode().ljust(5_000_001)
        with tempfile.TemporaryDirectory() as directory, patch.object(
            RISK.urllib.request, "urlopen", side_effect=[io.BytesIO(scores), io.BytesIO(journal)]
        ):
            result = RISK.build_confluence({}, NOW, str(pathlib.Path(directory, "confluence.json")))
        self.assertEqual(result["sourceStatus"], "ok")
        self.assertEqual(result["filingEvents"]["status"], "unavailable")

    def test_reject_oversized_or_incomplete_scores_without_losing_journal(self):
        scores = b'{"kpis":{"n_signals":1},"signals":[{"ticker":"TEST","score":1}]}'
        previous = {"lastSuccessAt": NOW, "items": [{"ticker": "OLD"}]}
        cases = (scores.ljust(16_000_001), scores[:-1], scores.replace(b'"n_signals":1', b'"n_signals":2'))
        with tempfile.TemporaryDirectory() as directory:
            output = str(pathlib.Path(directory, "confluence.json"))
            for raw in cases:
                with self.subTest(size=len(raw)), patch.object(
                    RISK.urllib.request, "urlopen", side_effect=[io.BytesIO(raw), io.BytesIO(json.dumps(page()).encode())]
                ):
                    result = RISK.build_confluence(previous, LATER, output)
                    self.assertEqual(result["sourceStatus"], "fallback")
                    self.assertEqual(result["lastSuccessAt"], NOW)
                    self.assertEqual(result["items"], [])
                    self.assertEqual(result["filingEvents"]["status"], "ok")
                    self.assertEqual(result["filingEvents"]["cursor"], 1)

    def test_confluence_contract_distinguishes_retrieval_from_edgar_freshness(self):
        upstream = {
            "metadata": {
                "served_from_cache": True,
                "cache_institutional_enrichment": {"report_date": "2026-06-30"},
            },
            "signals": [
                {
                    "ticker": "TEST",
                    "score": 71.2,
                    "quadrant": "conviction",
                    "institutional": {"funds_accumulating": 4},
                    "insider": {"buyers": []},
                }
            ],
        }
        with tempfile.TemporaryDirectory() as directory:
            output = pathlib.Path(directory) / "confluence.json"
            with patch.object(RISK, "fetch_json", return_value=upstream):
                payload = RISK.build_confluence(
                    {}, attempt_at="2026-08-26T18:00:00Z", output=str(output)
                )
            self.assertEqual(payload["version"], "2")
            self.assertEqual(payload["retrievedAt"], "2026-08-26T18:00:00Z")
            self.assertEqual(payload["freshness"]["institutionalReportDate"], "2026-06-30")
            self.assertFalse(payload["freshness"]["edgarRefreshVerified"])
            self.assertEqual(payload["provenanceStatus"], "partial")
            self.assertEqual(json.loads(output.read_text())["items"][0]["ticker"], "TEST")

    def test_institutional_period_comes_from_the_13f_scope_not_the_retrieval_date(self):
        for date, expected in [('2026-06-30', '2026-06-30'), ('2026-02-31', None),
                               ('2026-12-31', None), (None, None)]:
            data = {'metadata': {'universe_coverage': {'report_date': date}}}
            result = RISK._confluence_freshness(data, '2026-09-16T12:00:00Z')
            self.assertEqual(result['institutionalReportDate'], expected)

    def test_confluence_failure_preserves_health_but_removes_old_rows(self):
        previous = {
            "version": "2",
            "lastSuccessAt": "2026-08-26T16:00:00Z",
            "retrievedAt": "2026-08-26T16:00:00Z",
            "freshness": {"edgarRefreshVerified": False},
            "items": [{"ticker": "TEST", "score": 70}],
        }
        with tempfile.TemporaryDirectory() as directory:
            output = pathlib.Path(directory) / "confluence.json"
            with patch.object(RISK, "fetch_json", side_effect=RuntimeError("HTTP 503 token=secret")):
                payload = RISK.build_confluence(
                    previous, attempt_at="2026-08-26T18:00:00Z", output=str(output)
                )
            self.assertEqual(payload["sourceStatus"], "fallback")
            self.assertEqual(payload["lastSuccessAt"], "2026-08-26T16:00:00Z")
            self.assertEqual(payload["items"], [])
            self.assertEqual(payload["lastKnownCount"], 1)
            self.assertNotIn("secret", payload["fallbackReason"])


NOW = '2026-09-16T12:00:00Z'
LATER = '2026-09-17T12:00:00Z'


def event(number=1):
    accession = f'0000902664-26-{number:06d}'
    return {'id': f'{number:032x}', 'sequence': number, 'kind': 'baseline',
            'recorded_at': '2026-09-16T11:00:00.123456+00:00',
            'fund': {'cik': '0001998597', 'label': 'Synthetic manager'},
            'report_date': '2026-03-31', 'before': None, 'changed_fields': [],
            'after': {'accession': accession, 'form': '13F-HR', 'published_on': '2026-05-12',
                      'composition_status': 'complete', 'amendment_type': None, 'amendment_number': None,
                      'reported_value_usd': 100.25, 'portfolio_value_usd': 100.25, 'positions': 1,
                      'holdings_hash': 'a' * 64,
                      'sources': [{'accession': accession, 'url': f'https://www.sec.gov/Archives/edgar/data/1998597/{accession.replace("-", "")}/'}]}}


def page(events=None, *, head=None, more=False, stream='f' * 32):
    events = [event()] if events is None else events
    head = head if head is not None else (events[-1]['sequence'] if events else 1)
    return {'version': 1, 'status': 'ok', 'scope': 'observed_13f_revisions', 'stream_id': stream,
            'head': head, 'next_cursor': events[-1]['sequence'] if more else head, 'has_more': more,
            'events': events, 'started_at': '2026-09-16T11:00:00Z',
            'generated_at': NOW, 'producer_revision': 'b' * 40}


class FilingEventsTest(unittest.TestCase):
    def collect(self, payload, previous=None, at=NOW):
        with patch.object(RISK, 'fetch_json', return_value=payload):
            return RISK.collect_filing_events(previous, at)

    def test_pagination_preserves_precision_provenance_and_first_seen(self):
        with patch.object(RISK, 'fetch_json', side_effect=[page(more=True, head=2), page([event(2)])]) as fetch:
            result = RISK.collect_filing_events({}, NOW)
        self.assertEqual(result['status'], 'ok')
        self.assertEqual(result['cursor'], 2)
        self.assertEqual(fetch.call_count, 2)
        self.assertEqual(result['events'][0]['after']['portfolio_value_usd'], 100.25)
        self.assertEqual(result['events'][0]['recorded_at'], event()['recorded_at'])
        later = self.collect(page([], head=2), result, LATER)
        self.assertEqual(later['events'], result['events'])
        self.assertEqual(later['lastSuccessAt'], LATER)
        self.assertEqual(later['events'][0]['firstSeenAt'], NOW)

    def test_incomplete_holdings_advance_cursor_without_publishing_totals(self):
        original = self.collect(page())
        statuses = ['unreconciled_table', 'omitted_holdings', 'overlapping_amendment']
        rows = [event(i) for i in range(2, 5)]
        for row, status in zip(rows, statuses):
            row['after'].update(composition_status=status, positions=None, portfolio_value_usd=None)
        with patch.object(RISK, 'fetch_json', side_effect=[page(rows[:2], head=4, more=True), page(rows[2:])]):
            result = RISK.collect_filing_events(original, LATER)
        self.assertEqual((result['status'], result['cursor']), ('ok', 4))
        states = [row['after'] for row in result['events'][1:]]
        self.assertEqual([state['composition_status'] for state in states], statuses)
        self.assertTrue(all(state['positions'] is None and state['portfolio_value_usd'] is None
                            and state['reported_value_usd'] == 100.25 for state in states))
        for invalid in [dict(positions=0), dict(portfolio_value_usd=0), dict(composition_status='unknown')]:
            bad = event(5)
            bad['after'].update(states[0])
            bad['after'].update(invalid)
            rejected = self.collect(page([bad]), result, LATER)
            self.assertEqual((rejected['status'], rejected['cursor']), ('unavailable', 4))
            self.assertEqual(rejected['events'], result['events'])

    def test_malformed_and_hostile_pages_fail_closed_without_freshening_history(self):
        original = self.collect(page())
        cases = []
        bad = page(); bad['events'][0]['after']['sources'][0]['url'] = 'https://www.sec.gov.evil.test/'; cases.append(bad)
        bad = page(); bad['events'][0]['after']['portfolio_value_usd'] = float('nan'); cases.append(bad)
        bad = page(); bad['events'][0]['after']['positions'] = True; cases.append(bad)
        bad = page(); bad['events'][0]['after']['composition_status'] = 'missing_base'; cases.append(bad)
        bad = page(); bad['events'][0]['recorded_at'] = '2099-01-01T00:00:00Z'; cases.append(bad)
        bad = page(); bad['events'][0]['after']['published_on'] = '2026-02-30'; cases.append(bad)
        bad = page(); bad['events'][0]['changed_fields'] = ['portfolio_value_usd']; cases.append(bad)
        bad = page([], head=1); bad['has_more'] = True; cases.append(bad)
        bad = page(); bad['producer_revision'] = 'unknown'; cases.append(bad)
        for payload in cases:
            with self.subTest(payload=repr(payload)[:90]):
                result = self.collect(payload, original, LATER)
                self.assertEqual(result['status'], 'unavailable')
                self.assertEqual(result['events'], original['events'])
                self.assertEqual(result['lastSuccessAt'], NOW)
        self.assertEqual(original['events'][0]['after']['positions'], 1)

    def test_restore_resets_cursor_explicitly_and_recovers(self):
        original = self.collect(page([event(1), event(2)]))
        for restored in (page(), page(stream='c' * 32)):
            with self.subTest(stream=restored['stream_id']):
                with patch.object(RISK, 'fetch_json', side_effect=[restored, restored]) as fetch:
                    result = RISK.collect_filing_events(original, LATER)
                self.assertEqual(result['status'], 'ok')
                self.assertEqual(result['historyResetAt'], LATER)
                self.assertEqual(len(result['events']), 1)
                self.assertEqual(result['events'][0]['firstSeenAt'], NOW)
                self.assertIn('after=0', fetch.call_args_list[-1].args[0])

    def test_bounded_work_and_retention_then_resume(self):
        pages = [page([event(n) for n in range(start, start + 100)], head=400, more=True)
                 for start in (1, 101, 201)]
        with patch.object(RISK, 'fetch_json', side_effect=pages) as fetch:
            result = RISK.collect_filing_events({}, NOW)
        self.assertEqual(fetch.call_count, 3)
        self.assertEqual(result['status'], 'catching_up')
        self.assertEqual(result['cursor'], 300)
        self.assertEqual(len(result['events']), 100)
        self.assertEqual(result['events'][0]['sequence'], 201)
        result = self.collect(page([event(301)]), result, LATER)
        self.assertEqual(result['status'], 'ok')
        self.assertEqual(result['events'][0]['sequence'], 202)

    def test_private_fields_are_not_republished_and_errors_do_not_leak(self):
        payload = page()
        payload['events'][0]['workspace'] = 'private'
        payload['events'][0]['after']['secret'] = 'private'
        result = self.collect(payload)
        self.assertNotIn('private', str(result))
        with patch.object(RISK, 'fetch_json', side_effect=RuntimeError('secret body')):
            failure = RISK.collect_filing_events(result, LATER)
        self.assertNotIn('secret body', str(failure))

    def test_journal_and_scores_fail_independently_and_api_preserves_journal(self):
        with tempfile.TemporaryDirectory() as directory:
            with patch.object(RISK, 'fetch_json', side_effect=[RuntimeError('score failure'), page()]):
                result = RISK.build_confluence({}, NOW, str(pathlib.Path(directory) / 'confluence.json'))
            self.assertEqual(result['sourceStatus'], 'fallback')
            self.assertEqual(result['filingEvents']['status'], 'ok')
            self.assertEqual(API_BUILD.build_api_json({}, result)['confluence']['filingEvents'], result['filingEvents'])
            with patch.object(RISK, 'fetch_json', side_effect=[{'signals': [{'ticker': 'TEST', 'score': 1}]}, RuntimeError('journal failure')]):
                result = RISK.build_confluence({}, NOW, str(pathlib.Path(directory) / 'confluence.json'))
            self.assertEqual(result['sourceStatus'], 'ok')
            self.assertEqual(result['filingEvents']['status'], 'unavailable')

    def test_observed_amendment_keeps_both_states(self):
        changed = event(2)
        changed['kind'] = 'amendment_observed'
        changed['before'] = event()['after']
        changed['after'].update(form='13F-HR/A', amendment_type='RESTATEMENT', amendment_number=1,
                                portfolio_value_usd=50.125, reported_value_usd=50.125)
        changed['changed_fields'] = sorted(k for k in changed['after'] if changed['before'][k] != changed['after'][k])
        result = self.collect(page([changed]))
        self.assertEqual(result['status'], 'ok')
        self.assertEqual(result['events'][0]['before']['portfolio_value_usd'], 100.25)
        self.assertEqual(result['events'][0]['after']['portfolio_value_usd'], 50.125)


if __name__ == "__main__":
    unittest.main()

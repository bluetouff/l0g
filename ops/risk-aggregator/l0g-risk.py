#!/usr/bin/env python3
"""Agrégateur best-effort des cinq signaux du bloc « signaux de risque ».

Le contrat distingue toujours la date de construction du fichier, la dernière
tentative de collecte, le dernier succès et la date publiée par le producteur.
Une valeur conservée après panne reste disponible, mais ne peut plus paraître
fraîche : ``sourceStatus=fallback`` et ``fallbackUsed=true`` sont publiés avec
la cause nettoyée de toute information sensible.

Le fichier reste compatible avec les anciens clients grâce à ``updated`` et
``indices``. ``updated`` date l'assemblage, jamais la fraîcheur individuelle.
"""

from __future__ import annotations

import datetime
import hashlib
import ipaddress
import json
import math
import os
import re
import subprocess
import tempfile
import urllib.error
import urllib.request
from urllib.parse import unquote, urlsplit


DATA_DIR = os.environ.get("L0G_RISK_DATA_DIR", "")
OUT = os.environ.get("L0G_RISK_OUT", os.path.join(DATA_DIR, "risk.json"))
CONFLUENCE_OUT = os.environ.get(
    "L0G_CONFLUENCE_OUT", os.path.join(DATA_DIR, "confluence.json")
)
CONFLUENCE_URL = os.environ.get(
    "L0G_CONFLUENCE_URL",
    "https://13flow.eu/api/signals/confluence?window=90&min_score=0",
)
# The full ranking can exceed 5 MB. Keep the smaller limit for each journal
# page and for all other producers, and never parse a truncated ranking.
CONFLUENCE_MAX_BYTES = 16_000_000
CONFLUENCE_STALE_SECONDS = int(
    os.environ.get("L0G_CONFLUENCE_STALE_SECONDS", str(26 * 3600))
)
US_VENV = os.environ.get("L0G_US_PYTHON")
US_PARQUET = os.environ.get("L0G_US_PARQUET")

SOURCES = [
    {"key": "us", "type": "us"},
    {
        "key": "eu",
        "type": "euro",
        "url": os.environ.get("L0G_EU_URL", "https://euro.l0g.fr/snapshot.json"),
    },
    {
        "key": "yen",
        "type": "yct",
        "url": os.environ.get("L0G_YEN_URL", "https://yct.l0g.fr/data.json"),
        "status_url": os.environ.get(
            "L0G_YEN_STATUS_URL", "https://yct.l0g.fr/status.json"
        ),
    },
    {
        "key": "energie",
        "type": "energie",
        "url": os.environ.get(
            "L0G_ENERGIE_URL", "https://energie.l0g.fr/snapshot.json"
        ),
    },
    {
        "key": "debt",
        "type": "debt",
        "url": os.environ.get("L0G_DEBT_URL", "https://debt.l0g.fr/latest.json"),
    },
]

# Il s'agit de SLA de publication des producteurs, pas de la fréquence des
# phénomènes économiques sous-jacents. Les durées ISO sont publiques.
STALE_AFTER = {
    "us": (36 * 3600, "PT36H"),
    "eu": (36 * 3600, "PT36H"),
    "yen": (12 * 3600, "PT12H"),
    "energie": (6 * 3600, "PT6H"),
    "debt": (6 * 3600, "PT6H"),
}

PRODUCER_REPOSITORIES = {
    "us": "https://github.com/bluetouff/macro_dashboard",
    "eu": "https://github.com/bluetouff/euro-macro-dashboard",
    "yen": "https://github.com/bluetouff/carry-yen-monitor",
    "energie": "https://github.com/bluetouff/energie-stress-monitor",
    "debt": "https://github.com/bluetouff/debt-risk-radar",
}

ENERGIE_REGIME = {
    "détendu": ("Détendu", "calm"),
    "normal": ("Normal", "moderate"),
    "tendu": ("Tendu", "elevated"),
    "crise": ("Crise", "crisis"),
}


def now_z() -> str:
    return (
        datetime.datetime.now(datetime.timezone.utc)
        .isoformat(timespec="seconds")
        .replace("+00:00", "Z")
    )


def iso_z(value) -> str | None:
    if not value:
        return None
    raw = str(value).strip()
    if raw.endswith("Z"):
        raw = raw[:-1] + "+00:00"
    try:
        parsed = datetime.datetime.fromisoformat(raw)
    except ValueError:
        return None
    if parsed.tzinfo is None:
        return None
    # Conserver les fractions publiées lors des rapprochements avec le producteur.
    return parsed.astimezone(datetime.timezone.utc).isoformat().replace("+00:00", "Z")


def parse_iso(value) -> datetime.datetime | None:
    normalized = iso_z(value)
    if not normalized:
        return None
    return datetime.datetime.fromisoformat(normalized.replace("Z", "+00:00"))


def _public_http_host(value):
    if not isinstance(value, str) or re.search(r"[\s\\]", value):
        return None
    try:
        url = urlsplit(value)
        host = (url.hostname or "").rstrip(".")
        if (url.scheme not in {"http", "https"} or url.username is not None
                or url.password is not None or "." not in host
                or host.endswith((".localhost", ".local", ".lan", ".internal", ".home.arpa"))):
            return None
    except ValueError:
        return None
    try:
        ipaddress.ip_address(host)
    except ValueError:
        return host
    return None


PUBLIC_SNAPSHOT_HOSTS = {"l0g.fr", "us.l0g.fr", "euro.l0g.fr", "yct.l0g.fr", "energie.l0g.fr", "debt.l0g.fr"}


def public_snapshot_url(value):
    return value if _public_http_host(value) in PUBLIC_SNAPSHOT_HOSTS else None


def public_warning(value):
    diagnostic = re.sub(r"\\u002f|\\/|&#(?:x2f|47);", "/", unquote(value), flags=re.IGNORECASE)
    if re.search(
        r"\bfile\s*:|(?:^|[^\w:/])/(?:home|users|root|var|etc|opt|run|tmp|private|srv|mnt|usr)/\S+|\b[A-Z]:[\\/]\S+",
        diagnostic, re.IGNORECASE,
    ):
        return "Détail technique retiré de la publication."
    for url in re.findall(r"https?://[^\s<>\"']+", diagnostic, re.IGNORECASE):
        if _public_http_host(url) is None:
            return "Détail technique retiré de la publication."
    return value


def public_signal(item):
    item = {**item, "sourceSnapshotUrl": public_snapshot_url(item.get("sourceSnapshotUrl"))}
    if isinstance(item.get("fallbackReason"), str):
        item["fallbackReason"] = public_warning(item["fallbackReason"])
    if isinstance(item.get("warnings"), list):
        item["warnings"] = list(dict.fromkeys(public_warning(warning) for warning in item["warnings"] if isinstance(warning, str)))
    return item


def safe_error(error: Exception) -> str:
    # Exceptions can include subprocess stderr, absolute paths and credentials.
    if isinstance(error, urllib.error.HTTPError):
        return f"Collecte amont indisponible (HTTP {error.code})."
    return "Collecte amont indisponible."


def tone_from_value(value):
    try:
        value = float(value)
    except (TypeError, ValueError):
        return "moderate"
    if value < 30:
        return "calm"
    if value < 55:
        return "moderate"
    if value < 75:
        return "elevated"
    return "crisis"


def level_uniform(value):
    if value < 30:
        return "Faible", "calm"
    if value < 55:
        return "Modéré", "moderate"
    if value < 75:
        return "Élevé", "elevated"
    return "Critique", "crisis"


def clamp(value, low=0.0, high=100.0):
    return max(low, min(high, value))


def fetch_json(url, timeout=10, max_bytes=5_000_000):
    request = urllib.request.Request(url, headers={"User-Agent": "l0g-risk/2.0"})
    with urllib.request.urlopen(request, timeout=timeout) as response:
        raw = response.read(max_bytes + 1)
    if len(raw) > max_bytes:
        raise ValueError("réponse trop volumineuse")
    return json.loads(raw)


def load_previous(path=OUT):
    try:
        with open(path, encoding="utf-8") as handle:
            payload = json.load(handle)
        return {item["key"]: item for item in payload.get("indices", [])}
    except Exception:
        return {}


def load_json(path):
    try:
        with open(path, encoding="utf-8") as handle:
            payload = json.load(handle)
        return payload if isinstance(payload, dict) else {}
    except Exception:
        return {}


def source_date(payload):
    for key in ("generated", "generated_at", "generatedAt", "updated", "timestamp"):
        value = iso_z(payload.get(key))
        if value:
            return value
    return None


def _observation_value(value):
    """Normalise une date économique sans la confondre avec une publication."""
    raw = str(value or "").strip()
    if re.fullmatch(r"\d{4}-\d{2}-\d{2}", raw):
        try:
            parsed = datetime.datetime.fromisoformat(raw).replace(
                tzinfo=datetime.timezone.utc
            )
        except ValueError:
            return None
        return raw + "T00:00:00Z", parsed, "date"
    normalized = iso_z(raw)
    parsed = parse_iso(normalized)
    return (normalized, parsed, "date-time") if normalized and parsed else None


def observation_fields(item, component_dates, attempt_at):
    """Publie la dernière observation d'un composite et sa fenêtre complète.

    ``observedAt`` est la date la plus récente parmi les composants réellement
    utilisés. La méthode et la fenêtre empêchent de l'interpréter comme si tous
    les composants partageaient cette date.
    """
    attempt = parse_iso(attempt_at)
    normalized = []
    published_components = {}
    for name, value in (component_dates or {}).items():
        observation = _observation_value(value)
        if not observation:
            continue
        canonical, parsed, precision = observation
        if attempt and parsed > attempt + datetime.timedelta(days=1):
            continue
        normalized.append((parsed, canonical, precision))
        published_components[str(name)] = value
    if not normalized:
        raise ValueError("date économique amont absente")
    normalized.sort(key=lambda row: row[0])
    item["observedAt"] = normalized[-1][1]
    item["observedAtMethod"] = "latest-component-observation"
    item["observationWindow"] = {
        "oldest": normalized[0][1],
        "latest": normalized[-1][1],
    }
    item["observationTimePrecision"] = normalized[-1][2]
    item["componentDates"] = published_components
    return item


def quality_fields(
    item, key, attempt_at, source_updated_at, source_url, source_checked_at=None
):
    seconds, duration = STALE_AFTER[key]
    checked_at = iso_z(source_checked_at)
    freshness_time = parse_iso(checked_at or source_updated_at)
    attempt_time = parse_iso(attempt_at)
    age_seconds = None
    if freshness_time and attempt_time:
        age_seconds = max(0, round((attempt_time - freshness_time).total_seconds()))
    item.update(
        {
            "sourceStatus": "ok",
            "qualityStatus": "nominal",
            "fallbackUsed": False,
            "fallbackLayer": None,
            "fallbackReason": None,
            "sourceUpdatedAt": source_updated_at,
            "sourcePublishedAt": source_updated_at,
            "retrievedAt": attempt_at,
            "lastAttemptAt": attempt_at,
            "lastSuccessAt": attempt_at,
            "staleAfter": duration,
            "ageSeconds": age_seconds,
            "timelinessStatus": (
                "stale" if age_seconds is not None and age_seconds > seconds else
                "fresh" if age_seconds is not None else "unknown"
            ),
            "sourceSnapshotUrl": public_snapshot_url(source_url),
            "warnings": [],
            "producerRepository": PRODUCER_REPOSITORIES[key],
            "producerRevision": os.environ.get(f"L0G_{key.upper()}_REVISION") or None,
            "producerRevisionStatus": "reported" if os.environ.get(f"L0G_{key.upper()}_REVISION") else "unreported",
        }
    )
    if checked_at:
        item["sourceCheckedAt"] = checked_at
    return item


ENERGY_COMPONENTS = (
    "brent", "wti", "brent_wti_spread", "crude_stocks_us", "henry_hub",
    "gas_storage_eu", "elec_fr", "elec_de", "fossil_share_fr", "co2_fr",
    "cftc_wti_net", "cftc_natgas_net",
)
ENERGY_EXCLUDED = ("stale", "unavailable", "invalidated")
ENERGY_CHECKS = ("not-required", "confirmed", "divergent", "regressed", "unavailable")


def energy_component(row):
    """Expose uniquement les états et dates, jamais un message du collecteur."""
    observation = _observation_value(row.get("date"))
    day = None
    if observation:
        day = observation[0][:10] if observation[2] == "date" else observation[0]
    status = row.get("quality_status", "nominal")
    fallback = row.get("fallback_used") is True or status == "cached-current"
    if row.get("stale") is True and status not in ("unavailable", "invalidated"):
        status = "stale"
    elif status not in ENERGY_EXCLUDED:
        if not day:
            status = "unavailable"
        elif fallback:
            status = "cached-current"
        elif status not in ("nominal", "official-delayed"):
            status = "invalidated"
    component = {"status": status, "date": day, "fallbackUsed": fallback}
    if row.get("source_check_status") in ENERGY_CHECKS:
        component["checkStatus"] = row["source_check_status"]
        for field, key in (("source_history_date", "historyDate"), ("source_recent_date", "recentDate")):
            check = _observation_value(row.get(field))
            component[key] = check[0][:10] if check and check[2] == "date" else None
    return component


def idx_energie(src, attempt_at):
    data = fetch_json(src["url"])
    composite = data.get("composite") or {}
    score = composite.get("score")
    if score is None:
        raise ValueError("composite.score manquant")
    regime = (composite.get("regime") or "").strip().lower()
    level, tone = ENERGIE_REGIME.get(regime, ("n/d", tone_from_value(score)))
    item = quality_fields(
        {"key": "energie", "value": round(score), "scale": 100, "level": level, "tone": tone},
        "energie",
        attempt_at,
        source_date(data),
        src["url"],
    )

    series = data.get("series") or {}
    components = {}
    warnings = []
    delays = []
    fallback = []
    # Les notes servent à détecter une erreur hors des séries connues. Leur
    # texte libre ne doit pas figurer dans le contrat public.
    notes = {note for note in (data.get("notes") or []) if isinstance(note, str) and note}
    for name in ENERGY_COMPONENTS:
        row = series.get(name)
        if name not in ("brent", "wti") and name not in series:
            if not any(note.startswith(f"{name}:") for note in notes):
                continue
        row = row if isinstance(row, dict) else {}
        component = energy_component(row)
        components[name] = component
        status = component["status"]
        if component["fallbackUsed"]:
            fallback.append(name)
        if status != "nominal":
            if isinstance(row.get("source_warning"), str):
                notes.discard(row["source_warning"])
            if status == "official-delayed":
                delays.append(f"{name}: publication officielle différée, dernier point {component['date']}.")
            elif status == "cached-current":
                warnings.append(f"{name}: dernière observation réutilisée après incident.")
            elif status == "stale":
                warnings.append(f"{name}: observation périmée exclue du calcul.")
            else:
                warnings.append(f"{name}: observation indisponible.")
    if notes:
        warnings.append("Une source du moniteur énergie signale un incident.")
    if warnings or fallback:
        item["qualityStatus"] = "degraded"
    elif delays:
        item["qualityStatus"] = "official-delayed"
    if fallback:
        item.update({
            "fallbackUsed": True,
            "fallbackLayer": "producer",
            "fallbackReason": "Repli technique du producteur pour " + ", ".join(fallback) + ".",
        })
    item["warnings"] = (warnings + delays)[:10]
    oil = [series.get(name) for name in ("brent", "wti")]
    item["componentSources"] = {
        "oil": ["eia"] if any(isinstance(row, dict) and row.get("tip_source") == "eia" for row in oil) else [],
        "energy": components,
    }
    # Le producteur énumère désormais les contributions à chaque sous-indice.
    # Les anciennes publications restent lisibles sans ces listes.
    groups = data.get("subindices") or {}
    included = [group["included"] for group in groups.values()
                if isinstance(group, dict) and isinstance(group.get("included"), list)]
    scored = any(isinstance(row, dict) and "score" in row for row in series.values())
    component_dates = {}
    for name, details in components.items():
        if details["status"] in ENERGY_EXCLUDED or name in ("co2_fr", "fossil_share_fr"):
            continue
        if included and not any(name in members for members in included):
            continue
        score = series[name].get("score")
        if scored and (type(score) not in (int, float) or not math.isfinite(score)):
            continue
        component_dates[name] = details["date"]
    return observation_fields(item, component_dates, attempt_at)


def _tone_from_hex(value, fallback):
    try:
        color = value.lstrip("#")
        red, green = int(color[0:2], 16), int(color[2:4], 16)
    except Exception:
        return tone_from_value(fallback)
    if green >= 120 and red < 150:
        return "calm"
    if red >= 180 and green >= 150:
        return "moderate"
    if red >= 180 and green >= 60:
        return "elevated"
    if red >= 130 and green < 60:
        return "crisis"
    return tone_from_value(fallback)


def idx_euro(src, attempt_at):
    data = fetch_json(src["url"])
    source_revision = str(data.get("source_sha") or "").strip().lower()
    if not re.fullmatch(r"[a-f0-9]{40}", source_revision):
        raise ValueError("source_sha euro absent ou invalide")
    declared_revision = os.environ.get("L0G_EU_REVISION") or ""
    if declared_revision and source_revision != declared_revision:
        raise ValueError("révision publiée par euro différente du manifeste")
    score = data.get("global_score")
    if score is None:
        raise ValueError("global_score manquant")
    value = round(score)
    regime = data.get("regime") or {}
    raw = (regime.get("label") or "").split("/")[0].strip()
    label = re.sub(r"[^\w +().\-]", "", raw)[:24] or level_uniform(value)[0]
    item = quality_fields(
        {
            "key": "eu",
            "value": value,
            "scale": 100,
            "level": label,
            "tone": _tone_from_hex(regime.get("color", ""), value),
        },
        "eu",
        attempt_at,
        source_date(data),
        src["url"],
    )
    item["sourceRevision"] = source_revision
    component_dates = {}
    for family in data.get("families") or []:
        family_key = family.get("key") or "family"
        for indicator in family.get("indicators") or []:
            if indicator.get("as_of"):
                component_dates[f"{family_key}.{indicator.get('code') or 'indicator'}"] = indicator["as_of"]
    return observation_fields(item, component_dates, attempt_at)


US_WARNING, US_DANGER = 1.5, 2.5


def _us_zscore_to_100(zscore):
    if zscore < 0:
        value = 30 + zscore * 20.0
    elif zscore < US_WARNING:
        value = 30 + (zscore / US_WARNING) * 25.0
    elif zscore < US_DANGER:
        value = 55 + (zscore - US_WARNING) / (US_DANGER - US_WARNING) * 20.0
    else:
        value = 75 + (zscore - US_DANGER) * 5.0
    return max(0, min(100, round(value)))


def idx_us(src, attempt_at):
    if not US_VENV or not US_PARQUET:
        raise RuntimeError("Sources locales du baromètre macro US non configurées.")
    code = (
        "import json,sys,pandas as pd;"
        "df=pd.read_parquet(sys.argv[1]);"
        "w=df['weight'];s=df['stress_final'];"
        "score=(s*w).sum()/w.sum() if w.sum()>0 else float('nan');"
        "dates=pd.to_datetime(df['date'],errors='coerce').dropna();"
        "delays=df['fred_valid_until'].dropna().tolist() if 'fred_valid_until' in df else [];"
        "print(json.dumps({'score':float(score),'oldest':dates.min().date().isoformat(),"
        "'newest':dates.max().date().isoformat(),'fredDelayDeadlines':delays}))"
    )
    result = subprocess.run(
        [US_VENV, "-c", code, US_PARQUET], capture_output=True, text=True, timeout=40
    )
    if result.returncode != 0 or not result.stdout.strip():
        raise RuntimeError("Lecture du snapshot macro US indisponible.")
    snapshot = json.loads(result.stdout.strip())
    zscore = float(snapshot["score"])
    if zscore != zscore:
        raise ValueError("global_score us = NaN")
    value = _us_zscore_to_100(zscore)
    level, tone = level_uniform(value)
    modified = datetime.datetime.fromtimestamp(
        os.path.getmtime(US_PARQUET), tz=datetime.timezone.utc
    ).isoformat(timespec="seconds").replace("+00:00", "Z")
    item = quality_fields(
        {
            "key": "us",
            "value": value,
            "rawValue": round(zscore, 8),
            "scale": 100,
            "level": level,
            "tone": tone,
        },
        "us",
        attempt_at,
        modified,
        None,
    )
    delays = snapshot.get("fredDelayDeadlines") or []
    if delays:
        deadlines = [parse_iso(value) for value in delays]
        attempted = parse_iso(attempt_at)
        if not attempted or any(deadline is None for deadline in deadlines):
            raise ValueError("confirmation trimestrielle FRED invalide")
        expires = min(deadlines)
        item["validUntil"] = iso_z(expires)
        item["qualityStatus"] = "official-delayed"
        item["warnings"] = [
            f"FRED a confirmé la dernière observation officielle de {len(deadlines)} séries trimestrielles."
        ]
        if attempted >= expires:
            item["timelinessStatus"] = "stale"
    return observation_fields(
        item,
        {"source-oldest": snapshot.get("oldest"), "source-newest": snapshot.get("newest")},
        attempt_at,
    )


def _parse_date(value):
    year, month, day = value.split("-")
    return datetime.date(int(year), int(month), int(day))


class YenDelay(ValueError):
    """Temporary upstream delay, never a new observation."""


def idx_yct(src, attempt_at):
    try:
        data = fetch_json(src["url"])
        status = fetch_json(src["status_url"])
    except urllib.error.HTTPError as error:
        if error.code not in (429, 500, 502, 503, 504):
            raise
        raise YenDelay("yct") from error
    except (TimeoutError, ConnectionError) as error:
        raise YenDelay("yct") from error
    checked_at = iso_z(status.get("checked_at"))
    published = source_date(data)
    if not published or published != iso_z(status.get("last_successful_publication_at")):
        raise ValueError("publication yct incohérente")
    attempt_time = parse_iso(attempt_at)
    checked_time = parse_iso(checked_at)
    if (not attempt_time or not checked_time or checked_time < parse_iso(published)
            or checked_time - attempt_time > datetime.timedelta(minutes=5)):
        raise ValueError("horloge yct incohérente")
    source_statuses = status.get("sources") or {}
    expected = {"cot": "fresh", "tff": "fresh", "fed": "fresh", "fx": "fresh", "boj": "verified-config"}
    failed = {k for k, state in expected.items() if (source_statuses.get(k) or {}).get("status") != state}
    if failed or status.get("status") != "ok":
        if (status.get("status") == "degraded" and status.get("error_code") == "required-source-failed"
                and len(failed) == 1 and "boj" not in failed):
            key = next(iter(failed))
            meta = source_statuses.get(key) or {}
            delays = {"fx": "fx-stale", "fed": "fred-stale", "cot": "position-stale", "tff": "position-stale"}
            if meta.get("status") == "failed" and meta.get("error_code") in {
                delays[key], "network", "deadline", "http-429", "http-500", "http-502", "http-503", "http-504"
            }:
                raise YenDelay(key)
        raise ValueError("statut yct absent ou non nominal")
    for key in ("cot", "tff", "fx"):
        latest = data[key][-1]["d"]
        if not latest or latest != source_statuses[key].get("data_as_of") or latest != data["data_as_of"].get(key):
            raise ValueError("série yct désynchronisée")
    if data["cot"][-1]["d"] != data["tff"][-1]["d"]:
        raise ValueError("relevés CFTC désynchronisés")
    by_date = {}
    for row in data.get("cot") or []:
        date = row.get("d")
        if date is None:
            continue
        open_interest = row.get("oi") or 0
        if date not in by_date or open_interest > (by_date[date].get("oi") or 0):
            by_date[date] = row
    cot = [by_date[key] for key in sorted(by_date)]
    nets = [row.get("net") for row in cot if row.get("net") is not None]
    if not nets:
        raise ValueError("cot vide")
    latest_net = cot[-1].get("net")
    crowd = 0.0
    if latest_net is not None and latest_net < 0:
        min_short = min(nets)
        if min_short < 0:
            crowd = clamp((latest_net / min_short) * 100.0)

    rates = data.get("rates") or {}
    fed, boj = rates.get("fed"), rates.get("boj")
    if not all(type(v) in (float, int) and math.isfinite(v) for v in (fed, boj, latest_net)):
        raise ValueError("donnée yct absente ou invalide")
    compress = clamp((5.25 - (fed - boj)) / 5.25 * 100.0)

    fx = data["fx"]
    last_value, last_date = fx[-1]["v"], _parse_date(fx[-1]["d"])
    target = last_date - datetime.timedelta(days=28)
    previous_value = next((p["v"] for p in reversed(fx) if _parse_date(p["d"]) <= target), None)
    if not all(type(v) in (float, int) and math.isfinite(v) and v > 0 for v in (last_value, previous_value)):
        raise ValueError("référence BCE absente ou invalide")
    appreciation = clamp(-(last_value / previous_value - 1.0) * 100.0 * 22.0)
    risk = round(crowd * 0.45 + appreciation * 0.35 + compress * 0.20)
    level = "Faible" if risk < 30 else "Modéré" if risk < 55 else "Élevé" if risk < 78 else "Critique"
    tone = "calm" if risk < 30 else "moderate" if risk < 55 else "elevated" if risk < 78 else "crisis"
    item = quality_fields(
        {"key": "yen", "value": risk, "scale": 100, "level": level, "tone": tone},
        "yen",
        attempt_at,
        published,
        src["url"],
        checked_at,
    )
    component_dates = {}
    if cot and cot[-1].get("d"):
        component_dates["cot"] = cot[-1]["d"]
    if fx and fx[-1].get("d"):
        component_dates["fx"] = fx[-1]["d"]
    return observation_fields(item, component_dates, attempt_at)


def idx_debt(src, attempt_at):
    data = fetch_json(src["url"])
    scores = data.get("score") or {}
    score = scores.get("current_stress") if "current_stress" in scores else scores.get("overall")
    if type(score) not in (int, float) or not math.isfinite(score) or not 0 <= score <= 100:
        raise ValueError("score.current_stress invalide ou indisponible")
    method = data.get("methodology")
    if method is not None:
        if not isinstance(method, dict) or (method.get("id"), method.get("version")) != ("us-debt-institutional", "2.0"):
            raise ValueError("méthode dette non reconnue")
        generated, expires, attempted = (parse_iso(data.get("generated_at")),
                                         parse_iso(data.get("valid_until")), parse_iso(attempt_at))
        if (data.get("schema_version") != "1.2" or not generated or not expires or not attempted
                or not generated <= attempted + datetime.timedelta(seconds=60)
                or not attempted < expires
                or not 0 < (expires - generated).total_seconds() <= 3600):
            raise ValueError("publication dette périmée ou dates invalides")
        if (scores.get("expected_signals") != 31 or scores.get("eligible_signals") != 31
                or type(scores.get("coverage")) not in (int, float) or scores["coverage"] != 1):
            raise ValueError("couverture institutionnelle dette incomplète")
    value = round(score)
    status = str((data.get("score") or {}).get("status") or "")
    level = {"stress": "Stress", "watch": "Watch", "elevated": "Élevé", "calm": "Normal"}.get(status.lower(), level_uniform(value)[0])
    tone = {"stress": "stress", "watch": "elevated", "elevated": "elevated", "calm": "calm"}.get(status.lower(), tone_from_value(value))
    item = quality_fields(
        {"key": "debt", "value": value, "scale": 100, "level": level, "tone": tone},
        "debt",
        attempt_at,
        source_date(data),
        src["url"],
    )
    item["rawValue"] = score
    # The revision must describe this snapshot, never an unrelated old env marker.
    revision = data.get("source_sha")
    item["producerRevision"] = revision if isinstance(revision, str) and re.fullmatch(r"[a-f0-9]{40}", revision) else None
    item["producerRevisionStatus"] = "reported" if item["producerRevision"] else "unreported"
    item["methodologyId"] = method["id"] if method else None
    item["methodologyVersion"] = method["version"] if method else None
    item["validUntil"] = data.get("valid_until")
    quality = data.get("quality") or {}
    item["freshnessPolicyVersion"] = quality.get("policy_version")
    if quality.get("status") == "cached":
        cached_signals = quality.get("cached_signals")
        if (quality.get("policy_version") not in {"3", "4"} or not isinstance(cached_signals, list)
                or not cached_signals):
            raise ValueError("provenance du cache dette absente ou non reconnue")
        item["qualityStatus"] = "degraded"
        item["cacheUsed"] = True
        item["fallbackUsed"] = True
        item["fallbackLayer"] = "producer"
        item["warnings"] = ["Cache source validé réutilisé dans ses limites publiées ; dates d'origine conservées."]
    elif quality.get("status") == "official-delayed":
        item["qualityStatus"] = "official-delayed"
        item["warnings"] = ["Publication trimestrielle FRED différée, dernière observation officielle confirmée ; période d'origine conservée."]
    elif quality.get("status") == "degraded":
        item["qualityStatus"] = "degraded"
        item["warnings"] = ["Le producteur signale une qualité des données dégradée."]
    component_dates = {
        str(row.get("source") or f"source-{index}"): row.get("latest_date") or row.get("latestDate")
        for index, row in enumerate(data.get("sources") or [])
        if isinstance(row, dict) and (row.get("latest_date") or row.get("latestDate"))
    }
    return observation_fields(item, component_dates, attempt_at)


BUILDERS = {
    "energie": idx_energie,
    "euro": idx_euro,
    "us": idx_us,
    "yct": idx_yct,
    "debt": idx_debt,
}


def fallback_item(previous, key, attempt_at, reason, *, yen_delay=False):
    if not previous:
        return None
    item = dict(previous)
    item.update(
        {
            "sourceStatus": "fallback",
            "qualityStatus": "degraded",
            "fallbackUsed": True,
            "fallbackLayer": "aggregator",
            "fallbackReason": reason,
            "lastAttemptAt": attempt_at,
        }
    )
    # Le dernier succès date la collecte, pas nécessairement la donnée. Sans
    # date publiée par le producteur, la fraîcheur doit rester inconnue.
    source_time = parse_iso(item.get("sourceUpdatedAt"))
    attempt_time = parse_iso(attempt_at)
    if key == "yen":
        # A failed poll never renews the last successful producer check.
        item.pop("validUntil", None)
        item["backtestUsable"] = False
        checked = parse_iso(item.get("sourceCheckedAt"))
        success = parse_iso(item.get("lastSuccessAt"))
        if (yen_delay and checked and source_time and success and attempt_time
                and source_time == parse_iso(item.get("sourcePublishedAt"))
                and source_time <= checked <= success <= attempt_time
                and (previous.get("sourceStatus") == "ok" and previous.get("qualityStatus") == "nominal"
                     or previous.get("sourceStatus") == "fallback" and previous.get("validUntil"))
                and type(item.get("value")) is int and 0 <= item["value"] <= 100
                and item.get("scale") == 100 and item.get("observedAt")):
            source_time = checked
            item["validUntil"] = iso_z(checked + datetime.timedelta(seconds=STALE_AFTER[key][0]))
    age = max(0, round((attempt_time - source_time).total_seconds())) if source_time and attempt_time else None
    item["ageSeconds"] = age
    item["timelinessStatus"] = (
        "stale" if age is not None and age > STALE_AFTER[key][0] else
        "fresh" if age is not None else "unknown"
    )
    warnings = [warning for warning in (item.get("warnings") or []) if isinstance(warning, str)]
    item["warnings"] = list(dict.fromkeys([reason] + warnings))[:10]
    return public_signal(item)


def collect_indices(previous, sources=SOURCES, builders=BUILDERS, attempt_at=None):
    attempt_at = attempt_at or now_z()
    indices = []
    missing = []
    for src in sources:
        try:
            indices.append(public_signal(builders[src["type"]](src, attempt_at)))
        except Exception as error:
            reason = safe_error(error)
            delay = isinstance(error, YenDelay)
            if delay:
                provider = {"fx": "BCE", "cot": "CFTC Legacy", "tff": "CFTC TFF",
                            "fed": "FRED", "yct": "YCT"}[error.args[0]]
                reason = f"Actualisation {provider} en attente."
            fallback = fallback_item(previous.get(src["key"]), src["key"], attempt_at, reason, yen_delay=delay)
            if fallback:
                indices.append(fallback)
            else:
                missing.append({"key": src["key"], "reason": reason})

    ok = sum(1 for item in indices if item.get("sourceStatus") == "ok")
    fallback = sum(1 for item in indices if item.get("fallbackUsed"))
    stale = sum(1 for item in indices if item.get("timelinessStatus") == "stale")
    degraded = sum(1 for item in indices if item.get("qualityStatus") != "nominal")
    status = "failed" if not indices else "degraded" if missing or fallback or stale or degraded else "ok"
    try:
        with open(__file__, "rb") as handle:
            source_hash = hashlib.sha256(handle.read()).hexdigest()
    except OSError:
        source_hash = None
    revision = os.environ.get("L0G_RISK_REVISION") or None
    return {
        "schema": "https://l0g.fr/schemas/risk-aggregate.json",
        "version": "2",
        "generated": attempt_at,
        "updated": attempt_at,
        "status": status,
        "software": {
            "repository": "https://github.com/bluetouff/l0g/tree/main/ops/risk-aggregator",
            "revision": revision,
            "revisionStatus": "reported" if revision else "unreported",
            "sourceSha256": source_hash,
        },
        "summary": {
            "expected": len(sources),
            "present": len(indices),
            "ok": ok,
            "fallback": fallback,
            "delayed": sum(1 for item in indices if item.get("qualityStatus") == "official-delayed"),
            "stale": stale,
            "degraded": degraded,
            "missing": missing,
        },
        "indices": indices,
        "note": "Best-effort explicite : updated/generated datent l'assemblage ; la fraîcheur se lit signal par signal.",
    }


def write_atomic(path, payload):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    descriptor, temporary = tempfile.mkstemp(dir=os.path.dirname(path))
    try:
        with os.fdopen(descriptor, "w", encoding="utf-8") as handle:
            json.dump(payload, handle, ensure_ascii=False, separators=(",", ":"))
            handle.write("\n")
            handle.flush()
            os.fsync(handle.fileno())
        os.chmod(temporary, 0o644)
        os.replace(temporary, path)
    except Exception:
        try:
            os.unlink(temporary)
        except OSError:
            pass
        raise


def _first(payload, *keys):
    for key in keys:
        value = payload.get(key)
        if value is not None:
            return value
    return None


def _average_age(buyers):
    days = [
        buyer.get("days_since_last_buy")
        for buyer in buyers
        if isinstance(buyer, dict) and isinstance(buyer.get("days_since_last_buy"), (int, float))
    ]
    return round(sum(days) / len(days)) if days else None


def _confluence_items(data):
    signals = data.get("signals")
    if not isinstance(signals, list):
        raise ValueError("signals 13FLOW absents")
    kpis = data.get("kpis")
    if isinstance(kpis, dict) and "n_signals" in kpis:
        if type(kpis["n_signals"]) is not int or kpis["n_signals"] != len(signals):
            raise ValueError("nombre de signaux 13FLOW incohérent")
    signals = sorted(signals, key=lambda row: row.get("score") or 0, reverse=True)
    items = []
    for signal in signals[:15]:
        institutional = signal.get("institutional") or {}
        insider = signal.get("insider") or {}
        buyers = insider.get("buyers") if isinstance(insider.get("buyers"), list) else []
        score = signal.get("score")
        items.append(
            {
                "ticker": signal.get("ticker"),
                "score": round(score) if isinstance(score, (int, float)) else score,
                "quadrant": signal.get("quadrant", ""),
                "funds": _first(institutional, "funds_accumulating", "n_funds", "funds", "holders", "count"),
                "trimming": institutional.get("funds_trimming"),
                "net": institutional.get("net_funds"),
                "insiders": len(buyers) if buyers else _first(insider, "n_buyers", "buyers_count", "count"),
                "csuite": sum(1 for buyer in buyers if isinstance(buyer, dict) and buyer.get("is_c_suite")),
                "age": _average_age(buyers),
                "buy_usd": insider.get("buy_value_usd"),
            }
        )
    if not items:
        raise ValueError("aucune confluence 13FLOW")
    return items


def _confluence_freshness(data, retrieved_at):
    metadata = data.get("metadata") if isinstance(data.get("metadata"), dict) else {}
    enrichment = metadata.get("cache_institutional_enrichment")
    enrichment = enrichment if isinstance(enrichment, dict) else {}
    coverage = metadata.get("universe_coverage")
    coverage = coverage if isinstance(coverage, dict) else {}
    report_date = enrichment.get("report_date") or coverage.get("report_date")
    try:
        report_date = _event_day(report_date, retrieved_at)
    except (ValueError, TypeError):
        report_date = None
    upstream_generated_at = source_date(data)
    edgar_refresh_verified = metadata.get("edgar_refresh_verified") is True
    return {
        "l0gRetrievedAt": retrieved_at,
        "upstreamGeneratedAt": upstream_generated_at,
        "institutionalReportDate": report_date,
        "upstreamServedFromCache": metadata.get("served_from_cache"),
        "edgarRefreshVerified": edgar_refresh_verified,
        "validationStatus": metadata.get("validation_status"),
        "scoreInterpretation": metadata.get("score_interpretation"),
    }


def _confluence_age(last_success_at, attempt_at):
    last_success = parse_iso(last_success_at)
    attempt = parse_iso(attempt_at)
    if not last_success or not attempt:
        return None
    return max(0, round((attempt - last_success).total_seconds()))


# A bounded mirror of the public 13F journal, independent of Confluence scores.
FILING_EVENTS_URL = "https://13flow.eu/api/events/filings"
FILING_EVENT_KINDS = {"baseline", "filing_observed", "amendment_observed", "data_revised"}
FILING_COMPOSITIONS = {
    "complete", "missing_base", "missing_amendment", "unknown_amendment",
    "unreconciled_table", "omitted_holdings", "overlapping_amendment",
}


def _event_integer(value, minimum=0):
    if type(value) is not int or not minimum <= value <= 2**53 - 1:
        raise ValueError("invalid journal integer")
    return value


def _event_text(value, pattern):
    if not isinstance(value, str) or not re.fullmatch(pattern, value):
        raise ValueError("invalid journal identifier")
    return value


def _event_time(value, attempt_at):
    # Keep the producer's precision and offset; do not normalize microseconds away.
    if not isinstance(value, str) or len(value) > 40:
        raise ValueError("invalid journal timestamp")
    parsed = datetime.datetime.fromisoformat(value.replace("Z", "+00:00"))
    attempt = datetime.datetime.fromisoformat(attempt_at.replace("Z", "+00:00"))
    if parsed.tzinfo is None or parsed > attempt + datetime.timedelta(minutes=5):
        raise ValueError("undated or future journal timestamp")
    return value


def _event_day(value, attempt_at):
    _event_text(value, r"[0-9]{4}-[0-9]{2}-[0-9]{2}")
    if datetime.date.fromisoformat(value) > datetime.date.fromisoformat(attempt_at[:10]):
        raise ValueError("future filing date")
    return value


def _event_state(state, cik, attempt_at):
    if not isinstance(state, dict):
        raise ValueError("missing filing state")
    accession = _event_text(state.get("accession"), r"[0-9]{10}-[0-9]{2}-[0-9]{6}")
    composition = state.get("composition_status")
    form = state.get("form")
    amendment = state.get("amendment_type")
    if composition not in FILING_COMPOSITIONS or form not in {"13F-HR", "13F-HR/A"}:
        raise ValueError("unsupported filing state")
    if amendment not in {None, "NEW HOLDINGS", "RESTATEMENT"}:
        raise ValueError("unsupported amendment")
    result = {"accession": accession, "form": form,
              "published_on": _event_day(state.get("published_on"), attempt_at),
              "composition_status": composition, "amendment_type": amendment,
              "amendment_number": None if state.get("amendment_number") is None else _event_integer(state["amendment_number"], 1),
              "holdings_hash": _event_text(state.get("holdings_hash"), r"[0-9a-f]{64}")}
    for key in ("reported_value_usd", "portfolio_value_usd"):
        value = state.get(key)
        if value is not None and (type(value) not in (int, float) or not math.isfinite(value) or value < 0):
            raise ValueError("invalid USD amount")
        result[key] = value
    positions = state.get("positions")
    result["positions"] = None if positions is None else _event_integer(positions)
    if composition != "complete" and (positions is not None or result["portfolio_value_usd"] is not None):
        raise ValueError("incomplete portfolio presented as complete")
    sources = state.get("sources")
    if not isinstance(sources, list) or not 1 <= len(sources) <= 100:
        raise ValueError("missing filing provenance")
    result["sources"] = []
    for source in sources:
        acc = _event_text(source.get("accession"), r"[0-9]{10}-[0-9]{2}-[0-9]{6}")
        url = f"https://www.sec.gov/Archives/edgar/data/{int(cik)}/{acc.replace('-', '')}/"
        if source.get("url") != url:
            raise ValueError("invalid SEC source")
        result["sources"].append({"accession": acc, "url": url})
    if accession not in {s["accession"] for s in result["sources"]}:
        raise ValueError("current filing source missing")
    return result


def _filing_event(event, attempt_at):
    fund = event["fund"]
    cik = _event_text(fund.get("cik"), r"[0-9]{10}")
    label = fund.get("label")
    if int(cik) == 0 or not isinstance(label, str) or not 1 <= len(label) <= 200:
        raise ValueError("invalid fund")
    kind = event.get("kind")
    if kind not in FILING_EVENT_KINDS:
        raise ValueError("unsupported journal event")
    before = _event_state(event["before"], cik, attempt_at) if event.get("before") is not None else None
    after = _event_state(event.get("after"), cik, attempt_at)
    if kind == "baseline" and before is not None:
        raise ValueError("baseline cannot contain a prior observation")
    changed = sorted(k for k in after if before is not None and before[k] != after[k])
    if event.get("changed_fields") != changed:
        raise ValueError("inconsistent change description")
    return {"id": _event_text(event.get("id"), r"[0-9a-f]{32}"),
            "sequence": _event_integer(event.get("sequence"), 1), "kind": kind,
            "recorded_at": _event_time(event.get("recorded_at"), attempt_at),
            "fund": {"cik": cik, "label": label},
            "report_date": _event_day(event.get("report_date"), attempt_at),
            "before": before, "after": after, "changed_fields": changed}


def collect_filing_events(previous, attempt_at):
    previous = previous if isinstance(previous, dict) else {}
    base = {"version": 1, "source": FILING_EVENTS_URL, "scope": "observed_13f_revisions",
            "lastAttemptAt": attempt_at, "lastSuccessAt": previous.get("lastSuccessAt"),
            "producerRevision": previous.get("producerRevision"),
            "upstreamGeneratedAt": previous.get("upstreamGeneratedAt"),
            "streamId": previous.get("streamId"), "startedAt": previous.get("startedAt"),
            "cursor": previous.get("cursor", 0), "historyResetAt": previous.get("historyResetAt"),
            "events": previous.get("events", []), "retainedLimit": 100}
    try:
        cursor = _event_integer(base["cursor"])
        retained = {}
        for event in base["events"][-100:]:
            checked = _filing_event(event, attempt_at)
            checked["firstSeenAt"] = _event_time(event["firstSeenAt"], attempt_at)
            retained[checked["id"]] = checked
        known = dict(retained)
        stream = base["streamId"]
        reset_at = base["historyResetAt"]
        result = None
        # At most three requests per existing scheduler run, including a reset.
        for _ in range(3):
            page = fetch_json(f"{FILING_EVENTS_URL}?after={cursor}&limit=100")
            if page.get("version") != 1 or page.get("status") != "ok" or page.get("scope") != base["scope"]:
                raise ValueError("journal unavailable or not initialized")
            page_stream = _event_text(page.get("stream_id"), r"[0-9a-f]{32}")
            head = _event_integer(page.get("head"), 1)
            if stream is not None and (page_stream != stream or head < cursor):
                stream, cursor, retained, reset_at = page_stream, 0, {}, attempt_at
                result = None
                continue
            stream = page_stream
            started_at = _event_time(page.get("started_at"), attempt_at)
            generated_at = _event_time(page.get("generated_at"), attempt_at)
            revision = _event_text(page.get("producer_revision"), r"[0-9a-f]{40}")
            events = page.get("events")
            if not isinstance(events, list) or len(events) > 100 or type(page.get("has_more")) is not bool:
                raise ValueError("invalid journal page")
            last_sequence = cursor
            for event in events:
                checked = _filing_event(event, attempt_at)
                if not last_sequence < checked["sequence"] <= head:
                    raise ValueError("unordered journal page")
                last_sequence = checked["sequence"]
                existing = known.get(checked["id"])
                if existing and any(existing[k] != checked[k] for k in checked):
                    raise ValueError("journal event changed")
                checked["firstSeenAt"] = existing["firstSeenAt"] if existing else attempt_at
                retained[checked["id"]] = checked
                known[checked["id"]] = checked
            next_cursor = _event_integer(page.get("next_cursor"))
            more = page["has_more"]
            if next_cursor != (last_sequence if more else head) or (more and next_cursor <= cursor):
                raise ValueError("journal cursor stalled")
            cursor = next_cursor
            result = {**base, "status": "catching_up" if more else "ok", "lastSuccessAt": attempt_at,
                      "streamId": stream, "startedAt": started_at, "cursor": cursor,
                      "producerRevision": revision, "upstreamGeneratedAt": generated_at,
                      "historyResetAt": reset_at,
                      "events": sorted(retained.values(), key=lambda e: e["sequence"])[-100:]}
            if not more:
                return result
        if result is None:
            raise ValueError("journal kept resetting")
        return result
    except Exception:
        # Do not expose external exception text, response bodies or credentials.
        return {**base, "status": "unavailable", "reason": "Journal 13FLOW indisponible ou invalide."}


def build_confluence(previous=None, attempt_at=None, output=None):
    previous = previous if isinstance(previous, dict) else {}
    attempt_at = iso_z(attempt_at) or now_z()
    output = output or CONFLUENCE_OUT
    try:
        data = fetch_json(CONFLUENCE_URL, max_bytes=CONFLUENCE_MAX_BYTES)
        items = _confluence_items(data)
        freshness = _confluence_freshness(data, attempt_at)
        verified = freshness["edgarRefreshVerified"]
        payload = {
            "schema": "https://l0g.fr/schemas/confluence-snapshot.json",
            "version": "2",
            "generated": attempt_at,
            "updated": attempt_at,
            "retrievedAt": attempt_at,
            "lastAttemptAt": attempt_at,
            "lastSuccessAt": attempt_at,
            "sourceStatus": "ok",
            "qualityStatus": "nominal" if verified else "limited",
            "fallbackUsed": False,
            "fallbackReason": None,
            "staleAfter": "PT26H",
            "ageSeconds": 0,
            "timelinessStatus": "fresh",
            "provenanceStatus": "verified" if verified else "partial",
            "source": {
                "name": "13FLOW",
                "url": CONFLUENCE_URL,
            },
            "freshness": freshness,
            "items": items,
            "note": (
                "updated/retrievedAt datent la récupération 13FLOW par l0g, "
                "pas une nouvelle publication SEC EDGAR."
            ),
        }
    except Exception as error:
        last_success_at = iso_z(
            previous.get("lastSuccessAt")
            or previous.get("retrievedAt")
            or previous.get("updated")
        )
        age_seconds = _confluence_age(last_success_at, attempt_at)
        payload = {
            **previous,
            "schema": "https://l0g.fr/schemas/confluence-snapshot.json",
            "version": "2",
            "generated": attempt_at,
            "updated": last_success_at,
            "retrievedAt": last_success_at,
            "lastAttemptAt": attempt_at,
            "lastSuccessAt": last_success_at,
            "sourceStatus": "fallback",
            "qualityStatus": "degraded",
            "fallbackUsed": True,
            "fallbackReason": safe_error(error),
            "staleAfter": "PT26H",
            "ageSeconds": age_seconds,
            "timelinessStatus": (
                "stale"
                if age_seconds is not None and age_seconds > CONFLUENCE_STALE_SECONDS
                else "fresh"
                if age_seconds is not None
                else "unknown"
            ),
            "provenanceStatus": previous.get("provenanceStatus", "partial"),
            "source": previous.get("source")
            or {"name": "13FLOW", "url": CONFLUENCE_URL},
            "freshness": previous.get("freshness") or {
                "l0gRetrievedAt": last_success_at,
                "upstreamGeneratedAt": None,
                "institutionalReportDate": None,
                "upstreamServedFromCache": None,
                "edgarRefreshVerified": False,
            },
            "items": [],
            "lastKnownCount": (
                len(previous.get("items"))
                if isinstance(previous.get("items"), list)
                else 0
            ),
            "note": (
                "Les anciennes lignes sont retirées après échec. updated/retrievedAt "
                "datent le dernier succès l0g, pas une publication SEC EDGAR."
            ),
        }
    payload["filingEvents"] = collect_filing_events(previous.get("filingEvents"), attempt_at)
    write_atomic(output, payload)
    return payload


def main():
    if not os.path.isabs(DATA_DIR) or not US_VENV or not US_PARQUET:
        raise SystemExit("Configuration locale de l’agrégateur incomplète.")
    attempt_at = now_z()
    payload = collect_indices(load_previous(), attempt_at=attempt_at)
    write_atomic(OUT, payload)
    # Confluence conserve son propre contrat de repli. Son échec ne modifie pas
    # les cinq indices, mais il est toujours écrit et devient donc observable.
    build_confluence(load_json(CONFLUENCE_OUT), attempt_at=attempt_at)


if __name__ == "__main__":
    main()

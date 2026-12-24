#!/usr/bin/env bash
# Pull-based, fail-closed deployment. Git carries metadata; Releases carry bytes.
set -euo pipefail
umask 0077

REPOSITORY="${L0G_DEPLOY_REPOSITORY:-bluetouff/l0g}"
REPO="${L0G_DEPLOY_REPO:-https://github.com/${REPOSITORY}.git}"
SOURCE_BRANCH="${L0G_DEPLOY_SOURCE_BRANCH:-main}"
ARTIFACT_BRANCH="${L0G_DEPLOY_ARTIFACT_BRANCH:-built}"
BASE="${L0G_DEPLOY_BASE:?Racine de déploiement l0g requise}"
RELEASES="${BASE}/releases"
CURRENT="${BASE}/current"
KEEP="${L0G_DEPLOY_KEEP:-5}"
GH_BIN="${L0G_DEPLOY_GH_BIN:-gh}"
ARCHIVE_NAME="l0g-site.tar.gz"
BUNDLE_NAME="${ARCHIVE_NAME}.sigstore.jsonl"
CHECKSUM_NAME="${ARCHIVE_NAME}.sha256"
COORDINATES_NAME="source.env"
PARTS_NAME="${ARCHIVE_NAME}.parts.sha256"
DELTA=false
PART_BYTES=94371840
MAX_PARTS=16
TRANSPORT_NAME=transport.env

for command in cmp git tar gzip sha256sum flock wc cat "$GH_BIN"; do
  command -v "$command" >/dev/null 2>&1 || {
    echo "Commande requise absente: $command" >&2
    exit 1
  }
done

[[ "$KEEP" =~ ^[1-9][0-9]*$ ]] || {
  echo "L0G_DEPLOY_KEEP doit être un entier strictement positif" >&2
  exit 1
}

mkdir -p "$RELEASES"
exec 9>"${BASE}/deploy.lock"
flock -n 9 || exit 0

TMP="$(mktemp -d)"
STAGING=""
export HOME="${TMP}/home"
export XDG_CACHE_HOME="${TMP}/cache"
export XDG_CONFIG_HOME="${TMP}/config"
mkdir -p "$HOME" "$XDG_CACHE_HOME" "$XDG_CONFIG_HOME"

cleanup() {
  if [ -n "$STAGING" ] && [[ "$STAGING" == "$RELEASES"/.staging-* ]]; then
    rm -rf -- "$STAGING"
  fi
  rm -rf -- "$TMP"
}
trap cleanup EXIT

read_remote_refs() {
  git ls-remote "$REPO" \
    "refs/heads/${SOURCE_BRANCH}" \
    "refs/heads/${ARTIFACT_BRANCH}"
}

remote_sha() {
  local refs="$1"
  local branch="$2"
  awk -v ref="refs/heads/${branch}" '$2 == ref { print $1 }' <<<"$refs"
}

validate_sha() {
  [[ "$1" =~ ^[0-9a-f]{40}$ ]]
}

REFS="$(read_remote_refs)"
REMOTE_SOURCE_SHA="$(remote_sha "$REFS" "$SOURCE_BRANCH")"
REMOTE_BUILT_SHA="$(remote_sha "$REFS" "$ARTIFACT_BRANCH")"
if ! validate_sha "$REMOTE_SOURCE_SHA" || ! validate_sha "$REMOTE_BUILT_SHA"; then
  echo "Impossible de résoudre ${SOURCE_BRANCH} et ${ARTIFACT_BRANCH}" >&2
  exit 1
fi

LAST_BUILT_SHA="$(cat "${BASE}/.last_built_sha" 2>/dev/null || true)"
if [ "$REMOTE_BUILT_SHA" = "$LAST_BUILT_SHA" ] && [ -L "$CURRENT" ] && [ -d "$CURRENT" ]; then
  exit 0
fi

CHECKOUT="${TMP}/built"
git clone --quiet --depth 1 --branch "$ARTIFACT_BRANCH" --single-branch "$REPO" "$CHECKOUT"
CLONED_BUILT_SHA="$(git -C "$CHECKOUT" rev-parse HEAD)"
if [ "$CLONED_BUILT_SHA" != "$REMOTE_BUILT_SHA" ]; then
  echo "Le clone built ne correspond pas au HEAD distant attendu" >&2
  exit 1
fi

ARCHIVE="${CHECKOUT}/${ARCHIVE_NAME}"
BUNDLE="${CHECKOUT}/${BUNDLE_NAME}"
CHECKSUM="${CHECKOUT}/${CHECKSUM_NAME}"
COORDINATES="${CHECKOUT}/${COORDINATES_NAME}"
for file in "$BUNDLE" "$CHECKSUM" "$COORDINATES"; do
  [ -f "$file" ] && [ ! -L "$file" ] || {
    echo "Artefact built incomplet: ${file##*/}" >&2
    exit 1
  }
done

read_coordinate() {
  local key="$1"
  local value
  value="$(awk -F= -v key="$key" '
    $1 == key { count += 1; value = substr($0, length(key) + 2) }
    END { if (count != 1) exit 1; print value }
  ' "$COORDINATES")" || {
    echo "Coordonnée absente ou dupliquée: $key" >&2
    exit 1
  }
  printf '%s' "$value"
}

SOURCE_SCHEMA="$(read_coordinate L0G_RELEASE_SCHEMA)"
SOURCE_REPOSITORY="$(read_coordinate L0G_RELEASE_REPOSITORY)"
SOURCE_REF="$(read_coordinate L0G_RELEASE_SOURCE_REF)"
SOURCE_SHA="$(read_coordinate L0G_RELEASE_SOURCE_SHA)"
RUN_ID="$(read_coordinate L0G_RELEASE_RUN_ID)"
RUN_ATTEMPT="$(read_coordinate L0G_RELEASE_RUN_ATTEMPT)"

if [ "$SOURCE_SCHEMA" != "1" ] || \
   [ "$SOURCE_REPOSITORY" != "$REPOSITORY" ] || \
   [ "$SOURCE_REF" != "refs/heads/${SOURCE_BRANCH}" ] || \
   ! validate_sha "$SOURCE_SHA" || \
   [[ ! "$RUN_ID" =~ ^[1-9][0-9]*$ ]] || \
   [[ ! "$RUN_ATTEMPT" =~ ^[1-9][0-9]*$ ]]; then
  echo "Coordonnées de release statique invalides" >&2
  exit 1
fi
if [ "$SOURCE_SHA" != "$REMOTE_SOURCE_SHA" ]; then
  echo "Refus: built provient de ${SOURCE_SHA}, mais main pointe sur ${REMOTE_SOURCE_SHA}" >&2
  exit 1
fi

# The transport manifest is untrusted. Only bounded, sequential basenames are
# accepted; nothing is sourced or executed from the checkout. Attestation of
# the reassembled archive remains mandatory before listing or extracting it.
PARTS_MANIFEST="${CHECKOUT}/${PARTS_NAME}"
shopt -s nullglob
PART_FILES=("${CHECKOUT}/${ARCHIVE_NAME}".part-*)
shopt -u nullglob
if [ -e "${CHECKOUT}/${TRANSPORT_NAME}" ] || [ -L "${CHECKOUT}/${TRANSPORT_NAME}" ]; then
  marker="${CHECKOUT}/${TRANSPORT_NAME}"
  if [ -f "$marker" ] && [ ! -L "$marker" ] && cmp -s "$marker" <(printf 'L0G_STATIC_TRANSPORT=github-release-delta-v1\n'); then
    DELTA=true
  fi
  if [ ! -f "$marker" ] || [ -L "$marker" ] || \
     [ "$(wc -c <"$marker")" -gt 128 ] || \
     { [ "$DELTA" != true ] && ! cmp -s "$marker" <(printf 'L0G_STATIC_TRANSPORT=github-release-v1\n'); } || \
     [ -e "$ARCHIVE" ] || [ -L "$ARCHIVE" ] || \
     [ -e "$PARTS_MANIFEST" ] || [ -L "$PARTS_MANIFEST" ] || [ "${#PART_FILES[@]}" -ne 0 ]; then
    echo "Transport GitHub Release ambigu ou marqueur invalide" >&2; exit 1
  fi
  command -v curl >/dev/null 2>&1 || { echo 'curl requis pour le transport GitHub Release' >&2; exit 1; }
  # No URL is accepted from Git. Every component comes from already validated
  # coordinates; the repository is local operator configuration.
  [[ "$REPOSITORY" =~ ^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$ ]] || exit 1
  RELEASE_TAG="static-${SOURCE_SHA}-${RUN_ID}-${RUN_ATTEMPT}"
  ARCHIVE="${TMP}/${ARCHIVE_NAME}"
  curl --proto '=https' --proto-redir '=https' --tlsv1.2 \
    --fail --silent --show-error --location --retry 3 \
    --connect-timeout 10 --max-time 300 --max-filesize "$((PART_BYTES * MAX_PARTS))" \
    "https://github.com/${REPOSITORY}/releases/download/${RELEASE_TAG}/${ARCHIVE_NAME}" \
    --output "$ARCHIVE"
  if [ ! -f "$ARCHIVE" ] || [ -L "$ARCHIVE" ] || \
     [ "$(wc -c <"$ARCHIVE")" -le 0 ] || [ "$(wc -c <"$ARCHIVE")" -gt "$((PART_BYTES * MAX_PARTS))" ]; then
    echo 'Archive téléchargée vide, trop grande ou non régulière' >&2; exit 1
  fi
elif [ -e "$PARTS_MANIFEST" ] || [ -L "$PARTS_MANIFEST" ]; then
  if [ -e "$ARCHIVE" ] || [ -L "$ARCHIVE" ] || \
     [ ! -f "$PARTS_MANIFEST" ] || [ -L "$PARTS_MANIFEST" ] || \
     [ "$(wc -c <"$PARTS_MANIFEST")" -gt 4096 ]; then
    echo "Transport statique ambigu ou manifeste invalide" >&2; exit 1
  fi
  PARTS=()
  while IFS= read -r line || [ -n "$line" ]; do
    index="${#PARTS[@]}"
    if [ "$index" -ge "$MAX_PARTS" ] || \
       [[ ! "$line" =~ ^[0-9a-f]{64}\ \ l0g-site\.tar\.gz\.part-[0-9]{3}$ ]]; then
      echo "Ligne de manifeste statique invalide" >&2; exit 1
    fi
    printf -v expected_name '%s.part-%03d' "$ARCHIVE_NAME" "$index"
    part_name="${line#*  }"
    part="${CHECKOUT}/${part_name}"
    if [ "$part_name" != "$expected_name" ] || [ ! -f "$part" ] || [ -L "$part" ]; then
      echo "Fragment statique manquant, mal ordonné ou non régulier" >&2; exit 1
    fi
    part_size="$(wc -c <"$part")"
    if [ "$part_size" -le 0 ] || [ "$part_size" -gt "$PART_BYTES" ]; then
      echo "Taille de fragment statique invalide" >&2; exit 1
    fi
    PARTS+=("$part")
  done <"$PARTS_MANIFEST"
  if [ "${#PARTS[@]}" -eq 0 ] || [ "${#PARTS[@]}" -ne "${#PART_FILES[@]}" ]; then
    echo "Liste de fragments statiques incomplète" >&2; exit 1
  fi
  (cd "$CHECKOUT" && sha256sum -c "$PARTS_NAME")
  ARCHIVE="${TMP}/${ARCHIVE_NAME}"
  cat "${PARTS[@]}" >"$ARCHIVE"
else
  if [ ! -f "$ARCHIVE" ] || [ -L "$ARCHIVE" ] || [ "${#PART_FILES[@]}" -ne 0 ]; then
    echo "Archive statique absente ou transport incomplet" >&2; exit 1
  fi
fi

checksum_line="$(cat "$CHECKSUM")"
checksum_digest="${checksum_line%%  *}"
checksum_name="${checksum_line#*  }"
if [[ ! "$checksum_digest" =~ ^[0-9a-f]{64}$ ]] || [ "$checksum_name" != "$ARCHIVE_NAME" ]; then
  echo "Format de checksum statique inattendu" >&2
  exit 1
fi
printf '%s  %s\n' "$checksum_digest" "$ARCHIVE" | sha256sum -c -

"$GH_BIN" attestation verify "$ARCHIVE" \
  --bundle "$BUNDLE" \
  --repo "$REPOSITORY" \
  --signer-workflow "${REPOSITORY}/.github/workflows/build.yml" \
  --source-ref "refs/heads/${SOURCE_BRANCH}" \
  --source-digest "$SOURCE_SHA" \
  --deny-self-hosted-runners

STAGING="${RELEASES}/.staging-${REMOTE_BUILT_SHA}-$$"
mkdir -- "$STAGING"
if [ "$DELTA" = true ]; then
  inventory="${CHECKOUT}/site-manifest.json.gz"
  [ -f "$inventory" ] && [ ! -L "$inventory" ] && [ "$(wc -c <"$inventory")" -le 4194304 ] || exit 1
  "$GH_BIN" attestation verify "$inventory" --bundle "$BUNDLE" --repo "$REPOSITORY" \
    --signer-workflow "${REPOSITORY}/.github/workflows/build.yml" --source-ref "refs/heads/${SOURCE_BRANCH}" \
    --source-digest "$SOURCE_SHA" --deny-self-hosted-runners
  previous="${TMP}/absent"
  if [ -L "$CURRENT" ]; then
    previous="$(readlink -f "$CURRENT")"
    [[ "$previous" == "$(readlink -f "$RELEASES")/"* ]] || exit 1
  fi
  python3 -I -B "$(dirname "${BASH_SOURCE[0]}")/l0g-static-release.py" restore "$inventory" "$RELEASE_TAG" \
    "$ARCHIVE" "$COORDINATES" "$previous" "$STAGING" "$TMP" "$REPOSITORY" "$GH_BIN"
else
  ARCHIVE_LIST="${TMP}/archive.list"
  tar -tzf "$ARCHIVE" >"$ARCHIVE_LIST"
  if [ ! -s "$ARCHIVE_LIST" ]; then
    echo "Archive statique vide" >&2
    exit 1
  fi
  while IFS= read -r entry; do
    case "$entry" in
      ./|./*) ;;
      *) echo "Chemin hors racine dans l'archive: $entry" >&2; exit 1 ;;
    esac
    case "/${entry#./}/" in
      */../*) echo "Traversée de chemin dans l'archive: $entry" >&2; exit 1 ;;
    esac
  done <"$ARCHIVE_LIST"
  if tar -tvzf "$ARCHIVE" | awk '
    substr($1, 1, 1) != "-" && substr($1, 1, 1) != "d" { bad = 1 }
    END { exit(bad ? 0 : 1) }
  '; then
    echo "L'archive contient un lien ou un type de fichier spécial" >&2
    exit 1
  fi

  tar --extract --gzip --file "$ARCHIVE" --directory "$STAGING" \
    --no-same-owner --no-same-permissions
fi
[ -f "${STAGING}/index.html" ] || {
  echo "Release statique sans index.html" >&2
  exit 1
}
[ -f "${STAGING}/${COORDINATES_NAME}" ] || {
  echo "Release statique sans coordonnées de provenance attestées" >&2
  exit 1
}
cmp -s "$COORDINATES" "${STAGING}/${COORDINATES_NAME}" || {
  echo "Les coordonnées de provenance diffèrent entre built et l'archive attestée" >&2
  exit 1
}

# Ferme la fenêtre de course entre le premier ls-remote et la bascule.
LATEST_REFS="$(read_remote_refs)"
LATEST_SOURCE_SHA="$(remote_sha "$LATEST_REFS" "$SOURCE_BRANCH")"
LATEST_BUILT_SHA="$(remote_sha "$LATEST_REFS" "$ARTIFACT_BRANCH")"
if [ "$LATEST_SOURCE_SHA" != "$REMOTE_SOURCE_SHA" ] || [ "$LATEST_BUILT_SHA" != "$REMOTE_BUILT_SHA" ]; then
  echo "Les références distantes ont changé pendant la vérification; activation annulée" >&2
  exit 1
fi

TS="$(date +%Y%m%d%H%M%S)"
TARGET="${RELEASES}/${TS}-${REMOTE_BUILT_SHA}"
mv "$STAGING" "$TARGET"
STAGING=""
chmod -R u=rwX,go=rX "$TARGET"

NEXT_LINK="${BASE}/.current-$$"
ln -s "$TARGET" "$NEXT_LINK"
mv -Tf "$NEXT_LINK" "$CURRENT"

printf '%s\n' "$REMOTE_BUILT_SHA" >"${BASE}/.last_built_sha.tmp"
mv -f "${BASE}/.last_built_sha.tmp" "${BASE}/.last_built_sha"
printf '%s\n' "$SOURCE_SHA" >"${BASE}/.last_source_sha.tmp"
mv -f "${BASE}/.last_source_sha.tmp" "${BASE}/.last_source_sha"

echo "Déployé ${TS}: main=${SOURCE_SHA} built=${REMOTE_BUILT_SHA} run=${RUN_ID}/${RUN_ATTEMPT}"

CURRENT_TARGET="$(readlink -f "$CURRENT")"
OLD_RELEASE_LIST="${TMP}/old-releases.list"
ls -1dt "$RELEASES"/*/ 2>/dev/null | tail -n "+$((KEEP + 1))" >"$OLD_RELEASE_LIST" || true
while IFS= read -r old; do
  old="${old%/}"
  case "$old" in
    "$RELEASES"/*)
      if [ "$old" != "$CURRENT_TARGET" ]; then
        rm -rf -- "$old"
      fi
      ;;
    *) echo "Chemin de purge refusé: $old" >&2; exit 1 ;;
  esac
done <"$OLD_RELEASE_LIST"

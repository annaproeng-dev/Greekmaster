#!/usr/bin/env bash
# Upload Greek Verbs to the DigitalOcean VPS over SSH.
set -Eeuo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd -- "${SCRIPT_DIR}/.." && pwd)"

usage() {
  cat <<'HELP'
Usage: ./deploy/deploy.sh [--dry-run]

Deploy the website and Telegram bot containers to DigitalOcean.
The partial release options below apply only to legacy systemd installations.
Configuration: deploy/.env (see deploy/.env.example), or environment variables.
--dry-run  Prepare the container release locally and display both image tags.
--runtime-only Preserve and verify the entire live legal bundle; deploy runtime only.
--alternative-only Deploy only /alternative and its assets; preserve the live app.
--home-only Publish the prepared home release, preserving trainer/API/legal files.
--hide-alternative Remove public access to /alternative; keep a server backup.
-h, --help Show help.
HELP
}
DRY_RUN=false
RUNTIME_ONLY=false
ALTERNATIVE_ONLY=false
HIDE_ALTERNATIVE=false
HOME_ONLY=false
for arg in "$@"; do
  case "$arg" in
    --dry-run) DRY_RUN=true ;;
    --runtime-only) RUNTIME_ONLY=true ;;
    --alternative-only) ALTERNATIVE_ONLY=true ;;
    --hide-alternative) HIDE_ALTERNATIVE=true ;;
    --home-only) HOME_ONLY=true ;;
    -h|--help) usage; exit 0 ;;
    *) printf 'Unknown option: %s\n' "$arg" >&2; exit 2 ;;
  esac
done

# This is a trusted local shell configuration file; never upload it.
if [[ -f "$SCRIPT_DIR/.env" ]]; then
  source "$SCRIPT_DIR/.env"
fi
DEPLOY_HOST="${DEPLOY_HOST:-161.35.40.15}"
DEPLOY_USER="${DEPLOY_USER:-root}"
DEPLOY_PORT="${DEPLOY_PORT:-22}"
DEPLOY_PATH="${DEPLOY_PATH:-/var/www/greek-verbs}"
DEPLOY_PASSWORD="${DEPLOY_PASSWORD:-}"

# Restrict values that will be interpreted by the remote shell.
[[ "$DEPLOY_HOST" =~ ^[a-zA-Z0-9][a-zA-Z0-9.-]*$ ]] || { echo 'Invalid DEPLOY_HOST' >&2; exit 2; }
[[ "$DEPLOY_USER" =~ ^[a-zA-Z_][a-zA-Z0-9_-]*$ ]] || { echo 'Invalid DEPLOY_USER' >&2; exit 2; }
[[ "$DEPLOY_PORT" =~ ^[0-9]+$ ]] && (( 10#$DEPLOY_PORT > 0 && 10#$DEPLOY_PORT < 65536 )) || { echo 'Invalid DEPLOY_PORT' >&2; exit 2; }
[[ "$DEPLOY_PATH" =~ ^/[a-zA-Z0-9_/-]+$ && "$DEPLOY_PATH" != / && "$DEPLOY_PATH" != *..* ]] || { echo 'Invalid DEPLOY_PATH' >&2; exit 2; }

for command in rsync ssh; do
  command -v "$command" >/dev/null || { printf 'Required command missing: %s\n' "$command" >&2; exit 1; }
done
AUTH=(env)
ASKPASS_DIR=""
cleanup() {
  unset SSHPASS DEPLOY_PASSWORD
  if [[ -n "${CONTAINER_STAGE:-}" ]]; then rm -rf -- "$CONTAINER_STAGE"; fi
  if [[ -n "${RELEASE_FILES:-}" ]]; then rm -f -- "$RELEASE_FILES"; fi
  if [[ -n "$ASKPASS_DIR" ]]; then rm -rf -- "$ASKPASS_DIR"; fi
}
trap cleanup EXIT
if [[ -n "$DEPLOY_PASSWORD" ]]; then
  if command -v sshpass >/dev/null; then
    export SSHPASS="$DEPLOY_PASSWORD"
    AUTH=(sshpass -e)
  else
    ASKPASS_DIR="$(mktemp -d)"
    printf '#!/bin/sh\nprintf "%%s\\n" "$DEPLOY_PASSWORD"\n' > "$ASKPASS_DIR/askpass"
    chmod 700 "$ASKPASS_DIR/askpass"
    export DEPLOY_PASSWORD SSH_ASKPASS="$ASKPASS_DIR/askpass" SSH_ASKPASS_REQUIRE=force DISPLAY="${DISPLAY:-:0}"
  fi
fi
SSH=(ssh -p "$DEPLOY_PORT" -o StrictHostKeyChecking=ask -o ConnectTimeout=15)
TARGET="$DEPLOY_USER@$DEPLOY_HOST"

if [[ "$RUNTIME_ONLY" == false && "$HOME_ONLY" == false && "$HIDE_ALTERNATIVE" == false && "$ALTERNATIVE_ONLY" == false ]]; then
  python3 "$PROJECT_ROOT/scripts/build_legal.py" --check
  python3 "$PROJECT_ROOT/scripts/build_routes.py" --check
  CONTAINER_STAGE=$(mktemp -d)
  LEGAL_ARGS=()
  if ! python3 "$PROJECT_ROOT/scripts/build_legal.py" --release --check; then
    echo 'Keeping the verified legal bundle from the active release.'
    LEGAL_ARGS+=(--keep-live-legal)
  fi
  python3 "$SCRIPT_DIR/containers/stage.py" "$CONTAINER_STAGE" "${LEGAL_ARGS[@]}"
  cat "$CONTAINER_STAGE/images.env"
  if [[ "$DRY_RUN" == true ]]; then
    exit 0
  fi

  CONTAINER_ROOT="${DEPLOY_PATH}-containers"
  REMOTE_RELEASE=$("${AUTH[@]}" "${SSH[@]}" "$TARGET" \
    "mkdir -p '$CONTAINER_ROOT/releases' && mktemp -d '$CONTAINER_ROOT/releases/release.XXXXXXXX'")
  [[ "$REMOTE_RELEASE" == "$CONTAINER_ROOT"/releases/release.* && "$REMOTE_RELEASE" =~ ^/[a-zA-Z0-9_./-]+$ ]]
  "${AUTH[@]}" rsync -azc --no-owner --no-group --link-dest="$CONTAINER_ROOT/current" \
    -e "ssh -p $DEPLOY_PORT -o StrictHostKeyChecking=ask -o ConnectTimeout=15" \
    "$CONTAINER_STAGE/" "$TARGET:$REMOTE_RELEASE/"
  "${AUTH[@]}" "${SSH[@]}" "$TARGET" "bash '$REMOTE_RELEASE/release.sh' '$DEPLOY_PATH'"
  exit 0
fi

if [[ "$HOME_ONLY" == true ]]; then
  if [[ "$DRY_RUN" == true ]]; then
    python3 "$SCRIPT_DIR/deploy_home.py" --host "$DEPLOY_HOST" --user "$DEPLOY_USER" --port "$DEPLOY_PORT" --path "$DEPLOY_PATH" --dry-run
  else
    python3 "$SCRIPT_DIR/deploy_home.py" --host "$DEPLOY_HOST" --user "$DEPLOY_USER" --port "$DEPLOY_PORT" --path "$DEPLOY_PATH"
  fi
  exit $?
fi

if [[ "$HIDE_ALTERNATIVE" == true ]]; then
  if [[ "$DRY_RUN" == true ]]; then
    echo 'Would hide /alternative and /alternative.html, preserving a backup.'
  else
    python3 "$SCRIPT_DIR/deploy_alternative.py" --host "$DEPLOY_HOST" --user "$DEPLOY_USER" --port "$DEPLOY_PORT" --path "$DEPLOY_PATH" --hide
  fi
  exit $?
fi

if [[ "$ALTERNATIVE_ONLY" == true ]]; then
  if [[ "$DRY_RUN" == true ]]; then
    python3 "$SCRIPT_DIR/deploy_alternative.py" --host "$DEPLOY_HOST" --user "$DEPLOY_USER" --port "$DEPLOY_PORT" --path "$DEPLOY_PATH" --dry-run
  else
    python3 "$SCRIPT_DIR/deploy_alternative.py" --host "$DEPLOY_HOST" --user "$DEPLOY_USER" --port "$DEPLOY_PORT" --path "$DEPLOY_PATH"
  fi
  exit $?
fi

printf 'DigitalOcean: %s:%s\n' "$TARGET" "$DEPLOY_PATH"
if [[ "$DRY_RUN" == false ]]; then
  "${AUTH[@]}" "${SSH[@]}" "$TARGET" "mkdir -p -- '$DEPLOY_PATH'"
fi
OPTIONS=(-az --itemize-changes)
if [[ "$DRY_RUN" == true ]]; then OPTIONS+=(--dry-run); fi
# Do not delete remote files: the VPS may hold persistent data or configuration.
# Validate generated documents and use the same public manifest as the HTTP server.
if [[ "$RUNTIME_ONLY" == true ]]; then
  python3 "$PROJECT_ROOT/scripts/build_legal.py" --check
else
  python3 "$PROJECT_ROOT/scripts/build_legal.py" --release --check
fi
python3 "$PROJECT_ROOT/scripts/build_routes.py" --check
RELEASE_FILES="$(mktemp)"
if [[ "$RUNTIME_ONLY" == true ]]; then
  python3 "$PROJECT_ROOT/scripts/release_files.py" --runtime-only > "$RELEASE_FILES"
else
  python3 "$PROJECT_ROOT/scripts/release_files.py" > "$RELEASE_FILES"
fi
if [[ "$RUNTIME_ONLY" == true && "$DRY_RUN" == false ]]; then
  LEGAL_SNAPSHOT="/var/backups/greek-verbs/legal-before-runtime-$(date -u +%Y%m%dT%H%M%SZ)"
  "${AUTH[@]}" "${SSH[@]}" "$TARGET" "cd '$DEPLOY_PATH' && python3 -c 'import api.legal' && mkdir -p /var/backups/greek-verbs && tar -cf '$LEGAL_SNAPSHOT.tar' legal/config.json legal-manifest.json privacy.html privacy.en.html terms.html terms.en.html && sha256sum legal/config.json legal-manifest.json privacy.html privacy.en.html terms.html terms.en.html > '$LEGAL_SNAPSHOT.sha256'"
fi
"${AUTH[@]}" rsync "${OPTIONS[@]}" --chmod=Dgo=rx,Fgo=r --files-from="$RELEASE_FILES" \
  -e "ssh -p $DEPLOY_PORT -o StrictHostKeyChecking=ask -o ConnectTimeout=15" \
  "$PROJECT_ROOT/" "$TARGET:$DEPLOY_PATH/"
rm -f -- "$RELEASE_FILES"
if [[ "$DRY_RUN" == true ]]; then
  printf 'Preview complete. No remote files changed.\n'
else
  if [[ "$RUNTIME_ONLY" == true ]]; then
    "${AUTH[@]}" "${SSH[@]}" "$TARGET" "cd '$DEPLOY_PATH' && sha256sum -c '$LEGAL_SNAPSHOT.sha256' && python3 -c 'import api.legal'"
  fi
  "${AUTH[@]}" "${SSH[@]}" "$TARGET" "systemctl try-restart greek-verbs.service && systemctl is-active --quiet greek-verbs.service"
  printf 'Upload complete: https://greekmaster.com/\n'
fi

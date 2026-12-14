#!/usr/bin/env bash
# Run from a complete, uploaded release directory on the Docker host.
set -Eeuo pipefail

release=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
root=$(dirname -- "$(dirname -- "$release")")
config=/etc/greek-master/compose.env
exec 9>"$root/deploy.lock"
flock 9

for file in "$config" /etc/greek-master/site.env /etc/greek-master/bot.env; do
  if [[ ! -f "$file" ]]; then
    echo "Missing $file. Follow the first deployment instructions." >&2
    exit 1
  fi
done

compose() {
  local directory=$1
  shift
  docker compose --env-file "$config" --env-file "$directory/images.env" \
    -f "$directory/compose.yaml" "$@"
}

if [[ ${2:-} != --prepare-only ]]; then
  for service in greek-verbs.service greek-master-telegram.service greek-master-bot.service; do
    if systemctl is-active --quiet "$service"; then
      echo "Legacy service $service is running. Complete the Docker cutover first." >&2
      exit 1
    fi
  done
fi

if [[ -f "$release/keep-live-legal" ]]; then
  legal_source=$1
  if [[ -L "$root/current" ]]; then
    legal_source="$root/current/site"
  fi
  python3 -B "$release/release_fileset.py" "$release" "$legal_source"
  (cd "$release/site" && python3 -B -c 'import api.legal')
  rm -- "$release/keep-live-legal"
fi

compose "$release" config --format json | python3 -c '
import json
import sys
bot = json.load(sys.stdin)["services"]["bot"]["environment"]
if not (bot.get("TELEGRAM_BOT_TOKEN") or "").strip():
    sys.exit("The Telegram bot token is missing from the server configuration.")
'
image_list=$(compose "$release" config --images)
mapfile -t images <<< "$image_list"
for image in "${images[@]}"; do
  if ! docker image inspect "$image" >/dev/null 2>&1; then
    service=${image%%:*}
    compose "$release" build "${service#greek-master-}"
  fi
done

if [[ ${2:-} == --prepare-only ]]; then
  exit 0
fi

if compose "$release" up -d --no-build --wait --wait-timeout 90; then
  ln -sfn -- "$release" "$root/current.next"
  mv -Tf -- "$root/current.next" "$root/current"
  exit 0
fi

if [[ -L "$root/current" ]]; then
  echo 'Release failed health checks. Restoring previous containers.' >&2
  compose "$(readlink "$root/current")" up -d --no-build --wait --wait-timeout 90
else
  echo 'First release failed health checks. Stopping failed release containers.' >&2
  compose "$release" down
fi
exit 1

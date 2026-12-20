#!/usr/bin/env bash
set -euo pipefail

image=$1
name=$2
port=$3
backup="$name-previous"

command -v curl >/dev/null
docker network inspect app-network >/dev/null
docker pull "$image"

previous=false
if docker container inspect "$name" >/dev/null 2>&1; then
  docker rename "$name" "$backup"
  previous=true
fi

rollback() {
  if [[ -n "${replacement:-}" ]]; then
    docker logs --tail 50 "$replacement" || true
    docker rm -f "$replacement"
  fi
  if [[ "$previous" == true ]]; then
    docker rename "$backup" "$name"
    docker start "$name"
  fi
  exit 1
}

if [[ "$previous" == true ]]; then
  docker stop "$backup" || rollback
fi
replacement=$(docker create --name "$name" --network app-network \
  --restart unless-stopped -e HOSTNAME=0.0.0.0 -p "127.0.0.1:$port:3000" "$image") || rollback
docker start "$replacement" || rollback
curl --fail --silent --show-error --retry 10 --retry-delay 2 --retry-all-errors \
  --max-time 10 --output /dev/null "http://127.0.0.1:$port/" || rollback

if [[ "$previous" == true ]]; then
  docker rm "$backup"
fi

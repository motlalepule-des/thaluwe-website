#!/usr/bin/env bash
# Compares every file in dist/ with what the website really serves, byte for byte. Fails and names each one that differs.
# An FTP server can cut a file short and still report success, so the upload's own word is not enough.
set -euo pipefail

: "${ORIGIN:?Set ORIGIN, for example https://thaluwe.co.za}"
dist="${DIST:-dist}"
live="$(mktemp)"
trap 'rm -f "$live"' EXIT
bad=0 count=0

while IFS= read -r -d '' file; do
  path="${file#"$dist"/}"
  count=$((count + 1))
  # The query makes any cache on the way ask the server again.
  if ! curl -sS --fail --retry 2 --max-time 30 -o "$live" "$ORIGIN/$path?check=$RANDOM$RANDOM"; then
    echo "$path does not open"
    bad=$((bad + 1))
  elif ! cmp -s "$file" "$live"; then
    echo "$path differs: $(stat -c %s "$live") bytes live, $(stat -c %s "$file") in the build"
    bad=$((bad + 1))
  fi
done < <(find "$dist" -type f ! -name .htaccess ! -name staticwebapp.config.json -print0)

((count > 0)) || { echo "There is nothing in $dist"; exit 1; }
((bad == 0)) || { echo "$bad of $count files are not right"; exit 1; }
echo "All $count files match the build"

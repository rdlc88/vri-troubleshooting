#!/usr/bin/env bash
# Builds the-freeze.html from src/the-freeze.template.html by embedding
# every image in assets/ so the result is ONE self-contained file
# (what a Rise Code block needs).
set -euo pipefail
cd "$(dirname "$0")"

peeps="{"
for f in assets/peeps/*.svg; do
  key=$(basename "$f" .svg)
  peeps+="\"$key\":\"data:image/svg+xml;base64,$(base64 -w0 "$f")\","
done
peeps="${peeps%,}}"

icons="{"
for f in assets/icons/*.svg; do
  key=$(basename "$f" .svg)
  svg=$(grep -v '^<!--' "$f" | sed 's/class="[^"]*"//; s/width="24"//; s/height="24"//' | tr '\n' ' ' | tr -s ' ' | sed 's/"/\\"/g')
  icons+="\"$key\":\"$svg\","
done
icons="${icons%,}}"

tmpl=$(cat src/the-freeze.template.html)
tmpl="${tmpl/__PEEPS__/$peeps}"
tmpl="${tmpl/__ICONS__/$icons}"
printf '%s\n' "$tmpl" > the-freeze.html
echo "Built the-freeze.html ($(wc -c < the-freeze.html) bytes)"

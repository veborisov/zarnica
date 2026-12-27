#!/bin/sh
# собирает index.html из src/ и проверяет синтаксис
cd "$(dirname "$0")"
cat src/[1-8]*.js > /tmp/zarnica_all.js && node --check /tmp/zarnica_all.js || exit 1
cat src/00_head.html /tmp/zarnica_all.js src/99_tail.html > index.html
v=$(sed -n "s/^const VER='\([0-9.]*\)'.*/\1/p" src/10_core.js)
[ -n "$v" ] || { echo "нет VER в src/10_core.js"; exit 1; }
printf '{"version":"%s"}\n' "$v" > version.json
echo "v$v ok $(wc -c < index.html) bytes"

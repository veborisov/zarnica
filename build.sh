#!/bin/sh
# собирает index.html из src/ и проверяет синтаксис
cd "$(dirname "$0")"
cat src/[1-8]*.js > /tmp/zarnica_all.js && node --check /tmp/zarnica_all.js || exit 1
cat src/00_head.html /tmp/zarnica_all.js src/99_tail.html > index.html
echo "ok $(wc -c < index.html) bytes"

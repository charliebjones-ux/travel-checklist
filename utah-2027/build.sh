#!/bin/sh
# Wraps page.html (the source) into index.html, the copy GitHub Pages serves.
cd "$(dirname "$0")" || exit 1
LIVE=https://claude.ai/artifact/Q7vEvFx2Qa6DDdB9PfWdpo
{ printf '%s\n' '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex"><style>body{margin:0}[hidden]{display:none!important}</style></head><body><script src="store.js"></script>'
  sed "s#__LIVE_URL__#$LIVE#" page.html; echo '</body></html>'; } > index.html

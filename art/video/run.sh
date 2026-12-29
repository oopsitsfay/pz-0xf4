#!/bin/bash
# run.sh <outdir> [times]  (FONTS = folder holding @fontsource)
node "$(dirname "$0")/pilot.cjs" $FONTS/gochi-hand/files/gochi-hand-latin-400-normal.woff2 $FONTS/luckiest-guy/files/luckiest-guy-latin-400-normal.woff2 "$(dirname "$0")/voice-a-env.json" "$@"

#!/bin/bash
# FONTS=<@fontsource folder> bash short.sh <script.cjs> <outdir> [times]
node "$(dirname "$0")/$1" $FONTS/gochi-hand/files/gochi-hand-latin-400-normal.woff2 $FONTS/luckiest-guy/files/luckiest-guy-latin-400-normal.woff2 "${@:2}"

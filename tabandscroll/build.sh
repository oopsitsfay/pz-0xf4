#!/bin/bash
# Makes previews and the size list after new files are added to assets/full
cd "$(dirname "$0")"
for f in assets/full/*; do b=$(basename "${f%.*}"); o=assets/thumb/$b.webp; [ "$o" -nt "$f" ] && continue
 case "$f" in *.mp4) ffmpeg -y -v error -ss 12.4 -i "$f" -frames:v 1 -vf scale=720:-1 /tmp/p.png && convert /tmp/p.png -quality 84 "$o";; *) convert "$f" -resize '760x760>' -quality 84 "$o";; esac; done
{ echo 'const SIZES={'; for f in assets/full/*; do case "$f" in *.mp4) d=$(ffprobe -v error -select_streams v -show_entries stream=width,height -of csv=p=0 "$f");; *) d=$(identify -format '%w,%h' "$f");; esac
 k=$(stat -c %s "$f"); [ $k -gt 1000000 ] && z="$(awk "BEGIN{printf \"%.1f\",$k/1e6}") MB" || z="$((k/1000)) KB"; echo "\"$(basename "$f")\":{w:${d%,*},h:${d#*,},k:\"$z\"},"; done; echo '};'; } > sizes.js

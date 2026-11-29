#!/usr/bin/env bash
# Kullanım: make_video.sh <story.jpg> <muzik.mp3> <cikti.mp4> [sure_sn]
# Menü görselini (1080x1920) seçilen müzikle Instagram story videosuna çevirir.
# Süre: verilmezse min(parça süresi, 20) sn. Instagram story limiti 3–60 sn.
set -euo pipefail
IMG="$1"; AUD="$2"; OUT="$3"
TRK=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$AUD")
DUR="${4:-$(python3 -c "print(round(min(float('$TRK'),20.0),2))")}"
FADE_OUT=$(python3 -c "print(max(float('$DUR')-1.5,0))")
ffmpeg -y -hide_banner -loglevel error \
  -loop 1 -framerate 30 -i "$IMG" -i "$AUD" -t "$DUR" \
  -vf "scale=1080:1920,format=yuv420p" -c:v libx264 -preset veryfast -tune stillimage -crf 20 -r 30 \
  -af "afade=t=in:st=0:d=0.5,afade=t=out:st=${FADE_OUT}:d=1.5,loudnorm=I=-16:TP=-1.5:LRA=11" \
  -c:a aac -b:a 192k -ar 44100 -movflags +faststart -shortest "$OUT"
ffprobe -v error -show_entries format=duration,size -of default=nw=1 "$OUT"

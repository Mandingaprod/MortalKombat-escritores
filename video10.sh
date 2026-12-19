#!/bin/sh
set -eu
node video10.cjs "$1"
ffmpeg -v error -y -i ensayo.mp4 -f s16le -ar 24000 -ac 1 -i ensayo.raw -i capitulos.txt -map_metadata 2 -map_chapters 2 -c:v copy -c:a aac -b:a 128k -movflags +faststart "$2"

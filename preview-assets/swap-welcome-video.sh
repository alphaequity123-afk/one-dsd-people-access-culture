#!/usr/bin/env bash
# Replaces the One DSD welcome video with the 1080p H.264 version, keeping the 8K original as a backup.
set -euo pipefail
B=gs://pac-dsd-welcome-757049950222/one-dsd-welcome/v1
NEW=https://media.githubusercontent.com/media/alphaequity123-afk/one-dsd-people-access-culture/preview/hero-8k-20261210/preview-assets/one-dsd-welcome-1080p.mp4
EXPECT=167057391
gcloud config set project project-a2308cbb-5248-45d0-9aa >/dev/null 2>&1
if ! gcloud storage ls "$B/video-8k-original.mp4" >/dev/null 2>&1; then
  echo "backing up 8K original..."; gcloud storage cp "$B/video.mp4" "$B/video-8k-original.mp4" --quiet
fi
echo "downloading new 1080p file..."; curl -sS -fL -o /tmp/welcome-1080p.mp4 "$NEW"
[ "$(stat -c%s /tmp/welcome-1080p.mp4)" = "$EXPECT" ] || { echo "SIZE MISMATCH, stopping"; exit 1; }
echo "uploading..."; gcloud storage cp /tmp/welcome-1080p.mp4 "$B/video.mp4" --content-type=video/mp4 --quiet
rm -f /tmp/welcome-1080p.mp4
echo "--- bucket now:"; gcloud storage ls -l "$B/"
echo "--- SWAP DONE"

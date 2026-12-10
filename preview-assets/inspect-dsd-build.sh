#!/usr/bin/env bash
# Read-only: the image the live DSD service runs and the exact build steps that produced it.
gcloud config set project project-a2308cbb-5248-45d0-9aa >/dev/null 2>&1
clear
IMG=$(gcloud run services describe one-dsd-pac-rust --region=us-central1 --format='value(spec.template.spec.containers[0].image)')
echo "LIVE IMAGE: $IMG"
TAG=${IMG##*:}
ID=$(gcloud builds list --region=us-central1 --limit=40 --format='value(id,images[0])' | grep ":$TAG\$" | head -1 | cut -f1)
echo "BUILD: $ID"
gcloud builds describe "$ID" --region=us-central1 --format=json | python3 -c '
import json,sys
d=json.load(sys.stdin)
for s in d.get("steps",[]): print("STEP", s.get("name"), " ".join(s.get("args",[])))
print("MACHINE", d.get("options",{}).get("machineType"), "TIMEOUT", d.get("timeout"))'
echo "--- done"

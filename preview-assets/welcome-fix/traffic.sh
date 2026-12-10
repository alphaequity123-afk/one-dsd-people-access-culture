#!/usr/bin/env bash
# Shows the DSD service's revisions and traffic, then sends all traffic to the newest revision built from a welcomefix image.
gcloud config set project project-a2308cbb-5248-45d0-9aa >/dev/null 2>&1
clear
R=us-central1; SVC=one-dsd-pac-rust
echo "--- traffic now"
gcloud run services describe $SVC --region=$R --format='value(status.traffic)' | tr ';' '\n' | head -5
echo "--- newest revisions"
gcloud run revisions list --service=$SVC --region=$R --limit=4 --format='value(metadata.name,spec.containers[0].image.basename())'
NEW=$(gcloud run revisions list --service=$SVC --region=$R --limit=6 --format='value(metadata.name,spec.containers[0].image)' | grep welcomefix | head -1 | cut -f1)
if [ -z "$NEW" ]; then echo "NO WELCOMEFIX REVISION"; exit 1; fi
echo "--- routing 100% to $NEW"
gcloud run services update-traffic $SVC --region=$R --to-revisions="$NEW=100" --quiet 2>&1 | tail -2
echo "--- TRAFFIC DONE"

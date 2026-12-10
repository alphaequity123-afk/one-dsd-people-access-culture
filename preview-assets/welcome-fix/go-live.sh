#!/usr/bin/env bash
# Sends 100% of DSD traffic to the newest staged welcome-fix revision (wf2...). Previous revision: one-dsd-pac-rust-00119-zok.
set -euo pipefail
gcloud config set project project-a2308cbb-5248-45d0-9aa >/dev/null 2>&1
clear; R=us-central1; SVC=one-dsd-pac-rust
NEW=$(gcloud run revisions list --service=$SVC --region=$R --format='value(metadata.name)' --filter='metadata.name~wf2' --sort-by=~metadata.creationTimestamp --limit=1)
[ -n "$NEW" ] || { echo "NO STAGED REVISION"; exit 1; }
echo "ROUTING 100% TO $NEW"
gcloud run services update-traffic $SVC --region=$R --to-revisions="$NEW=100" --quiet 2>&1 | grep -E "100|Done|ERROR" | head -3
echo "ROLLBACK: gcloud run services update-traffic $SVC --region=$R --to-revisions=one-dsd-pac-rust-00119-zok=100"
echo "--- LIVE DONE"

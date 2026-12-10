#!/usr/bin/env bash
# Creates a new DSD revision from the built welcome-fix image with NO traffic and a "welcomefix" test address.
gcloud config set project project-a2308cbb-5248-45d0-9aa >/dev/null 2>&1
clear
R=us-central1; SVC=one-dsd-pac-rust
IMG=us-central1-docker.pkg.dev/project-a2308cbb-5248-45d0-9aa/pac/one-dsd-pac-web:welcomefix-12101643
gcloud artifacts docker images describe "$IMG" --format='value(image_summary.digest)' || { echo "IMAGE MISSING"; exit 1; }
gcloud run deploy $SVC --region=$R --image "$IMG" --revision-suffix="wf$(date +%H%M%S)" --no-traffic --tag=welcomefix --quiet 2>&1 | tail -4
echo "--- STAGE DONE"

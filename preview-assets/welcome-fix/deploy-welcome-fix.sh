#!/usr/bin/env bash
# Builds a patched copy of the exact image the live One DSD site runs (welcome player fix only) and deploys it.
set -euo pipefail
P=project-a2308cbb-5248-45d0-9aa; R=us-central1; SVC=one-dsd-pac-rust
RAW=https://raw.githubusercontent.com/alphaequity123-afk/one-dsd-people-access-culture/preview/hero-8k-20261210/preview-assets/welcome-fix
gcloud config set project "$P" >/dev/null 2>&1
clear
LIVE=$(gcloud run services describe $SVC --region=$R --format='value(status.latestReadyRevisionName)')
IMG=$(gcloud run revisions describe "$LIVE" --region=$R --format='value(status.imageDigest)')
echo "LIVE REVISION: $LIVE"; echo "BASE: ${IMG##*@}"
W=$(mktemp -d); cd "$W"
curl -sSf -o patch.mjs "$RAW/patch.mjs"
cat > Dockerfile <<EOF
FROM $IMG
USER root
COPY patch.mjs /tmp/patch.mjs
RUN node /tmp/patch.mjs && rm /tmp/patch.mjs && chown -R node:node /app/.next
USER node
EOF
TAG=us-central1-docker.pkg.dev/$P/pac/one-dsd-pac-web:welcomefix-$(date +%m%d%H%M)
echo "BUILDING $TAG"
gcloud builds submit --region=$R --tag "$TAG" . --quiet 2>&1 | grep -E "patched|updated|not found|stopping|ERROR|STATUS|SUCCESS|FAILURE" || true
gcloud artifacts docker images describe "$TAG" >/dev/null 2>&1 || { echo "BUILD FAILED - live site unchanged"; exit 1; }
echo "DEPLOYING"
gcloud run deploy $SVC --region=$R --image "$TAG" --quiet 2>&1 | tail -3
echo "ROLLBACK IF NEEDED: gcloud run services update-traffic $SVC --region=$R --to-revisions=$LIVE=100"
echo "--- DEPLOY DONE"

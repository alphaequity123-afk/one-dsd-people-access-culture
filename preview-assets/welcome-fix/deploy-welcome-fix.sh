#!/usr/bin/env bash
# Builds a patched copy of the exact image the live One DSD site runs (welcome player fix only) and deploys it.
# No source upload: the build fetches patch.mjs itself.
set -euo pipefail
P=project-a2308cbb-5248-45d0-9aa; R=us-central1; SVC=one-dsd-pac-rust
RAW=https://raw.githubusercontent.com/alphaequity123-afk/one-dsd-people-access-culture/preview/hero-8k-20261210/preview-assets/welcome-fix
gcloud config set project "$P" >/dev/null 2>&1
clear
LIVE=$(gcloud run services describe $SVC --region=$R --format='value(status.latestReadyRevisionName)')
IMG=$(gcloud run revisions describe "$LIVE" --region=$R --format='value(status.imageDigest)')
TAG=us-central1-docker.pkg.dev/$P/pac/one-dsd-pac-web:welcomefix-$(date +%m%d%H%M)
echo "LIVE REVISION: $LIVE"; echo "BUILDING $TAG"
W=$(mktemp -d); cd "$W"
cat > cloudbuild.yaml <<EOF
steps:
- name: gcr.io/cloud-builders/curl
  args: ['-sSf', '-o', 'patch.mjs', '$RAW/patch.mjs']
- name: gcr.io/cloud-builders/docker
  entrypoint: bash
  args:
  - -c
  - |
    printf 'FROM $IMG\nUSER root\nCOPY patch.mjs /tmp/patch.mjs\nRUN node /tmp/patch.mjs && rm /tmp/patch.mjs && chown -R node:node /app/.next\nUSER node\n' > Dockerfile
    docker build -t $TAG .
images: ['$TAG']
timeout: 1800s
EOF
gcloud builds submit --no-source --config=cloudbuild.yaml --region=$R --quiet > build.log 2>&1 || true
grep -E "patched|updated with|not found|stopping|ERROR|FAILURE" build.log | head -8 || true
gcloud artifacts docker images describe "$TAG" >/dev/null 2>&1 || { echo "BUILD FAILED - live site unchanged"; tail -5 build.log; exit 1; }
echo "DEPLOYING"
gcloud run deploy $SVC --region=$R --image "$TAG" --quiet 2>&1 | tail -3
echo "ROLLBACK IF NEEDED: gcloud run services update-traffic $SVC --region=$R --to-revisions=$LIVE=100"
echo "--- DEPLOY DONE"

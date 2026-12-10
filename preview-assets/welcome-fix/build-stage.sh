#!/usr/bin/env bash
# Patches the original live DSD image (revision 00119-zok) with the welcome player fix,
# then stages it as a new revision with NO traffic at the "welcomefix" test address.
set -euo pipefail
P=project-a2308cbb-5248-45d0-9aa; R=us-central1; SVC=one-dsd-pac-rust
RAW=https://raw.githubusercontent.com/alphaequity123-afk/one-dsd-people-access-culture/preview/hero-8k-20261210/preview-assets/welcome-fix
BASE=us-central1-docker.pkg.dev/$P/pac/one-dsd-pac-web@sha256:ee2cab996fcfeab535ac229e1ecc6265efd2c3501b22f7f47771243a6be7330b
TAG=us-central1-docker.pkg.dev/$P/pac/one-dsd-pac-web:welcomefix2-$(date +%m%d%H%M)
gcloud config set project "$P" >/dev/null 2>&1
clear; echo "BUILDING $TAG"
W=$(mktemp -d); cd "$W"
cat > cloudbuild.yaml <<EOF
steps:
- name: gcr.io/cloud-builders/curl
  args: ['-sSf', '-o', 'patch.mjs', '$RAW/patch.mjs?v=$(date +%s)']
- name: gcr.io/cloud-builders/docker
  entrypoint: bash
  args:
  - -c
  - |
    printf 'FROM $BASE\nUSER root\nCOPY patch.mjs /tmp/patch.mjs\nRUN node /tmp/patch.mjs && rm /tmp/patch.mjs && chown -R node:node /app/.next\nUSER node\n' > Dockerfile
    docker build -t $TAG .
images: ['$TAG']
timeout: 1800s
EOF
gcloud builds submit --no-source --config=cloudbuild.yaml --region=$R --quiet > build.log 2>&1 || true
grep -oE "patched [^ ]+ -> [^ ]+|files updated with the new chunk name: [0-9]+|not found[^.]*|stopping" build.log | sort -u || true
gcloud artifacts docker images describe "$TAG" >/dev/null 2>&1 || { echo "BUILD FAILED - live site unchanged"; tail -5 build.log; exit 1; }
gcloud run deploy $SVC --region=$R --image "$TAG" --revision-suffix="wf2$(date +%H%M%S)" --no-traffic --tag=welcomefix --quiet 2>&1 | grep -E "revision|reached"
echo "--- STAGE2 DONE"

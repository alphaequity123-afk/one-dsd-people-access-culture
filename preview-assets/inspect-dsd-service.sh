#!/usr/bin/env bash
# Read-only: how the one-dsd-pac-rust service is built and deployed.
gcloud config set project project-a2308cbb-5248-45d0-9aa >/dev/null 2>&1
gcloud run services describe one-dsd-pac-rust --region=us-central1 --format=json | python3 -c '
import json,sys
d=json.load(sys.stdin); t=d["spec"]["template"]
print("image:", t["spec"]["containers"][0]["image"])
print("revision:", d["status"].get("latestReadyRevisionName"))
for k,v in {**d["metadata"].get("labels",{}), **t["metadata"].get("labels",{})}.items(): print("label", k, v)
for k,v in t["metadata"].get("annotations",{}).items():
    if "client" in k or "source" in k or "commit" in k or "build" in k: print("ann", k, v[:120])'
echo "--- recent builds"
gcloud builds list --region=us-central1 --limit=4 --format='value(id,createTime,status,source.storageSource.object,substitutions.COMMIT_SHA,substitutions.BRANCH_NAME,images[0])' 2>/dev/null
gcloud builds list --limit=4 --format='value(id,createTime,status,source.storageSource.object,substitutions.COMMIT_SHA,images[0])' 2>/dev/null
echo "--- triggers"; gcloud builds triggers list --region=us-central1 --format='value(name,github.push.branch,filename)' 2>/dev/null
echo "--- done"

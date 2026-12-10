#!/usr/bin/env bash
# Read-only: shows which Cloud Run services serve the One DSD site and where the welcome video is stored.
P=project-a2308cbb-5248-45d0-9aa
gcloud config set project "$P" >/dev/null 2>&1
for s in $(gcloud run services list --region=us-central1 --format='value(metadata.name)'); do
  gcloud run services describe "$s" --region=us-central1 --format=json | python3 -c '
import json,sys
d=json.load(sys.stdin); env={}
for c in d["spec"]["template"]["spec"]["containers"]:
    for x in c.get("env",[]): env[x["name"]]=x.get("value","(secret)")
keep={k:v for k,v in env.items() if "BUCKET" in k or k in ("PAC_UNIT","PAC_PUBLIC_ORIGIN","DSD_FRONT_DOOR_ORIGIN")}
print(d["metadata"]["name"], keep)'
done
echo "--- domain mappings"; gcloud beta run domain-mappings list --region=us-central1 --format='value(metadata.name,spec.routeName)' 2>/dev/null
echo "--- welcome video objects"
for b in $(gcloud storage buckets list --format='value(name)'); do gcloud storage ls -l "gs://$b/one-dsd-welcome/**" 2>/dev/null | sed "s|^|$b |"; done
echo "--- done"

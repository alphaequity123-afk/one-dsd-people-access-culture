#!/usr/bin/env bash
# Read-only: build steps of the recent DSD web builds, oldest last.
gcloud config set project project-a2308cbb-5248-45d0-9aa >/dev/null 2>&1
clear
for ID in $(gcloud builds list --region=us-central1 --limit=12 --format='value(id)'); do
gcloud builds describe "$ID" --region=us-central1 --format=json | python3 -c '
import json,sys,re
d=json.load(sys.stdin); img=(d.get("images") or [""])[0].split("/")[-1]
if "one-dsd-pac-web" not in img: sys.exit()
src="SRC" if d.get("source",{}).get("storageSource") else "inline"
for s in d.get("steps",[]):
    a=" ".join(s.get("args",[]))
    ba=re.findall(r"--build-arg[ =](\S+)",a); fr=re.findall(r"FROM \S+@sha256:(\w{8})|FROM (\S+)",a)
    print(img, src, d["status"], "ARGS:", ba, "FROM:", fr[:1])'
done
echo "--- done"

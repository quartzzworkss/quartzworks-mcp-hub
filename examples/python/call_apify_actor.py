"""Minimal Python example calling a Quartz Works Actor via Apify REST API v2."""
import os
import httpx

APIFY_TOKEN = os.environ["APIFY_TOKEN"]
ACTOR_ID = "quartzworks~direct-tech-stack-dns-detector"

resp = httpx.post(
    f"https://api.apify.com/v2/acts/{ACTOR_ID}/run-sync-get-dataset-items",
    headers={"Authorization": f"Bearer {APIFY_TOKEN}"},
    json={"domains": ["stripe.com", "linear.app"], "includeDns": True, "includeHttp": True},
    timeout=120.0,
)
resp.raise_for_status()
for row in resp.json():
    print(row["host"], "->", row["technologies"])

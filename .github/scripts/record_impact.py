"""Record GitHub stars and preserve manually verified Scholar counts."""

import json
import os
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import Request, urlopen


def github(path):
    request = Request(
        f"https://api.github.com{path}",
        headers={"Authorization": f"Bearer {os.environ['GH_TOKEN']}"},
    )
    with urlopen(request, timeout=30) as response:
        return json.load(response)


def total_stars():
    stars = github("/repos/NUS-HPC-AI-Lab/SpeeD")["stargazers_count"]
    page_number = 1
    while True:
        repos = github(f"/users/BDeMo/repos?type=owner&per_page=100&page={page_number}")
        stars += sum(
            repo["stargazers_count"]
            for repo in repos
            if not (repo["fork"] or repo["archived"] or repo["private"])
        )
        if len(repos) < 100:
            return stars
        page_number += 1


history_path = Path("_data/impact_history.json")
snapshots = json.loads(history_path.read_text(encoding="utf-8"))
date = datetime.now(timezone.utc).date().isoformat()
stars = total_stars()
snapshot = next((entry for entry in snapshots if entry["date"] == date), None)
if snapshot is None:
    snapshots.append({"date": date, "stars": stars, "citations": None})
else:
    snapshot["stars"] = stars

history_path.write_text(json.dumps(snapshots, indent=2) + "\n", encoding="utf-8")

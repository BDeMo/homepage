"""Publish the latest verified Google Scholar citation count for Shields.io."""

import json
from pathlib import Path

from scholarly import scholarly

author = scholarly.search_author_id("B6f3ImkAAAAJ")
author = scholarly.fill(author, sections=["indices"])
citations = author.get("citedby")
if type(citations) is not int or citations < 0:
    raise ValueError("Google Scholar did not return a valid total citation count")

badge = {
    "schemaVersion": 1,
    "label": "Google Scholar citations",
    "message": f"{citations:,}",
    "color": "4285F4",
}
Path("_data/scholar_badge.json").write_text(
    json.dumps(badge, indent=2) + "\n", encoding="utf-8"
)

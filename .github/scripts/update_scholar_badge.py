"""Publish the latest verified Google Scholar citation count for Shields.io."""

import json
import os
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import Request, urlopen
import re


def fetch_citations():
    url = "https://scholar.google.com/citations?user=B6f3ImkAAAAJ&hl=en"
    request = Request(url, headers={"User-Agent": "BDeMo homepage citation updater"})
    try:
        with urlopen(request, timeout=12) as response:
            html = response.read().decode("utf-8")
        table = re.search(r'<table\b[^>]*\bid=["\']gsc_rsb_st["\'][^>]*>(.*?)</table>', html, re.S)
        if table:
            row = re.search(r'>\s*Citations\s*</[^>]+>\s*</td>\s*<td[^>]*>\s*([\d,]+)\s*</td>', table[1])
            if row:
                return int(row[1].replace(",", ""))
    except OSError:
        pass

    from scholarly import scholarly

    scholarly.set_timeout(10)
    author = scholarly.search_author_id("B6f3ImkAAAAJ")
    return scholarly.fill(author, sections=["indices"]).get("citedby")


verified_count = os.environ.get("VERIFIED_CITATIONS", "").strip()
citations = int(verified_count) if verified_count else fetch_citations()
if type(citations) is not int or citations < 0:
    raise ValueError("Google Scholar did not return a valid total citation count")

badge = {
    "schemaVersion": 1,
    "label": "Google Scholar citations",
    "message": f"{citations:,}",
    "color": "4285F4",
    "checkedAt": datetime.now(timezone.utc).date().isoformat(),
}
Path("_data/scholar_badge.json").write_text(
    json.dumps(badge, indent=2) + "\n", encoding="utf-8"
)

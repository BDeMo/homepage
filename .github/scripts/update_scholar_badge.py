"""Publish the latest verified Google Scholar citation count for Shields.io."""

import json
import os
import re
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import Request, urlopen

AUTHOR_ID = "B6f3ImkAAAAJ"


def read_url(url):
    request = Request(url, headers={"User-Agent": "BDeMo homepage citation updater"})
    with urlopen(request, timeout=12) as response:
        return response.read().decode("utf-8", errors="replace")


def parse_count(value):
    if not re.fullmatch(r"[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+", value):
        raise ValueError("Invalid citation count")
    return int(value.replace(",", ""))


def profile_citations(html):
    table = re.search(r"""<table\b[^>]*\bid=["']gsc_rsb_st["'][^>]*>(.*?)</table>""", html, re.S)
    if table:
        for row in re.findall(r"<tr\b[^>]*>(.*?)</tr>", table[1], re.S):
            cells = re.findall(r"<td\b[^>]*>(.*?)</td>", row, re.S)
            if len(cells) >= 2 and re.sub(r"<[^>]+>", "", cells[0]).strip() == "Citations":
                # The first numeric cell is All. The next is the rolling five-year count.
                return parse_count(re.sub(r"<[^>]+>", "", cells[1]).strip())
    raise ValueError("Missing Google Scholar citation table")


def fetch_citations():
    try:
        count = profile_citations(read_url(f"https://scholar.google.com/citations?user={AUTHOR_ID}&hl=en"))
        print(f"Google Scholar profile: {count:,} citations")
        return count
    except (OSError, ValueError) as error:
        print(f"Scholar profile unavailable ({error}), checking Google Scholar Badge")

    data = json.loads(read_url(f"https://google-scholar-badge.vercel.app/citations?user={AUTHOR_ID}"))
    if data.get("label") != "Citations":
        raise ValueError("Unexpected Google Scholar Badge response")
    count = parse_count(str(data["message"]))
    # An undated, unchanged cache cannot confirm today's count. Leave the
    # verification date untouched so a later scheduled run can try again.
    previous = json.loads(Path("_data/scholar_badge.json").read_text(encoding="utf-8"))
    last = parse_count(previous["message"])
    if count <= last:
        raise ValueError(f"Cached Scholar count {count:,} does not advance the last total {last:,}")
    print(f"Google Scholar Badge fallback: {count:,} citations")
    return count


if __name__ == "__main__":
    verified_count = os.environ.get("VERIFIED_CITATIONS", "").strip()
    citations = parse_count(verified_count) if verified_count else fetch_citations()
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
    print(f"{citations:,} Google Scholar citations")

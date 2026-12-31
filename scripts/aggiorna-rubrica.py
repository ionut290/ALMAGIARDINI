"""Refresh the gardening journal from public news feeds."""
import json
import re
import sys
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlencode, urlsplit
from urllib.request import Request, urlopen

OUTPUT = Path(__file__).resolve().parents[1] / "assets/rubrica/notizie.json"
SOURCES = {
    "fitosanitario": "https://agricoltura.regione.emilia-romagna.it/fitosanitario/notizie/",
    "parchi": "https://ambiente.regione.emilia-romagna.it/it/parchi-natura2000/notizie/",
    "ispra": "https://www.isprambiente.gov.it/it/news/",
}
TRADE_TOPICS = re.compile(r"\b(?:esportazion\w*|importazion\w*|certificat\w*)\b", re.IGNORECASE)
NATURE_TOPICS = re.compile(
    r"\b(?:biodiversit\w*|vegetazion\w*|impollinator\w*|piante|alber\w*|forest\w*|"
    r"bosch\w*|verde|habitat|esotic\w*\s+invasiv\w*|risors\w*\s+idric\w*|pesticid\w*|suol\w*|agricoltur\w*)\b",
    re.IGNORECASE,
)


def download(url, accept):
    request = Request(url, headers={
        "Accept": accept,
        "User-Agent": "ALMAGIARDINI/RubricaVerde (https://almagiardini.pages.dev/)",
    })
    with urlopen(request, timeout=20) as response:
        return response.read()


def read_feed(source, base):
    if source == "ispra":
        root = ET.fromstring(download(base + "notizie/RSS", "application/xml, */*"))
        for item in root.findall(".//{*}item"):
            yield item.findtext("{*}title"), item.findtext("{*}link"), item.findtext("{*}date")
        return

    query = urlencode({
        "portal_type": "News Item",
        "review_state": "published",
        "sort_on": "effective",
        "sort_order": "descending",
        "metadata_fields": "effective",
        "b_size": 30,
    })
    payload = json.loads(download(f"{base}@search?{query}", "application/json"))
    for item in payload["items"]:
        yield item.get("title"), item.get("@id"), item.get("effective")


def fetch_news(source, base):
    articles = []
    seen = set()
    allowed_url = urlsplit(base)
    now = datetime.now(timezone.utc)
    for title, link, date in read_feed(source, base):
        title = " ".join((title or "").split())
        link = link or ""
        url = urlsplit(link)
        if (not title or url.scheme != "https" or url.netloc != allowed_url.netloc
                or not url.path.startswith(allowed_url.path) or link in seen):
            continue
        if source == "fitosanitario" and TRADE_TOPICS.search(title):
            continue
        if source == "ispra" and (not NATURE_TOPICS.search(title) or "banconote" in title.lower()):
            continue
        try:
            published = datetime.fromisoformat((date or "").replace("Z", "+00:00")).astimezone(timezone.utc)
        except ValueError:
            continue
        if published > now:
            continue
        seen.add(link)
        articles.append({"title": title, "url": link, "date": published.date().isoformat()})

    return sorted(articles, key=lambda article: article["date"], reverse=True)[:4]


def refresh():
    old_payload = json.loads(OUTPUT.read_text(encoding="utf-8")) if OUTPUT.exists() else {}
    saved = old_payload.get("sources", {"fitosanitario": old_payload.get("articles", [])})
    updates = {}
    with ThreadPoolExecutor(max_workers=len(SOURCES)) as executor:
        pending = {key: executor.submit(fetch_news, key, base) for key, base in SOURCES.items()}
        for key, result in pending.items():
            try:
                current = result.result()
            except (OSError, ValueError, KeyError, ET.ParseError) as error:
                print(f"{key}: {error}", file=sys.stderr)
                current = []
            updates[key] = current or saved.get(key, [])
            print(f"{key}: {len(updates[key])} notizie" + ("" if current else " (archivio precedente)"))

    if not any(updates.values()):
        raise SystemExit("Nessuna notizia disponibile. Il file esistente è stato conservato.")
    previous_archive = old_payload.get("archive", {})
    archive = {}
    for key in SOURCES:
        issues = {}
        for article in [*updates[key], *saved.get(key, []), *previous_archive.get(key, [])]:
            issues.setdefault(article["url"], article)
        archive[key] = list(issues.values())[:100]
    OUTPUT.write_text(
        json.dumps({"sources": updates, "archive": archive}, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    refresh()

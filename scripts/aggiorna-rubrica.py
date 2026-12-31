"""Refresh the homepage news from the regional public Plone API."""
import json
import re
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlencode, urlsplit
from urllib.request import Request, urlopen

HOST = "agricoltura.regione.emilia-romagna.it"
NEWS_PATH = "/fitosanitario/notizie/"
OUTPUT = Path(__file__).resolve().parents[1] / "assets/rubrica/notizie.json"
TRADE_TOPICS = re.compile(r"\b(?:esportazion\w*|importazion\w*)\b", re.IGNORECASE)


def fetch_news():
    query = urlencode({
        "portal_type": "News Item",
        "review_state": "published",
        "sort_on": "effective",
        "sort_order": "descending",
        "metadata_fields": "effective",
        "b_size": 30,
    })
    request = Request(f"https://{HOST}{NEWS_PATH}@search?{query}", headers={
        "Accept": "application/json",
        "User-Agent": "ALMAGIARDINI/RubricaVerde (https://almagiardini.pages.dev/)",
    })
    with urlopen(request, timeout=20) as response:
        payload = json.load(response)
    articles = []
    seen = set()
    for item in payload["items"]:
        title = " ".join((item.get("title") or "").split())
        link = item.get("@id") or ""
        url = urlsplit(link)
        if (not title or TRADE_TOPICS.search(title) or url.scheme != "https"
                or url.netloc != HOST or not url.path.startswith(NEWS_PATH) or link in seen):
            continue
        try:
            published = datetime.fromisoformat(item.get("effective") or "").astimezone(timezone.utc)
        except ValueError:
            continue
        if published > datetime.now(timezone.utc):
            continue
        seen.add(link)
        articles.append({"title": title, "url": link, "date": published.date().isoformat()})
    return sorted(articles, key=lambda article: article["date"], reverse=True)[:3]


if __name__ == "__main__":
    articles = fetch_news()
    if not articles:
        raise SystemExit("Nessuna notizia valida. Il file esistente è stato conservato.")
    OUTPUT.write_text(json.dumps({"articles": articles}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Notizie regionali disponibili: {len(articles)}")

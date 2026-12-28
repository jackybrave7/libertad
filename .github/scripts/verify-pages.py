import hashlib
import json
import re
import pathlib
import time
import urllib.request

base = "https://libertad-theater.ru/"
files = [
    ("orbit/music/kometa/theme.mp3", "orbit/music/kometa/theme.mp3"),
    ("language-preview/language.js", "language-preview/language.js"),
    ("language-preview/language.css", "language-preview/language.css"),
    ("orbit/photos/blanche/1.jpg", "orbit/photos/blanche/1.jpg"),
    ("orbit/photos/blanche/2.jpg", "orbit/photos/blanche/2.jpg"),
    ("orbit/photos/blanche/3.jpg", "orbit/photos/blanche/3.jpg"),
    ("orbit/photos/blanche/4.jpg", "orbit/photos/blanche/4.jpg"),
    ("index.html", ""),
    ("blanche.html", "blanche.html"),
    ("orbit/main.js", "orbit/main.js"),
    ("orbit/explore.js", "orbit/explore.js"),
    ("orbit/themes.js", "orbit/themes.js"),
    ("js/blanche.js", "js/blanche.js"),
    ("js/blanche-dark.js", "js/blanche-dark.js"),
    ("images/actors/oleg-fedorov.jpg", "images/actors/oleg-fedorov.jpg"),
    ("images/partners/demidov-school.png", "images/partners/demidov-school.png"),
    ("orbit/music/blanche/theme.mp3", "orbit/music/blanche/theme.mp3"),
]
for local, remote in files:
    url = base + remote + "?verify=" + str(int(time.time()))
    request = urllib.request.Request(url, headers={"Cache-Control": "no-cache", "User-Agent": "LIBERTAD-Publish-Check/1.0"})
    with urllib.request.urlopen(request, timeout=30) as response:
        data = response.read()
        if response.status != 200:
            raise RuntimeError("Unexpected status for " + remote)
    expected = pathlib.Path(local).read_bytes()
    if hashlib.sha256(data).digest() != hashlib.sha256(expected).digest():
        raise RuntimeError("Public file differs from published version: " + local)
    print("Verified HTTPS " + (remote or "/") + " (" + str(len(data)) + " bytes)", flush=True)
print("Published pages and key resources match the release.", flush=True)

# Read-only integration check; never submit a vote.
source = pathlib.Path("orbit/explore.js").read_text(encoding="utf-8")
endpoint = re.search(r"const endpoint='([^']+)'", source).group(1)
request = urllib.request.Request(endpoint + "?action=getVotes", headers={"User-Agent": "LIBERTAD-Voting-Check/1.0"})
with urllib.request.urlopen(request, timeout=30) as response:
    payload = json.loads(response.read())
votes = payload.get("votes", {})
for project in ["chinese-folk", "rur", "kingdom-gates", "caligula", "earthly-love", "alyi-bereg"]:
    value = votes.get(project)
    if not isinstance(value, int) or value < 0:
        raise ValueError("Invalid live Sheets count for " + project)
print("Verified live Google Sheets results for all six projects. No votes submitted.", flush=True)

page = pathlib.Path("index.html").read_text(encoding="utf-8")
if not all(token in page for token in ['data-language="ru"', 'data-language="eo"', "language-preview/language.js"]):
    raise ValueError("Missing language controls")
print("Verified bilingual homepage controls and assets.", flush=True)

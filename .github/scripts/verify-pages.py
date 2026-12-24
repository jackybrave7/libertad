import hashlib
import pathlib
import time
import urllib.request

base = "https://libertad-theater.ru/"
files = [
    ("index.html", ""),
    ("blanche.html", "blanche.html"),
    ("orbit/main.js", "orbit/main.js"),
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

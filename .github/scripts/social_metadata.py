import html
import json
import re
from html.parser import HTMLParser

BASE = "https://libertad-theater.ru/"
VERSION = "20261224"

class Attributes(HTMLParser):
    def handle_starttag(self, tag, attrs):
        self.attrs = dict(attrs)

def attrs(tag):
    parser = Attributes()
    parser.attrs = {}
    parser.feed(tag)
    return parser.attrs

def transform(source, path, item):
    match = re.search(r"<head\b[^>]*>(.*?)</head\s*>", source, re.I | re.S)
    if not match:
        opening = re.search(r"<html\b[^>]*>", source, re.I)
        boundary = re.search(r"<(?:body|header|main|canvas|div|nav|section)\b", source, re.I)
        if not opening or not boundary:
            raise ValueError("Missing head: " + path)
        source = source[:opening.end()] + "<head>" + source[opening.end():boundary.start()] + "</head>" + source[boundary.start():]
        match = re.search(r"<head\b[^>]*>(.*?)</head\s*>", source, re.I | re.S)
    head = match.group(1)
    head = re.sub(r"<title\b[^>]*>.*?</title\s*>", "", head, flags=re.I | re.S)
    def clean(match):
        tag = match.group(0)
        data = attrs(tag)
        name = (data.get("name") or data.get("property") or "").lower()
        rel = data.get("rel", "").lower().split()
        if name in ["description", "robots"] or name.startswith(("og:", "twitter:")):
            return ""
        if any(value in rel for value in ["canonical", "icon", "apple-touch-icon", "apple-touch-icon-precomposed", "manifest"]):
            return ""
        return tag
    head = re.sub(r"<(?:meta|link)\b[^>]*>", clean, head, flags=re.I | re.S)
    canonical = item.get("canonical", "" if path == "index.html" else path)
    url = BASE + canonical
    image = BASE + "images/social/" + item["image"] + ".jpg?v=" + VERSION
    esc = lambda value: html.escape(str(value), quote=True)
    tags = [
        "<title>" + esc(item["title"]) + "</title>",
        '<meta name="description" content="' + esc(item["description"]) + '">',
        '<link rel="canonical" href="' + esc(url) + '">',
        '<link rel="icon" type="image/png" sizes="192x192" href="/icons/icon-192.png?v=' + VERSION + '">',
        '<link rel="shortcut icon" type="image/x-icon" href="/favicon.ico?v=' + VERSION + '">',
        '<link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png?v=' + VERSION + '">',
    ]
    values = {
        "og:type": "website", "og:locale": "ru_RU",
        "og:site_name": "Театр-лаборатория LIBERTAD",
        "og:title": item["title"], "og:description": item["description"],
        "og:url": url, "og:image": image, "og:image:secure_url": image,
        "og:image:type": "image/jpeg", "og:image:width": "1200",
        "og:image:height": "630", "og:image:alt": item["title"],
    }
    tags += ['<meta property="' + key + '" content="' + esc(value) + '">' for key, value in values.items()]
    values = {"twitter:card": "summary_large_image", "twitter:title": item["title"], "twitter:description": item["description"], "twitter:image": image, "twitter:image:alt": item["title"]}
    tags += ['<meta name="' + key + '" content="' + esc(value) + '">' for key, value in values.items()]
    if item.get("noindex"):
        tags.append('<meta name="robots" content="noindex, follow">')
    replacement = "\n".join(tags)
    return source[:match.start(1)] + head.strip() + "\n" + replacement + "\n" + source[match.end(1):]

def validate(source, path, item):
    heads = re.findall(r"<head\b[^>]*>(.*?)</head\s*>", source, re.I | re.S)
    if len(heads) != 1:
        raise ValueError("Expected one head: " + path)
    meta = {}
    for tag in re.findall(r"<meta\b[^>]*>", heads[0], re.I | re.S):
        data = attrs(tag)
        name = data.get("name") or data.get("property")
        if name:
            meta.setdefault(name, []).append(data.get("content", ""))
    for name in ["description", "og:title", "og:description", "og:url", "og:image", "twitter:card", "twitter:image"]:
        if len(meta.get(name, [])) != 1:
            raise ValueError("Metadata duplicate or missing: " + path + " " + name)
    if meta["og:image"] != meta["twitter:image"]:
        raise ValueError("Preview mismatch: " + path)
    if meta["description"][0] != item["description"]:
        raise ValueError("Description mismatch: " + path)

if __name__ == "__main__":
    import pathlib
    data = json.loads(pathlib.Path(".github/social-metadata.json").read_text(encoding="utf-8"))
    for path, item in data.items():
        file = pathlib.Path(path)
        if file.exists():
            output = transform(file.read_text(encoding="utf-8"), path, item)
            validate(output, path, item)
            file.write_text(output, encoding="utf-8")
            print("Updated local metadata " + path)


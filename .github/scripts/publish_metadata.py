import ftplib
import hashlib
import importlib.util
import io
import json
import os
import pathlib
import sys
import time
import urllib.request

spec = importlib.util.spec_from_file_location("social_metadata", ".github/scripts/social_metadata.py")
metadata = importlib.util.module_from_spec(spec)
spec.loader.exec_module(metadata)
items = json.loads(pathlib.Path(".github/social-metadata.json").read_text(encoding="utf-8"))
get = lambda key, default="": os.environ.get(key, default).strip()
backup = pathlib.Path("server-backup-metadata")
backup.mkdir(exist_ok=True)
password, user = get("FTP_PASSWORD"), get("FTP_USER")
ftp = ftplib.FTP_TLS(timeout=40) if get("FTP_PROTOCOL") == "ftps" else ftplib.FTP(timeout=40)
try:
    ftp.connect(get("FTP_HOST"), int(get("FTP_PORT", "21")))
    ftp.login(user, password)
    if isinstance(ftp, ftplib.FTP_TLS):
        ftp.prot_p()
    ftp.set_pasv(True)
    ftp.cwd(get("FTP_SERVER_DIR", "/public_html/"))
    try:
        ftp.mkd("icons")
    except ftplib.error_perm:
        pass
    try:
        ftp.mkd("images/social")
    except ftplib.error_perm:
        pass
    assets = list(pathlib.Path("images/social").glob("*.jpg")) + list(pathlib.Path("icons").glob("*.png")) + [pathlib.Path("favicon.ico"), pathlib.Path("favicon.svg"), pathlib.Path("favicon.jpg"), pathlib.Path("og-image.png")]
    for asset in assets:
        with asset.open("rb") as file:
            ftp.storbinary("STOR " + asset.as_posix(), file)
        print("Uploaded " + asset.as_posix(), flush=True)
    published = {}
    for path, item in items.items():
        source = io.BytesIO()
        ftp.retrbinary("RETR " + path, source.write)
        original = source.getvalue()
        destination = backup / path
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_bytes(original)
        output = metadata.transform(original.decode("utf-8-sig"), path, item)
        metadata.validate(output, path, item)
        output = output.encode("utf-8")
        ftp.storbinary("STOR " + path + ".publishing", io.BytesIO(output))
        ftp.rename(path + ".publishing", path)
        published[path] = output
        print("Published metadata " + path, flush=True)
    ftp.quit()
    for path, expected in published.items():
        url = metadata.BASE + ("" if path == "index.html" else path) + "?social-check=" + str(int(time.time()))
        request = urllib.request.Request(url, headers={"Cache-Control": "no-cache", "User-Agent": "LIBERTAD-Metadata-Check/1.0"})
        with urllib.request.urlopen(request, timeout=30) as response:
            actual = response.read()
        if hashlib.sha256(actual).digest() != hashlib.sha256(expected).digest():
            raise ValueError("Public metadata differs: " + path)
        metadata.validate(actual.decode("utf-8-sig"), path, items[path])
        print("Verified HTTPS metadata " + path, flush=True)
    for asset in assets:
        request = urllib.request.Request(metadata.BASE + asset.as_posix() + "?v=" + metadata.VERSION, headers={"Cache-Control": "no-cache"})
        with urllib.request.urlopen(request, timeout=30) as response:
            actual = response.read()
        if hashlib.sha256(actual).digest() != hashlib.sha256(asset.read_bytes()).digest():
            raise ValueError("Public asset differs: " + asset.as_posix())
        print("Verified HTTPS asset " + asset.as_posix(), flush=True)
except Exception as error:
    message = str(error)
    for secret in [password, user]:
        if secret:
            message = message.replace(secret, "[redacted]")
    print("Metadata publication failed: " + type(error).__name__ + ": " + message, flush=True)
    ftp.close()
    sys.exit(1)

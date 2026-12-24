import ftplib
import hashlib
import io
import json
import os
import pathlib
import sys
import time
import urllib.request

get = lambda key, default="": os.environ.get(key, default).strip()
files = json.loads(pathlib.Path(".github/altair-preview-manifest.json").read_text())
page = "altair-concept.html"
password, user = get("FTP_PASSWORD"), get("FTP_USER")
ftp = ftplib.FTP_TLS(timeout=40) if get("FTP_PROTOCOL") == "ftps" else ftplib.FTP(timeout=40)
backup = pathlib.Path("server-backup-preview")
backup.mkdir(exist_ok=True)
try:
    ftp.connect(get("FTP_HOST"), int(get("FTP_PORT", "21")))
    ftp.login(user, password)
    if isinstance(ftp, ftplib.FTP_TLS):
        ftp.prot_p()
    ftp.set_pasv(True)
    ftp.cwd(get("FTP_SERVER_DIR", "/public_html/"))
    before = io.BytesIO()
    ftp.retrbinary("RETR index.html", before.write)
    old_page = io.BytesIO()
    try:
        ftp.retrbinary("RETR " + page, old_page.write)
    except ftplib.error_perm as error:
        if not str(error).startswith("550"):
            raise
    else:
        (backup / page).write_bytes(old_page.getvalue())
    created = set()
    for path in files:
        parent = pathlib.PurePosixPath(path).parent
        for n in range(1, len(parent.parts) + 1):
            folder = "/".join(parent.parts[:n])
            if folder in created:
                continue
            try:
                ftp.mkd(folder)
            except ftplib.error_perm as error:
                if not str(error).startswith("550"):
                    raise
            created.add(folder)
        destination = path + ".publishing" if path == page else path
        with open(path, "rb") as source:
            ftp.storbinary("STOR " + destination, source)
        if path == page:
            ftp.rename(destination, page)
        print("Published " + path, flush=True)
    after = io.BytesIO()
    ftp.retrbinary("RETR index.html", after.write)
    if before.getvalue() != after.getvalue():
        raise ValueError("Homepage changed during publication")
    print("Homepage preserved byte for byte. No homepage links updated.", flush=True)
    ftp.quit()
    for path in files:
        request = urllib.request.Request("https://libertad-theater.ru/" + path + "?preview-check=" + str(int(time.time())), headers={"Cache-Control": "no-cache", "User-Agent": "LIBERTAD-Preview-Check/1.0"})
        with urllib.request.urlopen(request, timeout=30) as response:
            data = response.read()
        if hashlib.sha256(data).digest() != hashlib.sha256(pathlib.Path(path).read_bytes()).digest():
            raise ValueError("Public resource differs: " + path)
        print("Verified HTTPS " + path, flush=True)
except Exception as error:
    message = str(error)
    for secret in [password, user]:
        if secret:
            message = message.replace(secret, "[redacted]")
    print("Preview publication failed: " + type(error).__name__ + ": " + message, flush=True)
    ftp.close()
    sys.exit(1)

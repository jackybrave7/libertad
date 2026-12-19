import os
import sys
from ftplib import FTP

def fail(message):
    safe = message.replace(os.environ.get("FTP_PASSWORD") or "", "***")
    print(f"::error::{safe}")
    sys.exit(1)

host = (os.environ.get("FTP_HOST") or "").strip()
user = (os.environ.get("FTP_USER") or "").strip()
password = (os.environ.get("FTP_PASSWORD") or "").strip()
port = int(os.environ.get("FTP_PORT") or "21")
remote_dir = (os.environ.get("FTP_SERVER_DIR") or "/public_html/").strip()

if not host or not user or not password:
    fail("FTP settings are missing")

ftp = FTP()
try:
    ftp.connect(host, port, timeout=60)
    ftp.login(user, password)
    ftp.set_pasv(True)
    if remote_dir not in ("", "/"):
        ftp.cwd(remote_dir)
    with open("index.html", "rb") as handle:
        ftp.storbinary("STOR index.html", handle)
    ftp.quit()
except Exception as exc:
    fail(f"{type(exc).__name__}: {exc}")

print("uploaded index.html")

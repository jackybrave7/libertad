import os
from ftplib import FTP, error_perm

host = os.environ["FTP_HOST"]
user = os.environ["FTP_USER"]
password = os.environ["FTP_PASSWORD"]
port = int(os.environ.get("FTP_PORT") or "21")
remote_dir = (os.environ.get("FTP_SERVER_DIR") or "/public_html/").strip()

ftp = FTP()
ftp.connect(host, port, timeout=60)
ftp.login(user, password)
ftp.set_pasv(True)
try:
    if remote_dir not in ("", "/"):
        ftp.cwd(remote_dir)
    with open("index.html", "rb") as handle:
        ftp.storbinary("STOR index.html", handle)
except error_perm as exc:
    print(exc)
    raise
finally:
    ftp.quit()
print("uploaded index.html")

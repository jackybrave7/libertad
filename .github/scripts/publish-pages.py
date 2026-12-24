import ftplib
import io
import json
import os
import pathlib
import sys

def setting(name, default=""):
    return os.environ.get(name, default).strip()

host = setting("FTP_HOST")
user = setting("FTP_USER")
password = setting("FTP_PASSWORD")
remote = setting("FTP_SERVER_DIR", "/public_html/")
protocol = setting("FTP_PROTOCOL", "ftp")
manifest = json.loads(pathlib.Path(".github/deploy-pages-manifest.json").read_text())
entries = ["blanche.html", "index.html"]
assets = [item for item in manifest if item not in entries]
backup = pathlib.Path("server-backup")
backup.mkdir(exist_ok=True)
ftp = ftplib.FTP_TLS(timeout=40) if protocol == "ftps" else ftplib.FTP(timeout=40)

try:
    if not all([host, user, password]):
        raise RuntimeError("Missing FTP deployment settings")
    ftp.connect(host, int(setting("FTP_PORT", "21")))
    ftp.login(user, password)
    if protocol == "ftps":
        ftp.prot_p()
    ftp.set_pasv(True)
    ftp.cwd(remote)
    for page in entries:
        data = io.BytesIO()
        try:
            ftp.retrbinary("RETR " + page, data.write)
        except ftplib.error_perm as error:
            if page != "blanche.html" or not str(error).startswith("550"):
                raise
        else:
            (backup / page).write_bytes(data.getvalue())
    created = set()
    for name in assets:
        parent = pathlib.PurePosixPath(name).parent
        parts = parent.parts
        for i in range(1, len(parts) + 1):
            folder = "/".join(parts[:i])
            if folder in created:
                continue
            try:
                ftp.mkd(folder)
            except ftplib.error_perm as error:
                if not str(error).startswith("550"):
                    raise
            created.add(folder)
        with open(name, "rb") as source:
            ftp.storbinary("STOR " + name, source)
        print("Uploaded " + name, flush=True)
    for page in entries:
        temporary = page + ".publishing"
        with open(page, "rb") as source:
            ftp.storbinary("STOR " + temporary, source)
        ftp.rename(temporary, page)
        print("Published " + page, flush=True)
    ftp.quit()
    print("Both pages published. Existing unrelated pages preserved.", flush=True)
except Exception as error:
    message = str(error)
    for value in [password, user]:
        if value:
            message = message.replace(value, "[redacted]")
    print("Deployment failed: " + type(error).__name__ + ": " + message, flush=True)
    try:
        ftp.close()
    except Exception:
        pass
    sys.exit(1)

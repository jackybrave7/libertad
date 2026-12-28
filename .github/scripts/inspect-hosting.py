import ftplib,os,io,hashlib,re
get=lambda k:os.environ.get(k,"").strip()
ftp=ftplib.FTP(timeout=25)
ftp.connect(get("FTP_HOST"),21);ftp.login(get("FTP_USER"),get("FTP_PASSWORD"));ftp.set_pasv(True)
print("FTP initial directory:",ftp.pwd(),flush=True)
paths=["/public_html","/alferovproduction/public_html","/libertad-theater_ru/public_html","/home/b/brateclis/alferovproduction/public_html","/home/b/brateclis/libertad-theater_ru/public_html"]
for path in paths:
    try:
        ftp.cwd(path)
        print("PATH",path,"PWD",ftp.pwd(),flush=True)
        data=io.BytesIO()
        try:
            ftp.retrbinary("RETR index.html",data.write)
            text=data.getvalue().decode("utf-8",errors="replace")
            title=re.search(r"<title[^>]*>(.*?)</title>",text,re.I|re.S)
            print("INDEX SHA",hashlib.sha256(data.getvalue()).hexdigest(),"TITLE",title.group(1) if title else "(none)",flush=True)
        except ftplib.error_perm:
            print("No readable index.html",flush=True)
    except ftplib.error_perm:
        print("PATH unavailable:",path,flush=True)
ftp.quit()
import urllib.request,time
for domain in ["libertad-theater.ru","alferovproduction.ru"]:
    try:
        request=urllib.request.Request("https://"+domain+"/?incident-check="+str(int(time.time())),headers={"Cache-Control":"no-cache","User-Agent":"Hosting-Incident-ReadOnly/1.0"})
        with urllib.request.urlopen(request,timeout=25) as response:
            data=response.read();final=response.geturl()
        text=data.decode("utf-8",errors="replace")
        title=re.search(r"<title[^>]*>(.*?)</title>",text,re.I|re.S)
        print("PUBLIC",domain,"FINAL",final,"SHA",hashlib.sha256(data).hexdigest(),"TITLE",title.group(1) if title else "(none)",flush=True)
    except Exception as error:
        print("PUBLIC unavailable",domain,type(error).__name__,flush=True)

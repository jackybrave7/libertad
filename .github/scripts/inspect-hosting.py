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
ftp=ftplib.FTP(timeout=25);ftp.connect(get("FTP_HOST"),21);ftp.login(get("FTP_USER"),get("FTP_PASSWORD"));ftp.cwd("/public_html")
print("ENTRY FILES", [x for x in ftp.nlst() if x.rsplit("/",1)[-1] in ["index.html","index.php","index.htm",".htaccess"]],flush=True)
for name in ["index.php","index.htm",".htaccess"]:
    buf=io.BytesIO()
    try:
        ftp.retrbinary("RETR "+name,buf.write)
        data=buf.getvalue();text=data.decode("utf-8",errors="replace")
        title=re.search(r"<title[^>]*>(.*?)</title>",text,re.I|re.S)
        print("ENTRY",name,"SHA",hashlib.sha256(data).hexdigest(),"TITLE",title.group(1) if title else "(none)",flush=True)
        if name==".htaccess":
            for line in text.splitlines():
                if re.match(r"\s*(DirectoryIndex|RewriteRule|RewriteCond|Redirect)",line,re.I):
                    print("ROUTING",line,flush=True)
    except ftplib.error_perm:
        print("No readable",name,flush=True)
ftp.quit()
for domain in ["libertad-theater.ru","alferovproduction.ru"]:
    for name in ["index.html","index.php"]:
        try:
            request=urllib.request.Request("https://"+domain+"/"+name+"?incident-check="+str(int(time.time())),headers={"Cache-Control":"no-cache"})
            with urllib.request.urlopen(request,timeout=20) as response:
                data=response.read();final=response.geturl()
            title=re.search(r"<title[^>]*>(.*?)</title>",data.decode("utf-8",errors="replace"),re.I|re.S)
            print("PUBLIC ENTRY",domain,name,"FINAL",final,"SHA",hashlib.sha256(data).hexdigest(),"TITLE",title.group(1) if title else "(none)",flush=True)
        except Exception as error:
            print("PUBLIC ENTRY unavailable",domain,name,type(error).__name__,flush=True)
import socket,http.client
for domain in ["libertad-theater.ru","alferovproduction.ru"]:
    print("DNS",domain,sorted({r[4][0] for r in socket.getaddrinfo(domain,443,type=socket.SOCK_STREAM)}),flush=True)
for url in ["http://libertad-theater.ru/","https://www.libertad-theater.ru/","http://libertad-theater.ru.swtest.ru/"]:
    try:
        with urllib.request.urlopen(urllib.request.Request(url,headers={"Cache-Control":"no-cache"}),timeout=15) as response:
            data=response.read();final=response.geturl()
        title=re.search(r"<title[^>]*>(.*?)</title>",data.decode("utf-8",errors="replace"),re.I|re.S)
        print("ALTERNATE",url,"FINAL",final,"SHA",hashlib.sha256(data).hexdigest(),"TITLE",title.group(1) if title else "(none)",flush=True)
    except Exception as error:
        print("ALTERNATE unavailable",url,type(error).__name__,flush=True)

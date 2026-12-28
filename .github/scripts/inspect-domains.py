import urllib.request,socket,hashlib,re,time
for domain in ["libertad-theater.ru","alferovproduction.ru"]:
    try:
        print("DNS",domain,sorted({r[4][0] for r in socket.getaddrinfo(domain,443,type=socket.SOCK_STREAM)}),flush=True)
    except Exception as error:
        print("DNS unavailable",domain,type(error).__name__,flush=True)
for url in ["https://libertad-theater.ru/","https://alferovproduction.ru/","http://libertad-theater.ru/","https://www.libertad-theater.ru/","http://libertad-theater.ru.swtest.ru/"]:
    try:
        with urllib.request.urlopen(urllib.request.Request(url+"?incident-check="+str(int(time.time())),headers={"Cache-Control":"no-cache"}),timeout=15) as response:
            data=response.read();final=response.geturl()
        title=re.search(r"<title[^>]*>(.*?)</title>",data.decode("utf-8",errors="replace"),re.I|re.S)
        print("PUBLIC",url,"FINAL",final,"SHA",hashlib.sha256(data).hexdigest(),"TITLE",title.group(1) if title else "(none)",flush=True)
    except Exception as error:
        print("PUBLIC unavailable",url,type(error).__name__,flush=True)

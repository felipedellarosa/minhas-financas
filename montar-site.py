# Gera site/ e o .zip a partir de index.html + local.js. Rode: python3 montar-site.py
import re,zipfile,pathlib,hashlib,json
here=pathlib.Path(__file__).parent;s=(here/'index.html').read_text()
s=re.sub(r'<meta name="claude:search"[^>]*>','<meta name="description" content="Controle de gastos e investimentos.">\n<meta name="robots" content="noindex">\n<link rel="icon" href="icone.svg">\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="icone-180.png">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-title" content="Finanças">\n<meta name="apple-mobile-web-app-status-bar-style" content="black">',s,count=1)
a='<div id="toast"';assert s.count(a)==1
APP=here/'app';PDF=['pdf.min.mjs','pdf.worker.min.mjs','LICENCA-pdfjs.txt'];icon=(here/'local/icone.svg').read_text()
# site = sem login (dados no navegador); site-login = contas no Supabase
extra='\n'+(here/'backup.js').read_text() # na versão local, o backup vai dentro de local.js
def monta(pasta,scripts,zipname):
    F={'index.html':s.replace(a,''.join(f'<script src="{x.name}"></script>\n' for x in [*scripts,APP/'instalar.js'])+a),'icone.svg':icon,**{x.name:x.read_text()+(extra if x.name=='local.js' else '') for x in [*scripts,APP/'instalar.js']},'manifest.webmanifest':(APP/'manifest.webmanifest').read_text(),**{x.name:x.read_bytes() for x in sorted(APP.glob('*.png'))}}
    F.update({n:(APP/'pdf'/n).read_bytes() for n in PDF})
    F={k:v.encode() if isinstance(v,str) else v for k,v in F.items()}
    v=hashlib.sha256(b''.join(F.values())).hexdigest()[:10];lista=json.dumps(['./',*[n for n in F if n!='index.html' and n not in PDF]]) # o leitor de PDF é grande: só é guardado depois do primeiro uso
    F['sw.js']=(APP/'sw.js').read_text().replace('@VERSAO@',v).replace('@ARQUIVOS@',lista).encode()
    (here/pasta).mkdir(exist_ok=True)
    with zipfile.ZipFile(here/zipname,'w',zipfile.ZIP_DEFLATED) as z:
        for n,t in F.items():(here/pasta/n).write_bytes(t);z.writestr(n,t)
monta('site',[here/'local.js'],'minhas-financas-site.zip')
L=here/'login';monta('site-login',[L/'supabase.js',L/'config.js',L/'nuvem.js',here/'backup.js'],'minhas-financas-login.zip')

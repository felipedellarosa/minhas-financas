# Gera site/ e o .zip a partir de index.html + local.js. Rode: python3 montar-site.py
import re,zipfile,pathlib
here=pathlib.Path(__file__).parent;s=(here/'index.html').read_text()
s=re.sub(r'<meta name="claude:search"[^>]*>','<meta name="description" content="Controle de gastos e investimentos.">\n<meta name="robots" content="noindex">\n<link rel="icon" href="icone.svg">',s,count=1)
a='<div id="toast"';assert s.count(a)==1
icon=(here/'local/icone.svg').read_text()
# site = sem login (dados no navegador); site-login = contas no Supabase
extra='\n'+(here/'backup.js').read_text() # na versão local, o backup vai dentro de local.js
def monta(pasta,scripts,zipname):
    F={'index.html':s.replace(a,''.join(f'<script src="{x.name}"></script>\n' for x in scripts)+a),'icone.svg':icon,**{x.name:x.read_text()+(extra if x.name=='local.js' else '') for x in scripts}}
    (here/pasta).mkdir(exist_ok=True)
    with zipfile.ZipFile(here/zipname,'w',zipfile.ZIP_DEFLATED) as z:
        for n,t in F.items():(here/pasta/n).write_text(t);z.writestr(n,t)
monta('site',[here/'local.js'],'minhas-financas-site.zip')
L=here/'login';monta('site-login',[L/'supabase.js',L/'config.js',L/'nuvem.js',here/'backup.js'],'minhas-financas-login.zip')

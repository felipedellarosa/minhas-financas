// Faz o app abrir sem internet. Só guarda os arquivos do site e as letras; os seus dados não passam por aqui.
// VERSAO é preenchida por montar-site.py e muda quando algum arquivo muda.
const VERSAO='c0f659e429',CAIXA='financas-'+VERSAO,ARQ=["./", "icone.svg", "local.js", "instalar.js", "manifest.webmanifest", "icone-180.png", "icone-192.png", "icone-512.png", "icone-cheio-512.png"],LETRAS='financas-letras';
self.addEventListener('install',e=>e.waitUntil(caches.open(CAIXA).then(c=>c.addAll(ARQ.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('financas-')&&n!=CAIXA&&n!=LETRAS).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const rede=(r,ms)=>new Promise((ok,no)=>{setTimeout(no,ms);fetch(r).then(x=>x.ok?ok(x):no(),no)});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;
if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(caches.open(LETRAS).then(async c=>{const g=await c.match(r);if(g)return g;const x=await fetch(r);if(x.ok||x.type=='opaque')c.put(r,x.clone());return x}));
if(u.origin!=location.origin||!u.href.startsWith(self.registration.scope))return;
// Com internet, sempre a versão mais nova; sem internet ou com rede lenta, a guardada.
e.respondWith(rede(r,4000).then(x=>{const y=x.clone();caches.open(CAIXA).then(c=>c.put(r.mode=='navigate'?'./':r,y));return x}).catch(async()=>await caches.match(r.mode=='navigate'?'./':r,{ignoreSearch:true})||Response.error()))});

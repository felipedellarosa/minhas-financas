// Abre o app em http://localhost:5500, só neste computador. Rode: node servidor.js
const http=require('http'),fs=require('fs'),path=require('path');
const PASTA=fs.existsSync(path.join(__dirname,'index.html'))?__dirname:path.join(__dirname,'..','site');
const F={'/':['index.html','text/html'],'/index.html':['index.html','text/html'],...Object.fromEntries(['local','backup','supabase','config','nuvem','instalar','sw'].map(n=>['/'+n+'.js',[n+'.js','text/javascript']])),'/manifest.webmanifest':['manifest.webmanifest','application/manifest+json'],...Object.fromEntries(['180','192','512','cheio-512'].map(n=>['/icone-'+n+'.png',['icone-'+n+'.png','image/png']])),...Object.fromEntries(['pdf.min.mjs','pdf.worker.min.mjs'].map(n=>['/'+n,[n,'text/javascript']])),'/icone.svg':['icone.svg','image/svg+xml']};
const s=http.createServer((q,r)=>{const f=F[q.url.split('?')[0]];if(!f){r.writeHead(404);return r.end('Nao encontrado')}
fs.readFile(path.join(PASTA,f[0]),(e,d)=>{if(e){r.writeHead(500);return r.end('Erro ao ler o arquivo')}r.writeHead(200,{'content-type':f[1]+'; charset=utf-8','cache-control':'no-store'});r.end(d)})});
s.on('error',e=>{console.log(e.code=='EADDRINUSE'?'A porta 5500 ja esta em uso. O site talvez ja esteja aberto em http://localhost:5500':e.message);process.exit(1)});
s.listen(5500,'localhost',()=>console.log('Site no ar em http://localhost:5500  (feche esta janela para desligar)'));

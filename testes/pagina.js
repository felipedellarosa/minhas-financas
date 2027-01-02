// Junta o site em um arquivo só, para os testes abrirem sem servidor. Rode antes: python3 montar-site.py
const fs=require('fs'),path=require('path'),site=path.join(__dirname,'..','site'),saida=path.join(__dirname,'fotos');
fs.mkdirSync(saida,{recursive:true});
const html=fs.readFileSync(path.join(site,'index.html'),'utf8').replace(/<script src="local\.js"><\/script>/,()=>'<script>'+fs.readFileSync(path.join(site,'local.js'),'utf8')+'</script>').replace(/<script src="instalar\.js"><\/script>/,()=>'<script>'+fs.readFileSync(path.join(site,'instalar.js'),'utf8')+'</script>');
// "Mostrar todos os campos ao lançar" fica ligado nos testes. O bot-pessoa e o simples.js usam o aplicativo como ele vem.
const padrao='<script>try{localStorage.ajustes??=JSON.stringify({campos:true})}catch{}</script>';
const arquivo=path.join(saida,'pagina.html');fs.writeFileSync(arquivo,html.replace('<title>',()=>padrao+'<title>'));const limpo=path.join(saida,'limpa.html');fs.writeFileSync(limpo,html);
module.exports={arquivo,limpo,fotos:saida,exemplos:path.join(__dirname,'arquivos-exemplo'),navegador:process.env.CHROME?{executablePath:process.env.CHROME}:{channel:'chrome'}};
// O app começa sem cartões. Os testes que precisam deles começam com Inter e Nubank já adicionados.
module.exports.comCartoes=p=>p.addInitScript(()=>{try{localStorage['minhas-financas']??=JSON.stringify({config:{v:3,name:'Minhas finanças',started:true,cards:[{id:'inter',n:'Inter'},{id:'nubank',n:'Nubank'}],fix:[],people:[],rec:{}}})}catch{}});

// Caminhos do aplicativo: abrir uma aba de Gastos ou Contas, uma opção de Configurações e a tela de um cartão. aba e cfg chegam como a pessoa chega.
const pausa=p=>p.waitForTimeout(150),P=module.exports;
P.aba=async(p,h,k)=>{await p.evaluate(h=>{location.hash=h},h);await pausa(p);await p.click(`#seg [data-k=${k}]`);await pausa(p)};
P.cfg=async(p,q)=>{await p.evaluate(()=>{location.hash='config'});await pausa(p);await p.evaluate(q=>{const d=document.querySelector(q).closest('details');if(!d.open)d.querySelector('summary').click()},q);await pausa(p);await p.click(q);await pausa(p)};
P.cartao=async(p,id,a)=>{await P.aba(p,'contas','cards');await p.click(`.cc[data-c="${id}"]`);await pausa(p);const t=(await p.innerText('#carb')).replace(/\s+/g,' ');await p.click(a?`#carb [data-a=${a}]`:'#carok');await pausa(p);return t};
// Endereço de site de verdade (sem servidor): em file:// o navegador às vezes perde o que acabou de ser salvo ao recarregar.
P.site=async p=>{await p.route('http://site.test/**',r=>r.fulfill({path:P.arquivo,contentType:'text/html;charset=utf-8'}));return'http://site.test/'};

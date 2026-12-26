const P=require('./pagina');const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs');
(async()=>{const sv=http.createServer((q,r)=>{r.setHeader('content-type','text/html;charset=utf-8');r.end(fs.readFileSync(P.arquivo))}).listen(5996);
const b=await chromium.launch({...P.navegador,args:['--no-sandbox']});const E=[];
for(const [nm,vp] of [['pc',{width:1280,height:900}],['cel',{width:390,height:844}]]){console.log('==',nm);
const c=await b.newContext({viewport:vp,timezoneId:'America/Sao_Paulo'});const p=await c.newPage();await P.comCartoes(p);p.setDefaultTimeout(5000);p.on('pageerror',e=>E.push(e.message));p.on('console',m=>m.type()=='error'&&!/ERR_|Failed to load/.test(m.text())&&E.push(m.text()));
const w=()=>p.waitForTimeout(350),V=async h=>{await p.evaluate(h=>{location.hash=h},h);await w()},ok=(n,v,x='')=>console.log(v?'ok  ':'FALHA',n,v?'':x),D=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('minhas-financas')||'{}')),N=async()=>Object.entries(await D()).filter(([k])=>k.startsWith('t-')).map(x=>x[1]);
const sobe=async f=>{await p.setInputFiles('#mfile',P.exemplos+'/'+f);await w()},S=()=>p.innerText('#msum'),L=()=>p.$$eval('#mlist .mi',a=>a.map(x=>(x.querySelector('input').checked?'[x] ':'[ ] ')+x.querySelector('.tk').innerText.replace(/\n/g,' | ')+' '+x.querySelector('b').innerText+' '+(x.querySelector('select')?.selectedOptions[0].text||'')));
const imp=async(f,src,save=true)=>{await V('#gastos');await p.click(nm=='pc'?'#impt':'#mabre3');await sobe(f);if(src!=null)await p.selectOption('#msrc',{label:src});await w();const r=[await S(),await L(),await p.$eval('#msrc',s=>s.selectedOptions[0]?.text)];if(save&&await p.isEnabled('#msave')){await p.click('#msave');await w()}else await p.click('#mcan');return r};
await p.goto('http://localhost:5996/');await w();
await V('#contas');await p.click('#fixe');await w();await p.check('#b-netflix');await p.click('label:has(#bqs-netflix)');await p.click('label:has(#bk0-netflix)').catch(()=>{});await p.fill('#bv-netflix','44,90');await p.fill('#bd-netflix','10');
const nl=await p.$$eval('label:has([id^=bk][id$=-netflix])',a=>a.map(x=>[x.innerText,x.querySelector('input')?.id]));const nu=nl.find(x=>/Nubank/.test(x[0]));if(nu)await p.click(`label:has(#${nu[1]})`);await p.click('#fsave');await w();
await V('#gastos');await p.click(nm=='pc'?'#impt':'#mabre3');await w();await p.screenshot({path:`${P.fotos}/${nm}-1.png`});await sobe('ruim.csv');ok('ruim',/Não reconheci/.test(await p.innerText('#merr')));await sobe('x.pdf');ok('pdf',/PDF/.test(await p.innerText('#merr')));await sobe('nubank-fatura.csv');await p.screenshot({path:`${P.fotos}/${nm}-2.png`});await p.click('#mcan');
let r=await imp('nubank-fatura.csv');if(nm=='pc')console.log(r[2],r[0],'\n '+r[1].join('\n '));let n=await N();ok('fatura 6 gastos',n.length==6&&n.every(x=>x.k=='out'&&x.card),n.length);ok('netflix ligada',n.some(x=>x.fx=='netflix'&&x.v==4490));
const out=await p.innerText('#tout');ok('total mês 238,30',/238,30/.test(await p.textContent('#tout')),out);
r=await imp('nubank-fatura.csv');ok('segunda vez nada',(await N()).length==6&&r[1].every(x=>x.startsWith('[ ]')),r[1].join('\n'));
r=await imp('nubank.ofx');if(nm=='pc')console.log(r[2],r[0],'\n '+r[1].join('\n '));ok('ofx só o novo',(await N()).length==7);
r=await imp('NU_conta.csv');if(nm=='pc')console.log(r[2],r[0],'\n '+r[1].join('\n '));ok('conta +4',(await N()).length==11);
r=await imp('Extrato-inter.csv');if(nm=='pc')console.log(r[2],r[0],'\n '+r[1].join('\n '));ok('inter 1034,56',(await N()).some(x=>x.v==103456&&/Farmácia/.test(x.n)));
r=await imp('fatura-inter-2026-12.csv');if(nm=='pc')console.log(r[2],r[0],'\n '+r[1].join('\n '));ok('fatura inter',(await N()).some(x=>x.v==121045&&x.k=='out'));
r=await imp('mp.csv');if(nm=='pc')console.log(r[2],r[0],'\n '+r[1].join('\n '));ok('mp rend somado',(await N()).some(x=>x.v==25&&x.k=='in'));
r=await imp('mp-novo.csv');if(nm=='pc')console.log(r[2],r[0],'\n '+r[1].join('\n '));let q=(await N()).length;await p.click('#toast button').catch(e=>console.log('undo?',e.message.slice(0,80)));await w();ok('desfazer',(await N()).length==q-1,q);
await V('#investimentos');for(const f of ['movimentacao.xlsx','posicao.xlsx']){await p.click('#mabre2');await sobe(f);console.log(await S(),'\n '+(await L()).join('\n '),await p.innerText('#merr'));await p.screenshot({path:`${P.fotos}/${nm}-${f}.png`});await p.click('#msave');await w()}
const I=Object.entries(await D()).filter(([k])=>k.startsWith('i-'));ok('3 investimentos',I.length==3,I.length);if(nm=='pc')console.log(JSON.stringify(I));await p.screenshot({path:`${P.fotos}/${nm}-inv.png`,fullPage:true});await V('#gastos');await p.screenshot({path:`${P.fotos}/${nm}-gastos.png`,fullPage:true});
await p.reload();await w();ok('recarrega',(await N()).length==q-1);await c.close()}
console.log('erros',E);await b.close();sv.close()})().catch(e=>{console.log(e);process.exit(1)});

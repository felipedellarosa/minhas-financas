// Versão de site: guarda os dados neste navegador (localStorage), no lugar do banco do Claude.
{const KEY='minhas-financas',subs=[];
const load=()=>{const s=localStorage.getItem(KEY);return s?JSON.parse(s):{}};
const fire=()=>{const D=load();subs.forEach(f=>f({metadata:{fromCache:false},docs:Object.entries(D).map(([id,v])=>({id,data:()=>v}))}))};
const change=async f=>{const D=load();f(D);localStorage.setItem(KEY,JSON.stringify(D));fire()};
addEventListener('storage',e=>{if(e.key==KEY||e.key===null)fire()});
const col={onSnapshot(f){subs.push(f);setTimeout(fire)},doc:id=>({set:v=>change(D=>{D[id]=v}),delete:()=>change(D=>{delete D[id]})})};
window.claude={use:async n=>{if(n=='user')return{id:async()=>'local'};if(n!='db')return null;localStorage.setItem(KEY+'-teste','1');localStorage.removeItem(KEY+'-teste');return{collection:()=>col}}};
window.GUARDAR={texto:'Seus dados ficam só neste navegador. Baixe um backup para não perder nada ou para levar a outro aparelho.',load,ready:()=>true,replace:N=>change(D=>{for(const k in D)delete D[k];Object.assign(D,N)}),onde:'neste navegador'};}

// Backup: aparece em Configurações, Meus dados. Usa window.GUARDAR, de local.js ou nuvem.js.
{const KEY='minhas-financas',G=window.GUARDAR;addEventListener('DOMContentLoaded',()=>{const $=i=>document.getElementById(i);$('xbk').insertAdjacentHTML('beforeend','<h3>Backup</h3><p class="hint" style="margin-top:0">'+G.texto+'</p><div class="row" style="margin-bottom:12px"><button type="button" id="bsave">Baixar backup</button><button type="button" id="bopen">Restaurar backup</button><input type="file" id="bfile" accept=".json,application/json" hidden></div><div id="bask" hidden><p id="bmsg"></p><div class="row" style="margin:8px 0 12px"><button type="button" id="byes" class="go">Substituir</button><button type="button" id="bno">Cancelar</button></div></div>');
let next=null;const close=()=>{next=null;$('bask').hidden=true;$('bfile').value=''};
$('cfg').addEventListener('click',close);$('bno').onclick=close;
$('bsave').onclick=()=>{if(!G.ready())return $('verr').textContent='Seus dados ainda estão abrindo. Tente de novo em instantes.';const d=new Date(),a=document.createElement('a'),B=new Blob([JSON.stringify({app:KEY,dados:G.load()},null,1)],{type:'application/json'}),nome=`minhas-financas-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.json`;
// No aplicativo do iPhone não há download: abre o menu de compartilhar, com "Salvar em Arquivos".
if(navigator.standalone===true&&navigator.canShare){const f=new File([B],nome,{type:'application/json'});if(navigator.canShare({files:[f]}))return navigator.share({files:[f]}).catch(e=>{if(e.name!='AbortError')$('verr').textContent='Não consegui abrir o menu para salvar. Tente de novo.'})}
const u=URL.createObjectURL(B);a.href=u;a.download=nome;a.click();setTimeout(()=>URL.revokeObjectURL(u),5000)};
$('bopen').onclick=()=>G.ready()?$('bfile').click():$('verr').textContent='Seus dados ainda estão abrindo. Tente de novo em instantes.';
const num=Number.isFinite,obj=o=>o&&typeof o=='object'&&!Array.isArray(o);
const ok=([id,v])=>obj(v)&&(id=='config'?Array.isArray(v.cats)&&v.cats.every(c=>obj(c)&&typeof c.id=='string'&&typeof c.n=='string'&&['in','out'].includes(c.k)):v.inv?typeof v.up=='string'&&obj(v.h)&&Object.keys(v.h).length&&Object.entries(v.h).every(([m,x])=>/^\d{4}-\d\d$/.test(m)&&Array.isArray(x)&&x.length==2&&x.every(num)):num(v.v)&&/^\d{4}-\d\d-\d\d$/.test(v.d)&&['in','out'].includes(v.k));
$('bfile').onchange=async()=>{$('verr').textContent='';try{const j=JSON.parse(await $('bfile').files[0].text());if(j.app!=KEY||!obj(j.dados)||!Object.entries(j.dados).every(ok))throw 0;next=j.dados;const n=Object.keys(next).filter(k=>k!='config').length;$('bmsg').textContent=`O backup tem ${n} ${n==1?'registro':'registros'} e substitui tudo que está ${G.onde}.`;$('bask').hidden=false}catch{close();$('verr').textContent='Este arquivo não é um backup do Minhas finanças.'}};
$('byes').onclick=async()=>{const n=next;if(!n)return;next=null;$('byes').textContent='Restaurando…';try{await G.replace(n);location.reload()}catch{next=n;$('byes').textContent='Substituir';$('verr').textContent='Não consegui restaurar tudo. Tente de novo.'}}});
}

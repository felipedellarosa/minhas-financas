// Versão de site: guarda os dados neste navegador (localStorage), no lugar do banco do Claude.
{const KEY='minhas-financas',subs=[];
const load=()=>{const s=localStorage.getItem(KEY);return s?JSON.parse(s):{}};
const fire=()=>{const D=load();subs.forEach(f=>f({metadata:{fromCache:false},docs:Object.entries(D).map(([id,v])=>({id,data:()=>v}))}))};
const change=async f=>{const D=load();f(D);localStorage.setItem(KEY,JSON.stringify(D));fire()};
addEventListener('storage',e=>{if(e.key==KEY||e.key===null)fire()});
const col={onSnapshot(f){subs.push(f);setTimeout(fire)},doc:id=>({set:v=>change(D=>{D[id]=v}),delete:()=>change(D=>{delete D[id]})})};
window.claude={use:async n=>{if(n=='user')return{id:async()=>'local'};if(n!='db')return null;localStorage.setItem(KEY+'-teste','1');localStorage.removeItem(KEY+'-teste');return{collection:()=>col}}};
window.GUARDAR={texto:'Seus dados ficam só neste navegador. Baixe um backup para não perder nada ou para levar a outro aparelho.',load,ready:()=>true,replace:N=>change(D=>{for(const k in D)delete D[k];Object.assign(D,N)}),onde:'neste navegador'};}

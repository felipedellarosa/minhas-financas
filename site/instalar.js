// Instalar como aplicativo: registra o modo sem internet e mostra "Instalar" dentro de "Ajustar".
{const iOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1,app=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;let pede=null;
if('serviceWorker'in navigator&&location.protocol=='https:'){navigator.serviceWorker.register('sw.js').catch(()=>{});if(app)navigator.storage?.persist?.().catch(()=>{})}
const mostra=()=>{const b=document.getElementById('instala');if(b)b.hidden=app||!(iOS||pede)};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();pede=e;mostra()});addEventListener('appinstalled',()=>{pede=null;mostra()});
addEventListener('DOMContentLoaded',()=>{const $=i=>document.getElementById(i);
// O iPhone deixa cinza os arquivos .ofx quando a lista de tipos é fechada.
if(iOS)$('mfile').removeAttribute('accept');
$('cerr').insertAdjacentHTML('beforebegin','<div id="instala" hidden><h3>Usar como aplicativo</h3><p class="hint" style="margin-top:0">'+(iOS?'No Safari, toque em Compartilhar, depois em "Adicionar à Tela de Início" e em "Adicionar". Depois use sempre pelo ícone, porque os dados do aplicativo ficam separados dos do Safari.':'Ele ganha ícone e janela própria, e abre mesmo sem internet.')+'</p>'+(iOS?'':'<div class="row" style="margin-bottom:12px"><button type="button" id="ipede">Instalar</button></div>')+'</div>');
if(!iOS)$('ipede').onclick=async()=>{const p=pede;if(!p)return;pede=null;await p.prompt();mostra()};mostra()})}

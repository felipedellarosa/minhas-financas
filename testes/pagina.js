// Junta o site em um arquivo só, para os testes abrirem sem servidor. Rode antes: python3 montar-site.py
const fs=require('fs'),path=require('path'),site=path.join(__dirname,'..','site'),saida=path.join(__dirname,'fotos');
fs.mkdirSync(saida,{recursive:true});
const html=fs.readFileSync(path.join(site,'index.html'),'utf8').replace(/<script src="local\.js"><\/script>/,()=>'<script>'+fs.readFileSync(path.join(site,'local.js'),'utf8')+'</script>').replace(/<script src="instalar\.js"><\/script>/,()=>'<script>'+fs.readFileSync(path.join(site,'instalar.js'),'utf8')+'</script>');
const arquivo=path.join(saida,'pagina.html');fs.writeFileSync(arquivo,html);
module.exports={arquivo,fotos:saida,exemplos:path.join(__dirname,'arquivos-exemplo'),navegador:process.env.CHROME?{executablePath:process.env.CHROME}:{channel:'chrome'}};
// O app começa sem cartões. Os testes que precisam deles começam com Inter e Nubank já adicionados.
module.exports.comCartoes=p=>p.addInitScript(()=>{try{localStorage['minhas-financas']??=JSON.stringify({config:{v:3,name:'Minhas finanças',started:true,cards:[{id:'inter',n:'Inter'},{id:'nubank',n:'Nubank'}],fix:[],people:[],rec:{}}})}catch{}});

"use strict";
const base = "https://furukawaluzia-lt1.github.io/";
const games = [
 {"id":"horizonte-rural","title":"Horizonte Rural — Fazenda do Futuro","subject":"Geometria e Grandezas e Medidas – Recomposição","type":"Jogo","art":"horizonte-rural","url":"https://furukawaluzia-lt1.github.io/horizonte-de-jogos/horizonte-rural.html","description":"Explore a fazenda com ORI, LUMI, Aurora e R.O.M. em 18 missões de área e perímetro. Calcule, plante, colha e construa cercas, em uma progressão de habilidades dos Anos Iniciais aos Anos Finais.","extras":[["Kit desplugado (PDF)","https://furukawaluzia-lt1.github.io/horizonte-de-jogos/Horizonte-Rural-Kit-Desplugado.pdf"]]},
 {"id":"enigma-das-piramides","title":"Horizonte — O Enigma das Pirâmides","subject":"Geometria – Expansão","type":"Jogo","art":"piramides-personagens","url":"https://furukawaluzia-lt1.github.io/horizonte-de-jogos/enigma-das-piramides.html","description":"Explore o Egito Antigo com Aurora, ORI, Lumi e R.O.M. em seis mundos e 12 desafios de sólidos, planificações, ângulos, simetria e congruência."},
 {"id":"expedicao-matematica","title":"Expedição Matemática","subject":"Recomposição da aprendizagem – Aquisição","type":"Jogo","art":"expedicao-matematica","url":"https://furukawaluzia-lt1.github.io/horizonte-de-jogos/expedicao-matematica.html","description":"Seis blocos, 36 desafios revisados com base no Material Horizonte – Aquisição, progressão, pódio final e área do professor.","extras":[["Cartas de percepção de quantidades (PDF)","https://furukawaluzia-lt1.github.io/horizonte-de-jogos/Expedicao-Matematica-Cartas-Sem-Validacao.pdf"],["Dominó de numerais e quantidades (PDF)","https://furukawaluzia-lt1.github.io/horizonte-de-jogos/Domino-Numerais-e-Quantidades-Expedicao-Matematica.pdf"],["Tabuleiro de composição e decomposição (PDF)","https://furukawaluzia-lt1.github.io/horizonte-de-jogos/Tabuleiro-Composicao-e-Decomposicao-Alinhado-Horizonte.pdf"],["Quadros de cinco e de dez (PDF)","https://furukawaluzia-lt1.github.io/horizonte-de-jogos/Quadros-de-Cinco-e-de-Dez-Expedicao-Matematica.pdf"],["Matriz de alinhamento e intervenção (PDF)","https://furukawaluzia-lt1.github.io/horizonte-de-jogos/Expedicao-Matematica-Matriz-Alinhamento-Horizonte.pdf"]]},
 {id:"corrida-lunar",title:"Corrida Lunar",subject:"Operações",type:"Jogo",art:"lunar",description:"Uma missão até a Lua com desafios de multiplicação, divisão, múltiplos e divisores."},
 {id:"expresso-decimal",title:"Expresso Decimal",subject:"Números decimais",type:"Jogo",art:"expresso",description:"Embarque na ferrovia encantada para comparar, ordenar e localizar números decimais.",extras:[["Kit Passaporte (PDF)","Expresso-Decimal-Kit-Passaporte.pdf"]]},
 {id:"radar-qvl",title:"Radar QVL",subject:"Valor posicional",type:"Jogo",art:"radar",description:"Viaje nas alturas e investigue o valor de cada algarismo no quadro de valor de lugar.",extras:[["Diário de Voo (PDF)","Radar-QVL-Kit-Diario-de-Voo.pdf"]]},
 {id:"qvl-mina-dos-cristais",title:"Mina dos Cristais",subject:"Valor posicional",type:"Jogo",art:"mina",description:"Um campo minado matemático para descobrir cristais e compreender o valor posicional."},
 {id:"ProfessorTutorAbaco",title:"Missão Ábaco",subject:"Valor posicional",type:"Jogo",art:"abaco",description:"Represente números no ábaco, explore o sistema decimal e descubra antecessores e sucessores."},
 {id:"enigma-geometrico-horizonte",title:"Enigma Geométrico",subject:"Geometria",type:"Jogo",art:"enigma",description:"Resolva doze missões em um escape room de geometria e tangram, com Aurora e R.O.M."},
 {id:"exploradores-geometria-horizonte",title:"Exploradores da Geometria",subject:"Geometria",type:"Jogo",art:"geometria",description:"Investigue formas e sólidos em 18 desafios progressivos, sozinho ou em equipe."},
 {id:"LivroMissaoHorizonte",title:"Missão Horizonte: O Livro",subject:"Desafios variados",type:"Livro interativo",art:"livro",description:"Uma aventura matemática pelo Brasil, com ilustrações, narração, música e quinze desafios.",extras:[["Livro em PDF","livro.pdf"]]}
];
const edicao2026 = new Set(["LivroMissaoHorizonte","exploradores-geometria-horizonte","enigma-geometrico-horizonte"]);
for (const g of games) g.edition = edicao2026.has(g.id) ? "2026.2" : "2027.1";
const resources=[
 {"id":"horizonte-rural-kit-desplugado","title":"Horizonte Rural — Kit Desplugado","subject":"Geometria e Grandezas e Medidas – Recomposição","type":"Material de apoio","art":"horizonte-rural","edition":"2027.1","description":"21 páginas ilustradas para impressão, mapa, 18 cartas, fichas, malhas, diário de campo, gabarito e rubrica.","url":"https://furukawaluzia-lt1.github.io/horizonte-de-jogos/Horizonte-Rural-Kit-Desplugado.pdf"},
 {"id":"piramides-kit-desplugado","title":"O Enigma das Pirâmides – Kit Desplugado","subject":"Geometria – Expansão","type":"Material de apoio","art":"piramides-personagens","description":"Kit ilustrado em A4: 14 páginas, 12 desafios, planificações recortáveis, passaporte de cristais, gabarito e orientações para o professor.","url":"https://furukawaluzia-lt1.github.io/horizonte-de-jogos/Horizonte-Enigma-das-Piramides-Kit-Desplugado.pdf"},
 {"id":"expedicao-cartas","title":"Expedição Matemática – Cartas de percepção de quantidades","subject":"Recomposição da aprendizagem – Aquisição","type":"Material de apoio","art":"expedicao-matematica","description":"Cartas colecionáveis e desafios de percepção, contagem e cálculo.","url":"https://furukawaluzia-lt1.github.io/horizonte-de-jogos/Expedicao-Matematica-Cartas-Sem-Validacao.pdf"},
 {"id":"expedicao-domino","title":"Expedição Matemática – Dominó de numerais e quantidades","subject":"Recomposição da aprendizagem – Aquisição","type":"Material de apoio","art":"expedicao-matematica","description":"Pareamento de numerais e quantidades até 10, para imprimir.","url":"https://furukawaluzia-lt1.github.io/horizonte-de-jogos/Domino-Numerais-e-Quantidades-Expedicao-Matematica.pdf"},
 {"id":"expedicao-tabuleiro","title":"Expedição Matemática – Tabuleiro de composição e decomposição","subject":"Recomposição da aprendizagem – Aquisição","type":"Material de apoio","art":"expedicao-matematica","description":"Representação de partes e total com manipulação e registro.","url":"https://furukawaluzia-lt1.github.io/horizonte-de-jogos/Tabuleiro-Composicao-e-Decomposicao-Alinhado-Horizonte.pdf"},
 {"id":"expedicao-quadros","title":"Expedição Matemática – Quadros de cinco e de dez","subject":"Recomposição da aprendizagem – Aquisição","type":"Material de apoio","art":"expedicao-matematica","description":"Quadros reutilizáveis, fichas de cristais, 12 missões e guia de intervenção.","url":"https://furukawaluzia-lt1.github.io/horizonte-de-jogos/Quadros-de-Cinco-e-de-Dez-Expedicao-Matematica.pdf"},
 {"id":"expedicao-matriz","title":"Expedição Matemática – Matriz de alinhamento e intervenção","subject":"Recomposição da aprendizagem – Aquisição","type":"Material de apoio","art":"expedicao-matematica","description":"Referências ao Material Horizonte, habilidades, Bloom e intervenções.","url":"https://furukawaluzia-lt1.github.io/horizonte-de-jogos/Expedicao-Matematica-Matriz-Alinhamento-Horizonte.pdf"},
 {id:"tutor-fracoes-rubrica",title:"Rubrica Formativa de Frações",subject:"Avaliação e frações",type:"Material de apoio",art:"fracoes",description:"Instrumento revisado para observar estratégias, registrar evidências e planejar intervenções.",extras:[["Versão PDF","Modelo_Rubrica_Fracoes_Professor_Tutor_Revisao.pdf"],["Versão Word","Modelo_Rubrica_Fracoes_Professor_Tutor_Revisao.docx"]]},
 {id:"Tutor",title:"Guia de Avaliação Formativa",subject:"Avaliação e frações",type:"Material de apoio",art:"fracoes",description:"Percurso de observação, atividades, rubrica e orientações para a devolutiva do Professor Tutor.",suffix:"#jogos",extras:[["Guia completo",""]]},
];
const all=[...games,...resources];
const $=s=>document.querySelector(s);
const normalize=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function save(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
let favorites=new Set(read("horizonte-favorites-v1",[]).filter(id=>all.some(g=>g.id===id))),recent=read("horizonte-recent-v1",[]).filter(id=>all.some(g=>g.id===id));
let view="catalog",subject="Todos",search="",sort="recommended";
const titles={
 catalog:["ACERVO DE MATEMÁTICA","Encontre sua próxima missão","Escolha o conteúdo e comece a jogar."],
 favorites:["SUA COLEÇÃO","Meus favoritos","Os materiais que você salvou neste navegador."],
 recent:["SEU HISTÓRICO","Acessados recentemente","Continue explorando o que você abriu neste navegador."],
 teacher:["RECOMPOSIÇÃO DA APRENDIZAGEM","Área do professor","Guias, rubricas e materiais de apoio."]
};
const gameUrl=g=>g.url||base+encodeURIComponent(g.id)+"/"+(g.suffix||"");
let toastTimer;
function toast(msg){$("#toast").textContent=msg;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("#toast").textContent="",3200)}
function record(id){recent=[id,...recent.filter(x=>x!==id)].slice(0,40);save("horizonte-recent-v1",recent)}
function getList(){if(view==="teacher")return resources;if(view==="favorites")return all.filter(g=>favorites.has(g.id));if(view==="recent")return recent.map(id=>all.find(g=>g.id===id)).filter(Boolean);return games}
function toggleFavorite(g){if(favorites.has(g.id)){favorites.delete(g.id);toast("Removido dos favoritos")}else{favorites.add(g.id);toast("Adicionado aos favoritos")}save("horizonte-favorites-v1",[...favorites]);render()}
function makeCard(g){
 const node=$("#card-template").content.firstElementChild.cloneNode(true);
 const image=node.querySelector("img");
 if(g.art){image.src=""+g.art+".webp";image.alt="Ilustração de "+g.title;image.addEventListener("error",()=>{image.hidden=true;node.querySelector(".cover").classList.add("cover-fallback")})}
 else {image.hidden=true;node.querySelector(".cover").classList.add("cover-fallback","dashboard-art");const badge=document.createElement("div");badge.className="dashboard-symbol";badge.setAttribute("aria-hidden","true");badge.innerHTML="<span></span><span></span><span></span><span></span>";node.querySelector(".cover").append(badge)}
 node.querySelector(".type").textContent=g.type;
 const heart=node.querySelector(".heart");const active=favorites.has(g.id);heart.textContent=active?"♥":"♡";heart.setAttribute("aria-pressed",String(active));heart.setAttribute("aria-label",active?"Remover "+g.title+" dos favoritos":"Adicionar "+g.title+" aos favoritos");heart.addEventListener("click",()=>toggleFavorite(g));
 node.querySelector(".subject").textContent=g.subject;
 if(g.edition){const label=document.createElement("span");label.className="subject";label.style.cssText="display:inline-block;margin-left:8px;border:1px solid currentColor;border-radius:6px;padding:2px 6px;white-space:nowrap";label.textContent=g.edition;node.querySelector(".subject").after(label); }
 node.querySelector("h3").textContent=g.title;node.querySelector(".description").textContent=g.description;
 const link=node.querySelector(".play");link.href=gameUrl(g);link.setAttribute("aria-label",(g.type==="Jogo"?"Jogar ":"Abrir ")+g.title);node.querySelector(".play-label").textContent=g.type==="Jogo"?"Jogar agora":g.type==="Livro interativo"?"Ler e jogar":"Abrir material";link.addEventListener("click",()=>record(g.id));
 node.querySelector(".share").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(gameUrl(g));toast("Link copiado!")}catch{window.prompt("Copie o link:",gameUrl(g))}});
 if(g.extras)for(const [label,path] of g.extras){const a=document.createElement("a");a.textContent=label;a.href=path.startsWith("https://")?path:base+encodeURIComponent(g.id)+"/"+encodeURI(path);a.target="_blank";a.rel="noopener noreferrer";node.querySelector(".extra").append(a)}
 return node;
}
function render(){
 const list=getList();
 const filters=["Todos",...new Set(list.map(g=>g.subject))];
 if(!filters.includes(subject))subject="Todos";
 $("#filters").replaceChildren(...filters.map(s=>{const btn=document.createElement("button");btn.className="filter"+(s===subject?" selected":"");btn.textContent=s;btn.setAttribute("aria-pressed",String(s===subject));btn.addEventListener("click",()=>{subject=s;render()});return btn}));
 const query=normalize(search.trim());
 let shown=list.filter(g=>(subject==="Todos"||g.subject===subject)&&normalize([g.title,g.subject,g.description,g.type,g.id,g.edition].join(" ")).includes(query));
 if(sort!=="recommended") shown.sort((a,b)=>a.title.localeCompare(b.title,"pt-BR")*(sort==="az"?1:-1));
 $("#count").textContent=shown.length+" "+(shown.length===1?"material encontrado":"materiais encontrados");
 $("#cards").replaceChildren(...shown.map(makeCard));$("#empty").hidden=shown.length>0;
 $("#clear").hidden=!search&&subject==="Todos";
 $("#fav-count").textContent=favorites.size?favorites.size:"";
 $("#empty-title").textContent=view==="favorites"&&!list.length?"Nenhum favorito ainda":view==="recent"&&!list.length?"Nenhum acesso recente":"Nenhum resultado";
 $("#empty-sub").textContent=!list.length&&view==="favorites"?"Toque no coração de um material para encontrá-lo aqui.":!list.length&&view==="recent"?"Abra um jogo para encontrá-lo aqui depois.":"Tente outro termo ou selecione todos os conteúdos.";
 $("#empty-action").textContent=list.length?"Limpar filtros":"Explorar jogos";
}
function go(next,scroll=true){
 view=next;subject="Todos";search="";sort="recommended";$("#search").value="";$("#sort").value=sort;
 const [k,t,s]=titles[view];$("#section-kicker").textContent=k;$("#view-title").textContent=t;$("#view-subtitle").textContent=s;
 $("#hero").hidden=view!=="catalog";
 document.querySelectorAll(".nav").forEach(btn=>{const active=btn.dataset.view===view;btn.classList.toggle("active",active);if(active)btn.setAttribute("aria-current","page");else btn.removeAttribute("aria-current")});
 render();if(scroll) $("#catalog-section").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
}
document.querySelectorAll(".nav").forEach(b=>b.addEventListener("click",()=>go(b.dataset.view)));
$("#home").addEventListener("click",e=>{e.preventDefault();go("catalog",false);window.scrollTo({top:0,behavior:"smooth"})});
$("#explore").addEventListener("click",()=>$("#catalog-section").scrollIntoView({behavior:"smooth"}));
$("#search").addEventListener("input",e=>{search=e.target.value;render()});
$("#sort").addEventListener("change",e=>{sort=e.target.value;render()});
function clear(){search="";subject="Todos";$("#search").value="";render()}
$("#clear").addEventListener("click",clear);$("#empty-action").addEventListener("click",()=>getList().length?clear():go("catalog"));
let installPrompt;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e});
$("#install").addEventListener("click",async()=>{if(installPrompt){try{await installPrompt.prompt();const result=await installPrompt.userChoice;if(result.outcome==="accepted")toast("Instalação aceita!");installPrompt=null}catch{$("#install-dialog").showModal()}}else $("#install-dialog").showModal()});
$("#done-install").addEventListener("click",()=>$("#install-dialog").close());$("#close-install").addEventListener("click",()=>$("#install-dialog").close());
go("catalog",false);
if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});







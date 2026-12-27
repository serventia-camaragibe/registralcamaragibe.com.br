/* Gera uma página para cada serviço em servicos/, a partir dos textos do index.html, e o sitemap.xml.
   Depois de mudar um serviço, prazo, modelo, rodapé ou estilo no index.html, rodar: node gerar-paginas.js
   Nunca editar as páginas de servicos/ à mão: elas são refeitas por este programa. */
const fs=require('fs'),vm=require('vm'),path=require('path');
const SITE='https://www.registralcamaragibe.com.br',L=fs.readFileSync(path.join(__dirname,'index.html'),'utf8').split('\n');
const acha=(ini)=>{const i=L.findIndex(l=>l.startsWith(ini));if(i<0)throw Error('Não achei no index.html: '+ini);return i};
const faixa=(a,b)=>L.slice(acha(a),acha(b)).join('\n');
const calc=fs.readFileSync(path.join(__dirname,'calculadora.js'),'utf8'),{S}=require('./calculadora.js'),fora=/PEND=\{[^}]*usucapiao:1/.test(calc)?['usucapiao']:[];
const temCalc=i=>Object.entries(S).some(([k,s])=>!fora.includes(k)&&s.doc.includes(i));
const cx={window:{temCalc},location:{hostname:''}};vm.createContext(cx);
vm.runInContext([faixa('const ID=','const feito='),L[acha('const norm=')],L[acha('const KW=')],L[acha('const lesma=')],faixa('const etapas=','const UN='),L[acha('const MD=')],'this.X={D,ks,RQ,prazo,como,mdl,lesma}'].join('\n'),cx);
const {D,ks,RQ,como,mdl,lesma}=cx.X;
const limpo=s=>s.replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim(),attr=s=>limpo(s).replace(/&(?!\w+;)/g,'&amp;').replace(/"/g,'&quot;');
/* endereços relativos do index.html passam a valer a partir da raiz; links para outros sites abrem em nova aba */
const raiz=h=>h.replace(/(href|src)="(#|docs\/|img\/|servicos\/)/g,'$1="/$2').replace(/<a ([^>]*)href="(https?:[^"]+)"([^>]*)>([\s\S]*?)<\/a>/g,(m,a,u,b,t)=>/target=/.test(a+b)?m:`<a ${a}href="${u}"${b} target="_blank" rel="noopener">${t}<span class="vh"> (abre outro site)</span></a>`);
const linha=ini=>{const l=L.find(x=>x.includes(ini));if(!l)throw Error('Não achei: '+ini);return l.slice(l.indexOf(ini))};
const ACS=linha('<div class="acs"'),NAV=/<nav id="nav"[\s\S]*?<\/nav>/.exec(L.join('\n'))[0],SELO=/<section class="band mov selo">[\s\S]*?<\/section>/.exec(L.join('\n'))[0],PE=linha('<footer class="tinta">'),CONS=linha('<div class="cons"'),ZAP=/<a class="zap"[\s\S]*?<\/a>/.exec(L.join('\n'))[0];
/* estilo: o mesmo do site, sem os ícones embutidos, que estas páginas não usam */
const css=L.slice(acha('<style>')+1,L.findIndex(l=>l.startsWith('</style>'))).filter(l=>!/^:root\{--i-(agenda|sol|pata)/.test(l)).join('\n').replace(/url\((['"]?)(fonts|img)\//g,'url($1/$2/')+`
.lista{list-style:none;padding:0;margin:0}.lista li{margin:0;padding:13px 0;border-top:1px solid #351e1c33}.lista small{display:block;font-size:15px;font-weight:700;color:var(--terra)}
.serv2{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:var(--g);align-items:start}.serv2>*{border-radius:26px;padding:var(--p)}.serv2 h2{font-size:clamp(26px,2.6vw,36px);margin:36px 0 8px}.serv2 h2:first-child,.serv2 h3:first-child{margin-top:0}.serv2 .como{grid-template-columns:minmax(0,1fr);gap:2px}.serv2 .como dd{margin:0 0 14px;font-size:17px;letter-spacing:0}
.mig{font-size:16px;margin:0 0 4px;padding:0 4px;max-width:none}.capa{padding:var(--p);border-radius:26px}.capa .sub{margin-bottom:0}.capa h1{font-size:clamp(30px,5vw,68px);overflow-wrap:break-word}
@media(max-width:900px){.serv2{grid-template-columns:minmax(0,1fr)}}@media print{.serv2{display:block}.acs,.zap,nav{display:none!important}}
.hc .serv2>*,.hc .capa{border:2px solid #fff}
`;
const pagina=({url,titulo,desc,corpo,ld,grupo})=>`<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><title>${attr(titulo)}</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="/img/simbolo.svg"><meta name="description" content="${attr(desc)}"><meta name="theme-color" content="#351e1c">
<link rel="canonical" href="${SITE+url}"><meta property="og:type" content="website"><meta property="og:url" content="${SITE+url}"><meta property="og:title" content="${attr(titulo)}"><meta property="og:description" content="${attr(desc)}"><meta property="og:image" content="${SITE}/img/compartilhar.jpg"><meta property="og:locale" content="pt_BR">
<link rel="preload" href="/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/servicos/estilo.css"><script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script></head><body>
<a class="b pular" href="#conteudo">Pular para o conteúdo</a>
${raiz(ACS)}
<header><a href="/"><img class="logo" src="/img/logo.svg" alt="Serventia Registral - Camaragibe, início" width="176" height="125"></a><button id="menu" aria-expanded="false" aria-controls="nav">Menu</button>${raiz(NAV).replace(`href="/#${grupo}"`,`href="/#${grupo}" aria-current="true"`)}</header>
<main id="conteudo" tabindex="-1">${raiz(corpo)}
${raiz(SELO)}</main>
${raiz(PE)}
${raiz(CONS)}
${raiz(ZAP)}
<script src="/servicos/pagina.js" defer></script></body></html>
`;
const migalha=x=>({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:x.map(([n,u],i)=>({'@type':'ListItem',position:i+1,name:n,item:SITE+u}))});
const ABA={'Imóveis':['imoveis','Registro de Imóveis','mov'],'Títulos e Documentos':['titulos','Títulos e Documentos','tinta'],'Pessoas Jurídicas':['pessoas-juridicas','Pessoas Jurídicas','terra']};
const pasta=path.join(__dirname,'servicos'),urls=['/','/servicos/'],vistos=new Set();
fs.mkdirSync(pasta,{recursive:true});
fs.readdirSync(pasta,{withFileTypes:true}).filter(x=>x.isDirectory()).forEach(x=>fs.rmSync(path.join(pasta,x.name),{recursive:true}));
fs.writeFileSync(path.join(pasta,'estilo.css'),css);
for(const k of ks){const[aba,nomeG,cor]=ABA[k];D[k].forEach((d,n)=>{
  const s=lesma(d[1]),url=`/servicos/${s}/`,nome=limpo(d[1]);if(vistos.has(s))throw Error('Endereço repetido: '+s);vistos.add(s);urls.push(url);
  const viz=[1,2,3,4,5,6].map(i=>D[k][(n+i)%D[k].length]).filter((x,i,l)=>x!==d&&l.indexOf(x)===i);
  const base=/^(Lei|Decreto)/.test(d[6])?d[6]:d[6].replace(/^(Arts?\. [^;]*)/,'$1 do Código de Normas de Pernambuco');
  const corpo=`<p class="mig"><a href="/">Início</a> › <a href="/servicos/">Serviços</a> › <a href="#${aba}">${nomeG}</a></p>
<div class="capa ${cor}"><p class="nome">${nomeG} em Camaragibe</p><h1 style="margin-top:14px">${d[1]}</h1><p class="sub">${d[2]}</p></div>
<div class="serv2"><div class="doc"><h2>Documentos básicos</h2><ul class="lista">${d[3].map(x=>`<li>${x}</li>`).join('')}</ul>${d[4].length?`<h2>Só se for o seu caso</h2><ul class="lista">${d[4].map(x=>`<li><small>${x[0]}</small>${x[1]}</li>`).join('')}</ul>`:''}${d[5]?`<p class="nota" style="background:var(--pag)"><b>Atenção.</b> ${d[5]}</p>`:''}<div class="btns"><a class="b" href="#documentos/${d[0]}">${RQ[d[0]]?'Marcar documentos e preencher o requerimento':'Marcar o que já tenho'}</a></div><p class="base" style="margin-top:22px">Base: ${base}.</p><p class="base">Depois de examinar o pedido, a Serventia pode solicitar outros documentos, por escrito, conforme o caso.</p></div>
<div class="soft">${como(k,d[0])}${mdl(d[0])}</div></div>
<div class="band"><h2>Outros serviços de ${nomeG}</h2><div class="leis">${viz.map(x=>`<a href="/servicos/${lesma(x[1])}/"><b>${x[1]}</b>${x[2]}</a>`).join('')}</div><p style="margin-top:22px"><a href="/servicos/">Ver todos os serviços</a></p></div>`;
  fs.mkdirSync(path.join(pasta,s));
  fs.writeFileSync(path.join(pasta,s,'index.html'),pagina({url,grupo:aba,titulo:`${nome}${/Camaragibe/.test(nome)?'':' em Camaragibe'} | Serventia Registral`,desc:`${limpo(d[2])} Veja os documentos, o prazo e como solicitar na Serventia Registral - Camaragibe (${nomeG}).`,corpo,ld:migalha([['Início','/'],['Serviços','/servicos/'],[nome,url]])}))})}
fs.writeFileSync(path.join(pasta,'index.html'),pagina({url:'/servicos/',grupo:'documentos',titulo:'Serviços do Registro de Imóveis, Títulos e Documentos e Pessoas Jurídicas de Camaragibe',desc:'Lista de todos os serviços da Serventia Registral - Camaragibe, com os documentos necessários, os prazos e como solicitar.',ld:migalha([['Início','/'],['Serviços','/servicos/']]),
  corpo:`<p class="mig"><a href="/">Início</a> › Serviços</p><div class="capa tinta"><h1>Todos os serviços</h1><p class="sub">Escolha o serviço para ver os documentos, o prazo e como solicitar.</p></div>${ks.map((k,i)=>`<div class="band${i%2?' soft':''}"><h2>${ABA[k][1]}</h2><div class="leis">${D[k].map(d=>`<a href="/servicos/${lesma(d[1])}/"><b>${d[1]}</b>${d[2]}</a>`).join('')}</div></div>`).join('\n')}`}));
fs.writeFileSync(path.join(__dirname,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`<url><loc>${SITE+u}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(vistos.size+' páginas de serviço geradas.');

/* Páginas de serviço: menu, acessibilidade, aviso de cookies e contagem de visitas.
   As escolhas são as mesmas do index.html (guardadas em "acesso" e "cookies"). */
{const $=i=>document.getElementById(i),B=document.body;
$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('open')){$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded',false);$('menu').focus()}});
/* acessibilidade */
let zm=0;const guarda=()=>{try{localStorage.setItem('acesso',JSON.stringify([zm,...[...document.querySelectorAll('.acs [aria-pressed=true]')].map(b=>b.dataset.ac)]))}catch(e){}},zoom=()=>{B.style.zoom=1+zm*.12;B.classList.toggle('z',zm>0)};
document.querySelector('.acs').onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.ac;if(a==='mais'||a==='menos'){zm=Math.max(0,Math.min(3,zm+(a==='mais'?1:-1)));zoom()}else b.setAttribute('aria-pressed',B.classList.toggle(a));guarda()};
try{const g=JSON.parse(localStorage.getItem('acesso')||'[0]');zm=Math.max(0,Math.min(3,+g[0]||0));if(zm)zoom();g.slice(1).forEach(a=>{const b=document.querySelector(`.acs [data-ac="${a}"][aria-pressed]`);if(b)b.setAttribute('aria-pressed',B.classList.toggle(a,true))})}catch(e){}
{const s=document.createElement('script');s.src='https://vlibras.gov.br/app/vlibras-plugin.js';B.append(s)}
/* contagem de visitas: só depois do consentimento, com os mesmos limites do index.html */
const GA='G-3C9TLXYH2J',CK='cookies',ler=()=>{try{const c=JSON.parse(localStorage.getItem(CK));return c&&Date.now()-c.d<31536e6?c.v:''}catch(e){return''}},utm=new URLSearchParams([...new URLSearchParams(location.search)].filter(x=>/^utm_/.test(x[0]))).toString(),
pag={page_location:location.origin+location.pathname,page_title:document.title.split(' | ')[0]};let on=false;
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
const liga=()=>{if(on)return;on=true;gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});gtag('js',new Date());gtag('config',GA,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:15552000});gtag('set',pag);gtag('event','page_view',{...pag,page_location:pag.page_location+(utm?'?'+utm:'')});const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA;document.head.append(s)};
addEventListener('visibilitychange',()=>{if(on&&document.visibilityState==='hidden')gtag('event','tempo_na_pagina',pag)},true);
addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!on||!a||!/^https?:$/.test(a.protocol))return;const u=a.origin+a.pathname;if(a.host===location.host){const f=/\/([^/]+)\.(pdf|docx)$/.exec(a.pathname);if(f)gtag('event','file_download',{...pag,file_name:f[1]+'.'+f[2],file_extension:f[2],link_url:u})}else gtag('event','click',{...pag,link_domain:a.hostname,link_url:u,outbound:true})},true);
const barra=m=>{$('cons').hidden=!m;document.querySelector('.zap').style.bottom=m?$('cons').offsetHeight+28+'px':''};
$('cons').onclick=e=>{const v=e.target.dataset.c;if(!v)return;try{localStorage.setItem(CK,JSON.stringify({v,d:Date.now()}))}catch(x){}if(v==='sim')liga();barra(false)};
addEventListener('resize',()=>{if(!$('cons').hidden)barra(true)});
if(ler()==='sim')liga();else if(!ler())barra(true)}

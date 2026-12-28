/* Gera o PDF dos requerimentos no próprio aparelho, sem aplicativo e sem enviar nada a ninguém.
   A folha é a mesma da impressão (#folha, no index.html): aqui ela é montada em um quadro oculto,
   com fonte e medidas próprias, e cada palavra, linha e imagem é copiada para o PDF no mesmo lugar. */
window.pdfReq=(()=>{
const W=595.28,H=841.89,CP={0x20AC:128,0x201A:130,0x201E:132,0x2026:133,0x2018:145,0x2019:146,0x201C:147,0x201D:148,0x2022:149,0x2013:150,0x2014:151};
const cod=c=>{const n=c.codePointAt(0);return n<127||(n>=160&&n<256)?n:CP[n]};
/* letras fora do alfabeto do PDF: tenta sem o acento; se não houver, deixa de fora (emojis) */
const hex=s=>[...s.normalize('NFC')].flatMap(c=>{const n=cod(c);return n?[n]:[...c.normalize('NFD')].map(cod).filter(Boolean)}).map(n=>n.toString(16).padStart(2,'0')).join('');
const N=x=>+x.toFixed(2);
let quadro;
const abre=async()=>{
  if(!quadro){quadro=document.createElement('iframe');quadro.title='Folha do requerimento';quadro.tabIndex=-1;quadro.setAttribute('aria-hidden','true');
    quadro.style.cssText='position:fixed;left:-3000px;top:0;width:900px;height:1300px;border:0;visibility:hidden';document.body.append(quadro);
    const d=quadro.contentDocument;d.open();d.write(`<!DOCTYPE html><html lang="pt-BR"><head><base href="${document.baseURI.split('#')[0]}"><style>html{-webkit-text-size-adjust:none;text-size-adjust:none}*{box-sizing:border-box}body{margin:0}</style><style>${document.getElementById('cssfolha').textContent}</style></head><body><div id="folha"></div></body></html>`);d.close()}
  const d=quadro.contentDocument;
  await Promise.all(['400','700'].map(p=>d.fonts.load(p+' 13px Folha','Aç').catch(()=>{})));
  return d};
const foto=async src=>{const i=new Image();i.src=src;await i.decode();const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0);
  const b=atob(c.toDataURL('image/jpeg',.92).split(',')[1]);return{w:c.width,h:c.height,b}};
/* monta a folha no quadro e escolhe o tamanho da letra */
const poe=async html=>{
  const d=await abre(),f=d.getElementById('folha');f.innerHTML=html;f.style.removeProperty('--tz');
  /* alguns navegadores de aplicativos aumentam a letra por conta própria: mede e compensa */
  const pr=d.createElement('span');pr.style.cssText='position:absolute;white-space:nowrap;font:400 100px Folha,Arial';pr.textContent='Requerimento';f.append(pr);
  let real=pr.getBoundingClientRect().height/114.9*793.7/f.getBoundingClientRect().width;pr.remove();if(real<1.03&&real>.97)real=1;
  /* texto longo demais: diminui a letra até tudo caber na moldura, que tem o canto inferior direito cortado */
  const cabe=()=>{const o=f.getBoundingClientRect(),mm=210/o.width;return[...f.querySelectorAll('.mio>:not(.dt)')].every(e=>{const a=e.getBoundingClientRect();return(a.bottom-o.top)*mm<=Math.min(264,216+(202-(a.right-o.left)*mm)*1.17)})};
  let z=1;const p=()=>f.style.setProperty('--tz',z*real);p();for(let n=0;n<12&&!cabe();n++){z*=1.03;p()}
  return{d,f,z}};
const gera=async(html,titulo)=>{
  const{d,f,z}=await poe(html),jan=quadro.contentWindow,im=f.querySelector('img'),img=await foto(im.src),base=parseFloat(jan.getComputedStyle(f).fontSize);
  const o=f.getBoundingClientRect(),k=W/o.width,X=x=>N((x-o.left)*k),Y=y=>N(H-(y-o.top)*k);
  const ri=im.getBoundingClientRect();
  let s=`q ${N(ri.width*k)} 0 0 ${N(ri.height*k)} ${X(ri.left)} ${Y(ri.bottom)} cm /I Do Q\n0.208 0.118 0.11 rg\n`;
  const barra=(x0,x1,y,e)=>{s+=`${X(x0)} ${N(Y(y)-e/2)} ${N((x1-x0)*k)} ${N(e)} re f\n`};
  f.querySelectorAll('*').forEach(e=>{const c=jan.getComputedStyle(e),r=e.getBoundingClientRect();
    if(parseFloat(c.borderBottomWidth))barra(r.left,r.right,r.bottom,.8);
    if(parseFloat(c.borderTopWidth))barra(r.left,r.right,r.top,.8)});
  const t=d.createTreeWalker(f,4),r=d.createRange();s+='BT\n';let trac=[];
  while(t.nextNode()){const n=t.currentNode,p=n.parentElement,c=jan.getComputedStyle(p),b=+c.fontWeight>=600,sub=p.closest('h1,u:not(.bk)'),tam=10*parseFloat(c.fontSize)/base/z;
    for(const m of n.data.matchAll(/\S+/g)){
      const ped=[];r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);
      const q=[...r.getClientRects()].filter(a=>a.width);if(!q.length)continue;
      if(q.length===1)ped.push([m[0],q[0]]);
      else{let i=m.index;for(const ch of m[0]){r.setStart(n,i);r.setEnd(n,i+=ch.length);const a=[...r.getClientRects()].filter(a=>a.width).pop();if(!a)continue;const u=ped[ped.length-1];if(u&&Math.abs(u[1].top-a.top)<2)u[0]+=ch;else ped.push([ch,a])}}
      for(const[tx,a]of ped){const y=a.top+a.height*.905/1.117,h=hex(tx);if(!h)continue;
        /* o espaço no fim serve só para copiar e pesquisar o texto; não aparece */
        s+=`/${b?'B':'R'} ${N(tam)} Tf 1 0 0 1 ${X(a.left)} ${Y(y)} Tm <${h}20> Tj\n`;
        if(sub){const l=trac.find(l=>l.e===sub&&Math.abs(l.y-y)<2);if(l){l.a=Math.min(l.a,a.left);l.b=Math.max(l.b,a.right)}else trac.push({e:sub,y,a:a.left,b:a.right,t:tam})}}}}
  s+='ET\n';trac.forEach(l=>barra(l.a,l.b,l.y+l.t*.13/k,.7));f.innerHTML='';
  /* arquivo PDF: um byte por letra */
  const txt=x=>'<feff'+[...Array(x.length)].map((_,i)=>x.charCodeAt(i).toString(16).padStart(4,'0')).join('')+'>';
  const obj=['<</Type/Catalog/Pages 2 0 R/Lang(pt-BR)/ViewerPreferences<</DisplayDocTitle true>>>>','<</Type/Pages/Kids[3 0 R]/Count 1>>',
    `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Resources<</Font<</R 5 0 R/B 6 0 R>>/XObject<</I 7 0 R>>>>/Contents 4 0 R>>`,
    `<</Length ${s.length}>>\nstream\n${s}\nendstream`,
    ...['Helvetica','Helvetica-Bold'].map(n=>`<</Type/Font/Subtype/Type1/BaseFont/${n}/Encoding/WinAnsiEncoding>>`),
    `<</Type/XObject/Subtype/Image/Width ${img.w}/Height ${img.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${img.b.length}>>\nstream\n${img.b}\nendstream`,
    `<</Title ${txt(titulo)}/Author ${txt('Serventia Registral - Camaragibe')}>>`];
  let pdf='%PDF-1.4\n%\xe2\xe3\xcf\xd3\n';const pos=obj.map((x,i)=>{const p=pdf.length;pdf+=`${i+1} 0 obj\n${x}\nendobj\n`;return p}),xr=pdf.length;
  pdf+=`xref\n0 ${obj.length+1}\n0000000000 65535 f \n${pos.map(p=>String(p).padStart(10,'0')+' 00000 n \n').join('')}trailer\n<</Size ${obj.length+1}/Root 1 0 R/Info 8 0 R>>\nstartxref\n${xr}\n%%EOF\n`;
  const u=new Uint8Array(pdf.length);for(let i=0;i<pdf.length;i++)u[i]=pdf.charCodeAt(i);
  return u};
return{gera,abre,medida:async html=>{const{f,z}=await poe(html);f.innerHTML='';return z}}})();

/* Calculadora de emolumentos da Serventia Registral - Camaragibe.
   A cada janeiro: incluir o ano novo em TAB, com os valores das Tabelas "E" e "F" do ato do TJPE e o salário mínimo.
   E: emolumentos do item IV,2 da Tabela "E", na ordem dos limites LE. F: item II,2 da Tabela "F", na ordem dos limites LF. */
(function(){
'use strict';
const seq=(a,b,p)=>{const r=[];for(let i=a;i<=b;i+=p)r.push(i);return r};
const LE=[...seq(6e3,2e4,1e3),...seq(25e3,275e3,5e3),278e3],LF=[...seq(2e3,2e4,1e3),...seq(25e3,42e4,5e3),423520];
const TAB={
2026:{ato:'Ato nº 1.556/2025 do TJPE',salario:1621,sv:237.84,lote:96.15,avsv:96.15,emax:4723.28,intE:24.55,tmin:6.59,tmax:3280.79,cert:[[13.54,25.35],[25.35,30.05],[37.18,39.48],[48.84,48.84]],certmax:946.07,
E:[334.88,351.0,367.15,383.34,399.5,415.6,431.87,447.97,464.17,480.33,496.47,512.6,528.81,544.99,561.13,601.56,682.37,763.22,844.01,924.84,1005.73,1086.49,1167.36,1248.21,1328.95,1409.82,1490.62,1571.49,1652.29,1733.16,1813.99,1894.76,1975.57,2056.43,2137.26,2218.03,2298.89,2379.79,2460.55,2541.38,2622.19,2702.99,2783.87,2864.68,2945.5,3026.33,3107.11,3187.96,3271.06,3349.64,3430.47,3511.3,3592.1,3672.94,3753.74,3834.6,3915.43,3996.24,4077.07,4157.88,4238.66,4319.58,4400.37,4481.17,4562.04,4642.87,4707.48],
F:[270.16,286.35,302.5,318.64,334.88,351.0,367.15,383.34,399.5,415.6,431.87,447.97,464.17,480.33,496.47,512.6,528.81,544.99,561.13,601.56,682.37,763.22,844.01,924.84,1005.73,1086.49,1167.36,1248.21,1328.95,1409.82,1490.62,1571.49,1652.29,1733.16,1813.99,1894.76,1975.57,2056.43,2137.26,2218.03,2298.89,2379.79,2460.55,2541.38,2622.19,2702.99,2783.87,2864.68,2945.5,3026.33,3107.11,3187.96,3268.87,3349.64,3430.47,3511.3,3592.1,3672.94,3753.74,3834.6,3915.43,3996.24,4077.07,4157.88,4238.66,4319.58,4400.37,4481.17,4562.04,4642.87,4723.64,4804.49,4885.3,4966.11,5047.01,5127.83,5208.6,5289.43,5370.3,5451.13,5531.92,5612.77,5693.61,5774.41,5855.22,5936.06,6016.88,6097.67,6178.48,6259.33,6340.18,6421.03,6501.82,6582.62,6663.5,6744.24,6825.13,6906.02,6986.78,7055.53],
f:{pag:[48.91,25.37],min:143.39,res:96.15,av:143.39,not:190.47,econ:237.84,max:7084.1}},
2027:{ato:'Ato nº 1.846/2026 do TJPE',salario:1743,sv:249.3,lote:100.78,avsv:100.78,emax:4950.94,intE:25.73,tmin:6.91,tmax:3438.92,cert:[[14.19,26.57],[26.57,31.5],[38.97,41.38],[51.19,51.19]],certmax:991.67,
E:[351.02,367.92,384.85,401.82,418.76,435.63,452.69,469.56,486.54,503.48,520.4,537.31,554.3,571.26,588.18,630.56,715.26,800.01,884.69,969.42,1054.21,1138.86,1223.63,1308.37,1393.01,1477.77,1562.47,1647.24,1731.93,1816.7,1901.42,1986.09,2070.79,2155.55,2240.28,2324.94,2409.7,2494.5,2579.15,2663.87,2748.58,2833.27,2918.05,3002.76,3087.47,3172.2,3256.87,3341.62,3428.73,3511.09,3595.82,3680.54,3765.24,3849.98,3934.67,4019.43,4104.15,4188.86,4273.58,4358.29,4442.96,4527.78,4612.47,4697.16,4781.93,4866.66,4934.38],
F:[283.18,300.15,317.08,334.0,351.02,367.92,384.85,401.82,418.76,435.63,452.69,469.56,486.54,503.48,520.4,537.31,554.3,571.26,588.18,630.56,715.26,800.01,884.69,969.42,1054.21,1138.86,1223.63,1308.37,1393.01,1477.77,1562.47,1647.24,1731.93,1816.7,1901.42,1986.09,2070.79,2155.55,2240.28,2324.94,2409.7,2494.5,2579.15,2663.87,2748.58,2833.27,2918.05,3002.76,3087.47,3172.2,3256.87,3341.62,3426.43,3511.09,3595.82,3680.54,3765.24,3849.98,3934.67,4019.43,4104.15,4188.86,4273.58,4358.29,4442.96,4527.78,4612.47,4697.16,4781.93,4866.66,4951.32,5036.07,5120.77,5205.48,5290.28,5374.99,5459.65,5544.38,5629.15,5713.87,5798.56,5883.31,5968.04,6052.74,6137.44,6222.18,6306.89,6391.58,6476.28,6561.03,6645.78,6730.52,6815.21,6899.9,6984.68,7069.31,7154.1,7238.89,7323.54,7395.61],
f:{pag:[51.27,26.59],min:150.3,res:100.78,av:150.3,not:199.65,econ:249.3,max:7425.55}}};

/* Hipóteses que a calculadora não mostra (1) ou mostra (0). Decisão do Oficial em 28/12/2026: só a companhia de
   habitação fica fora, em definitivo, com orientação para procurar o atendimento.
   cumula: promessa registrada junto com outra redução. usucapiao: usucapião e adjudicação compulsória em cartório.
   cohab: companhia de habitação popular. fgts: imóvel novo financiado com FGTS. */
const PEND={cumula:0,usucapiao:0,cohab:1,fgts:0};

/* ---------- contas ---------- */
const r2=x=>Math.round((x+1e-7)*100)/100;
const fxE=(T,b)=>b<=5e3?T.sv:b>278e3?T.emax:T.E[LE.findIndex(l=>b<=l)];
const fxF=(T,b,min)=>b<=1e3?min:b>423520?T.f.max:T.F[LF.findIndex(l=>b<=l)];
const avE=(T,b)=>b<=5e3?T.avsv:fxE(T,b)/3;
const pag=(T,n)=>T.f.pag[0]+T.f.pag[1]*(Math.max(1,n)-1);
/* TSNR com valor declarado: Código de Normas, art. 136 */
const tsnr=(T,v)=>Math.min(T.tmax,Math.max(T.tmin,v*(v<=1e5?.002:v<=3e5?.0025:.003)));
/* Cada ato: {n nome, e emolumento da tabela, v valor declarado (sem v = ato sem valor), q quantidade, d redução (0 a 1), teto, lei, k parte do ato} */
const conta1=(T,a)=>{
  const cheio=a.e,k=a.k||1,t0=a.v===undefined?cheio*.2:tsnr(T,a.v)*k,q=a.q||1;
  const parte=(em)=>{const E=r2(em),ts=r2(Math.min(t0,E)),ferc=r2(E*.1);return{emol:r2(E*.9),ferc,ferm:r2(E*.01),fun:r2(E*.02),iss:r2(E*.05),tsnr:ts}};
  const soma=p=>r2(Object.values(p).reduce((x,y)=>x+y,0));
  if(a.zero){const z={emol:0,ferc:0,ferm:0,fun:0,iss:0,tsnr:0};return{...a,q,p:z,un:0,total:0,cheio:0}}
  const p=parte(Math.min(cheio*(1-(a.d||0)),a.teto===undefined?1/0:a.teto)),P=parte(cheio),un=soma(p);
  Object.keys(p).forEach(c=>p[c]=r2(p[c]*q));
  return{...a,q,p,un,total:r2(un*q),cheio:r2(soma(P)*q)};
};
const calcula=(id,v,ano)=>{
  const T=TAB[ano],atos=S[id].atos(v,T).map(a=>conta1(T,a)),p={emol:0,tsnr:0,ferc:0,ferm:0,fun:0,iss:0};
  atos.forEach(a=>Object.keys(p).forEach(c=>p[c]=r2(p[c]+a.p[c])));
  return{atos,p,total:r2(atos.reduce((s,a)=>s+a.total,0)),cheio:r2(atos.reduce((s,a)=>s+a.cheio,0))};
};

/* ---------- peças comuns ---------- */
const maior=(...x)=>Math.max(0,...x.map(n=>+n||0));
const BEN={
nenhum:{t:'Nenhum destes'},
sfh:{t:'Primeira casa, pelo SFH',r:'50% sobre a parte financiada',lei:'Lei nº 6.015/1973, art. 290, e Tabela “E”, item V, 1',n:'Vale na primeira aquisição de imóvel residencial financiada pelo Sistema Financeiro da Habitação. É preciso declarar, no contrato ou em documento à parte, que é a primeira aquisição. Na compra, o desconto recai só sobre a parte financiada.'},
mcmv:{t:'Minha Casa, Minha Vida',r:'50%',d:.5,lei:'Lei nº 11.977/2009, arts. 42 e 43',n:'O contrato precisa indicar que a operação é do programa.'},
far:{t:'Imóvel do FAR ou do FDS',r:'75%',d:.75,lei:'Lei nº 11.977/2009, arts. 42 e 43',n:'Vale para imóvel do Fundo de Arrendamento Residencial ou do Fundo de Desenvolvimento Social, no Minha Casa, Minha Vida.'},
fgts:{t:'Imóvel novo financiado com FGTS',r:'50%',d:.5,lei:'Lei nº 11.977/2009, art. 43-B',n:'Vale para imóvel residencial novo, comprado do incorporador e financiado com recursos do FGTS, ainda que fora do Minha Casa, Minha Vida. Não vale para imóvel usado nem para revenda. Sacar o FGTS para dar entrada não basta. O contrato precisa indicar a origem dos recursos.'},
coop:{t:'Cooperativa habitacional',r:'até 40% do salário mínimo',lei:'Tabela “E”, item V, 2',n:'O registro e a averbação da casa própria contam como um ato só, com emolumentos de até 40% do salário mínimo.'},
cohab:{t:'Companhia de habitação popular',r:'limite de 10%, 15% ou 20% do salário mínimo',lei:'Tabela “E”, item V, 3',n:'Vale para programas de interesse social de companhias de habitação popular ou entidades semelhantes, para imóvel de até 80 m².'},
mutirao:{t:'Mutirão ou autoconstrução',r:'paga 20%',d:.8,lei:'Tabela “E”, item V, 4',n:'Vale para programa público de moradia para famílias de baixa renda, com casa de até 69 m² e terreno de até 250 m².'},
par:{t:'Arrendamento Residencial (PAR)',r:'50%',d:.5,lei:'Lei nº 10.150/2000, art. 35, e Tabela “E”, item V, 5',n:'Vale para os atos do Programa de Arrendamento Residencial.'}};
const area={k:'area',c:'op',t:'Área construída da casa ou do apartamento',se:v=>v.ben==='cohab',o:[['60','Até 60 m²'],['70','De 60 a 70 m²'],['80','De 70 a 80 m²']]};
const LIM={60:.1,70:.15,80:.2};
/* aplica o benefício escolhido a um ato */
const ben=(T,v,a,parteFin)=>{
  const b=BEN[v.ben]||{};let d=0,teto;
  if(v.ben==='sfh')d=parteFin?.5*parteFin:0;else if(b.d)d=b.d;
  if(v.ben==='cohab')teto=T.salario*LIM[v.area||60];
  if(!d&&teto===undefined)return a;
  const cai=teto===undefined||teto<a.e;
  return cai?{...a,d,teto,dl:b.t,dlei:b.lei}:a};
const valor={k:'valor',c:'rs',t:'Valor do negócio',a:'É o que consta da escritura ou do contrato.',ex:250000,reg:1};
const aval={k:'aval',c:'rs',t:'Valor da avaliação (opcional)',a:'Está na guia do ITBI. Se for maior que o valor do negócio, os emolumentos são calculados sobre ele.'};
const avalI={...aval,a:'Está na guia do ICD. Se for maior, os emolumentos são calculados sobre ele.'};
const AV=[['civil','Estado civil ou nome mudou','Averbação do estado civil ou do nome'],['dados','Falta CPF ou outro dado pessoal na matrícula','Averbação de dados pessoais'],['imovel','Falta ou mudou dado do imóvel, como endereço ou inscrição municipal','Averbação de dados do imóvel'],['baixa','Há hipoteca ou financiamento antigo para dar baixa','Averbação de cancelamento da garantia']];
const extras={k:'av',c:'varios',t:'Algo mais precisa entrar na matrícula?',a:'Toque no que for o seu caso. Cada item é, em regra, uma averbação a mais.',o:AV.map(x=>[x[0],x[1]])};
const mais={k:'avn',c:'n',t:'Outras averbações',min:0,ini:0};
const cert={k:'cert',c:'sn',t:'Quero uma certidão digital atualizada ao final',a:'É a prova de que o imóvel está no seu nome.'};
const sv=(T,n,q,l)=>({n,e:T.avsv,q,lei:l||'Tabela “E”, item VI, 1'});
const cdig=T=>({n:'Certidão digital',e:T.cert[3][0],lei:'Tabela “E”, item VIII, d, e Código de Normas, art. 1.288'});
const acess=(v,T)=>{const L=AV.filter(x=>(v.av||[]).includes(x[0])).map(x=>sv(T,x[2]));if(v.avn>0)L.push(sv(T,'Outras averbações sem valor',v.avn));
  const out=L.map(a=>['mcmv','far','fgts'].includes(v.ben)?ben(T,v,a):a);if(v.cert)out.push(cdig(T));return out};
const reg=(T,n,base,decl,o)=>({n,e:fxE(T,base),v:decl,base,lei:'Tabela “E”, item IV',...o});
const folhas=(T,f,n,max)=>Math.min(max?T.certmax:1/0,T.cert[f][0]+T.cert[f][1]*(Math.max(1,n)-1));
const FX=[['0','Até 5 anos'],['1','De 5 a 10 anos'],['2','De 10 a 20 anos'],['3','Mais de 20 anos']];

/* ---------- situações ---------- */
const compraAtos=(v,T)=>{
  const base=maior(v.valor,v.aval),fin=v.pag==='avista'?0:Math.min(v.fin||0,v.valor),pf=v.valor?fin/v.valor:0,L=[];
  let c=reg(T,'Registro da compra e venda',base,v.valor);
  c=ben(T,v,c,pf);
  if(v.prom&&!(c.d>=.3)&&c.teto===undefined)c={...c,d:.3,dl:'Promessa já registrada',dlei:'Código de Normas, art. 1.334'};
  if(v.ben==='coop'){L.push({...c,n:'Compra e garantia (ato único)',teto:T.salario*.4,dl:BEN.coop.t,dlei:BEN.coop.lei})}
  else{L.push(c);
    if(v.pag==='fin'&&fin>0)L.push(ben(T,v,reg(T,'Registro da alienação fiduciária (garantia do banco)',fin,fin),1));
    if(v.pag==='cons'&&fin>0)L.push({n:'Registro da garantia do consórcio',e:0,zero:1,lei:'Lei nº 11.795/2008, art. 45: compra e garantia contam como um ato só'})}
  return L.concat(acess(v,T))};
const S={
compra:{g:0,t:'Comprei um imóvel',s:'À vista, financiado ou por consórcio',i:'local',doc:['compra','financiamento','mutuario'],
 campos:[valor,aval,{k:'pag',c:'op',t:'Como foi o pagamento?',ini:'avista',o:[['avista','À vista'],['fin','Financiado pelo banco'],['cons','Consórcio']]},
  {k:'fin',c:'rs',t:'Quanto foi financiado',se:v=>v.pag!=='avista',de:'valor',a:'É o valor da dívida garantida pelo imóvel.'},
  {k:'ben',c:'op',t:'Algum destes casos é o seu?',ini:'nenhum',comp:1,o:v=>Object.keys(BEN).filter(b=>v.pag==='fin'||!['sfh','fgts'].includes(b)).filter(b=>v.pag!=='cons'||b==='nenhum').map(b=>[b,BEN[b].t,BEN[b].r])},area,
  {k:'prom',c:'sn',t:'A promessa de compra e venda já está registrada',a:'O registro da escritura definitiva tem 30% de redução.'},extras,mais,cert],
 atos:compraAtos,compara:1,
 notas:v=>[v.prom&&v.ben!=='nenhum'&&'Quando há mais de uma redução possível para o mesmo ato, a simulação usa a maior e não soma as duas.',v.prom&&'A redução pela promessa não vale quando o próprio compromisso quitado serve de título para a propriedade, em loteamento.']},
promessa:{g:0,t:'Assinei uma promessa',s:'Promessa de compra e venda ou cessão',i:'caneta',doc:['promessa'],
 campos:[{k:'tipo',c:'op',t:'O que será registrado?',ini:'p',o:[['p','Promessa de compra e venda','70% de redução'],['q','Compromisso quitado de loteamento','vale como título de propriedade'],['c','Cessão da promessa']]},{...valor,a:'É o valor que consta do contrato.'},{...aval,a:'Se a avaliação da Prefeitura for maior que o valor do contrato, os emolumentos são calculados sobre ela.'},extras,mais,cert],
 atos:(v,T)=>[reg(T,{p:'Registro da promessa de compra e venda',q:'Registro do compromisso quitado',c:'Registro da cessão da promessa'}[v.tipo],maior(v.valor,v.aval),v.valor,v.tipo==='p'?{d:.7,dl:'Promessa de compra e venda',dlei:'Código de Normas, art. 1.334'}:{}),...acess(v,T)],
 notas:v=>[v.tipo==='p'&&'Quando a escritura definitiva for registrada, haverá redução de 30% (Código de Normas, art. 1.334).']},
doacao:{g:0,t:'Recebi ou fiz uma doação',s:'Com ou sem reserva de usufruto',i:'pessoa',doc:['doacao'],
 campos:[{...valor,t:'Valor do imóvel doado',a:'É o que consta da escritura.'},avalI,{k:'usu',c:'sn',t:'Quem doou ficou com o usufruto',a:'A reserva de usufruto é um segundo registro, sem conteúdo financeiro.'},extras,mais,cert],
 atos:(v,T)=>[reg(T,v.usu?'Registro da doação da nua-propriedade':'Registro da doação',maior(v.valor,v.aval),v.valor),...(v.usu?[{n:'Registro da reserva de usufruto',e:T.sv,lei:'Código de Normas, art. 1.376, e Tabela “E”, item I'}]:[]),...acess(v,T)]},
heranca:{g:0,t:'Herdei um imóvel',s:'Inventário e partilha',i:'pilha',doc:['heranca'],
 campos:[{...valor,t:'Valor do imóvel na partilha',a:'É o que consta da escritura ou do formal de partilha.'},avalI,extras,mais,cert],
 atos:(v,T)=>[reg(T,'Registro da partilha',maior(v.valor,v.aval),v.valor),...acess(v,T)],
 notas:()=>['Para mais de um imóvel, some cada um deles à sua lista.']},
divorcio:{g:0,t:'Divórcio com imóvel',s:'Partilha ou imóvel dos dois',i:'docmenos',doc:['divorcio'],
 campos:[{k:'tipo',c:'op',t:'Como fica o imóvel?',ini:'u',o:[['u','Fica com um dos dois'],['d','Continua dos dois']]},{...valor,t:'Valor do imóvel na partilha',a:'É o que consta da escritura ou da carta de sentença.',se:v=>v.tipo==='u'},{...aval,a:'Está na guia do ITBI ou do ICD, se houver.',se:v=>v.tipo==='u'},mais,cert],
 atos:(v,T)=>[sv(T,'Averbação do divórcio'),...(v.tipo==='u'?[reg(T,'Registro da partilha',maior(v.valor,v.aval),v.valor)]:[]),...acess(v,T)]},
permuta:{g:0,t:'Troquei imóveis',s:'Permuta, com registro em cada matrícula',i:'colunas',doc:['permuta'],
 campos:[{...valor,t:'Valor do primeiro imóvel',a:'Use o maior entre o valor da escritura e o da avaliação.'},{k:'valor2',c:'rs',t:'Valor do segundo imóvel',a:'Se ele fica em outro município, deixe em branco: o registro é feito no cartório de lá.'},extras,mais,cert],
 atos:(v,T)=>[reg(T,'Registro da permuta no primeiro imóvel',v.valor,v.valor),...(v.valor2>0?[reg(T,'Registro da permuta no segundo imóvel',v.valor2,v.valor2)]:[]),...acess(v,T)]},
judicial:{g:0,t:'Decisão da Justiça',s:'Arrematação, adjudicação ou usucapião judicial',i:'prancheta',doc:['judicial'],
 campos:[{...valor,t:'Valor do imóvel no processo',a:'É o da arrematação, da adjudicação ou da causa.'},{...aval,a:'A avaliação judicial ou da Prefeitura, se for maior.'},extras,mais,cert],
 atos:(v,T)=>[reg(T,'Registro do título judicial',maior(v.valor,v.aval),v.valor),...acess(v,T)]},
usucapiao:{g:0,t:'Usucapião em cartório',s:'Também adjudicação compulsória',i:'relogio',doc:['usucapiao','adjudicacao'],
 campos:[{k:'tipo',c:'op',t:'Qual é o procedimento?',ini:'u',o:[['u','Usucapião'],['a','Adjudicação compulsória']]},{...valor,t:'Valor de mercado do imóvel',a:'Não pode ser menor que o valor venal usado no IPTU.'},{k:'not',c:'n',t:'Pessoas a notificar',min:0,ini:0},mais,cert],
 atos:(v,T)=>{const l=v.tipo==='a'?'Provimento CNJ nº 149/2023, art. 440-AM, e Código de Normas, art. 1.713':'Código de Normas, art. 1.713, § 1º, III',b=v.valor,m=n=>({n,e:fxE(T,b)/2,v:b,k:.5,base:b,lei:l});
  return[m('Processamento (na entrada)'),m('Deferimento (se for aprovado)'),reg(T,v.tipo==='a'?'Registro da adjudicação':'Registro da usucapião',b,b),...(v.not?[{n:'Notificações',e:T.f.not,q:v.not,lei:'Tabela “F”, item V'}]:[]),...acess(v,T)]},
 notas:()=>['Se o procedimento não for aprovado, não são devidos o deferimento nem o registro.','Editais, buscas e diligências são cobrados à parte.','A ata notarial é feita e cobrada pelo Tabelionato de Notas.']},
capital:{g:0,t:'Direitos sobre um imóvel',s:'Usufruto, servidão, superfície ou imóvel para empresa',i:'grade',doc:['empresa','servidao'],
 campos:[{k:'tipo',c:'op',t:'O que será registrado?',ini:'Registro do usufruto',o:[['Registro do usufruto','Usufruto'],['Registro da servidão','Servidão'],['Registro do direito de superfície','Direito de superfície'],['Registro da transferência para a empresa','Imóvel para o capital de empresa']]},{...valor,t:'Valor do direito ou do imóvel',a:'É o que consta da escritura ou do contrato.'},aval,extras,mais,cert],
 atos:(v,T)=>[reg(T,v.tipo,maior(v.valor,v.aval),v.valor),...acess(v,T)]},
construcao:{g:0,t:'Construí ou ampliei',s:'Averbação da construção',i:'linhas',doc:['construcao'],
 campos:[{...valor,t:'Valor da construção',a:'É o valor da obra, sem o terreno.',ex:150000},{k:'ben',c:'op',t:'Algum destes casos é o seu?',ini:'nenhum',o:()=>['nenhum','mcmv','far','fgts','cohab','mutirao'].map(b=>[b,BEN[b].t,BEN[b].r])},area,mais,cert],
 atos:(v,T)=>[ben(T,v,{n:'Averbação da construção',e:avE(T,v.valor),v:v.valor,base:v.valor,lei:'Tabela “E”, item VI, 2: um terço do valor do registro'}),...acess(v,T)]},
baixa:{g:0,t:'Quitei o financiamento',s:'Baixa de alienação fiduciária ou hipoteca',i:'ok',doc:['baixa'],
 campos:[{k:'q',c:'n',t:'Imóveis com a garantia',min:1,ini:1},mais,cert],
 atos:(v,T)=>[sv(T,'Averbação de cancelamento da garantia',v.q),...acess(v,T)]},
averbar:{g:0,t:'Atualizar a matrícula',s:'Casamento, nome, endereço, dados pessoais',i:'lista',doc:['estadocivil','dados','endereco'],
 campos:[{...extras,t:'O que será atualizado?',a:'Toque em tudo o que mudou. Cada item é, em regra, uma averbação.',ini:['civil']},{k:'pacto',c:'sn',t:'Também vou registrar o pacto antenupcial',a:'O pacto é registrado em livro próprio, no cartório do domicílio do casal.'},mais,cert],
 atos:(v,T)=>[...(v.pacto?[{n:'Registro do pacto antenupcial',e:T.sv,lei:'Tabela “E”, item I'},sv(T,'Averbação do pacto na matrícula')]:[]),...acess(v,T)]},
pacto:{g:0,t:'Pacto antenupcial',s:'Registro e averbação nos imóveis',i:'caneta',doc:['pacto'],
 campos:[{k:'q',c:'n',t:'Imóveis em que o pacto será averbado',min:0,ini:1},mais,cert],
 atos:(v,T)=>[{n:'Registro do pacto antenupcial',e:T.sv,lei:'Tabela “E”, item I'},...(v.q?[sv(T,'Averbação do pacto na matrícula',v.q)]:[]),...acess(v,T)]},
garantia:{g:0,t:'Dar imóvel em garantia',s:'Hipoteca, alienação fiduciária ou crédito rural',i:'colunas',doc:['hipoteca'],
 campos:[{k:'tipo',c:'op',t:'Qual é a garantia?',ini:'Registro da alienação fiduciária',o:[['Registro da alienação fiduciária','Alienação fiduciária'],['Registro da hipoteca','Hipoteca'],['rural','Título de crédito rural']]},{...valor,t:'Valor da dívida',a:'É o valor garantido pelo imóvel.',se:v=>v.tipo!=='rural'},{k:'q',c:'n',t:'Imóveis dados em garantia',min:1,ini:1,a:'A dívida é dividida pelo número de imóveis, e cada um tem o seu registro.',se:v=>v.tipo!=='rural'},{k:'q2',c:'n',t:'Registros do título',min:1,ini:1,a:'Um por livro ou matrícula em que o título for registrado.',se:v=>v.tipo==='rural'},{k:'ben',c:'op',t:'Algum destes casos é o seu?',ini:'nenhum',se:v=>v.tipo!=='rural',o:()=>['nenhum','mcmv','far','fgts'].map(b=>[b,BEN[b].t,BEN[b].r])},mais,cert],
 atos:(v,T)=>v.tipo==='rural'?[{n:'Registro do título de crédito rural',e:T.sv,q:v.q2,lei:'Tabela “E”, item II'},...acess({...v,ben:0},T)]:[ben(T,v,reg(T,v.tipo,v.valor/v.q,v.valor/v.q,{q:v.q})),...acess(v,T)]},
atraso:{g:0,t:'Financiamento em atraso',s:'Intimação e consolidação, para o credor',i:'semdoc',doc:['atraso'],
 campos:[{...valor,t:'Valor do imóvel',a:'O maior entre o do contrato e o da avaliação para o ITBI.'},{k:'q',c:'n',t:'Devedores a intimar',min:1,ini:1},{k:'ed',c:'n',t:'Devedores a intimar por edital',min:0,ini:0,a:'Quando não são encontrados. A publicação é cobrada à parte.'},mais],
 atos:(v,T)=>[{n:'Intimação do devedor',e:T.f.not,q:v.q,lei:'Código de Normas, art. 1.341, § 1º, e Tabela “F”, item V'},...(v.ed?[{n:'Intimação por edital',e:T.intE,q:v.ed,lei:'Tabela “E”, notificação prevista em lei'}]:[]),{n:'Averbação da consolidação da propriedade',e:avE(T,v.valor),v:v.valor,base:v.valor,lei:'Código de Normas, art. 1.347, e Tabela “E”, item VI, 2'},sv(T,'Averbações do procedimento',2,'Código de Normas, art. 1.347, II'),cdig(T),...acess(v,T)],
 notas:()=>['Se o devedor pagar ou o credor desistir, a averbação da consolidação é cobrada pelo valor mínimo.','Diligência e correio são cobrados à parte.']},
penhora:{g:0,t:'Penhora, arresto ou sequestro',s:'Registro de constrição judicial',i:'nao',doc:['penhora'],
 campos:[{...valor,t:'Valor da avaliação do imóvel',a:'Se o imóvel não foi avaliado, use o valor da dívida.'},{k:'fim',c:'sn',t:'A execução é fiscal ou trabalhista',a:'Nesse caso, o valor é pago ao final do processo.'},mais,cert],
 atos:(v,T)=>[reg(T,'Registro da penhora',v.valor,v.valor,{lei:'Tabela “E”, item IV e nota 5'}),...acess(v,T)],
 notas:v=>[v.fim&&'Na execução fiscal ou trabalhista, nada é cobrado na entrada: os valores são pagos ao final do processo.']},
locacao:{g:0,t:'Contrato de aluguel',s:'Para valer contra quem comprar o imóvel',i:'agenda',doc:['locacao'],
 campos:[{...valor,t:'Aluguel por mês',a:'A conta usa o valor de um ano de aluguel.',ex:2000,max:3e4,reg:1},{k:'m',c:'n',t:'Meses de contrato',min:1,ini:30},{k:'pref',c:'sn',t:'Averbar também o direito de preferência',a:'Garante ao inquilino a prioridade na compra.'},cert],
 atos:(v,T)=>{const b=v.valor*Math.min(12,v.m);return[reg(T,'Registro da cláusula de vigência',b,b,{lei:'Tabela “E”, item IV e nota 4'}),...(v.pref?[{n:'Averbação do direito de preferência',e:avE(T,b),v:b,base:b,lei:'Tabela “E”, item VI, 2, e nota 4'}]:[]),...acess(v,T)]}},
condominio:{g:0,t:'Condomínio ou loteamento',s:'Instituição, incorporação, desmembramento',i:'grade',doc:['condominio','incorporacao','loteamento'],
 campos:[{k:'tipo',c:'op',t:'O que será registrado?',ini:'Registro da instituição de condomínio',o:[['Registro da instituição de condomínio','Instituição de condomínio'],['Registro da incorporação','Incorporação imobiliária'],['Registro do loteamento ou desmembramento','Loteamento ou desmembramento']]},{k:'q',c:'n',t:'Unidades ou lotes',min:1,ini:10,larga:1},{k:'conv',c:'sn',t:'Registrar também a convenção de condomínio',se:v=>!/lote/.test(v.tipo)},{k:'ben',c:'op',t:'O empreendimento é de algum destes tipos?',ini:'nenhum',o:()=>['nenhum','mcmv','far','fgts'].map(b=>[b,BEN[b].t,BEN[b].r])},mais,cert],
 atos:(v,T)=>[ben(T,v,{n:`${v.tipo} (${v.q} ${/lote/.test(v.tipo)?v.q>1?'lotes':'lote':v.q>1?'unidades':'unidade'})`,e:T.lote*v.q,lei:'Tabela “E”, item III, por lote ou unidade'}),...(v.conv&&!/lote/.test(v.tipo)?[ben(T,v,{n:'Registro da convenção de condomínio',e:T.sv,lei:'Tabela “E”, item III, 3'})]:[]),...acess(v,T)]},
georref:{g:0,t:'Georreferenciamento',s:'Imóvel rural certificado pelo Incra',i:'local',doc:['georref'],
 campos:[{k:'tipo',c:'op',t:'O que será averbado?',ini:'g',o:[['g','O georreferenciamento'],['s','Só o cadastro no SIGEF']]},{...valor,t:'Valor fiscal da área',a:'Se estiver longe do valor de mercado, você pode declarar o de mercado.',se:v=>v.tipo==='g'},mais,cert],
 atos:(v,T)=>[v.tipo==='g'?{n:'Averbação do georreferenciamento',e:avE(T,v.valor),v:v.valor,base:v.valor,lei:'Código de Normas, art. 1.627, e Tabela “E”, item VI, 2'}:sv(T,'Averbação do cadastro no SIGEF'),...acess(v,T)]},
certri:{g:0,t:'Certidão de imóvel',s:'Digital, em papel, pesquisa ou consulta',i:'doc',doc:['certidao-ri'],
 campos:[{k:'tipo',c:'op',t:'O que você precisa?',ini:'d',o:[['d','Certidão digital','mesmo valor para qualquer tamanho'],['p','Certidão em papel','por folha'],['v','Só ver a matrícula','30% da certidão digital'],['b','Pesquisa de bens','10% da certidão digital'],['r','Revalidar certidão','até seis meses, uma vez']]},{k:'fx',c:'op',t:'De quando é o registro mais antigo?',ini:'3',o:FX,se:v=>v.tipo==='p',a:'Na dúvida, deixe em mais de 20 anos.'},{k:'fl',c:'n',t:'Folhas',min:1,ini:2,se:v=>v.tipo==='p'},{k:'q',c:'n',t:'Quantidade',min:1,ini:1}],
 atos:(v,T)=>{const c=T.cert[3][0],o={d:cdig(T),p:{n:'Certidão em papel',e:folhas(T,+v.fx,v.fl,1),lei:'Tabela “E”, item VIII'},v:{n:'Visualização da matrícula',e:c*.3,lei:'Código de Normas, art. 1.288, § 1º'},b:{n:'Pesquisa eletrônica de bens',e:c*.1,lei:'Código de Normas, art. 1.288, § 1º'},r:{n:'Revalidação da certidão',e:T.cert[0][0],lei:'Código de Normas, art. 1.239, § 12'}}[v.tipo];return[{...o,q:v.q}]},
 notas:v=>[v.tipo!=='p'&&v.tipo!=='r'&&'Na plataforma RI Digital pode haver tarifa do próprio serviço eletrônico.']},
contrato:{g:1,t:'Registrar contrato com valor',s:'Contratos, garantias, veículos e bens móveis',i:'doc',doc:['contrato','garantia'],
 campos:[{...valor,t:'Valor do contrato',a:'É o que consta do documento.',ex:50000},{k:'tipo',c:'op',t:'Como será o registro?',ini:'i',o:[['i','Integral','o documento inteiro'],['r','Resumido','só os dados essenciais']],a:'O resumido também é o usado para penhor, caução e parceria.'}],
 atos:(v,T)=>[v.tipo==='i'?{n:'Registro integral do contrato',e:fxF(T,v.valor,T.f.min),v:v.valor,base:v.valor,lei:'Tabela “F”, item II'}:{n:'Registro resumido, penhor, caução ou parceria',e:v.valor<=1e3?T.f.res:fxF(T,v.valor)/2,v:v.valor,base:v.valor,lei:'Tabela “F”, item III: metade do valor do registro integral'}]},
papel:{g:1,t:'Registrar documento sem valor',s:'Declarações, atas, pets, guarda de documentos',i:'pilha',doc:['pet','guarda','internet','estrangeiro','uniao','ata'],
 campos:[{k:'pg',c:'n',t:'Páginas do documento',min:1,ini:2},{k:'q',c:'n',t:'Documentos iguais em tamanho',min:1,ini:1}],
 atos:(v,T)=>[{n:'Registro do documento',e:pag(T,v.pg),q:v.q,lei:'Tabela “F”, item I'}]},
notificacao:{g:1,t:'Notificar alguém',s:'Notificação extrajudicial',i:'carta',doc:['notificacao'],
 campos:[{k:'q',c:'n',t:'Pessoas ou endereços a notificar',min:1,ini:1}],
 atos:(v,T)=>[{n:'Notificação, com a certidão',e:T.f.not,q:v.q,lei:'Tabela “F”, item V'}],
 notas:()=>['Diligência e correio são cobrados à parte.']},
aditivo:{g:1,t:'Aditivo ou cancelamento',s:'Averbação em documento já registrado',i:'docmais',doc:['aditivo','cancelar'],
 campos:[{k:'q',c:'n',t:'Averbações',min:1,ini:1}],
 atos:(v,T)=>[{n:'Averbação',e:T.f.av,q:v.q,lei:'Tabela “F”, item IV'}],
 notas:()=>['Se o aditivo aumentar o valor do contrato, a cobrança é sobre a diferença. Solicite o cálculo.']},
associacao:{g:2,t:'Criar associação ou igreja',s:'Também fundação, sindicato e partido',i:'pessoa',doc:['associacao','religiosa','fundacao'],
 campos:[{k:'pg',c:'n',t:'Folhas dos documentos',min:1,ini:15,larga:1,a:'Some estatuto, ata de fundação e lista de presença.'}],
 atos:(v,T)=>[{n:'Registro da entidade',e:pag(T,v.pg),lei:'Tabela “F”, item VII'}]},
simples:{g:2,t:'Criar sociedade simples',s:'Clínicas, escritórios e outras sociedades',i:'colunas',doc:['simples'],
 campos:[{...valor,t:'Capital social',a:'É o que consta do contrato social.',ex:20000}],
 atos:(v,T)=>[{n:'Registro da sociedade',e:fxF(T,v.valor,T.f.econ),v:v.valor,base:v.valor,lei:'Tabela “F”, item VIII'}]},
atapj:{g:2,t:'Ata ou alteração',s:'Eleição, mudança de estatuto ou contrato',i:'prancheta',doc:['eleicao','ata-pj','alteracao'],
 campos:[{k:'pg',c:'n',t:'Páginas de cada documento',min:1,ini:3,a:'Conte a ata e os anexos, como a lista de presença.'},{k:'q',c:'n',t:'Atas ou alterações',min:1,ini:1}],
 atos:(v,T)=>[{n:'Registro da ata ou alteração',e:pag(T,v.pg),q:v.q,lei:'Código de Normas, art. 894, parágrafo único, e Tabela “F”, item I'},{n:'Averbação na inscrição da entidade',e:T.f.av,q:v.q,lei:'Código de Normas, art. 894, parágrafo único, e Tabela “F”, item IV'}]},
encerrar:{g:2,t:'Encerrar a entidade',s:'Cancelamento da inscrição',i:'sair',doc:['encerrar'],
 campos:[{k:'tipo',c:'op',t:'Qual é o tipo?',ini:'d',o:[['d','Sem fins lucrativos'],['l','Com fins lucrativos']]}],
 atos:(v,T)=>[{n:'Cancelamento da inscrição',e:v.tipo==='l'?T.f.econ:T.f.av,lei:'Tabela “F”, item X'}],
 notas:()=>['Se houver ata de dissolução para registrar, some também “Ata ou alteração” à sua lista.']},
jornal:{g:2,t:'Jornal, rádio ou gráfica',s:'Matrícula de veículo de comunicação',i:'tela',doc:['jornal'],
 campos:[{...valor,t:'Valor do documento',a:'É o que consta do contrato ou do estatuto apresentado.',ex:20000}],
 atos:(v,T)=>[{n:'Matrícula',e:fxF(T,v.valor,T.f.min),v:v.valor,base:v.valor,lei:'Tabela “F”, item VI'}]},
certtd:{g:[1,2],t:'Certidão',s:'De documento ou de pessoa jurídica',i:'docmais',doc:['certidao-td','certidao-pj'],
 campos:[{k:'fx',c:'op',t:'De quando é o registro?',ini:'0',o:FX},{k:'fl',c:'n',t:'Folhas',min:1,ini:1},{k:'q',c:'n',t:'Quantidade',min:1,ini:1}],
 atos:(v,T)=>[{n:'Certidão',e:folhas(T,+v.fx,v.fl),q:v.q,lei:'Tabela “F”, item IX'}]}
};
const inicial=id=>{const v={};S[id].campos.forEach(c=>{v[c.k]=c.ini!==undefined?(Array.isArray(c.ini)?[...c.ini]:c.ini):c.c==='n'?c.min:c.c==='varios'?[]:c.c==='sn'?false:c.c==='op'?(typeof c.o==='function'?'':c.o[0][0]):0});return v};
if(typeof module!=='undefined'){module.exports={TAB,LE,LF,S,BEN,calcula,inicial};return}

/* ---------- tela ---------- */
if(PEND.usucapiao)delete S.usucapiao;
const $=i=>document.getElementById(i),cx=$('calc');if(!cx)return;
const fmt=n=>'R$\u00a0'+n.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
/* aceita 250000, 250.000,00, 250000.50 (ponto decimal de alguns teclados), "300 mil" e "1,5 milhão" */
const ler=s=>{s=String(s).toLowerCase().trim();const x=/\d\s*mi(lh|\b)/.test(s)?1e6:/\d\s*mil\b/.test(s)?1e3:1;let d=s.replace(/[^\d,.]/g,'');d=/^\d+\.\d{1,2}$/.test(d)?d:d.replace(/\./g,'').replace(',','.');const n=parseFloat(d)*x;return isFinite(n)?Math.min(Math.round(n*100)/100,1e10):0};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const hoje=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Recife'}).format(new Date()),anos=Object.keys(TAB).map(Number),atualA=+hoje.slice(0,4);
let ano=anos.includes(atualA)?atualA:Math.max(...anos.filter(a=>a<=atualA)),grupo=0,id='',v={},grat='',lista=[],mostrado=0,anim,ult=null;
const PARC=[['emol','Emolumentos','Remuneração pelos serviços do cartório','terra'],['tsnr','TSNR','Taxa estadual sobre os serviços notariais e de registro','mov'],['ferc','FERC, 10%','Fundo que paga os atos gratuitos do Registro Civil, como nascimento e óbito. Já faz parte do valor da tabela','rio'],['iss','ISS, 5%','Imposto do Município sobre serviços','tinta'],['fun','FUNSEG, 2%','Fundo de Segurança dos Magistrados','c5'],['ferm','FERM, 1%','Fundo de modernização do Poder Judiciário','c6']];
const GRAT={just:['Justiça gratuita ou falta de recursos','Código de Normas, art. 132, IX e §§ 1º e 2º','Quem não pode pagar assina uma declaração e responde por ela. O oficial pode solicitar documentos que comprovem a situação.'],reurb:['Reurb-S (regularização de interesse social)','Código de Normas, art. 132, § 3º','Vale para os atos da regularização fundiária de interesse social promovida pelo poder público.'],pub:['Órgão ou entidade pública','Código de Normas, art. 132, VII, e Lei estadual nº 11.404/1996, art. 22, § 3º','Vale para os casos de isenção ou imunidade previstos em lei.']};
const gs=['Imóveis','Títulos e Documentos','Pessoas Jurídicas'],emG=(s,g)=>[].concat(s.g).includes(g);
const cheia=()=>S[id].campos.every(c=>!(c.k==='valor'&&(!c.se||c.se(v))&&!(v.valor>0)));

const pinta=()=>{
  $('cg').innerHTML=gs.map((g,i)=>`<button type="button" data-g="${i}" aria-pressed="${i===grupo}">${g}</button>`).join('');
  $('cs').innerHTML=Object.keys(S).filter(k=>emG(S[k],grupo)).map(k=>`<button type="button" data-s="${k}"><i class="ic" style="--i:var(--i-${S[k].i})"></i><span><b>${S[k].t}</b><small>${S[k].s}</small></span></button>`).join('')};
const opc=c=>(typeof c.o==='function'?c.o(v):c.o).filter(o=>c.k!=='ben'||!PEND[o[0]]);
const ZAP='<a href="https://wa.me/5581983618740" target="_blank" rel="noopener">Solicite o cálculo pelo WhatsApp</a>';
const fora=c=>c.k!=='ben'?'':(c.o(v).map(o=>o[0]).filter(b=>PEND[b]).map(b=>({cohab:'companhia de habitação popular',fgts:'imóvel financiado com recursos do FGTS, fora do Minha Casa, Minha Vida'}[b])).join(' ou '));
const trava=()=>PEND.cumula&&v.prom&&v.ben&&v.ben!=='nenhum';
const campo=c=>{
  if(c.se&&!c.se(v))return'';const a=c.a?`<small id="ca-${c.k}">${c.a}</small>`:'',by=c.a?` aria-describedby="ca-${c.k}"`:'';
  if(c.c==='rs'){const max=c.de?100:1000;return`<div class="cp"><label for="c-${c.k}">${c.t}</label>${a}<div class="rs"><span aria-hidden="true">R$</span><input id="c-${c.k}" data-k="${c.k}" inputmode="decimal" autocomplete="off" placeholder="0,00" value="${v[c.k]?v[c.k].toLocaleString('pt-BR',{minimumFractionDigits:v[c.k]%1?2:0,maximumFractionDigits:2}):''}"${by}></div>${c.reg||c.de?`<input type="range" min="0" max="${max}" data-r="${c.k}" aria-label="${c.t}: arraste para mudar" value="${pos(c)}"><p class="dica" data-d="${c.k}"></p>`:''}</div>`}
  if(c.c==='n')return`<div class="cp num"><div><label for="c-${c.k}">${c.t}</label>${a}</div><div class="st"><button type="button" data-m="${c.k}" aria-label="Diminuir: ${c.t}">−</button><input id="c-${c.k}" data-k="${c.k}" inputmode="numeric" autocomplete="off" value="${v[c.k]}"${by}><button type="button" data-p="${c.k}" aria-label="Aumentar: ${c.t}">+</button></div></div>`;
  if(c.c==='sn')return`<label class="cp sn"><input type="checkbox" data-k="${c.k}"${v[c.k]?' checked':''}><span><b>${c.t}</b>${c.a?`<small>${c.a}</small>`:''}</span></label>`;
  const m=c.c==='varios';return`<fieldset class="cp"><legend>${c.t}</legend>${a}<div class="ops">${opc(c).map(o=>`<label><input type="${m?'checkbox':'radio'}" name="c-${c.k}" data-k="${c.k}" value="${esc(o[0])}"${(m?v[c.k].includes(o[0]):v[c.k]===o[0])?' checked':''}><span>${o[1]}${o[2]?`<small>${o[2]}</small>`:''}</span></label>`).join('')}</div>${c.k==='ben'&&BEN[v.ben]?.n?`<p class="exp"><b>${BEN[v.ben].t}.</b> ${BEN[v.ben].n} Base: ${BEN[v.ben].lei}.</p>`:''}${fora(c)?`<p class="dica" style="padding-top:12px">É caso de ${fora(c)}? O valor pode ser diferente do que aparece aqui. <a href="https://wa.me/5581983618740" target="_blank" rel="noopener">Solicite ajuda ao atendimento da Serventia</a>.</p>`:''}</fieldset>`};
/* régua do valor: anda mais devagar nos valores menores */
const TOPO=c=>c.max||1e6,pos=c=>c.de?(v[c.de]?Math.round(v[c.k]/v[c.de]*100):0):Math.round(1000*Math.sqrt(Math.min(1,(v[c.k]||0)/TOPO(c))));
const form=()=>{
  const f=document.activeElement,alvo=f&&$('cf').contains(f)?[f.dataset.k,f.dataset.r,f.dataset.m,f.dataset.p,f.value]:null;
  if(v.ben){const c=S[id].campos.find(x=>x.k==='ben');if(!opc(c).some(o=>o[0]===v.ben))v.ben='nenhum'}
  $('cf').innerHTML=S[id].campos.map(campo).join('')+`<fieldset class="cp"><legend>Há gratuidade ou isenção?</legend><div class="ops">${[['','Não'],...Object.keys(GRAT).map(g=>[g,GRAT[g][0]])].map(o=>`<label><input type="radio" name="c-grat" data-k="grat" value="${o[0]}"${grat===o[0]?' checked':''}><span>${o[1]}</span></label>`).join('')}</div>${grat?`<p class="exp">${GRAT[grat][2]} Base: ${GRAT[grat][1]}.</p>`:''}</fieldset>`;
  if(alvo){const e=[...$('cf').querySelectorAll('input,button')].find(x=>alvo[0]?x.dataset.k===alvo[0]&&(x.type==='text'||x.type==='checkbox'&&x.value==='on'||x.value===alvo[4]):alvo[1]?x.dataset.r===alvo[1]:alvo[2]?x.dataset.m===alvo[2]:alvo[3]&&x.dataset.p===alvo[3]);e&&e.focus({preventScroll:true})}
  dicas()};
const dicas=()=>$('cf').querySelectorAll('[data-d]').forEach(p=>{const c=S[id].campos.find(x=>x.k===p.dataset.d);
  p.textContent=c.de?(v[c.de]?`${Math.round((v[c.k]||0)/v[c.de]*100)}% do valor do imóvel`:'Informe antes o valor do negócio'):v[c.k]?'':'Digite ou arraste para simular'});
const conta=(t)=>{const el=$('ctot');cancelAnimationFrame(anim);const de=mostrado,t0=performance.now(),dur=matchMedia('(prefers-reduced-motion:reduce)').matches||document.hidden?0:420;
  const p=n=>{const k=dur?Math.min(1,(n-t0)/dur):1,x=de+(t-de)*(1-Math.pow(1-k,3));mostrado=k<1?x:t;el.textContent=fmt(mostrado);$('cpt').textContent=fmt(t);if(k<1)anim=requestAnimationFrame(p)};p(t0+(dur?1:0))};
const chaveF=a=>{if(a.base===undefined||a.base<=0)return'';const F=/“F”/.test(a.lei),L=F?LF:LE,min=F?1e3:5e3,topo=L[L.length-1];if(a.base<=min)return`Faixa: até ${fmt(min)}`;if(a.base>topo)return`Faixa máxima: acima de ${fmt(topo)}. Daqui em diante, só a TSNR aumenta`;const i=L.findIndex(l=>a.base<=l);return`Faixa: de ${fmt((i?L[i-1]:min)+.01)} a ${fmt(L[i])}`};
const recibo=()=>{
  dicas();const s=S[id],tr=trava(),ok=cheia()&&!tr,R=$('crc');
  $('cvaz').innerHTML=tr?`<h3>Solicite o cálculo à Serventia</h3><p>A promessa registrada e outra redução no mesmo registro precisam de conferência antes do cálculo. ${ZAP}.</p>`:'<h3>O seu total aparece aqui</h3><p>Informe o valor ao lado, digitando ou arrastando a régua.</p>';
  $('cpilha').hidden=false;
  if(!ok){ult=null;$('cvaz').hidden=false;R.hidden=true;$('ccmp').hidden=true;$('cpill').hidden=true;mostrado=0;return}
  const c=calcula(id,v,ano),tot=grat?0:c.total,eco=grat?c.total:r2(c.cheio-c.total);ult={id,t:s.t,ano,tot,c,grat};
  $('cvaz').hidden=true;R.hidden=false;$('cpill').hidden=false;conta(tot);
  $('cano').textContent=`Tabela de ${ano}`;
  $('ceco').hidden=!(eco>0);$('ceco').innerHTML=grat?`<b>Ato gratuito.</b> Sem a gratuidade, seriam ${fmt(c.total)}.`:`<b>Você economiza ${fmt(eco)}.</b> Sem a redução, seriam ${fmt(c.cheio)}.`;
  $('cbar').innerHTML=grat||!tot?'':PARC.map(p=>`<i class="${p[3]}" style="flex-grow:${c.p[p[0]]}"></i>`).join('');
  $('cpar').innerHTML=grat?'':PARC.map(p=>`<div><dt><i class="${p[3]}"></i>${p[1]}<small>${p[2]}</small></dt><dd>${fmt(c.p[p[0]])}</dd></div>`).join('');
  $('cpars').hidden=!!grat;
  $('cato').innerHTML=c.atos.map(a=>`<li><div><b>${a.q>1?a.q+' × ':''}${a.n}</b><b>${fmt(grat?0:a.total)}</b></div>${a.dl&&!grat?`<span class="sl2">${a.dl}: menos ${fmt(r2(a.cheio-a.total))}</span>`:''}<small>${[chaveF(a),'Base: '+a.lei+(a.dlei&&!grat?'; '+a.dlei:'')].filter(Boolean).join('. ')}.</small></li>`).join('');
  const N=(s.notas?s.notas(v):[]).filter(Boolean);$('cnot').innerHTML=N.map(n=>`<li>${n}</li>`).join('');$('cnot').hidden=!N.length;
  const K=$('ccmp');K.hidden=!(s.compara&&!grat&&!(PEND.cumula&&v.prom));if(!K.hidden){
    const o=opc(s.campos.find(x=>x.k==='ben')),L=o.map(b=>[b[0],b[1],calcula(id,{...v,ben:b[0],area:v.area||'60'},ano).total]),m=Math.max(...L.map(x=>x[2]));
    K.hidden=L.length<2;$('ccl').innerHTML=L.map(x=>`<button type="button" data-b="${x[0]}" aria-pressed="${x[0]===v.ben}"><span>${x[0]==='nenhum'?v.prom?'Só a promessa registrada':'Sem redução':x[1]}</span><i><em style="width:${(x[2]/m*100).toFixed(1)}%"></em></i><b>${fmt(x[2])}</b></button>`).join('')}
};
const pilha=()=>{const t=r2(lista.reduce((s,x)=>s+x.tot,0));$('clis').innerHTML=lista.length?`<ul>${lista.map((x,i)=>`<li><span>${x.t} <small>tabela de ${x.ano}${x.grat?', com gratuidade':''}</small></span><b>${fmt(x.tot)}</b><button type="button" data-x="${i}" aria-label="Retirar da lista: ${x.t}">Retirar</button></li>`).join('')}</ul><p class="tl"><span>Total da lista</span><b>${fmt(t)}</b></p>`:'<p>Precisa de mais de um serviço ou tem mais de um imóvel? Some cada simulação aqui.</p>'};
const escolhe=(k,foco)=>{id=k;v=inicial(k);if(v.area!==undefined)v.area='60';grat='';mostrado=0;if(!emG(S[k],grupo))grupo=[].concat(S[k].g)[0];pinta();
  $('cesc').hidden=true;$('ctrab').hidden=false;$('cnome').textContent=S[k].t;$('cdesc').textContent=S[k].s+'.';$('cdoc').href='#documentos/'+S[k].doc[0];form();recibo();
  if(foco){$('cnome').focus({preventScroll:true});$('ctrab').scrollIntoView({block:'start'})}};
const volta=()=>{$('cesc').hidden=false;$('ctrab').hidden=true;$('cpill').hidden=true;id=''};
const anosB=()=>{const L=anos.filter(a=>a>=atualA);$('can').hidden=L.length<2;$('can').querySelector('div').innerHTML=L.map(a=>`<button type="button" data-a="${a}" aria-pressed="${a===ano}">${a===atualA?`Vou pagar em ${a}`:`A partir de 1º/01/${a}`}</button>`).join('')};
/* a lista mais a simulação que está na tela, se ainda não foi somada */
const todas=()=>ult&&!lista.includes(ult)?[...lista,ult]:lista;
const texto=()=>{const L=['*Simulação de emolumentos*','Serventia Registral - Camaragibe',''];
  const um=x=>{L.push(`*${x.t}* (tabela de ${x.ano})`);x.c.atos.forEach(a=>L.push(`- ${a.q>1?a.q+' × ':''}${a.n}: ${fmt(x.grat?0:a.total)}`));if(x.grat)L.push('Ato gratuito: '+GRAT[x.grat][0]);L.push(`Total: ${fmt(x.tot)}`,'')};
  const T=todas();T.forEach(um);if(T.length>1)L.push(`*Total das simulações: ${fmt(r2(T.reduce((s,x)=>s+x.tot,0)))}*`,'');
  L.push('Valores estimados. O valor devido é o que consta da guia emitida pela Serventia.','https://www.registralcamaragibe.com.br/#calculadora');return L.join('\n').replace(/\u00a0/g,' ')};
const imprime=()=>{let d=$('fcalc');if(!d){d=document.createElement('div');d.id='fcalc';document.body.append(d)}
  const T=todas();d.innerHTML=`<h1>Simulação de emolumentos</h1><p>Serventia Registral - Camaragibe. Registro de Imóveis, Títulos e Documentos e Pessoas Jurídicas<br>Rua das Margaridas, 61, Novo do Carmelo. (81) 3458-7039. www.registralcamaragibe.com.br</p>`+T.map(x=>`<h2>${x.t}</h2><table><thead><tr><th>Ato</th><th>Valor</th></tr></thead><tbody>${x.c.atos.map(a=>`<tr><td>${a.q>1?a.q+' × ':''}${a.n}<small>${a.lei}${a.dlei?'; '+a.dlei:''}</small></td><td>${fmt(x.grat?0:a.total)}</td></tr>`).join('')}<tr class="t"><td>Total, tabela de ${x.ano}${x.grat?'. Ato gratuito: '+GRAT[x.grat][0]:''}</td><td>${fmt(x.tot)}</td></tr></tbody></table>${x.grat?'':`<p class="pp">${PARC.map(p=>`${p[1].split(',')[0]}: ${fmt(x.c.p[p[0]])}`).join(' · ')}</p>`}`).join('')+(T.length>1?`<p class="tg">Total das simulações: ${fmt(r2(T.reduce((s,x)=>s+x.tot,0)))}</p>`:'')+`<p>Simulação feita em ${new Date().toLocaleDateString('pt-BR')}. Os valores são estimados. O valor devido é o que consta da guia emitida pela Serventia. Não inclui ITBI, ICD, escritura, correio, diligência nem edital.</p>`;
  document.body.classList.remove('preq');document.body.classList.add('pcal');const fim=()=>{document.body.classList.remove('pcal');removeEventListener('afterprint',fim)};addEventListener('afterprint',fim);print()};

const muda=(k,val)=>{const a=v[k];v[k]=val;if(k==='valor'&&'fin'in v&&!v._f&&a>0&&v.fin)v.fin=Math.round(v.fin/a*val)};
cx.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.g!==undefined){grupo=+d.g;pinta();$('cg').children[grupo].focus()}
  else if(d.s){if(location.hash!=='#calculadora/'+d.s)history.replaceState(null,'','#calculadora/'+d.s);escolhe(d.s,1)}
  else if(d.a){ano=+d.a;anosB();$('can').querySelector(`[data-a="${ano}"]`).focus();if(id)recibo()}
  else if(d.m||d.p){const c=S[id].campos.find(x=>x.k===(d.m||d.p));v[c.k]=Math.max(c.min,Math.min(5000,(v[c.k]||0)+(d.p?1:-1)));$('c-'+c.k).value=v[c.k];recibo()}
  else if(d.b){v.ben=d.b;form();recibo();[...$('ccl').children].find(x=>x.dataset.b===d.b)?.focus({preventScroll:true})}
  else if(d.x!==undefined){lista.splice(+d.x,1);pilha();$('csoma').focus({preventScroll:true})}
  else if(b.id==='ctroca'){history.replaceState(null,'','#calculadora');volta();$('cg').children[grupo].focus({preventScroll:true});$('cesc').scrollIntoView()}
  else if(b.id==='csoma'&&ult){lista.push(ult);pilha();$('cav').textContent='';setTimeout(()=>$('cav').textContent='Somado à sua lista.',30)}
  else if(b.id==='cimp'&&ult)imprime();
  else if(b.id==='cpill')$('crec').scrollIntoView()});
$('czap').onclick=e=>{if(!ult){e.preventDefault();return}$('czap').href='https://wa.me/?text='+encodeURIComponent(texto())};
$('cf').addEventListener('input',e=>{const t=e.target,d=t.dataset;
  if(d.r){const c=S[id].campos.find(x=>x.k===d.r);let n;if(c.de)n=Math.round(v[c.de]*t.value/100);else{n=TOPO(c)*Math.pow(t.value/1000,2);const p=n<2e4?500:n<3e5?1e3:5e3;n=Math.round(n/(c.max?50:p))*(c.max?50:p)}
    if(c.de)v._f=0;muda(d.r,n);S[id].campos.filter(x=>x.c==='rs').forEach(x=>{const i=$('c-'+x.k);if(i)i.value=v[x.k]?v[x.k].toLocaleString('pt-BR'):''});const f=$('cf').querySelector('[data-r="fin"]');if(f&&d.r!=='fin')f.value=pos(S[id].campos.find(x=>x.k==='fin'));recibo();return}
  if(t.type!=='text')return;const c=S[id].campos.find(x=>x.k===d.k);
  if(c.c==='rs'){if(d.k==='fin')v._f=1;muda(d.k,ler(t.value));const r=$('cf').querySelector(`[data-r="${d.k}"]`);if(r)r.value=pos(c);if(d.k==='valor'){const f=$('cf').querySelector('[data-r="fin"]');if(f){f.value=pos(S[id].campos.find(x=>x.k==='fin'));const i=$('c-fin');if(!v._f&&v.fin)i.value=v.fin.toLocaleString('pt-BR')}}}
  else v[d.k]=Math.max(c.min,Math.min(5000,parseInt(t.value.replace(/\D/g,''),10)||c.min));
  recibo()});
$('cf').addEventListener('change',e=>{const t=e.target,k=t.dataset.k;if(!k)return;
  if(t.type==='text'){const c=S[id].campos.find(x=>x.k===k);if(c.de&&v[k]>v[c.de]&&v[c.de]>0){v[k]=v[c.de];recibo()}t.value=c.c==='rs'?(v[k]?v[k].toLocaleString('pt-BR',{minimumFractionDigits:v[k]%1?2:0,maximumFractionDigits:2}):''):v[k];return}
  if(k==='grat')grat=t.value;else if(t.type==='radio'){v[k]=t.value;if(k==='pag'&&t.value!=='avista'&&!v.fin&&v.valor)v.fin=Math.round(v.valor*.8)}
  else if(t.value==='on')v[k]=t.checked;else v[k]=t.checked?[...v[k],t.value]:v[k].filter(x=>x!==t.value);
  form();recibo()});
$('cf').onsubmit=e=>e.preventDefault();
/* total sempre à vista no celular */
if('IntersectionObserver'in window)new IntersectionObserver(x=>$('cpill').classList.toggle('fora',x[0].isIntersecting)).observe($('ctot'));
const rota=()=>{const[a,b]=location.hash.slice(1).split('/');if(a!=='calculadora')return;if(b&&S[b]){if(b!==id)escolhe(b);setTimeout(()=>$('ctrab').scrollIntoView(),80)}else if(b){const k=Object.keys(S).find(x=>S[x].doc.includes(b));if(!k){volta();return}escolhe(k);setTimeout(()=>$('ctrab').scrollIntoView(),80);if(k==='usucapiao'&&b==='adjudicacao'){v.tipo='a';form();recibo()}if(k==='compra'&&b==='financiamento'){v.pag='fin';form();recibo()}}else volta()};
window.temCalc=i=>Object.values(S).some(s=>s.doc.includes(i));
addEventListener('hashchange',rota);anosB();pinta();pilha();rota();dispatchEvent(new Event('calcok'));
})();

# Site da Serventia Registral - Camaragibe

Endereço: https://www.registralcamaragibe.com.br

## Como publicar um aviso ou mudar os dias sem atendimento

1. Abra o arquivo [avisos-e-feriados.txt](avisos-e-feriados.txt).
2. Clique no lápis, no alto à direita ("Edit this file").
3. Mude o texto. As instruções estão no próprio arquivo.
4. Clique em "Commit changes" e confirme. O site muda em alguns minutos.

## Como desfazer uma mudança

No arquivo, clique em "History" para ver todas as versões anteriores.

## Onde fica cada coisa

- `index.html`: textos e páginas do site
- `calculadora.js`: calculadora de emolumentos. A cada janeiro, incluir a tabela nova e o salário mínimo
- `requerimento.js`: gera, no aparelho do usuário, o PDF dos requerimentos preenchidos no site. O texto da folha está no `index.html` (função `monta`)
- `docs`: requerimentos, modelos em Word e relatórios de transparência
- `img`: imagens
- `CNAME`: endereço do site (não alterar)
- `google5bf03d69700cfbb4.html`: comprova ao Google que o site é da Serventia (não apagar)
- `servicos`: uma página para cada serviço, para o Google. São geradas por `gerar-paginas.js` a partir do `index.html`; não editar à mão. Depois de mudar um serviço, rodar `node gerar-paginas.js`

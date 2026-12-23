import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## Cabeçalhos com várias linhas

Os cabeçalhos se mesclam em \`rows\` / \`cols\`; as células nas linhas de cabeçalho posteriores declaram sua \`row\` inicial. O grid as mescla em títulos de coluna agrupados.

<Demo id="multiheader"/>

## Linhas aninhadas

Acrescentar uma célula \`{nested: true}\` transforma cada linha de dados em uma linha expansível. Com \`rowIndex\` ativado, o operador +/− compartilha a coluna de índice de linha.

<Demo id="nested"/>

## Linhas de grupo

Uma função \`columns\` pode acrescentar células de grupo sob linhas específicas: células padrão seguem a grade de colunas, células \`fullLine\` ocupam toda a largura.

<Demo id="groups"/>

## Paginação

\`pagination\` conecta um paginador de rodapé à tabela. A divisão em páginas ocorre no corpo da tabela; \`renderPrepare\` retorna as linhas completas (filtradas) e fixa os totais no objeto de critérios no local.

<Demo id="pagination"/>

## Botões de rodapé integrados

\`buttons\` habilita as ações de rodapé predefinidas — elas são renderizadas como uma barra de botões e atuam diretamente no modelo vinculado: \`addInlineRow\` (acrescenta uma linha, opcionalmente de uma fábrica), \`removeSelectedRows\` (a fila de remoção preenchida pelas checkboxes das linhas), \`removeRenderedRows\` (a página atual) e \`removeAllRows\`. \`custom\` insere conteúdo extra ao lado delas.

<Demo id="add-remove"/>

## Rolagem horizontal

Com colunas iniciais fixas, o grid rola horizontalmente enquanto as primeiras colunas permanecem fixas. Uma célula de grupo de linha inteira ocupa a largura da área de rolagem e permanece fixa na borda inicial em linha, de modo que o rótulo permanece visível enquanto o conteúdo rola por baixo dele.

<Demo id="horizontal-scroll"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`cabeçalhos-com-várias-linhas`,children:`Cabeçalhos com várias linhas`}),`
`,(0,t.jsxs)(n.p,{children:[`Os cabeçalhos se mesclam em `,(0,t.jsx)(n.code,{children:`rows`}),` / `,(0,t.jsx)(n.code,{children:`cols`}),`; as células nas linhas de cabeçalho posteriores declaram sua `,(0,t.jsx)(n.code,{children:`row`}),` inicial. O grid as mescla em títulos de coluna agrupados.`]}),`
`,(0,t.jsx)(r,{id:`multiheader`}),`
`,(0,t.jsx)(n.h2,{id:`linhas-aninhadas`,children:`Linhas aninhadas`}),`
`,(0,t.jsxs)(n.p,{children:[`Acrescentar uma célula `,(0,t.jsx)(n.code,{children:`{nested: true}`}),` transforma cada linha de dados em uma linha expansível. Com `,(0,t.jsx)(n.code,{children:`rowIndex`}),` ativado, o operador +/− compartilha a coluna de índice de linha.`]}),`
`,(0,t.jsx)(r,{id:`nested`}),`
`,(0,t.jsx)(n.h2,{id:`linhas-de-grupo`,children:`Linhas de grupo`}),`
`,(0,t.jsxs)(n.p,{children:[`Uma função `,(0,t.jsx)(n.code,{children:`columns`}),` pode acrescentar células de grupo sob linhas específicas: células padrão seguem a grade de colunas, células `,(0,t.jsx)(n.code,{children:`fullLine`}),` ocupam toda a largura.`]}),`
`,(0,t.jsx)(r,{id:`groups`}),`
`,(0,t.jsx)(n.h2,{id:`paginação`,children:`Paginação`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`pagination`}),` conecta um paginador de rodapé à tabela. A divisão em páginas ocorre no corpo da tabela; `,(0,t.jsx)(n.code,{children:`renderPrepare`}),` retorna as linhas completas (filtradas) e fixa os totais no objeto de critérios no local.`]}),`
`,(0,t.jsx)(r,{id:`pagination`}),`
`,(0,t.jsx)(n.h2,{id:`botões-de-rodapé-integrados`,children:`Botões de rodapé integrados`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`buttons`}),` habilita as ações de rodapé predefinidas — elas são renderizadas como uma barra de botões e atuam diretamente no modelo vinculado: `,(0,t.jsx)(n.code,{children:`addInlineRow`}),` (acrescenta uma linha, opcionalmente de uma fábrica), `,(0,t.jsx)(n.code,{children:`removeSelectedRows`}),` (a fila de remoção preenchida pelas checkboxes das linhas), `,(0,t.jsx)(n.code,{children:`removeRenderedRows`}),` (a página atual) e `,(0,t.jsx)(n.code,{children:`removeAllRows`}),`. `,(0,t.jsx)(n.code,{children:`custom`}),` insere conteúdo extra ao lado delas.`]}),`
`,(0,t.jsx)(r,{id:`add-remove`}),`
`,(0,t.jsx)(n.h2,{id:`rolagem-horizontal`,children:`Rolagem horizontal`}),`
`,(0,t.jsx)(n.p,{children:`Com colunas iniciais fixas, o grid rola horizontalmente enquanto as primeiras colunas permanecem fixas. Uma célula de grupo de linha inteira ocupa a largura da área de rolagem e permanece fixa na borda inicial em linha, de modo que o rótulo permanece visível enquanto o conteúdo rola por baixo dele.`}),`
`,(0,t.jsx)(r,{id:`horizontal-scroll`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};
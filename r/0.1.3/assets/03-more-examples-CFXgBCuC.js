import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## Larguras de coluna

Cada coluna declara uma \`width\` e a tabela não declara nenhuma: a tabela tem exatamente a soma das larguras das colunas (48 + 90 + 140 + 160 + 80 = 518) e não se estica até o contêiner.

<Demo id="advanced"/>

## Largura fixa da tabela

As mesmas colunas, mas a própria tabela declara \`width: 700px\`. As larguras declaradas tornam-se mínimos: os 180px restantes são divididos igualmente entre as quatro colunas de dados (cada uma +45), enquanto a coluna de índice de linha permanece limitada a 48.

<Demo id="fixed-table-width"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`larguras-de-coluna`,children:`Larguras de coluna`}),`
`,(0,t.jsxs)(n.p,{children:[`Cada coluna declara uma `,(0,t.jsx)(n.code,{children:`width`}),` e a tabela não declara nenhuma: a tabela tem exatamente a soma das larguras das colunas (48 + 90 + 140 + 160 + 80 = 518) e não se estica até o contêiner.`]}),`
`,(0,t.jsx)(r,{id:`advanced`}),`
`,(0,t.jsx)(n.h2,{id:`largura-fixa-da-tabela`,children:`Largura fixa da tabela`}),`
`,(0,t.jsxs)(n.p,{children:[`As mesmas colunas, mas a própria tabela declara `,(0,t.jsx)(n.code,{children:`width: 700px`}),`. As larguras declaradas tornam-se mínimos: os 180px restantes são divididos igualmente entre as quatro colunas de dados (cada uma +45), enquanto a coluna de índice de linha permanece limitada a 48.`]}),`
`,(0,t.jsx)(r,{id:`fixed-table-width`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};
import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`# Aplicações recomendadas

## Boa adequação

O HX é voltado para aplicações onde formulários e dados são o produto:

- **Ferramentas internas corporativas e consoles administrativos** — telas de CRUD, fluxos de aprovação, configuração de back-office.
- **Aplicações com muitos formulários** — formulários longos, conjuntos dinâmicos de campos e assistentes de várias etapas em que muitos controles leem e gravam um único modelo.
- **Espaços de trabalho densos em dados** — tabelas, filtros, painéis de detalhes e editores sobre os mesmos objetos; a vinculação evita copiar linhas entre componentes.
- **Coordenação entre componentes** — um seletor em um painel atualizando um resumo em outro, ou uma tabela se atualizando a partir de um modelo de formulário, sem elevar o estado a um pai comum.
- **Bundles sensíveis a dependências** — aplicações que não podem arcar com um runtime de CSS-in-JS ou uma biblioteca de formulários sobre o React.

## Adequação mais fraca

- **Páginas estáticas minúsculas** onde algumas entradas controladas são mais simples do que adotar uma camada de dados.
- **Arquiteturas comprometidas com o estado do React como única fonte de verdade** (por exemplo, um store Redux imutável com requisitos de viagem no tempo). O HX ainda pode renderizar esses dados, mas manter um modelo reativo como segunda fonte de verdade anula o propósito.
`;function i(e){let n={h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`aplicações-recomendadas`,children:`Aplicações recomendadas`}),`
`,(0,t.jsx)(n.h2,{id:`boa-adequação`,children:`Boa adequação`}),`
`,(0,t.jsx)(n.p,{children:`O HX é voltado para aplicações onde formulários e dados são o produto:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Ferramentas internas corporativas e consoles administrativos`}),` — telas de CRUD, fluxos de aprovação, configuração de back-office.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Aplicações com muitos formulários`}),` — formulários longos, conjuntos dinâmicos de campos e assistentes de várias etapas em que muitos controles leem e gravam um único modelo.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Espaços de trabalho densos em dados`}),` — tabelas, filtros, painéis de detalhes e editores sobre os mesmos objetos; a vinculação evita copiar linhas entre componentes.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Coordenação entre componentes`}),` — um seletor em um painel atualizando um resumo em outro, ou uma tabela se atualizando a partir de um modelo de formulário, sem elevar o estado a um pai comum.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Bundles sensíveis a dependências`}),` — aplicações que não podem arcar com um runtime de CSS-in-JS ou uma biblioteca de formulários sobre o React.`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`adequação-mais-fraca`,children:`Adequação mais fraca`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Páginas estáticas minúsculas`}),` onde algumas entradas controladas são mais simples do que adotar uma camada de dados.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Arquiteturas comprometidas com o estado do React como única fonte de verdade`}),` (por exemplo, um store Redux imutável com requisitos de viagem no tempo). O HX ainda pode renderizar esses dados, mas manter um modelo reativo como segunda fonte de verdade anula o propósito.`]}),`
`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};
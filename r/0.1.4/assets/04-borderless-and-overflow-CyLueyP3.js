import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`## Sem borda

\`border\` vem desativado por padrão: o indicador ativo deslizante aparece e nenhuma moldura é desenhada ao redor do cabeçalho ou do corpo.

<Demo id="borderless"/>

## Mais abas em excesso

Quando o cabeçalho fica sem espaço, as abas restantes se recolhem em um menu suspenso "mais" fixado na extremidade em linha (a borda esquerda em RTL).

<Demo id="overflow"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`sem-borda`,children:`Sem borda`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`border`}),` vem desativado por padrão: o indicador ativo deslizante aparece e nenhuma moldura é desenhada ao redor do cabeçalho ou do corpo.`]}),`
`,(0,t.jsx)(r,{id:`borderless`}),`
`,(0,t.jsx)(n.h2,{id:`mais-abas-em-excesso`,children:`Mais abas em excesso`}),`
`,(0,t.jsx)(n.p,{children:`Quando o cabeçalho fica sem espaço, as abas restantes se recolhem em um menu suspenso "mais" fixado na extremidade em linha (a borda esquerda em RTL).`}),`
`,(0,t.jsx)(r,{id:`overflow`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};
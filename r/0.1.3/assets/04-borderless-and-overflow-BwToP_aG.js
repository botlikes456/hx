import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## Без рамки

По умолчанию \`border\` выключен: отображается скользящий индикатор активной вкладки, а рамка вокруг заголовка или тела не рисуется.

<Demo id="borderless"/>

## Переполнение вкладок «ещё»

Когда в заголовке не хватает места, оставшиеся вкладки сворачиваются в выпадающий список «ещё», прикреплённый к inline-end (левому краю в RTL).

<Demo id="overflow"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`без-рамки`,children:`Без рамки`}),`
`,(0,t.jsxs)(n.p,{children:[`По умолчанию `,(0,t.jsx)(n.code,{children:`border`}),` выключен: отображается скользящий индикатор активной вкладки, а рамка вокруг заголовка или тела не рисуется.`]}),`
`,(0,t.jsx)(r,{id:`borderless`}),`
`,(0,t.jsx)(n.h2,{id:`переполнение-вкладок-ещё`,children:`Переполнение вкладок «ещё»`}),`
`,(0,t.jsx)(n.p,{children:`Когда в заголовке не хватает места, оставшиеся вкладки сворачиваются в выпадающий список «ещё», прикреплённый к inline-end (левому краю в RTL).`}),`
`,(0,t.jsx)(r,{id:`overflow`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};
import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`## Anchos de columna

Cada columna declara un \`width\` y la tabla no declara ninguno: la tabla es exactamente la suma de los anchos de columna (48 + 90 + 140 + 160 + 80 = 518) y no se estira hasta el contenedor.

<Demo id="advanced"/>

## Ancho de tabla fijo

Las mismas columnas, pero la tabla misma declara \`width: 700px\`. Los anchos declarados se convierten en mínimos: los 180px restantes se reparten por igual entre las cuatro columnas de datos (cada una +45), mientras que la columna de índice de fila permanece limitada a 48.

<Demo id="fixed-table-width"/>

`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`anchos-de-columna`,children:`Anchos de columna`}),`
`,(0,t.jsxs)(n.p,{children:[`Cada columna declara un `,(0,t.jsx)(n.code,{children:`width`}),` y la tabla no declara ninguno: la tabla es exactamente la suma de los anchos de columna (48 + 90 + 140 + 160 + 80 = 518) y no se estira hasta el contenedor.`]}),`
`,(0,t.jsx)(r,{id:`advanced`}),`
`,(0,t.jsx)(n.h2,{id:`ancho-de-tabla-fijo`,children:`Ancho de tabla fijo`}),`
`,(0,t.jsxs)(n.p,{children:[`Las mismas columnas, pero la tabla misma declara `,(0,t.jsx)(n.code,{children:`width: 700px`}),`. Los anchos declarados se convierten en mínimos: los 180px restantes se reparten por igual entre las cuatro columnas de datos (cada una +45), mientras que la columna de índice de fila permanece limitada a 48.`]}),`
`,(0,t.jsx)(r,{id:`fixed-table-width`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};
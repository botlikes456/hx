import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`## Sin bordes

\`border\` está desactivado por defecto: se muestra el indicador activo deslizante y no se dibuja ningún marco alrededor del encabezado ni del cuerpo.

<Demo id="borderless"/>

## Pestañas adicionales por desbordamiento

Cuando el encabezado se queda sin espacio, las pestañas restantes se contraen en un desplegable «más» fijado en el extremo en línea (el borde izquierdo en RTL).

<Demo id="overflow"/>

`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`sin-bordes`,children:`Sin bordes`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`border`}),` está desactivado por defecto: se muestra el indicador activo deslizante y no se dibuja ningún marco alrededor del encabezado ni del cuerpo.`]}),`
`,(0,t.jsx)(r,{id:`borderless`}),`
`,(0,t.jsx)(n.h2,{id:`pestañas-adicionales-por-desbordamiento`,children:`Pestañas adicionales por desbordamiento`}),`
`,(0,t.jsx)(n.p,{children:`Cuando el encabezado se queda sin espacio, las pestañas restantes se contraen en un desplegable «más» fijado en el extremo en línea (el borde izquierdo en RTL).`}),`
`,(0,t.jsx)(r,{id:`overflow`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};
import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`## Senza bordo

\`border\` è disattivato per impostazione predefinita: si vede l'indicatore scorrevole attivo e nessuna cornice viene disegnata attorno a intestazione o corpo.

<Demo id="borderless"/>

## Schede in overflow

Quando l'intestazione esaurisce lo spazio, le schede rimanenti si comprimono in un menu a discesa "more" fissato al bordo inline end (il bordo sinistro in RTL).

<Demo id="overflow"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`senza-bordo`,children:`Senza bordo`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`border`}),` è disattivato per impostazione predefinita: si vede l'indicatore scorrevole attivo e nessuna cornice viene disegnata attorno a intestazione o corpo.`]}),`
`,(0,t.jsx)(r,{id:`borderless`}),`
`,(0,t.jsx)(n.h2,{id:`schede-in-overflow`,children:`Schede in overflow`}),`
`,(0,t.jsx)(n.p,{children:`Quando l'intestazione esaurisce lo spazio, le schede rimanenti si comprimono in un menu a discesa "more" fissato al bordo inline end (il bordo sinistro in RTL).`}),`
`,(0,t.jsx)(r,{id:`overflow`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};
import{t as e}from"./index-BhXv3sSq.js";var t=e(),n=void 0,r=`## Sans bordure

\`border\` est désactivé par défaut : l'indicateur actif glissant s'affiche et aucun cadre n'est dessiné autour de l'en-tête ou du corps.

<Demo id="borderless"/>

## Onglets supplémentaires en débordement

Lorsque l'en-tête manque de place, les onglets restants se replient dans un menu déroulant « plus » ancré au bord inline-end (le bord gauche en RTL).

<Demo id="overflow"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`sans-bordure`,children:`Sans bordure`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`border`}),` est désactivé par défaut : l'indicateur actif glissant s'affiche et aucun cadre n'est dessiné autour de l'en-tête ou du corps.`]}),`
`,(0,t.jsx)(r,{id:`borderless`}),`
`,(0,t.jsx)(n.h2,{id:`onglets-supplémentaires-en-débordement`,children:`Onglets supplémentaires en débordement`}),`
`,(0,t.jsx)(n.p,{children:`Lorsque l'en-tête manque de place, les onglets restants se replient dans un menu déroulant « plus » ancré au bord inline-end (le bord gauche en RTL).`}),`
`,(0,t.jsx)(r,{id:`overflow`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};
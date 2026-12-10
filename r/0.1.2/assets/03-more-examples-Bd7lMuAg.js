import{t as e}from"./index-BhXv3sSq.js";var t=e(),n=void 0,r=`## Largeurs de colonnes

Chaque colonne déclare une \`width\` et le tableau n'en déclare aucune : le tableau fait exactement la somme des largeurs de colonnes (48 + 90 + 140 + 160 + 80 = 518) et ne s'étire pas jusqu'au conteneur.

<Demo id="advanced"/>

## Largeur fixe du tableau

Mêmes colonnes, mais le tableau déclare lui-même \`width: 700px\`. Les largeurs déclarées deviennent des minimums : les 180px restants sont répartis également entre les quatre colonnes de données (+45 chacune), tandis que la colonne d'index de ligne reste plafonnée à 48.

<Demo id="fixed-table-width"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`largeurs-de-colonnes`,children:`Largeurs de colonnes`}),`
`,(0,t.jsxs)(n.p,{children:[`Chaque colonne déclare une `,(0,t.jsx)(n.code,{children:`width`}),` et le tableau n'en déclare aucune : le tableau fait exactement la somme des largeurs de colonnes (48 + 90 + 140 + 160 + 80 = 518) et ne s'étire pas jusqu'au conteneur.`]}),`
`,(0,t.jsx)(r,{id:`advanced`}),`
`,(0,t.jsx)(n.h2,{id:`largeur-fixe-du-tableau`,children:`Largeur fixe du tableau`}),`
`,(0,t.jsxs)(n.p,{children:[`Mêmes colonnes, mais le tableau déclare lui-même `,(0,t.jsx)(n.code,{children:`width: 700px`}),`. Les largeurs déclarées deviennent des minimums : les 180px restants sont répartis également entre les quatre colonnes de données (+45 chacune), tandis que la colonne d'index de ligne reste plafonnée à 48.`]}),`
`,(0,t.jsx)(r,{id:`fixed-table-width`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};
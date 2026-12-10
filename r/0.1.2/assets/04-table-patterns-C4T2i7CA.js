import{t as e}from"./index-DO75kV5m.js";var t=e(),n=void 0,r=`## En-têtes multi-lignes

Les en-têtes fusionnent sur \`rows\` / \`cols\` ; les cellules des lignes d'en-tête suivantes déclarent leur \`row\` de départ. La grille les fusionne en titres de colonnes groupés.

<Demo id="multiheader"/>

## Lignes imbriquées

L'ajout d'une cellule \`{nested: true}\` transforme chaque ligne de données en ligne dépliable. Avec \`rowIndex\` activé, l'opérateur +/− partage la colonne d'index de ligne.

<Demo id="nested"/>

## Lignes de groupe

Une fonction \`columns\` peut ajouter des cellules de groupe sous des lignes spécifiques : les cellules standard suivent la grille des colonnes, les cellules \`fullLine\` occupent toute la largeur.

<Demo id="groups"/>

## Pagination

\`pagination\` branche un pagineur de pied de page dans le tableau. Le découpage se fait dans le corps du tableau ; \`renderPrepare\` retourne les lignes complètes (filtrées) et fixe les totaux sur l'objet de critères en place.

<Demo id="pagination"/>

## Boutons de pied de page intégrés

\`buttons\` active les actions prédéfinies du pied de page — elles sont rendues comme une barre de boutons et agissent directement sur le modèle lié : \`addInlineRow\` (ajoute une ligne, éventuellement depuis une fabrique), \`removeSelectedRows\` (la file de suppression remplie par les cases à cocher des lignes), \`removeRenderedRows\` (la page courante) et \`removeAllRows\`. \`custom\` insère du contenu supplémentaire à côté.

<Demo id="add-remove"/>

## Défilement horizontal

Avec des colonnes de début fixes, la grille défile horizontalement tandis que les premières colonnes restent épinglées. Une cellule de groupe pleine ligne prend la largeur de la zone de défilement et reste épinglée au bord inline-start, afin que le libellé reste visible pendant que le contenu défile dessous.

<Demo id="horizontal-scroll"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`en-têtes-multi-lignes`,children:`En-têtes multi-lignes`}),`
`,(0,t.jsxs)(n.p,{children:[`Les en-têtes fusionnent sur `,(0,t.jsx)(n.code,{children:`rows`}),` / `,(0,t.jsx)(n.code,{children:`cols`}),` ; les cellules des lignes d'en-tête suivantes déclarent leur `,(0,t.jsx)(n.code,{children:`row`}),` de départ. La grille les fusionne en titres de colonnes groupés.`]}),`
`,(0,t.jsx)(r,{id:`multiheader`}),`
`,(0,t.jsx)(n.h2,{id:`lignes-imbriquées`,children:`Lignes imbriquées`}),`
`,(0,t.jsxs)(n.p,{children:[`L'ajout d'une cellule `,(0,t.jsx)(n.code,{children:`{nested: true}`}),` transforme chaque ligne de données en ligne dépliable. Avec `,(0,t.jsx)(n.code,{children:`rowIndex`}),` activé, l'opérateur +/− partage la colonne d'index de ligne.`]}),`
`,(0,t.jsx)(r,{id:`nested`}),`
`,(0,t.jsx)(n.h2,{id:`lignes-de-groupe`,children:`Lignes de groupe`}),`
`,(0,t.jsxs)(n.p,{children:[`Une fonction `,(0,t.jsx)(n.code,{children:`columns`}),` peut ajouter des cellules de groupe sous des lignes spécifiques : les cellules standard suivent la grille des colonnes, les cellules `,(0,t.jsx)(n.code,{children:`fullLine`}),` occupent toute la largeur.`]}),`
`,(0,t.jsx)(r,{id:`groups`}),`
`,(0,t.jsx)(n.h2,{id:`pagination`,children:`Pagination`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`pagination`}),` branche un pagineur de pied de page dans le tableau. Le découpage se fait dans le corps du tableau ; `,(0,t.jsx)(n.code,{children:`renderPrepare`}),` retourne les lignes complètes (filtrées) et fixe les totaux sur l'objet de critères en place.`]}),`
`,(0,t.jsx)(r,{id:`pagination`}),`
`,(0,t.jsx)(n.h2,{id:`boutons-de-pied-de-page-intégrés`,children:`Boutons de pied de page intégrés`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`buttons`}),` active les actions prédéfinies du pied de page — elles sont rendues comme une barre de boutons et agissent directement sur le modèle lié : `,(0,t.jsx)(n.code,{children:`addInlineRow`}),` (ajoute une ligne, éventuellement depuis une fabrique), `,(0,t.jsx)(n.code,{children:`removeSelectedRows`}),` (la file de suppression remplie par les cases à cocher des lignes), `,(0,t.jsx)(n.code,{children:`removeRenderedRows`}),` (la page courante) et `,(0,t.jsx)(n.code,{children:`removeAllRows`}),`. `,(0,t.jsx)(n.code,{children:`custom`}),` insère du contenu supplémentaire à côté.`]}),`
`,(0,t.jsx)(r,{id:`add-remove`}),`
`,(0,t.jsx)(n.h2,{id:`défilement-horizontal`,children:`Défilement horizontal`}),`
`,(0,t.jsx)(n.p,{children:`Avec des colonnes de début fixes, la grille défile horizontalement tandis que les premières colonnes restent épinglées. Une cellule de groupe pleine ligne prend la largeur de la zone de défilement et reste épinglée au bord inline-start, afin que le libellé reste visible pendant que le contenu défile dessous.`}),`
`,(0,t.jsx)(r,{id:`horizontal-scroll`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};
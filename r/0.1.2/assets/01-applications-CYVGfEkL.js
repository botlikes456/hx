import{t as e}from"./index-COknmAXp.js";var t=e(),n=void 0,r=`# Applications recommandées

## Bien adapté

HX cible les applications où les formulaires et les données constituent le produit :

- **Outils internes d'entreprise et consoles d'administration** — écrans CRUD, circuits d'approbation, configuration back-office.
- **Applications riches en formulaires** — formulaires longs, ensembles de champs dynamiques et assistants multi-étapes où de nombreux contrôles lisent et écrivent un même modèle.
- **Espaces de travail denses en données** — tableaux, filtres, panneaux de détail et éditeurs sur les mêmes objets ; la liaison évite de copier les lignes entre les composants.
- **Coordination entre composants** — un sélecteur dans un panneau mettant à jour un résumé dans un autre, ou un tableau se rafraîchissant depuis un modèle de formulaire, sans remonter l'état vers un parent commun.
- **Bundles sensibles aux dépendances** — applications qui ne peuvent pas se permettre un runtime CSS-in-JS ou une bibliothèque de formulaires au-dessus de React.

## Moins adapté

- **Pages statiques minuscules** où quelques champs de saisie contrôlés sont plus simples que l'adoption d'une couche de données.
- **Architectures engagées envers l'état React comme unique source de vérité** (par exemple, un store Redux immuable avec des exigences de retour dans le temps). HX peut toujours afficher de telles données, mais conserver un modèle réactif comme seconde source de vérité va à l'encontre de l'objectif.
`;function i(e){let n={h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`applications-recommandées`,children:`Applications recommandées`}),`
`,(0,t.jsx)(n.h2,{id:`bien-adapté`,children:`Bien adapté`}),`
`,(0,t.jsx)(n.p,{children:`HX cible les applications où les formulaires et les données constituent le produit :`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Outils internes d'entreprise et consoles d'administration`}),` — écrans CRUD, circuits d'approbation, configuration back-office.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Applications riches en formulaires`}),` — formulaires longs, ensembles de champs dynamiques et assistants multi-étapes où de nombreux contrôles lisent et écrivent un même modèle.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Espaces de travail denses en données`}),` — tableaux, filtres, panneaux de détail et éditeurs sur les mêmes objets ; la liaison évite de copier les lignes entre les composants.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Coordination entre composants`}),` — un sélecteur dans un panneau mettant à jour un résumé dans un autre, ou un tableau se rafraîchissant depuis un modèle de formulaire, sans remonter l'état vers un parent commun.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Bundles sensibles aux dépendances`}),` — applications qui ne peuvent pas se permettre un runtime CSS-in-JS ou une bibliothèque de formulaires au-dessus de React.`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`moins-adapté`,children:`Moins adapté`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Pages statiques minuscules`}),` où quelques champs de saisie contrôlés sont plus simples que l'adoption d'une couche de données.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Architectures engagées envers l'état React comme unique source de vérité`}),` (par exemple, un store Redux immuable avec des exigences de retour dans le temps). HX peut toujours afficher de telles données, mais conserver un modèle réactif comme seconde source de vérité va à l'encontre de l'objectif.`]}),`
`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};
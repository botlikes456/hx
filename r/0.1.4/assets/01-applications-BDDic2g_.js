import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`# Aanbevolen toepassingen

## Goede fit

HX is gericht op applicaties waar formulieren en data het product zijn:

- **Interne enterprise-tools en beheerconsoles** — CRUD-schermen, goedkeuringsflows, back-officeconfiguratie.
- **Formulierintensieve applicaties** — lange formulieren, dynamische veldsets en meerstaps-wizards waarbij veel besturingselementen één model lezen en schrijven.
- **Datadichte werkplekken** — tabellen, filters, detailpanelen en editors over dezelfde objecten; binding voorkomt het kopiëren van rijen tussen componenten.
- **Coördinatie tussen componenten** — een picker in het ene paneel die een samenvatting in een ander bijwerkt, of een tabel die vernieuwt vanuit een formuliermodel, zonder state naar een gemeenschappelijke parent te tillen.
- **Afhankelijkheidsgevoelige bundels** — applicaties die zich geen CSS-in-JS-runtime of formulierbibliotheek bovenop React kunnen veroorloven.

## Minder goede fit

- **Kleine statische pagina's** waar een paar gecontroleerde invoervelden eenvoudiger zijn dan een datalaag adopteren.
- **Architecturen die React-state als enige bron van waarheid hebben** (bijvoorbeeld een onveranderlijke Redux-store met time-travel-eisen). HX kan zulke data nog steeds renderen, maar een reactief model als tweede bron van waarheid aanhouden ondermijnt het doel.
`;function i(e){let n={h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`aanbevolen-toepassingen`,children:`Aanbevolen toepassingen`}),`
`,(0,t.jsx)(n.h2,{id:`goede-fit`,children:`Goede fit`}),`
`,(0,t.jsx)(n.p,{children:`HX is gericht op applicaties waar formulieren en data het product zijn:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Interne enterprise-tools en beheerconsoles`}),` — CRUD-schermen, goedkeuringsflows, back-officeconfiguratie.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Formulierintensieve applicaties`}),` — lange formulieren, dynamische veldsets en meerstaps-wizards waarbij veel besturingselementen één model lezen en schrijven.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Datadichte werkplekken`}),` — tabellen, filters, detailpanelen en editors over dezelfde objecten; binding voorkomt het kopiëren van rijen tussen componenten.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Coördinatie tussen componenten`}),` — een picker in het ene paneel die een samenvatting in een ander bijwerkt, of een tabel die vernieuwt vanuit een formuliermodel, zonder state naar een gemeenschappelijke parent te tillen.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Afhankelijkheidsgevoelige bundels`}),` — applicaties die zich geen CSS-in-JS-runtime of formulierbibliotheek bovenop React kunnen veroorloven.`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`minder-goede-fit`,children:`Minder goede fit`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Kleine statische pagina's`}),` waar een paar gecontroleerde invoervelden eenvoudiger zijn dan een datalaag adopteren.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Architecturen die React-state als enige bron van waarheid hebben`}),` (bijvoorbeeld een onveranderlijke Redux-store met time-travel-eisen). HX kan zulke data nog steeds renderen, maar een reactief model als tweede bron van waarheid aanhouden ondermijnt het doel.`]}),`
`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};
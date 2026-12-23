import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`# Applicazioni consigliate

## Casi adatti

HX è pensato per applicazioni in cui form e dati sono il prodotto:

- **Strumenti interni aziendali e console di amministrazione** — schermate CRUD, flussi di approvazione, configurazione back-office.
- **Applicazioni intensive di form** — form lunghi, insiemi di campi dinamici e procedure guidate multi-step in cui molti controlli leggono e scrivono un unico modello.
- **Aree di lavoro ad alta densità di dati** — tabelle, filtri, pannelli di dettaglio ed editor sugli stessi oggetti; il binding evita di copiare righe tra componenti.
- **Coordinamento tra componenti** — un selettore in un pannello che aggiorna un riepilogo in un altro, oppure una tabella che si aggiorna da un modello di form, senza sollevare lo stato a un padre comune.
- **Bundle sensibili alle dipendenze** — applicazioni che non possono permettersi un runtime CSS-in-JS o una libreria di form sopra React.

## Casi meno adatti

- **Pagine statiche molto piccole** in cui qualche input controllato è più semplice che adottare un livello dati.
- **Architetture vincolate allo stato di React come unica fonte di verità** (per esempio, uno store Redux immutabile con requisiti di time-travel). HX può comunque renderizzare quei dati, ma mantenere un modello reattivo come seconda fonte di verità ne vanifica lo scopo.
`;function i(e){let n={h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`applicazioni-consigliate`,children:`Applicazioni consigliate`}),`
`,(0,t.jsx)(n.h2,{id:`casi-adatti`,children:`Casi adatti`}),`
`,(0,t.jsx)(n.p,{children:`HX è pensato per applicazioni in cui form e dati sono il prodotto:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Strumenti interni aziendali e console di amministrazione`}),` — schermate CRUD, flussi di approvazione, configurazione back-office.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Applicazioni intensive di form`}),` — form lunghi, insiemi di campi dinamici e procedure guidate multi-step in cui molti controlli leggono e scrivono un unico modello.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Aree di lavoro ad alta densità di dati`}),` — tabelle, filtri, pannelli di dettaglio ed editor sugli stessi oggetti; il binding evita di copiare righe tra componenti.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Coordinamento tra componenti`}),` — un selettore in un pannello che aggiorna un riepilogo in un altro, oppure una tabella che si aggiorna da un modello di form, senza sollevare lo stato a un padre comune.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Bundle sensibili alle dipendenze`}),` — applicazioni che non possono permettersi un runtime CSS-in-JS o una libreria di form sopra React.`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`casi-meno-adatti`,children:`Casi meno adatti`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Pagine statiche molto piccole`}),` in cui qualche input controllato è più semplice che adottare un livello dati.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Architetture vincolate allo stato di React come unica fonte di verità`}),` (per esempio, uno store Redux immutabile con requisiti di time-travel). HX può comunque renderizzare quei dati, ma mantenere un modello reattivo come seconda fonte di verità ne vanifica lo scopo.`]}),`
`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};
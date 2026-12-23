import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## Intestazioni multi-riga

Le intestazioni si uniscono attraverso \`rows\` / \`cols\`; le celle nelle righe di intestazione successive dichiarano la propria \`row\` di partenza. La griglia le unisce in titoli di colonna raggruppati.

<Demo id="multiheader"/>

## Righe annidate

Aggiungere una cella \`{nested: true}\` trasforma ogni riga dati in una riga espandibile. Con \`rowIndex\` attivo, l'operatore +/− condivide la colonna dell'indice di riga.

<Demo id="nested"/>

## Righe di gruppo

Una funzione \`columns\` può aggiungere celle di gruppo sotto righe specifiche: le celle standard seguono la griglia delle colonne, le celle \`fullLine\` occupano l'intera larghezza.

<Demo id="groups"/>

## Paginazione

\`pagination\` collega un paginatore di piè di pagina alla tabella. Lo slicing avviene nel corpo della tabella; \`renderPrepare\` restituisce le righe complete (filtrate) e fissa i totali sull'oggetto criteri sul posto.

<Demo id="pagination"/>

## Bottoni di piè di pagina integrati

\`buttons\` abilita le azioni predefinite di piè di pagina — vengono renderizzate come barra di bottoni e agiscono direttamente sul modello collegato: \`addInlineRow\` (aggiunge una riga, facoltativamente da una factory), \`removeSelectedRows\` (la coda di rimozione riempita dalle checkbox delle righe), \`removeRenderedRows\` (la pagina corrente) e \`removeAllRows\`. \`custom\` inserisce contenuto extra accanto ad esse.

<Demo id="add-remove"/>

## Scorrimento orizzontale

Con colonne iniziali fisse, la griglia scorre orizzontalmente mentre le prime colonne restano fisse. Una cella di gruppo a riga intera occupa la larghezza dello scrollport e resta fissa al bordo inline-start, così l'etichetta rimane visibile mentre il contenuto scorre sotto di essa.

<Demo id="horizontal-scroll"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`intestazioni-multi-riga`,children:`Intestazioni multi-riga`}),`
`,(0,t.jsxs)(n.p,{children:[`Le intestazioni si uniscono attraverso `,(0,t.jsx)(n.code,{children:`rows`}),` / `,(0,t.jsx)(n.code,{children:`cols`}),`; le celle nelle righe di intestazione successive dichiarano la propria `,(0,t.jsx)(n.code,{children:`row`}),` di partenza. La griglia le unisce in titoli di colonna raggruppati.`]}),`
`,(0,t.jsx)(r,{id:`multiheader`}),`
`,(0,t.jsx)(n.h2,{id:`righe-annidate`,children:`Righe annidate`}),`
`,(0,t.jsxs)(n.p,{children:[`Aggiungere una cella `,(0,t.jsx)(n.code,{children:`{nested: true}`}),` trasforma ogni riga dati in una riga espandibile. Con `,(0,t.jsx)(n.code,{children:`rowIndex`}),` attivo, l'operatore +/− condivide la colonna dell'indice di riga.`]}),`
`,(0,t.jsx)(r,{id:`nested`}),`
`,(0,t.jsx)(n.h2,{id:`righe-di-gruppo`,children:`Righe di gruppo`}),`
`,(0,t.jsxs)(n.p,{children:[`Una funzione `,(0,t.jsx)(n.code,{children:`columns`}),` può aggiungere celle di gruppo sotto righe specifiche: le celle standard seguono la griglia delle colonne, le celle `,(0,t.jsx)(n.code,{children:`fullLine`}),` occupano l'intera larghezza.`]}),`
`,(0,t.jsx)(r,{id:`groups`}),`
`,(0,t.jsx)(n.h2,{id:`paginazione`,children:`Paginazione`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`pagination`}),` collega un paginatore di piè di pagina alla tabella. Lo slicing avviene nel corpo della tabella; `,(0,t.jsx)(n.code,{children:`renderPrepare`}),` restituisce le righe complete (filtrate) e fissa i totali sull'oggetto criteri sul posto.`]}),`
`,(0,t.jsx)(r,{id:`pagination`}),`
`,(0,t.jsx)(n.h2,{id:`bottoni-di-piè-di-pagina-integrati`,children:`Bottoni di piè di pagina integrati`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`buttons`}),` abilita le azioni predefinite di piè di pagina — vengono renderizzate come barra di bottoni e agiscono direttamente sul modello collegato: `,(0,t.jsx)(n.code,{children:`addInlineRow`}),` (aggiunge una riga, facoltativamente da una factory), `,(0,t.jsx)(n.code,{children:`removeSelectedRows`}),` (la coda di rimozione riempita dalle checkbox delle righe), `,(0,t.jsx)(n.code,{children:`removeRenderedRows`}),` (la pagina corrente) e `,(0,t.jsx)(n.code,{children:`removeAllRows`}),`. `,(0,t.jsx)(n.code,{children:`custom`}),` inserisce contenuto extra accanto ad esse.`]}),`
`,(0,t.jsx)(r,{id:`add-remove`}),`
`,(0,t.jsx)(n.h2,{id:`scorrimento-orizzontale`,children:`Scorrimento orizzontale`}),`
`,(0,t.jsx)(n.p,{children:`Con colonne iniziali fisse, la griglia scorre orizzontalmente mentre le prime colonne restano fisse. Una cella di gruppo a riga intera occupa la larghezza dello scrollport e resta fissa al bordo inline-start, così l'etichetta rimane visibile mentre il contenuto scorre sotto di essa.`}),`
`,(0,t.jsx)(r,{id:`horizontal-scroll`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};
import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## Koppen over meerdere rijen

Koppen worden samengevoegd over \`rows\` / \`cols\`; cellen in latere koprijen declareren hun start-\`row\`. Het raster voegt ze samen tot gegroepeerde kolomtitels.

<Demo id="multiheader"/>

## Geneste rijen

Het toevoegen van een cel \`{nested: true}\` maakt van elke gegevensrij een uitklapbare rij. Met \`rowIndex\` aan deelt de +/−-bediening de rij-indexkolom.

<Demo id="nested"/>

## Groeprijen

Een \`columns\`-functie kan groepcellen onder specifieke rijen toevoegen: standaardcellen volgen het kolomraster, \`fullLine\`-cellen pakken de volledige breedte.

<Demo id="groups"/>

## Paginering

\`pagination\` koppelt een footerpager aan de tabel. Slicen gebeurt in de tabelbody; \`renderPrepare\` geeft de volledige (gefilterde) rijen terug en zet de totalen ter plaatse op het criteriaobject.

<Demo id="pagination"/>

## Ingebouwde footerknoppen

\`buttons\` schakelt de voorgedefinieerde footeracties in — ze worden gerenderd als een knopbalk en werken rechtstreeks op het gebonden model: \`addInlineRow\` (voegt een rij toe, optioneel vanuit een fabriek), \`removeSelectedRows\` (de verwijderwachtrij gevuld door de rij-checkboxes), \`removeRenderedRows\` (de huidige pagina) en \`removeAllRows\`. \`custom\` voegt extra inhoud ernaast toe.

<Demo id="add-remove"/>

## Horizontaal scrollen

Met vaste voorloopkolommen scrolt het raster horizontaal terwijl de eerste kolommen vastgezet blijven. Een groepcel over de volledige breedte neemt de breedte van het scrollport over en blijft vastgezet aan de inline-start-rand, zodat het label zichtbaar blijft terwijl de inhoud eronder scrolt.

<Demo id="horizontal-scroll"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`koppen-over-meerdere-rijen`,children:`Koppen over meerdere rijen`}),`
`,(0,t.jsxs)(n.p,{children:[`Koppen worden samengevoegd over `,(0,t.jsx)(n.code,{children:`rows`}),` / `,(0,t.jsx)(n.code,{children:`cols`}),`; cellen in latere koprijen declareren hun start-`,(0,t.jsx)(n.code,{children:`row`}),`. Het raster voegt ze samen tot gegroepeerde kolomtitels.`]}),`
`,(0,t.jsx)(r,{id:`multiheader`}),`
`,(0,t.jsx)(n.h2,{id:`geneste-rijen`,children:`Geneste rijen`}),`
`,(0,t.jsxs)(n.p,{children:[`Het toevoegen van een cel `,(0,t.jsx)(n.code,{children:`{nested: true}`}),` maakt van elke gegevensrij een uitklapbare rij. Met `,(0,t.jsx)(n.code,{children:`rowIndex`}),` aan deelt de +/−-bediening de rij-indexkolom.`]}),`
`,(0,t.jsx)(r,{id:`nested`}),`
`,(0,t.jsx)(n.h2,{id:`groeprijen`,children:`Groeprijen`}),`
`,(0,t.jsxs)(n.p,{children:[`Een `,(0,t.jsx)(n.code,{children:`columns`}),`-functie kan groepcellen onder specifieke rijen toevoegen: standaardcellen volgen het kolomraster, `,(0,t.jsx)(n.code,{children:`fullLine`}),`-cellen pakken de volledige breedte.`]}),`
`,(0,t.jsx)(r,{id:`groups`}),`
`,(0,t.jsx)(n.h2,{id:`paginering`,children:`Paginering`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`pagination`}),` koppelt een footerpager aan de tabel. Slicen gebeurt in de tabelbody; `,(0,t.jsx)(n.code,{children:`renderPrepare`}),` geeft de volledige (gefilterde) rijen terug en zet de totalen ter plaatse op het criteriaobject.`]}),`
`,(0,t.jsx)(r,{id:`pagination`}),`
`,(0,t.jsx)(n.h2,{id:`ingebouwde-footerknoppen`,children:`Ingebouwde footerknoppen`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`buttons`}),` schakelt de voorgedefinieerde footeracties in — ze worden gerenderd als een knopbalk en werken rechtstreeks op het gebonden model: `,(0,t.jsx)(n.code,{children:`addInlineRow`}),` (voegt een rij toe, optioneel vanuit een fabriek), `,(0,t.jsx)(n.code,{children:`removeSelectedRows`}),` (de verwijderwachtrij gevuld door de rij-checkboxes), `,(0,t.jsx)(n.code,{children:`removeRenderedRows`}),` (de huidige pagina) en `,(0,t.jsx)(n.code,{children:`removeAllRows`}),`. `,(0,t.jsx)(n.code,{children:`custom`}),` voegt extra inhoud ernaast toe.`]}),`
`,(0,t.jsx)(r,{id:`add-remove`}),`
`,(0,t.jsx)(n.h2,{id:`horizontaal-scrollen`,children:`Horizontaal scrollen`}),`
`,(0,t.jsx)(n.p,{children:`Met vaste voorloopkolommen scrolt het raster horizontaal terwijl de eerste kolommen vastgezet blijven. Een groepcel over de volledige breedte neemt de breedte van het scrollport over en blijft vastgezet aan de inline-start-rand, zodat het label zichtbaar blijft terwijl de inhoud eronder scrolt.`}),`
`,(0,t.jsx)(r,{id:`horizontal-scroll`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};
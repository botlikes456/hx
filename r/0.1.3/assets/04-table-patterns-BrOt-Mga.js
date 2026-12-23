import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## Mehrzeilige Kopfzeilen

Kopfzeilen werden über \`rows\` / \`cols\` zusammengeführt; Zellen in späteren Kopfzeilen deklarieren ihre Start-\`row\`. Das Grid führt sie zu gruppierten Spaltentiteln zusammen.

<Demo id="multiheader"/>

## Verschachtelte Zeilen

Das Anhängen einer \`{nested: true}\`-Zelle macht jede Datenzeile zu einer aufklappbaren Zeile. Bei aktivem \`rowIndex\` teilt sich der +/−-Operator die Zeilenindex-Spalte.

<Demo id="nested"/>

## Gruppenzeilen

Eine \`columns\`-Funktion kann Gruppenzellen unter bestimmten Zeilen anhängen: Standardzellen folgen dem Spaltenraster, \`fullLine\`-Zellen nehmen die gesamte Breite ein.

<Demo id="groups"/>

## Pagination

\`pagination\` verdrahtet eine Fußzeilen-Blätterung in die Tabelle. Das Aufteilen findet im Tabellenrumpf statt; \`renderPrepare\` gibt die vollständigen (gefilterten) Zeilen zurück und korrigiert die Summen direkt im Criteria-Objekt.

<Demo id="pagination"/>

## Eingebaute Fußzeilen-Schaltflächen

\`buttons\` aktiviert die vordefinierten Fußzeilen-Aktionen — sie werden als Button-Leiste gerendert und wirken direkt auf das gebundene Modell: \`addInlineRow\` (hängt eine Zeile an, optional aus einer Factory), \`removeSelectedRows\` (die von den Zeilen-Checkboxen gefüllte Entfernungs-Warteschlange), \`removeRenderedRows\` (die aktuelle Seite) und \`removeAllRows\`. \`custom\` platziert zusätzlichen Inhalt daneben.

<Demo id="add-remove"/>

## Horizontales Scrollen

Mit fixierten führenden Spalten scrollt das Grid horizontal, während die ersten Spalten angeheftet bleiben. Eine \`fullLine\`-Gruppenzelle nimmt die Breite des Scrollbereichs ein und bleibt am Inline-Start-Rand fixiert, sodass die Beschriftung sichtbar bleibt, während der Inhalt darunter durchscrollt.

<Demo id="horizontal-scroll"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`mehrzeilige-kopfzeilen`,children:`Mehrzeilige Kopfzeilen`}),`
`,(0,t.jsxs)(n.p,{children:[`Kopfzeilen werden über `,(0,t.jsx)(n.code,{children:`rows`}),` / `,(0,t.jsx)(n.code,{children:`cols`}),` zusammengeführt; Zellen in späteren Kopfzeilen deklarieren ihre Start-`,(0,t.jsx)(n.code,{children:`row`}),`. Das Grid führt sie zu gruppierten Spaltentiteln zusammen.`]}),`
`,(0,t.jsx)(r,{id:`multiheader`}),`
`,(0,t.jsx)(n.h2,{id:`verschachtelte-zeilen`,children:`Verschachtelte Zeilen`}),`
`,(0,t.jsxs)(n.p,{children:[`Das Anhängen einer `,(0,t.jsx)(n.code,{children:`{nested: true}`}),`-Zelle macht jede Datenzeile zu einer aufklappbaren Zeile. Bei aktivem `,(0,t.jsx)(n.code,{children:`rowIndex`}),` teilt sich der +/−-Operator die Zeilenindex-Spalte.`]}),`
`,(0,t.jsx)(r,{id:`nested`}),`
`,(0,t.jsx)(n.h2,{id:`gruppenzeilen`,children:`Gruppenzeilen`}),`
`,(0,t.jsxs)(n.p,{children:[`Eine `,(0,t.jsx)(n.code,{children:`columns`}),`-Funktion kann Gruppenzellen unter bestimmten Zeilen anhängen: Standardzellen folgen dem Spaltenraster, `,(0,t.jsx)(n.code,{children:`fullLine`}),`-Zellen nehmen die gesamte Breite ein.`]}),`
`,(0,t.jsx)(r,{id:`groups`}),`
`,(0,t.jsx)(n.h2,{id:`pagination`,children:`Pagination`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`pagination`}),` verdrahtet eine Fußzeilen-Blätterung in die Tabelle. Das Aufteilen findet im Tabellenrumpf statt; `,(0,t.jsx)(n.code,{children:`renderPrepare`}),` gibt die vollständigen (gefilterten) Zeilen zurück und korrigiert die Summen direkt im Criteria-Objekt.`]}),`
`,(0,t.jsx)(r,{id:`pagination`}),`
`,(0,t.jsx)(n.h2,{id:`eingebaute-fußzeilen-schaltflächen`,children:`Eingebaute Fußzeilen-Schaltflächen`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`buttons`}),` aktiviert die vordefinierten Fußzeilen-Aktionen — sie werden als Button-Leiste gerendert und wirken direkt auf das gebundene Modell: `,(0,t.jsx)(n.code,{children:`addInlineRow`}),` (hängt eine Zeile an, optional aus einer Factory), `,(0,t.jsx)(n.code,{children:`removeSelectedRows`}),` (die von den Zeilen-Checkboxen gefüllte Entfernungs-Warteschlange), `,(0,t.jsx)(n.code,{children:`removeRenderedRows`}),` (die aktuelle Seite) und `,(0,t.jsx)(n.code,{children:`removeAllRows`}),`. `,(0,t.jsx)(n.code,{children:`custom`}),` platziert zusätzlichen Inhalt daneben.`]}),`
`,(0,t.jsx)(r,{id:`add-remove`}),`
`,(0,t.jsx)(n.h2,{id:`horizontales-scrollen`,children:`Horizontales Scrollen`}),`
`,(0,t.jsxs)(n.p,{children:[`Mit fixierten führenden Spalten scrollt das Grid horizontal, während die ersten Spalten angeheftet bleiben. Eine `,(0,t.jsx)(n.code,{children:`fullLine`}),`-Gruppenzelle nimmt die Breite des Scrollbereichs ein und bleibt am Inline-Start-Rand fixiert, sodass die Beschriftung sichtbar bleibt, während der Inhalt darunter durchscrollt.`]}),`
`,(0,t.jsx)(r,{id:`horizontal-scroll`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};
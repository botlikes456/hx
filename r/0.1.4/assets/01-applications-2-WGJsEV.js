import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`# Empfohlene Anwendungen

## Gut geeignet

HX richtet sich an Anwendungen, bei denen Formulare und Daten das Produkt sind:

- **Interne Unternehmenswerkzeuge und Admin-Konsolen** — CRUD-Oberflächen, Genehmigungsabläufe, Backoffice-Konfiguration.
- **Formularlastige Anwendungen** — lange Formulare, dynamische Feldsätze und mehrstufige Assistenten, bei denen viele Steuerelemente ein Modell lesen und schreiben.
- **Datenintensive Arbeitsbereiche** — Tabellen, Filter, Detailpanels und Editoren auf denselben Objekten; die Bindung vermeidet das Kopieren von Zeilen zwischen Komponenten.
- **Koordination zwischen Komponenten** — ein Picker in einem Panel aktualisiert eine Zusammenfassung in einem anderen, oder eine Tabelle aktualisiert sich aus einem Formularmodell, ohne den Zustand in eine gemeinsame übergeordnete Komponente zu heben.
- **Bündel mit empfindlichen Abhängigkeiten** — Anwendungen, die sich keine CSS-in-JS-Laufzeit oder eine Formularbibliothek zusätzlich zu React leisten können.

## Weniger geeignet

- **Kleine statische Seiten**, bei denen ein paar kontrollierte Eingabefelder einfacher sind als die Einführung einer Datenschicht.
- **Architekturen, die React-State als einzige Quelle der Wahrheit festlegen** (zum Beispiel ein unveränderlicher Redux-Store mit Time-Travel-Anforderungen). HX kann solche Daten weiterhin rendern, aber ein reaktives Modell als zweite Quelle der Wahrheit zu halten verfehlt den Zweck.
`;function i(e){let n={h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`empfohlene-anwendungen`,children:`Empfohlene Anwendungen`}),`
`,(0,t.jsx)(n.h2,{id:`gut-geeignet`,children:`Gut geeignet`}),`
`,(0,t.jsx)(n.p,{children:`HX richtet sich an Anwendungen, bei denen Formulare und Daten das Produkt sind:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Interne Unternehmenswerkzeuge und Admin-Konsolen`}),` — CRUD-Oberflächen, Genehmigungsabläufe, Backoffice-Konfiguration.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Formularlastige Anwendungen`}),` — lange Formulare, dynamische Feldsätze und mehrstufige Assistenten, bei denen viele Steuerelemente ein Modell lesen und schreiben.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Datenintensive Arbeitsbereiche`}),` — Tabellen, Filter, Detailpanels und Editoren auf denselben Objekten; die Bindung vermeidet das Kopieren von Zeilen zwischen Komponenten.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Koordination zwischen Komponenten`}),` — ein Picker in einem Panel aktualisiert eine Zusammenfassung in einem anderen, oder eine Tabelle aktualisiert sich aus einem Formularmodell, ohne den Zustand in eine gemeinsame übergeordnete Komponente zu heben.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Bündel mit empfindlichen Abhängigkeiten`}),` — Anwendungen, die sich keine CSS-in-JS-Laufzeit oder eine Formularbibliothek zusätzlich zu React leisten können.`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`weniger-geeignet`,children:`Weniger geeignet`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Kleine statische Seiten`}),`, bei denen ein paar kontrollierte Eingabefelder einfacher sind als die Einführung einer Datenschicht.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Architekturen, die React-State als einzige Quelle der Wahrheit festlegen`}),` (zum Beispiel ein unveränderlicher Redux-Store mit Time-Travel-Anforderungen). HX kann solche Daten weiterhin rendern, aber ein reaktives Modell als zweite Quelle der Wahrheit zu halten verfehlt den Zweck.`]}),`
`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};
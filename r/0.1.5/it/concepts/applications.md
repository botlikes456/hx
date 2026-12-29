# Applicazioni consigliate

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

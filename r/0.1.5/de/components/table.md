# Table

## Grundlegende Verwendung

Datentabelle mit mehrzeiligen Kopfzeilen, Zellenzusammenführung, verschachtelten Zeilen, Gruppenzeilen und einer optionalen Zeilenindex-Spalte. Rendert `<div>` mit CSS-Grid-Layout.

```tsx
// Basic table: each cell binds to a field of the row model
const model = ERO.reactive({
    employees: [
        {id: 'A001', name: 'Alice', department: 'Engineering'},
        {id: 'A002', name: 'Bob', department: 'Marketing'}
    ]
});

<HxTable
    $model={model}
    $field="employees"
    headers={[
        {title: 'ID', width: 64},
        {title: 'Name'},
        {title: 'Department'}
    ]}
    columns={[
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="department"/>}
    ]}/>
```

```tsx
// Multi-row header with merged cells
<HxTable
    $model={model}
    $field="employees"
    headers={[
        {title: 'ID', rows: 2, width: 64},
        {title: 'Person', cols: 3},
        {title: 'Score', rows: 2, width: 100},
        {title: 'Name', row: 2},
        {title: 'Age', row: 2},
        {title: 'Department', row: 2}
    ]}
    columns={[
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="age"/>},
        {content: <HxLabel $field="department"/>},
        {content: <HxLabel $field="score"/>}
    ]}/>
```

```tsx
// With row index column
<HxTable $model={model} $field="employees" rowIndex rowIndexMinWidth={48}
         headers={headers} columns={columns}/>
```

## Props

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `headers` | `HxTableHeaderCells` | — | Kopfzeilen-Zellen; müssen eine vollständige Matrix bilden (siehe unten) |
| `columns` | `HxTableColumnCells \| HxTableColumnCellsFunc` | — | Spaltenzellen oder eine Funktion, die sie pro Datenzeile zurückgibt |
| `fixedStartColumns` | `number` | — | Anzahl führender Spalten, die beim horizontalen Scrollen am Inline-Start-Rand fixiert (sticky) sind; `0` gilt als aus |
| `fixedEndColumns` | `number` | — | Anzahl nachfolgender Spalten, die beim horizontalen Scrollen am Inline-Ende-Rand fixiert (sticky) sind; `0` gilt als aus |
| `rowIndex` | `boolean` | `false` | Zeilenindex-Spalte anzeigen |
| `rowIndexMinWidth` | `number` | `40` | Mindestbreite in px der Zeilenindex-Spalte |
| `rowIndexMaxWidth` | `number` | `48` | Maximalbreite in px der Zeilenindex-Spalte; ignoriert, wenn kleiner als `rowIndexMinWidth` |
| `border` | `boolean` | `true` | Rahmen anzeigen |
| `borderRadius` | `HxBorderRadius` | `'md'` | Rahmenradius |
| `columnGridLines` | `boolean` | `false` | Spaltenrasterlinien zwischen Spalten anzeigen |
| `rowGridLines` | `boolean` | `false` | Zeilenrasterlinien zwischen Datenzeilen anzeigen (siehe [Rasterlinien](#grid-lines)) |
| `stripeRow` | `boolean` | `true` | Abwechselnden Zeilenhintergrund anzeigen |
| `scrollHeight` | `number` | — | Maximale Höhe von Kopfzeile und Rumpf in px; eine vertikale Scrollleiste erscheint, wenn der Inhalt sie überschreitet, und die Kopfzeile bleibt beim Scrollen oben kleben |
| `renderAsForm` | `boolean` | `false` | Ein Objekt als einzelne Zeile akzeptieren, um Formular-Rendering zu simulieren; oft mit `ignoreHeaders` verwendet. Ein Objekt wird als eine Zeile gerendert, ein Array wie Standardzeilen mit deaktiviertem Zeilen-Hover, und null/undefined wird wie ein Array behandelt (die Keine-Daten-Zeile wird angezeigt, wenn es leer ist) |
| `nestedRow` | `boolean` | `false` | Ob die Tabelle verschachtelte Zellen enthalten darf; muss auf `true` gesetzt werden, wenn eine `columns`-Funktion Zellen mit einer verschachtelten Zelle zurückgibt (statische `columns`-Arrays werden automatisch erkannt) |
| `nestedRowOperatorWidth` | `number` | `32` | Breite in px der Auf-/Zuklapp-Operator-Spalte, wenn sie sich nicht die Zeilenindex-Spalte teilt |
| `nestedRowHover` | `boolean` | `false` | Ob die verschachtelte Zeile eine eigene Hover-Hervorhebung erhält. Bei `true` (mit `nestedRowIndependentHover`): Hervorheben der verschachtelten Zelle hebt sie zusammen mit der Operator-Zelle hervor; bei `true` (ohne Unabhängigkeit): die verschachtelte Zelle schließt sich der standardmäßigen Zeilenhervorhebung an; bei `false`: Hervorheben der verschachtelten Zelle hebt stattdessen die Standardzellen hervor |
| `nestedRowIndependentHover` | `boolean` | `true` | Ob der Hover der verschachtelten Zeile unabhängig von den Standardzellen funktioniert (in beide Richtungen); Gruppenzellen werden immer unabhängig hervorgehoben |
| `ignoreHeaders` | `boolean` | `false` | Kopfzeilen-Rendering überspringen (die erste Grid-Zeile ist eine Rumpfzeile) |
| `noDataKey` | `ReactNode` | `'~HxCommon.TableNoData'` | Text oder i18n-Schlüssel für die Keine-Daten-Zeile |
| `pagination` | `HxTablePaginationProps<PT>` | — | Eine Pagination-Leiste in der Fußzeile rendern ([siehe unten](#pagination-sort-and-filter)) |
| `buttons` | `HxTableButtonsProps` | — | Aktions-Schaltflächen in der Fußzeile und benutzerdefinierter Inhalt ([siehe unten](#footer-bar)) |
| `footerLayout` | `HxTableFooterLayout` | `'page-end'` | Fußzeilen-Layout: `'page-end'` platziert Pagination am Ende und Schaltflächen am Anfang, `'page-start'` tauscht beides |
| `acrossPagesRemoveQueue` | `boolean` | `true` | Ob die Entfernungs-Warteschlange auf anderen Seiten ausgewählte Zeilen behält; `false` behält nur die Zeilen der aktuellen Seite in der Warteschlange |
| `sortColumns` | `HxTableSortColumns` | — | Sortierbare Spalten und ihre initialen Richtungen ([siehe unten](#pagination-sort-and-filter)) |
| `filterColumns` | `HxTableFilterColumns` | — | Filter-Spalten und ihre initialen Werte ([siehe unten](#pagination-sort-and-filter)) |
| `fuzzyFilter` | `HxTableFuzzyFilterMode` | `'none'` | Fuzzy-Filter-Auslösemodus: `'none'` / `'enter'` / `'enter+blur'` / `'change'` ([siehe unten](#pagination-sort-and-filter)) |
| `fuzzyPlaceholderKey` | `ReactNode` | `'~HxCommon.TableFuzzyPlaceholder'` | Text oder i18n-Schlüssel für den Platzhalter der Fuzzy-Eingabe ([siehe unten](#pagination-sort-and-filter)) |
| `sortPopupZIndex` | `number` | — | z-index des Sortier-Popups |
| `sortPopupGapToEdge` | `number` | — | Mindestabstand zwischen Sortier-Popup und Viewport-Rand |
| `filterPopupZIndex` | `number` | — | z-index des Filter-Popups |
| `filterPopupGapToEdge` | `number` | — | Mindestabstand zwischen Filter-Popup und Viewport-Rand |
| `onCriteriaChanged` | `HxTableOnCriteriaChanged<T>` | — | Änderungs-Handler für Pagination-/Sortier-/Filter-Kriterien — der Fetch-Hook, optional — Auflösen akzeptiert die Änderung, Ablehnen rollt sie zurück ([siehe unten](#pagination-sort-and-filter)) |
| `renderPrepare` | `HxTableDataRenderPreparer<T>` | — | Leitet die zu rendernden Zeilen aus dem Modell und den aktuellen Kriterien ab ([siehe unten](#pagination-sort-and-filter)) |
| `$model` | `HxObject<T>` | — | **Erforderlich.** Reaktives Modell (automatisch an Kinder weitergegeben) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | **Erforderlich.** Pfad des Modellfelds |

## HxTableHeaderCell

| Feld | Typ | Beschreibung |
|-------|------|-------------|
| `title` | `ReactNode` | Kopfzeilentitel |
| `width` | `string \| number` | Breite der Spaltenspur. Eine Zahl erzeugt `minmax(<n>px, auto)` (ein Minimum, sodass die Spalte wachsen kann); ein String mit einem CSS-Funktionsaufruf (`minmax()`, `fit-content()`, `calc()`, …), der auf `fr` endet oder `auto` enthält, wird unverändert als Spur verwendet; andere Strings werden zum Minimum einer `minmax(<width>, auto)`-Spur |
| `indent` | `HxPadding` | Inline-Padding für die Zelle |
| `row` | `number` | Zeilennummer (1-basiert); erforderlich für Zellen, die nicht in der ersten Zeile stehen |
| `col` | `number` | Spaltennummer (1-basiert); standardmäßig die Deklarationsreihenfolge |
| `rows` | `number` | Anzahl der Zeilen, die die Zelle überspannt; nur erforderlich bei >= 2 |
| `cols` | `number` | Anzahl der Spalten, die die Zelle überspannt; nur erforderlich bei >= 2 |

Es gibt keine Felder `tipTitle` / `tipContent`; bette bei Bedarf einen Tooltip in den `title`-Knoten ein. `minWidth` und `maxWidth` sind im Typ deklariert, werden vom Layout aber **nicht angewendet** — nur `width` steuert die Größe.

Die Kopfzeile muss eine Matrix bilden. Lücken werden automatisch mit leeren Hilfszellen gefüllt; überlappende Zellen werden ignoriert und dabei ein Fehler in der Konsole protokolliert.

## HxTableColumnCell

Jedes Element von `columns` (oder von der `columns`-Funktion zurückgegeben) beschreibt eine Rumpfzelle pro Datenzeile: `content` (gerendert mit dazwischengeschobenem Zeilenmodell), `indent` für Inline-Padding und dieselben Zusammenführungsfelder wie die Kopfzeilen-Zelle: `row`, `col`, `rows`, `cols`. Die Spaltenzahl muss mit `headerColumnCount` übereinstimmen; zusammengeführte Zellen müssen innerhalb der Kopfzeilen-Matrix bleiben.

## Verschachtelte Zeilen und Gruppenzeilen

Wenn `columns` eine Funktion ist, können die zurückgegebenen Zellen zusätzliche Zeilen unter einer bestimmten Datenzeile anhängen. Für ein statisches `columns`-Array ist das unsichtbar — Gruppenzellen gelten meist nur für einige Zeilen, nicht für alle.

### Verschachtelte Zelle

Das Anhängen eines Elements mit `nested: true` (Typ `HxTableNestedCell`) am Ende des zurückgegebenen Arrays fügt unter jeder Datenzeile eine aufklappbare verschachtelte Zeile hinzu. Die verschachtelte Zelle überspannt alle Spalten außer der ersten (der Auf-/Zuklapp-Operator-Zelle):

```tsx
const columns: HxTableColumnCells = [
    {content: <HxLabel $field="id"/>},
    {content: <HxLabel $field="name"/>},
    {content: <HxLabel $field="department"/>},
    {
        nested: true,
        content: <HxLabel $field="detail"/>
    }
];
```

- Der Auf-/Zuklapp-Operator (+/−) teilt sich die Zeilenindex-Spalte, wenn `rowIndex` aktiv ist; andernfalls wird eine Operator-Spalte mit `nestedRowOperatorWidth` px als erste Spalte eingefügt.
- Wenn der Operator die Zeilenindex-Spalte teilt, ersetzt Hover über ihm die Zeilennummer durch das Operator-Symbol; ansonsten wird die Zeilennummer angezeigt.
- Die verschachtelte Zeile klappt auf Höhe null zusammen; Aufklappen lässt die Zeile wachsen. Wenn eine Tabelle mit verschachtelten Zellen keine `rowIndex`-Spalte hat, muss `nestedRow` auf `true` gesetzt werden (bei aktivem `rowIndex` oder mit einem statischen `columns`-Array wird sie automatisch erkannt).

### Gruppenzellen

Das Anhängen eines weiteren Arrays am Ende der zurückgegebenen Zellen fügt unter der Standardzeile eine Gruppenzeile hinzu. Das Array enthält Standard-Gruppenzellen (einfache `HxTableColumnCell`s, die dem Spaltenraster der Tabelle folgen, einschließlich der Zeilenindex-/Operator-Spalte) und optional Vollzeilen-Gruppenzellen:

- **Standard-Gruppenzelle** — eine einfache `HxTableColumnCell`; im Spaltenraster wie eine gewöhnliche Zeile platziert, unterstützt `cols`- / `rows`-Zusammenführung und `content`.
- **Vollzeilen-Gruppenzelle** — deklariert mit `fullLine: true` (Typ `HxTableGroupFullLineCell`); beansprucht automatisch alle Spalten, ignoriert `col` / `cols` und ist immer am Inline-Start-Rand fixiert (ihre Breite wird auf die volle Tabellenbreite gesetzt, damit sie beim horizontalen Scrollen intakt bleibt).
- Wenn eine Gruppenzelle mehrere Zeilen überspannt (`rows >= 2` oder mehrere gestapelte Vollzeilen-Zellen), müssen Zellen, die in einer anderen als der ersten Zeile beginnen, `row` setzen (1-basiert, **neu mit 1 innerhalb der Gruppenzellen beginnend**, unabhängig davon, wie viele Zeilen die Standardzellen belegen).
- Standardzellen und Vollzeilen-Zellen können gemischt werden: Standardzellen formen die erste Gruppenzeile, jede Vollzeilen-Zelle nimmt dann eine ganze folgende Zeile ein.
- Gruppenzellen werden nach der verschachtelten Zelle angehängt (wenn beide existieren), und eine Gruppenzeile gilt nur für die Datenzeile, die sie erzeugt hat.

```tsx
// "columns" function appending group rows under low/high-score rows
const columns: HxTableColumnCellsFunc = ($model, array, row, rowIndex) => {
    const score = row.score as number;
    const stdCells: HxTableColumnCells = [
        {content: <HxLabel $field="id"/>},
        {content: <HxLabel $field="name"/>},
        {content: <HxLabel $field="score"/>}
    ];
    if (score < 80) {
        // standard group cells following the column grid
        return [...stdCells, [
            {content: 'Remark', cols: 2},
            {content: `Low score (${score}), attention required`, cols: 4}
        ]];
    }
    if (score >= 90) {
        // full-line group cell grabbing all columns
        return [...stdCells, [
            {fullLine: true, content: `Excellent score (${score})`}
        ]];
    }
    return stdCells;
};
```

## Vertikales Scrollen

Das Setzen von `scrollHeight` begrenzt die Höhe des Tabelleninhalts (Kopfzeile und Rumpf) in px; überschreitet der Inhalt sie, erscheint eine vertikale Scrollleiste. Die Kopfzeile bleibt beim Scrollen sichtbar: Kopfzeilen-Zellen kleben am oberen Rand des Scrollcontainers (die Zellen jeder Kopfzeilen-Reihe behalten ihren eigenen Sticky-Offset, wodurch mehrzeilige Kopfzeilen unterstützt werden). Spalten können auch horizontal überlaufen, wenn ihre Gesamtbreite die Tabellenbreite überschreitet; die Kopfzeile scrollt horizontal mit. Ist `rowIndex` aktiv, klebt die Zeilenindex-Spalte beim horizontalen Scrollen am Inline-Start-Rand (ihre Kopfzeilen-Zelle überlappt die anderen sticky-oben-Kopfzeilen-Zellen, die über normalen Rumpfzellen stapeln). `fixedStartColumns` / `fixedEndColumns` halten die ersten/letzten N Spalten auf dieselbe Weise am Inline-Start- / Inline-Ende-Rand fest (pro Grid-Spalte gemessen, sodass sie mit mehrzeiligen Kopfzeilen und zusammengeführten Zellen funktionieren); die Grenze der letzten fixierten Spalte wird mit der stärkeren Rahmenfarbe `--hx-border-color-fix` gezeichnet, um sich von normalen Rasterlinien abzuheben. Die Keine-Daten-Zeile überspannt alle Spalten und klebt ebenfalls am Inline-Start-Rand, wodurch ihr Hover-Bereich beim Scrollen intakt bleibt.

### Fixierte Spalten

`fixedStartColumns` und `fixedEndColumns` zählen Grid-Spalten, einschließlich der Zeilenindex-Spalte. Das Beispiel fixiert die Zeilenindex- und ID-Spalten am Start und Score am Ende; scrolle die Tabelle seitlich, um sie an Ort und Stelle zu sehen.

## Rasterlinien

`columnGridLines` und `rowGridLines` zeichnen Haarlinien-Rahmen an den internen Rändern des Grids:

- **Spaltenrasterlinien** verlaufen zwischen Spalten; der äußere Rand der letzten Spalte behält keine Linie.
- **Zeilenrasterlinien** (`rowGridLines`) verlaufen zwischen Datenzeilen. Am unteren Rand der letzten Datenzeile wird keine Linie gezeichnet — diese Grenze ist bereits die untere Kante der Tabelle selbst, und eine Zeilenrasterlinie dort würde sie verdoppeln.
- Eine Zelle, die das Block-Ende ihrer Zeilenvorlage nicht erreicht (eine vertikal zusammengeführte Zelle überspannt mehr Grid-Zeilen als ihre Nachbarn), rendert immer ihren eigenen unteren Rahmen. Dies ist die eigene Grenze der Zelle, keine Rasterlinie, daher schaltet keine Einstellung sie um; sie bleibt auch innerhalb der letzten Datenzeile sichtbar, weil ihre untere Kante das Innere einer vertikalen Span-Spalte ist, nicht der untere Rand der Tabelle.

## Pagination, Sortieren und Filtern

Pagination, Sortieren und Filtern bilden eine einzige **Kriterien-Pipeline**: Die Props deklarieren sie, und zwei Funktionen steuern sie.

- `pagination` / `sortColumns` / `filterColumns` — deklarieren die Fußzeilenleiste, die sortierbaren Spalten und die Filter-Spalten zusammen mit ihren initialen Kriterien (Pagination-Werte aus dem Pagination-Modell, Sortierrichtungen aus dem `defaultMethod` jeder Spalte, Filterwerte aus dem `defaultValue` jeder Spalte).
- `fuzzyFilter` — Fuzzy-Filter-Auslösemodus: `'none'` rendert keine Fuzzy-Eingabe; `'enter'` committet nur bei Enter; `'enter+blur'` committet auch bei Blur, wenn sich der Text geändert hat (sodass der sichtbare Text nach dem Verlassen des Felds immer den angewendeten Kriterien entspricht); `'change'` committet entprellt während der Eingabe (clientseitig freundlich, serverseitig verschwenderisch). Enter-Drucke sind IME-sicher (das Enter, das eine Komposition bestätigt, committet nicht) und entprellt, sodass schnelle Drucke zu einer Änderung zusammengefasst werden. Die Entprellung von `'change'` und Enter läuft bei 200 ms; der Blur-Commit von `'enter+blur'` feuert sofort und nur, wenn der Text vom zuletzt committeten Wert abweicht.
- `fuzzyPlaceholderKey` — Text oder i18n-Schlüssel in der Fuzzy-Eingabe; auch über `configHxTable` setzbar. Der Standard (`~HxCommon.TableFuzzyPlaceholder`) endet mit „enter to search“ — wenn der `fuzzyFilter`-Modus nicht bei Enter committet (`'change'`), passe den Wortlaut über `configHxTable` oder diese Prop an; ein gemeinsamer globaler Wortlaut ist gegenüber Überschreibungen pro Tabelle bevorzugt.
- `onCriteriaChanged` — der Änderungs-Handler, ausgelöst bei jeder Kriterienänderung. Optional: Die Pagination-Leiste rendert aus der `pagination`-Deklaration und die Werkzeugleiste aus den `sortColumns` / `filterColumns` / `fuzzyFilter`-Deklarationen, unabhängig von diesem Handler. Ohne ihn wird nichts abgerufen — Kriterienänderungen bleiben lokal (clientseitiges Slicing und `renderPrepare`); gib ihn für serverseitige Tabellen an.
- `renderPrepare` — leitet die zu rendernden Zeilen aus dem Modell und den aktuellen Kriterien ab.

`pagination` / `sortColumns` / `filterColumns` / `fuzzyFilter` speisen die Pipeline beim ersten Rendern; Änderungen an ihnen bei einem späteren Rendern werden unterstützt. Die Tabelle gleicht die angewendeten Kriterien ab: Einträge, deren Definitionen bleiben, werden behalten, Einträge, deren Definitionen verschwunden sind (oder deren Filtertyp sich geändert hat), werden entfernt, Fuzzy/Pagination werden verworfen, wenn ihre Deklarationen verschwinden, und Pagination wird gesetzt, wenn sie auftaucht. Wenn sich die angewendeten Kriterien tatsächlich geändert haben, feuert eine Kriterienänderung `'props-change'` über `onCriteriaChanged` und Werkzeugleiste und Rumpf werden neu gezeichnet. Halte die Deklarationen trotzdem möglichst statisch — jede Änderung kostet einen Datenabruf, wenn ein Handler angegeben ist, und inline neu erzeugte Objekte lösen bei jedem Neu-Rendern des Hosts den (günstigen) Abgleich aus.

### Die Kriterien-Pipeline

Jede Änderung (Seitengröße, Seitennummer, Sortierung, Filter, Fuzzy oder eine Änderung der Deklarations-Props) erzeugt einen Kriterien-Snapshot `HxTableDataCriteria` — der geänderte Teil plus alles bisher Gesammelte:

```tsx
interface HxTableDataCriteria {
    type: 'props-change' | 'page-size-change' | 'page-number-change' | 'sort-change' | 'filter-change' | 'clear-sort-and-filter' | 'fuzzy-change';
    pagination?: HxPaginationData;   // { pageNumber, pageSize, totalPages, totalItems }
    sort?: HxTableSortCriteria;      // [{ key, method: 'asc' | 'desc' }]
    filter?: HxTableFilterCriteria;  // [{ key, method?, value? }]
    fuzzy?: HxTableFuzzyCriteria;    // parsed words: and/or arrays, see below
}
```

Der Snapshot wird an `onCriteriaChanged($model, data, context)` übergeben:

- **Der Snapshot ist veränderlich** — Anpassungen im Handler (z. B. das Neuberechnen von `totalPages` nach einem Abruf) werden in den angewendeten Kriterien behalten.
- **Auflösen** zum Akzeptieren: Die Kriterien werden aktualisiert und der Tabellenrumpf rendert mit ihnen neu.
- **Ablehnen** zum Abbrechen: Die Interaktion wird zurückgerollt und die vorherigen Kriterien bleiben.

Beim Rendern führt der Rumpf `renderPrepare($model, data, context)` mit den aktuellen Kriterien aus und schneidet danach die zurückgegebenen Zeilen nach den Werten des Pagination-Modells — eine Seitennummer außerhalb des Bereichs fällt auf die letzte Seite zurück (25 Einträge, Seite 5, Größe 10 → die letzten 5 Einträge).

Das Ändern der Seite — über Seitennummer oder Seitengröße — setzt auch die Scrollposition des Inhalts nach oben und an den Inline-Start zurück. Filter-, Sortier- und Fuzzy-Änderungen behalten die aktuelle Position: Ihre Ergebnismengen ändern sich meist an Ort und Stelle, und der Browser begrenzt die Position nur, wenn der neue Inhalt nicht mehr so weit reicht.

### onCriteriaChanged

Der Änderungs-Handler, ausgelöst bei **jeder** Kriterienänderung — Seitengröße, Seitennummer, Sortierung, Filter, Fuzzy und Änderungen der Deklarations-Props (`type: 'props-change'`). Auflösen akzeptiert die Änderung; Ablehnen bricht ab und rollt zurück (ein fehlgeschlagener Abruf behält die vorherige Seite). Der Snapshot ist veränderlich, und nach dem nächsten Rumpf-Rendern vergleicht die Tabelle die Kriterien-Pagination mit dem Pagination-Modell und schreibt die Unterschiede stillschweigend zurück — Korrekturen, die du an `data.pagination` vornimmst (Summen, korrigierte Seitennummer), landen so ohne Mehraufwand in der Fußzeilenleiste.

Wie du ihn schreibst, hängt davon ab, wo die Daten liegen:

- **Serverseitig** (das Modell enthält eine Seite): Die neuen Zeilen ins Modell holen und dann die Summen im Snapshot korrigieren — und die Seitennummer, wenn die angeforderte Seite sie überschreitet.

```tsx
const onCriteriaChanged: HxTableOnCriteriaChanged<Model> = async (_, data) => {
    const {pageNumber = 1, pageSize = 10} = data.pagination!;
    const {rows, total} = await fetchApi('/api/employees', {pageNumber, pageSize});
    model.employees = rows;
    data.pagination!.totalItems = total;
    data.pagination!.totalPages = Math.ceil(total / pageSize);
    if (pageNumber > data.pagination!.totalPages) {
        data.pagination!.pageNumber = 1;
    }
};
// renderPrepare omitted — resolving the promise is the whole contract
```

- **Clientseitig** (das Modell enthält alles): Meist einfach auflösen — Sortier-, Filter-, Fuzzy- und Seitennummernänderungen ändern den Datensatz nie, und Änderungen der Seitengröße werden automatisch korrigiert, solange `totalItems` noch der Länge des gesamten Datensatzes entspricht (siehe den Hinweis unter `renderPrepare`). Die eigentliche Arbeit liegt in `renderPrepare` (unten).
- **Hybrid** (Zeilen vom Server geholt, Fuzzy/Filter/Sortierung lokal auf die aktuelle Seite angewendet): Auflösen und `renderPrepare` die lokale Arbeit machen lassen.

Hinweise: Da das Modell nur eine Seite enthält, begrenzt das serverseitige Slicing `pageNumber` auf `1`, sodass die Zeilenindex-Spalte auf jeder Seite neu bei `1` beginnt — nur der clientseitige Modus setzt sie über Seiten hinweg fort. Ein Handler, der die Summen nie korrigiert, lässt die Pagination-Leiste auf ihren vorherigen Werten.

### Nebenläufigkeit

Es ist immer nur eine Anfrage zur Kriterienänderung gleichzeitig unterwegs. Der Kriterien-Snapshot wird beim Start der Änderung aus den angewendeten Kriterien gelesen und nach dem Auflösen von `onCriteriaChanged` zurückgeschrieben, und entfernte Antworten können in einer anderen Reihenfolge zurückkommen, als sie gesendet wurden. Eine zweite Änderung, die eintrifft, während die erste noch läuft, wird daher **sofort abgelehnt**: Ihr Callback erhält `false` mit einem Fehler, die angewendeten Kriterien werden nicht berührt und der Rumpf wird nicht neu gezeichnet.

Ablehnen statt in eine Warteschlange zu stellen: Eine Warteschlange würde trotzdem mit „die erste Anfrage gelingt, die zweite scheitert“ enden, und es gibt keinen haltbaren Endzustand zum Zurückfallen — das Ziel der zweiten Anfrage wurde nie angewendet, während das Steuerelement, das sie gestartet hat, es bereits anzeigt.

Was jede Quelle bei Ablehnung tut:

- **Pagination** — `HxPagination` setzt Seitennummer / Seitengröße auf den Wert zurück, den sie vor der Interaktion hatte, sodass der angezeigte Wert immer zu den angewendeten Kriterien passt. Solange ihre eigene Änderung läuft, bedeckt sie außerdem die Leiste mit einem Lade-Overlay (`pointer-events: auto`) und setzt `data-hx-temporary-paralysis` auf die Seitennummer- und Seitengrößen-Selects, sodass aus der UI ohnehin keine zweite Änderung gestartet werden kann.
- **Sortieren / Filtern** — das Popup bleibt offen und nichts wird angewendet; der lokale Bearbeitungszustand bleibt erhalten, sodass der Benutzer später erneut bestätigen kann. Das Leeren von Sortierung/Filter verhält sich genauso.
- **Fuzzy** — siehe [die Fuzzy-Divergenz](#the-fuzzy-divergence).

Eine Änderung der Deklarations-Props (`type: 'props-change'`) wird von diesem Schutz absichtlich nicht blockiert: Sie ist eine größere Änderung, und eine Blockierung würde die Tabelle auf veralteten Kriterien lassen. Sie kann sich mit einer im selben Zeitfenster gestarteten Benutzeranfrage überlappen; das wird akzeptiert.

### Das Ablehnungs-Overlay

Jede abgelehnte Änderung zeigt das Overlay `HxTableCriteriaChangeRequestRejected`, exportiert von `@hxbl/components`. Ein Overlay mit einer ID ohne Vorlage anzuzeigen ist ein stiller No-Op, daher kostet dies nichts, bis die Anwendung zustimmt:

```tsx
<HxRoot>
	{/* anywhere under the root */}
	<HxToast id={HxTableCriteriaChangeRequestRejected} type="warn"
	         message="Please wait for the current change to finish"
	         dismissDelay={3000}/>
	<App/>
</HxRoot>
```

- Pro abgelehntem Vorgang wird ein Overlay angezeigt — ein Klick auf „Bestätigen“ in einem Popup oder ein entprellter Fuzzy-Commit pro 200-ms-Fenster.
- Das `$model` des Overlays trägt `{type}` (`'page-number-change'`, `'sort-change'`, `'fuzzy-change'`, …), sodass die Vorlage ihre Meldung pro Quelle variieren kann.
- Setze eine Ausblendverzögerung: Ohne eine solche stapeln abgelehnte Vorgänge Toasts, die der Benutzer von Hand wegklicken muss.

### Die Fuzzy-Divergenz

Fuzzy ist die einzige Quelle, deren Absicht nicht zurückgerollt werden kann, weil die Absicht im Eingabefeld liegt und zur Eingabe des Benutzers gehört. Das Feld führt zwei Werte: den Text und `lastCommittedValue`, den Text, dessen Commit versucht wurde. Der Commit erhöht `lastCommittedValue` **vor** dem Aufruf von `fuzzyChange`, sodass er auch dann voranschreitet, wenn die Änderung nicht angewendet wird.

Das hinterlässt zwei Wege zum selben Bildschirmzustand — das Feld zeigt Text X, während die angewendeten Fuzzy-Kriterien noch einen älteren Wert enthalten:

- **Vom Schutz abgelehnt** — die Anfrage erreicht `onCriteriaChanged` nie.
- **Gesendet und gescheitert** — die Anfrage ging raus und scheiterte; der Rumpf behält die Daten für den vorherigen Fuzzy-Text.

Beide korrigieren sich beim nächsten erfolgreichen Fuzzy-Commit selbst: Text bearbeiten (`'change'`-Modus committet bei der nächsten Entprellung) oder erneut Enter drücken. Beachte, dass `'enter+blur'` bei Blur nach einem abgelehnten oder gescheiterten Commit **nicht** erneut versucht: Der Blur-Handler überspringt, wenn der Text gleich `lastCommittedValue` ist, das bereits vorangeschritten ist. Text bearbeiten oder Enter drücken ist erforderlich.

Die Divergenz ist unabhängig von der Nebenläufigkeit — jede gescheiterte Fuzzy-Anfrage hinterlässt denselben Zustand —, daher ist sie eine Eigenschaft des Fuzzy-Triggers, nicht des In-Flight-Schutzes.

### renderPrepare

Leitet die Zeilen ab, die der Rumpf rendert, indem Filter, Sortierung und Pagination angewendet werden. Es läuft bei **jedem Rumpf-Rendern** und erhält das **Live**-Kriterienobjekt — keine Kopie —, was den unten beschriebenen Pagination-Vertrag ermöglicht. Wörter und Fuzzy-Kriterien kommen **geparst** an — `and`- / `or`-Arrays von Termen, nicht der eingegebene Text —, daher implementiert `renderPrepare` die Matching-Semantik selbst (das Filter-Popup serialisiert sie nur zur Anzeige wieder zu Text). Die Tabelle schneidet die zurückgegebenen Zeilen zusätzlich nach den Werten des Pagination-Modells; eine Seitennummer außerhalb des Bereichs fällt auf die letzte Seite zurück (25 Einträge, Seite 5, Größe 10 → die letzten 5 Einträge).

- **Serverseitig**: meist nicht gesetzt — das Modell enthält bereits die anzuzeigenden Zeilen; setze es nur für zusätzliche Verarbeitung pro Rendern über die abgerufenen Zeilen.
- **Clientseitig**: Filter und Sortierung über den gesamten In-Memory-Datensatz anwenden, die passenden Zeilen zurückgeben und die gefilterte Pagination korrigieren (der Vertrag unten).

```tsx
const model = ERO.reactive({
    employees: [...],
    pagination: {pageNumber: 1, pageSize: 5, totalPages: 2, totalItems: 8}
});

<HxTable
    $model={model}
    $field="employees"
    headers={headers}
    columns={columns}
    rowIndex
    pagination={{ $model: model, $field: 'pagination', allowedPageSizes: [5, 10] }}
    onCriteriaChanged={async () => {
        // resolving is enough — the filtered totals are fixed in renderPrepare
    }}
    renderPrepare={(_, criteria) => {
        let rows = applyFilterAndSort(model.employees, criteria);
        if (criteria.pagination != null) {
            // fix the filtered pagination by MUTATING criteria.pagination in place
            criteria.pagination.totalItems = rows.length;
            criteria.pagination.totalPages = Math.max(1, Math.ceil(rows.length / (criteria.pagination.pageSize ?? 5)));
            criteria.pagination.pageNumber = Math.min(criteria.pagination.pageNumber ?? 1, criteria.pagination.totalPages);
        }
        return rows;
    }}/>
```

- **Hybrid**: Fuzzy/Filter/Sortierung gelten nur für die aktuelle Seite; gib die verarbeiteten Zeilen zurück und lass `criteria.pagination` unberührt.

Der Vertrag zur Pagination-Korrektur: Schreibe die gefilterten Summen und eine bereichsgültige Seitennummer, indem du **`criteria.pagination` direkt mutierst** — ersetz das Objekt nie. Nachdem `renderPrepare` zurückkehrt, vergleicht die Tabelle die Kriterien-Pagination mit dem Pagination-Modell, schreibt jeden Unterschied stillschweigend zurück und zeichnet dann die Fußzeilenleiste neu — die Kriterien-`pageSize` wird zuerst an den aktuellen Wert des Pagination-Modells angeglichen, sodass das Zurückschreiben sie nie ändert; nachdem ein Filter die Zeilenmenge ersetzt hat, zeigt die Leiste die korrigierte Seite und Summen ohne Mehraufwand. Halte die Korrektur idempotent (`renderPrepare` läuft bei jedem Rendern): begrenzen, nie zurücksetzen — ein bedingungsloses `pageNumber = 1` würde die Seitennavigation verschlucken. Und sobald die gefilterten Summen im Pagination-Modell liegen, passt die automatische Seitengrößen-Korrektur nicht mehr (`totalItems` entspricht nicht mehr der Länge des gesamten Datensatzes) — die Begrenzung oben deckt diesen Pfad bereits ab.

### Sortier- und Filter-Deklarationen

- `sortColumns`: `HxTableSortColumns` (`HxTableSortColumn[]`) — `{ key, text, defaultMethod?: 'asc' | 'desc' }`. `key` identifiziert die Spalte in den Sortierkriterien; `defaultMethod` speist die initiale Richtung.
- `filterColumns`: `HxTableFilterColumns` (`HxTableFilterColumn[]`) — `{ key, text, type: 'words' | 'select' | 'm-select' | 'range', options?, defaultMethod?, defaultValue? }`. `type` wählt den Popup-Editor und die Wertform: `words` — Freitext, bei dem Leerzeichen Alternativen trennen und Kommas sie mit und kombinieren, Standardwerte werden getrimmt und kleingeschrieben, Leer bedeutet kein Wert; `select` / `m-select` — aus `options` wählen (fehlende `options` stufen die Spalte auf `words` herab), einzelne oder mehrere Optionswerte; `range` — zwei Werte, die ein Intervall definieren (`between` = innerhalb, `not-between` = außerhalb); Grenzen werden getrimmt, Leer bedeutet kein Wert, und eine Bereichszeile mit beiden Grenzen leer wird verworfen, wenn das Filter-Popup bestätigt. `defaultMethod` ist standardmäßig `match` (`between` für `range`); `defaultValue` speist die initialen Kriterien.
- `fuzzyFilter`: `HxTableFuzzyFilterMode`, Standard `'none'` — Fuzzy-Filter-Auslösemodus (`'none'` / `'enter'` / `'enter+blur'` / `'change'`, siehe die Props-Zeile oben für die Semantik). Kann auch global über `configHxTable` gesetzt werden. Unabhängig vom Modus wird der committete Text mit der Wörter-Syntax (Leerzeichen = Alternativen, Kommas = und) zu `HxTableFuzzyCriteria` geparst und steuert die Kriterien-Pipeline wie jede andere Interaktion.

### Werkzeugleiste

Die Werkzeugleiste rendert über dem Inhalt, wenn mindestens eines von `sortColumns` / `filterColumns` (nicht-leere Arrays) oder `fuzzyFilter !== 'none'` deklariert ist; andernfalls wird gar keine Werkzeugleiste gerendert. Sie hat zwei Zeilen:

- **Kriterienzeile** — die Fuzzy-Eingabe (wenn aktiviert), die Sortier-Schaltfläche und die Filter-Schaltfläche.
- **Zeile der angewendeten Kriterien** — rendert, wenn Sortier- oder Filterkriterien aktiv sind: ein Badge pro angewendeter Sortierspalte (mit einem Auf-/Ab-Symbol) und pro angewendetem Filter (Methodenbeschriftung + Wert), plus eine Schaltfläche zum Leeren der Kriterien. Leeren entfernt die Sortier- und Filterkriterien, behält aber den Fuzzy-Text; der ausgegebene Kriterientyp hängt davon ab, was vorhanden war (`'clear-sort-and-filter'`, `'sort-change'` oder `'filter-change'`).

Das Sortier-Popup bearbeitet eine geordnete Spaltenliste: Auf-/Ab-Umschalter pro Spalte, Verschieben nach oben/unten und Leeren pro Zeile, ein Select zum Hinzufügen einer Spalte sowie Schaltflächen zum Bestätigen / Abbrechen / Leeren. Bestätigen wendet eine `'sort-change'` an und schließt das Popup nur, wenn der Handler auflöst — ein abgelehntes `onCriteriaChanged` lässt das Popup mit den vorbereiteten Bearbeitungen offen. Das Filter-Popup spiegelt dies: ein Select zum Hinzufügen einer Spalte, ein Methoden-Dropdown, eingeschränkt durch den Spaltentyp (`match` / `not-match` versus `between` / `not-between`), ein Werteditor pro Typ (Texteingabe, `HxSelect` / `HxMSelect` oder zwei Grenzwert-Eingaben für Bereiche), Bereichszeilen mit beiden leeren Grenzen werden bei Bestätigung verworfen, sowie Bestätigen / Abbrechen / Leeren mit demselben Schließen-bei-Auflösen-Verhalten.

### i18n-Schlüssel für Werkzeugleiste und Popups

| Prop | Standard | Zweck |
|------|---------|---------|
| `noSortColumnKey` | `'~HxCommon.TableNoSortColumn'` | Sortier-Popup, Select zum Hinzufügen einer Spalte, keine Spalten mehr übrig |
| `addToSortKey` | `'~HxCommon.TableAddToSort'` | Sortier-Popup, Beschriftung zum Hinzufügen einer Spalte |
| `noMoreSortColumnKey` | `'~HxCommon.TableNoMoreSortColumn'` | Sortier-Popup, Select, leere Optionen |
| `sortPopupConfirmKey` / `sortPopupCancelKey` / `sortPopupClearKey` | `Apply` / `Discard` / `Clear`-Schlüssel | Fußzeilen-Schaltflächen des Sortier-Popups |
| `filterMatchKey` / `filterNotMatchKey` | `'~HxCommon.TableFilterMatch'` / `TableFilterNotMatch` | Methodenbeschriftungen für Words/Select/MSelect |
| `filterBetweenKey` / `filterNotBetweenKey` | `'~HxCommon.TableFilterBetween'` / `TableFilterNotBetween` | Bereichsmethoden-Beschriftungen |
| `noFilterColumnKey` | `'~HxCommon.TableNoFilterColumn'` | Filter-Popup, Select zum Hinzufügen einer Spalte, keine Spalten mehr übrig |
| `filterMatchPlaceholderKey` | `'~HxCommon.TableFilterMatchPlaceholder'` | Platzhalter der Words-Werteingabe |
| `addToFilterKey` | `'~HxCommon.TableAddToFilter'` | Filter-Popup, Beschriftung zum Hinzufügen einer Spalte |
| `noMoreFilterColumnKey` | `'~HxCommon.TableNoMoreFilterColumn'` | Filter-Popup, Select, leere Optionen |
| `filterPopupConfirmKey` / `filterPopupCancelKey` / `filterPopupClearKey` | `Apply` / `Discard` / `Clear`-Schlüssel | Fußzeilen-Schaltflächen des Filter-Popups |
| `clearCriteriaKey` | `'~HxCommon.TableClearCriteria'` | Leeren-Schaltfläche in der Zeile der angewendeten Kriterien |

### Fußzeilenleiste

`footerLayout` platziert die Pagination-Leiste und die Aktions-Schaltflächen auf entgegengesetzten Seiten der Fußzeile: `'page-end'` (Standard) platziert Pagination am Ende und Schaltflächen am Anfang, `'page-start'` tauscht beides. Die Fußzeile rendert erst, nachdem das Tabellenlayout initialisiert ist, zusammen mit Kopfzeile und Rumpf; gibt es weder Pagination noch eine Fußzeilen-Schaltfläche, wird die Fußzeile ausgeblendet.

Die Pagination-Props werden an `HxPagination` weitergeleitet ([siehe HxPagination](/components/pagination)), außer `onPageNumberChange` / `onPageSizeChange` / `onPageChanged` — diese werden hier nicht akzeptiert und stattdessen über `onCriteriaChanged` geleitet. `keepPageNumberWhenSizeChange` (Standard `true`) steuert die automatische Anpassung der Seitennummer bei einer clientseitigen Änderung der Seitengröße — `true` behält die aktuelle Seite (auf die letzte Seite begrenzt, wenn sie außerhalb des Bereichs liegt), `false` kehrt immer zu Seite 1 zurück; die Anpassung gilt, solange `totalItems` noch der Länge des gesamten Datensatzes entspricht (siehe den Hinweis unter `renderPrepare`). Im clientseitigen Modus setzt sich die Zeilenindex-Spalte über Seiten hinweg fort; im serverseitigen Modus beginnt sie pro Seite neu bei `1`. Im clientseitigen Modus müssen `totalPages` / `totalItems` vor dem Rendern im Pagination-Modell vorhanden sein.

`buttons` aktiviert die eingebauten Aktionen; jede rendert nur, wenn sie aktiviert ist (und zwei oder mehr werden in einer Button-Leiste gruppiert):

| Feld | Typ | Beschreibung |
|-------|------|-------------|
| `addInlineRow` | `boolean \| () => object` | Fügt eine Zeile zum Modell hinzu — ein leeres Objekt oder das von der Factory zurückgegebene Objekt — und rendert sie an Ort und Stelle |
| `removeSelectedRows` | `boolean` | Entfernt die Zeilen in der Entfernungs-Warteschlange |
| `removeRenderedRows` | `boolean` | Entfernt die aktuell gerenderten Zeilen (die aktuelle Seite) |
| `removeAllRows` | `boolean` | Leert das Modell |
| `custom` | `ReactNode` | Zusätzlicher Inhalt, neben den eingebauten Schaltflächen gerendert |
| `addInlineRowKey` / `removeSelectedRowsKey` / `removeRenderedRowsKey` / `removeAllRowsKey` | `ReactNode` | i18n-Schlüssel oder Knoten für jede Schaltflächenbeschriftung; die globalen Standardwerte liegen in `HxTableDefaults` und `configHxTable` |

Die zum Entfernen ausgewählten Zeilen liegen in einer Entfernungs-Warteschlange auf Tabellenebene, die über `HxTableContext` bereitgestellt wird: `selectToRemoveQueue(rows, selected)`, `askSelectedOfRemoveQueue(callback)`, `askIfRowIsSelectedOfRemoveQueue(row, callback)` und `askRenderedRows(callback)`. `HxTableBodyRowContext` stellt `selectToRemoveQueue(selected)`, `isSelectedOfRemoveQueue(callback)`, `rowData()` und `remove()` für in einer Zeile gerenderten Inhalt bereit. Die Warteschlange wird bei jeder Abfrage auf den aktuellen Datensatz beschnitten; `acrossPagesRemoveQueue` entscheidet zusätzlich, ob auf anderen Seiten ausgewählte Zeilen darin bleiben oder nur die Zeilen der aktuellen Seite.

Steuerelemente für Zeilen- und Kopfzeilen-Auswahl werden als vordefinierte Komponenten bereitgestellt und sind für die direkte Verwendung in `columns` / `headers` gedacht:

- `HxTableRowSelectToRemoveQueue` — eine Checkbox für eine Zeilenzelle, die die Zugehörigkeit der Zeile zur Entfernungs-Warteschlange umschaltet; `HxTableRowSelectToCategory({name})` tut dasselbe für eine benannte Kategorie.
- `HxTableHeaderSelectToRemoveQueue` — eine Alle-auswählen-Checkbox für die Kopfzeile der Auswahlspalte, die die Zeilen der aktuellen Seite abdeckt; sie leitet ihren Zustand neu ab, wenn Zeilen ausgewählt, hinzugefügt, entfernt werden oder die Seite wechselt. `HxTableHeaderSelectToCategory({name})` spiegelt sie für eine Kategorie.

Die Auswahl lässt sich aus zwei Perspektiven steuern, und jede lauscht auf das Event der anderen:

- **Zeilen-Perspektive** — `selectToRemoveQueue(rows, selected)` / `selectToCategory(rows, name, selected)` ändern konkrete Zeilen, meist eine Zeile. Ein Steuerelement, das so handelt (die Zeilen-Checkbox), lauscht auf die gerenderten Events, `onSelectRenderedToRemoveQueue` / `onSelectRenderedToCategory`.
- **Perspektive der gerenderten Zeilen** — `selectRenderedToRemoveQueue(selected)` / `selectRenderedToCategory(name, selected)` ändern jede aktuell gerenderte Zeile. Ein Steuerelement, das so handelt (die Alle-auswählen-Checkbox in der Kopfzeile), lauscht auf die Zeilen-Events, `onSelectToRemoveQueue` / `onSelectToCategory`.

Eine Änderung kommt daher nie zu der Seite zurück, die sie initiiert hat: Bulk-Auswahl emittiert nicht die Zeilen-Events, und Einzelzeilen-Auswahl emittiert nicht die gerenderten Events.

Benannte Kategorien werden über `HxTableContext` bereitgestellt als `selectToCategory(rows, name, selected)`, `askIfRowIsSelectedOfCategory(row, name, callback)`, `askSelectedRowsOfCategory(name, callback)` und `clearRowsOfCategory(name?)`; `HxTableBodyRowContext` stellt dieselbe Menge auf die aktuelle Zeile beschränkt bereit.

## Zeilen-Hover

Hover über eine beliebige Rumpfzelle hebt die gesamte Datenzeile hervor, zu der sie gehört (eine Zeile behält ihren Hover-Hintergrund auch über vertikal zusammengeführte Zellen hinweg). Die Zeile unter dem Zeiger bleibt auch beim Wechsel zwischen ihren eigenen Zellen hervorgehoben.

Wenn verschachtelte Zellen oder Gruppenzellen existieren, teilt sich die Zeile in drei Hover-Zonen, die jeweils einzeln hervorgehoben werden können:

- **Standardzellen** (einschließlich der Zeilenindex-/Operator-Zelle) werden immer gemeinsam als eine Zeile hervorgehoben.
- **Gruppenzellen** werden immer unabhängig hervorgehoben: Hover über eine Gruppenzelle hebt nur die Gruppenzellen dieser Zeile hervor, nie die Standardzellen darüber oder die verschachtelte Zelle darunter.
- **Verschachtelte Zelle**: gesteuert durch die beiden Hover-Props.

  | `nestedRowIndependentHover` | `nestedRowHover` | Hover über die Standardzeile | Hover über die verschachtelte Zelle |
  |---|---|---|---|
  | `true` (Standard) | `true` | Nur Standardzellen | Verschachtelte Zelle + Operator-Zelle |
  | `true` (Standard) | `false` | Nur Standardzellen | Standardzellen (wie Hover über die Standardzeile) |
  | `false` | `true` | Standardzellen + verschachtelte Zelle | Standardzellen + verschachtelte Zelle (eine ganze Zone) |
  | `false` | `false` | Nur Standardzellen | Standardzellen (wie Hover über die Standardzeile) |

## Tabellen-Kontexte

Die Tabelle nimmt an der Hierarchie-Kontextkette teil (siehe [Hooks](/components/hooks)): `HxTableProvider`, `HxTableBodyProvider` sowie `HxTableBodyRowProvider` / `HxTableBodyCellProvider` pro Zeile / pro Zelle registrieren `HxTableContext`, `HxTableBodyContext`, `HxTableBodyRowContext` und `HxTableBodyCellContext`. Die Tabellenwurzel, der Rumpf-Startmarker und jede Rumpfzelle binden ihre DOM-Elemente, sodass DOM-seitige Suchvorgänge aus einer Zelle heraus die Zell- und Tabellenkontexte auflösen; die Zeilen- und Rumpfebenen sind nur über die React-Kette erreichbar (weder eine Zeile noch der Rumpf hat einen eigenen DOM-Knoten).

`HxTableBodyContext` besitzt den Aufklappzustand verschachtelter Zeilen, geschlüsselt nach dem `ERO.revoke`ten rohen Zeilenobjekt — proxied und rohe Zeilendaten derselben Zeile teilen sich einen Eintrag. `useHxTableBody` stellt `isNestedRowExpanded` / `setNestedRowExpansionState` / `clearNestedRowExpansionState` bereit; die Zeilen- und Zellkontexte stellen `hasNestedRow` / `isNestedRowExpanded` / `collapseNestedRow` / `expandNestedRow` für in einer Zelle gerenderten Inhalt bereit, um seine Zeile abzufragen und umzuschalten — die Auf-/Zuklapp-Operatoren in der Zeilenindex-Spalte delegieren an dieselben Methoden. `findClosestHxTableBodyRow` / `findClosestHxTableBodyCell` lösen die Kontexte aus einem `HxContext` auf.

## Zusätzliches Verhalten

- `fixedStartColumns` zählt die Zeilenindex-Spalte als Grid-Spalte 1.
- `renderAsForm` deaktiviert den Zeilen-Hover.
- `pagination` leitet alle `HxPaginationProps` weiter außer den drei Change-Callbacks: `$model` (standardmäßig das Tabellenmodell), `$field`, `read`, `write`, `allowedPageSizes` (Standard `[20]`), `showPageSize`, `loading` und die i18n-Schlüssel.
- `configHxTable` akzeptiert außerdem `headerCellIndent` / `bodyCellIndent` (Standard `'sm'`).
- Das Barrel exportiert `HxTable`, `HxTableType`, `configHxTable`, `HxTableSettings`, jeden Typ in `table/types.ts` und die Kontextkette — `HxTableProvider` / `useHxTable`, `HxTableBodyProvider` / `useHxTableBody`, `HxTableBodyRowProvider` / `useHxTableBodyRow`, `HxTableBodyCellProvider` / `useHxTableBodyCell` sowie die Kontext- und Kriterientypen, die sie definieren. `HxTableBody`, `HxTableToolbar`, `HxTableFooter` und die anderen internen Komponenten werden nicht exportiert.

## Native DOM-Events

Alle Standard-`<div>`-Events werden über `HxHtmlElementProps` weitergeleitet.

## Globale Konfiguration

```ts
import { configHxTable } from '@hxbl/components';
configHxTable({ rowIndex: true, rowIndexMinWidth: 48, nestedRowOperatorWidth: 32, borderRadius: 'sm', footerLayout: 'page-end' });
```

## Spaltenbreiten

Jede Spalte deklariert eine `width` und die Tabelle deklariert keine: Die Tabelle ist genau die Summe der Spaltenbreiten (48 + 90 + 140 + 160 + 80 = 518) und dehnt sich nicht auf den Container aus.

## Feste Tabellenbreite

Dieselben Spalten, aber die Tabelle selbst deklariert `width: 700px`. Die deklarierten Breiten werden zu Mindestbreiten: Die verbleibenden 180px werden gleichmäßig auf die vier Datenspalten verteilt (je +45), während die Zeilenindex-Spalte bei 48 gedeckelt bleibt.

## Mehrzeilige Kopfzeilen

Kopfzeilen werden über `rows` / `cols` zusammengeführt; Zellen in späteren Kopfzeilen deklarieren ihre Start-`row`. Das Grid führt sie zu gruppierten Spaltentiteln zusammen.

## Verschachtelte Zeilen

Das Anhängen einer `{nested: true}`-Zelle macht jede Datenzeile zu einer aufklappbaren Zeile. Bei aktivem `rowIndex` teilt sich der +/−-Operator die Zeilenindex-Spalte.

## Gruppenzeilen

Eine `columns`-Funktion kann Gruppenzellen unter bestimmten Zeilen anhängen: Standardzellen folgen dem Spaltenraster, `fullLine`-Zellen nehmen die gesamte Breite ein.

## Pagination

`pagination` verdrahtet eine Fußzeilen-Blätterung in die Tabelle. Das Aufteilen findet im Tabellenrumpf statt; `renderPrepare` gibt die vollständigen (gefilterten) Zeilen zurück und korrigiert die Summen direkt im Criteria-Objekt.

## Eingebaute Fußzeilen-Schaltflächen

`buttons` aktiviert die vordefinierten Fußzeilen-Aktionen — sie werden als Button-Leiste gerendert und wirken direkt auf das gebundene Modell: `addInlineRow` (hängt eine Zeile an, optional aus einer Factory), `removeSelectedRows` (die von den Zeilen-Checkboxen gefüllte Entfernungs-Warteschlange), `removeRenderedRows` (die aktuelle Seite) und `removeAllRows`. `custom` platziert zusätzlichen Inhalt daneben.

## Horizontales Scrollen

Mit fixierten führenden Spalten scrollt das Grid horizontal, während die ersten Spalten angeheftet bleiben. Eine `fullLine`-Gruppenzelle nimmt die Breite des Scrollbereichs ein und bleibt am Inline-Start-Rand fixiert, sodass die Beschriftung sichtbar bleibt, während der Inhalt darunter durchscrollt.

#### Demo: add-remove

```tsx
import {ERO} from '@hxbl/data';
import {
	HxButton,
	HxLabel,
	HxTable,
	HxTableHeaderSelectToRemoveQueue,
	HxTableRowSelectToRemoveQueue
} from '@hxbl/components';

let sequence = 3;

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToRemoveQueue/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToRemoveQueue/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
		buttons={{
			addInlineRow: () => {
				const current = sequence++;
				return {id: `A${String(current).padStart(3, '0')}`, name: `Employee ${current}`, department: 'Engineering'};
			},
			removeSelectedRows: true,
			removeRenderedRows: true,
			removeAllRows: true,
			custom: <HxButton text="Export" variant="ghost"/>
		}}
	/>
);
```


#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 90},
			{title: 'Name', width: 140},
			{title: 'Department', width: 160},
			{title: 'Score', width: 80}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', width: 64},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: fixed-columns

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', location: 'Shanghai', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', location: 'Beijing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', location: 'Shenzhen', score: 85}
	]
});

export default () => (
	<div style={{width: 520}}>
		<HxTable
			$model={model}
			$field="employees"
			rowIndex
			fixedStartColumns={2}
			fixedEndColumns={1}
			headers={[
				{title: 'ID', width: 120},
				{title: 'Name', width: 160},
				{title: 'Department', width: 200},
				{title: 'Location', width: 180},
				{title: 'Score', width: 90}
			]}
			columns={[
				{content: <HxLabel $field="id"/>},
				{content: <HxLabel $field="name"/>},
				{content: <HxLabel $field="department"/>},
				{content: <HxLabel $field="location"/>},
				{content: <HxLabel $field="score"/>}
			]}
		/>
	</div>
);
```


#### Demo: fixed-table-width

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		style={{width: 700}}
		headers={[
			{title: 'ID', width: 90},
			{title: 'Name', width: 140},
			{title: 'Department', width: 160},
			{title: 'Score', width: 80}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: grid-lines

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85},
		{id: 'A004', name: 'David', department: 'Engineering', score: 64}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		style={{width: 640}}
		columnGridLines
		rowGridLines
		stripeRow={false}
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'},
			{title: 'Score', width: 90}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: groups

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';
import type {HxTableRtColumnCells} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', score: 95, detail: 'Lead · On-site'},
		{id: 'A002', name: 'Bob', score: 76, detail: 'Contractor · Remote'},
		{id: 'A003', name: 'Carol', score: 85, detail: 'Full-time · Hybrid'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Score', width: 100}
		]}
		columns={(_model, _rows, row) => {
			const std = [
				{content: <HxLabel $field="id"/>},
				{content: <HxLabel $field="name"/>},
				{content: <HxLabel $field="score"/>},
				{nested: true, content: <HxLabel $field="detail"/>}
			];
			const score = (row as {score?: number}).score ?? 0;
			if (score < 80) {
				return [...std, [{fullLine: true, content: `Low score (${score}) — attention required`}]] as unknown as HxTableRtColumnCells;
			}
			if (score >= 90) {
				return [...std, [{fullLine: true, content: `Excellent score (${score})`}]] as unknown as HxTableRtColumnCells;
			}
			return std as unknown as HxTableRtColumnCells;
		}}
	/>
);
```


#### Demo: horizontal-scroll

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';
import type {HxTableRtColumnCells} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 95, detail: 'Lead · On-site'},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 76, detail: 'Contractor · Remote'},
		{id: 'A003', name: 'Carol', department: 'Finance', score: 85, detail: 'Full-time · Hybrid'}
	]
});

export default () => (
	<div style={{width: 520}}>
		<HxTable
			$model={model}
			$field="employees"
			rowIndex
			fixedStartColumns={2}
			headers={[
				{title: 'ID', width: 180},
				{title: 'Name', width: 260},
				{title: 'Department', width: 260},
				{title: 'Score', width: 140}
			]}
			columns={(_model, _rows, row) => {
				const std = [
					{content: <HxLabel $field="id"/>},
					{content: <HxLabel $field="name"/>},
					{content: <HxLabel $field="department"/>},
					{content: <HxLabel $field="score"/>},
					{nested: true, content: <HxLabel $field="detail"/>}
				];
				const score = (row as {score?: number}).score ?? 0;
				if (score < 80) {
					return [...std, [{fullLine: true, content: `Low score (${score}) — attention required`}]] as unknown as HxTableRtColumnCells;
				}
				return std as unknown as HxTableRtColumnCells;
			}}
		/>
	</div>
);
```


#### Demo: multiheader

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', age: 32, department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', age: 41, department: 'Marketing', score: 78}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', rows: 2, width: 64},
			{title: 'Person', cols: 3},
			{title: 'Score', rows: 2, width: 100},
			{title: 'Name', row: 2},
			{title: 'Age', row: 2},
			{title: 'Department', row: 2}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="age"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
	/>
);
```


#### Demo: nested

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', detail: 'Joined 2019 · Team lead · On-site'},
		{id: 'A002', name: 'Bob', department: 'Marketing', detail: 'Joined 2021 · Remote · Part-time'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 64},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{nested: true, content: <HxLabel $field="detail"/>}
		]}
	/>
);
```


#### Demo: pagination

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

const employees = Array.from({length: 23}, (_, index) => ({
	id: `A${String(index + 1).padStart(3, '0')}`,
	name: `Employee ${index + 1}`,
	department: index % 2 === 0 ? 'Engineering' : 'Marketing'
}));

const model = ERO.reactive({
	employees,
	pagination: {pageNumber: 1, pageSize: 5, totalPages: 5, totalItems: employees.length}
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
		rowIndex
		pagination={{$model: model, $field: 'pagination', allowedPageSizes: [5, 10]}}
		onCriteriaChanged={async () => void 0}
	/>
);
```


#### Demo: select-category

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable, HxTableHeaderSelectToCategory, HxTableRowSelectToCategory} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'},
		{id: 'A003', name: 'Carol', department: 'Finance'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToCategory name="approve"/>, width: 40},
			{title: <HxTableHeaderSelectToCategory name="archive"/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToCategory name="approve"/>},
			{content: <HxTableRowSelectToCategory name="archive"/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: select-remove

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable, HxTableHeaderSelectToRemoveQueue, HxTableRowSelectToRemoveQueue} from '@hxbl/components';

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering'},
		{id: 'A002', name: 'Bob', department: 'Marketing'},
		{id: 'A003', name: 'Carol', department: 'Finance'}
	]
});

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: <HxTableHeaderSelectToRemoveQueue/>, width: 40},
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'}
		]}
		columns={[
			{content: <HxTableRowSelectToRemoveQueue/>},
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>}
		]}
	/>
);
```


#### Demo: sort-filter

```tsx
import {ERO} from '@hxbl/data';
import {HxLabel, HxTable} from '@hxbl/components';

interface Person {
	id: string;
	name: string;
	department: string;
	score: number;
}

const model = ERO.reactive({
	employees: [
		{id: 'A001', name: 'Alice', department: 'Engineering', score: 92},
		{id: 'A002', name: 'Bob', department: 'Marketing', score: 78},
		{id: 'A003', name: 'Carol', department: 'Engineering', score: 85},
		{id: 'A004', name: 'David', department: 'Finance', score: 64},
		{id: 'A005', name: 'Eve', department: 'Marketing', score: 96}
	]
});

const cellText = (row: Person, key: string) => String((row as unknown as Record<string, unknown>)[key] ?? '').toLowerCase();
const matchesFuzzy = (row: Person, fuzzy: unknown) => {
	const contains = (term: unknown) => cellText(row, 'name').includes(String(term).toLowerCase())
		|| cellText(row, 'department').includes(String(term).toLowerCase())
		|| cellText(row, 'id').includes(String(term).toLowerCase());
	const groups = Array.isArray(fuzzy) ? fuzzy : [fuzzy];
	return groups.some(group => Array.isArray(group) ? group.every(contains) : contains(group));
};
const matchesFilter = (row: Person, filter: {key: string; method?: string; value?: unknown}) => {
	const method = filter.method ?? 'match';
	const value = filter.value;
	if (method === 'between' || method === 'not-between') {
		const [low, high] = (Array.isArray(value) ? value : []) as Array<string | undefined>;
		const number = Number((row as unknown as Record<string, unknown>)[filter.key]);
		const inRange = (low == null || low === '' || number >= Number(low)) && (high == null || high === '' || number <= Number(high));
		return method === 'between' ? inRange : !inRange;
	}
	const terms = (Array.isArray(value) ? value.flat() : [value]).filter(term => term != null && String(term).trim() !== '');
	if (terms.length === 0) {
		return true;
	}
	const hit = terms.some(term => cellText(row, filter.key).includes(String(term).toLowerCase()));
	return method === 'match' ? hit : !hit;
};

export default () => (
	<HxTable
		$model={model}
		$field="employees"
		rowIndex
		headers={[
			{title: 'ID', width: 80},
			{title: 'Name'},
			{title: 'Department'},
			{title: 'Score', width: 90}
		]}
		columns={[
			{content: <HxLabel $field="id"/>},
			{content: <HxLabel $field="name"/>},
			{content: <HxLabel $field="department"/>},
			{content: <HxLabel $field="score"/>}
		]}
		sortColumns={[
			{key: 'name', text: 'Name'},
			{key: 'score', text: 'Score', defaultMethod: 'desc'}
		]}
		filterColumns={[
			{
				key: 'department', text: 'Department', type: 'select',
				options: [
					{value: 'Engineering', label: 'Engineering'},
					{value: 'Marketing', label: 'Marketing'},
					{value: 'Finance', label: 'Finance'}
				]
			},
			{key: 'score', text: 'Score', type: 'range'}
		]}
		fuzzyFilter="enter+blur"
		onCriteriaChanged={async () => void 0}
		renderPrepare={(tableModel, criteria) => {
			let rows = [...tableModel.employees] as unknown as Array<Person>;
			const sort = criteria.sort?.[0];
			if (sort != null) {
				const direction = sort.method === 'desc' ? -1 : 1;
				rows.sort((left, right) => {
					const a = (left as unknown as Record<string, unknown>)[sort.key];
					const b = (right as unknown as Record<string, unknown>)[sort.key];
					if (typeof a === 'number' && typeof b === 'number') {
						return (a - b) * direction;
					}
					return String(a).localeCompare(String(b)) * direction;
				});
			}
			if (criteria.fuzzy != null) {
				rows = rows.filter(row => matchesFuzzy(row, criteria.fuzzy));
			}
			for (const filter of criteria.filter ?? []) {
				rows = rows.filter(row => matchesFilter(row, filter));
			}
			// the preparer's row type is generic; the demo rows are structurally compatible
			return rows as never[];
		}}
	/>
);
```

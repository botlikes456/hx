# Table

## Basisgebruik

Gegevenstabel met ondersteuning voor koppen over meerdere rijen, samenvoegen van cellen, geneste rijen, groeprijen en een optionele rij-indexkolom. Rendert `<div>` met een CSS-gridlayout.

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

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `headers` | `HxTableHeaderCells` | — | Kopcellen; moeten een volledige matrix vormen (zie hieronder) |
| `columns` | `HxTableColumnCells \| HxTableColumnCellsFunc` | — | Kolomcellen, of een functie die ze per gegevensrij teruggeeft |
| `fixedStartColumns` | `number` | — | Aantal voorloopkolommen dat vastgezet (sticky) blijft aan de inline-start-rand bij horizontaal scrollen; `0` wordt als uit behandeld |
| `fixedEndColumns` | `number` | — | Aantal achterloopkolommen dat vastgezet (sticky) blijft aan de inline-end-rand bij horizontaal scrollen; `0` wordt als uit behandeld |
| `rowIndex` | `boolean` | `false` | Een rij-indexkolom tonen |
| `rowIndexMinWidth` | `number` | `40` | Minimale breedte in px van de rij-indexkolom |
| `rowIndexMaxWidth` | `number` | `48` | Maximale breedte in px van de rij-indexkolom; genegeerd wanneer kleiner dan `rowIndexMinWidth` |
| `border` | `boolean` | `true` | Rand tonen |
| `borderRadius` | `HxBorderRadius` | `'md'` | Hoekradius |
| `columnGridLines` | `boolean` | `false` | Kolomrasterlijnen tussen kolommen tonen |
| `rowGridLines` | `boolean` | `false` | Rijrasterlijnen tussen gegevensrijen tonen (zie [Rasterlijnen](#grid-lines)) |
| `stripeRow` | `boolean` | `true` | Afwisselende rijachtergrond tonen |
| `scrollHeight` | `number` | — | Maximale hoogte van kop en body in px; er verschijnt een verticale scrollbalk wanneer de inhoud deze overschrijdt, en de kop blijft bovenaan sticky tijdens scrollen |
| `renderAsForm` | `boolean` | `false` | Accepteer een object als één rij om formulierweergave te simuleren; vaak gebruikt met `ignoreHeaders`. Een object wordt als één rij gerenderd, een array zoals standaardrijen met rij-hover uitgeschakeld, en null/undefined wordt als een array behandeld (de no-data-rij wordt getoond wanneer deze leeg is) |
| `nestedRow` | `boolean` | `false` | Of de tabel geneste cellen mag bevatten; moet op `true` worden gezet wanneer een `columns`-functie cellen teruggeeft die een geneste cel bevatten (statische `columns`-arrays worden automatisch gedetecteerd) |
| `nestedRowOperatorWidth` | `number` | `32` | Breedte in px van de kolom met de uitklap-/samenvouwbediening wanneer deze niet de rij-indexkolom deelt |
| `nestedRowHover` | `boolean` | `false` | Of de geneste rij een eigen hovermarkering krijgt. Wanneer `true` (met `nestedRowIndependentHover`): hover over de geneste cel markeert deze samen met de bedieningscel; wanneer `true` (zonder onafhankelijkheid): voegt de geneste cel zich bij de standaard rijmarkering; wanneer `false`: hover over de geneste cel markeert in plaats daarvan de standaardcellen |
| `nestedRowIndependentHover` | `boolean` | `true` | Of de hover van de geneste rij onafhankelijk van de standaardcellen werkt (beide richtingen); groepcellen hoveren altijd onafhankelijk |
| `ignoreHeaders` | `boolean` | `false` | Kopweergave overslaan (de eerste rasterrij is een bodyrij) |
| `noDataKey` | `ReactNode` | `'~HxCommon.TableNoData'` | Tekst of i18n-sleutel voor de no-data-rij |
| `pagination` | `HxTablePaginationProps<PT>` | — | Een footerpageringsbalk renderen ([zie hieronder](#pagination-sort-and-filter)) |
| `buttons` | `HxTableButtonsProps` | — | Actieknoppen in de footer en aangepaste inhoud ([zie hieronder](#footer-bar)) |
| `footerLayout` | `HxTableFooterLayout` | `'page-end'` | Footerlayout: `'page-end'` plaatst paginering aan het einde en knoppen aan het begin, `'page-start'` draait ze om |
| `acrossPagesRemoveQueue` | `boolean` | `true` | Of de verwijderwachtrij rijen behoudt die op andere pagina's zijn geselecteerd; `false` houdt alleen de rijen van de huidige pagina in de wachtrij |
| `sortColumns` | `HxTableSortColumns` | — | Sorteerbare kolommen en hun initiële richtingen ([zie hieronder](#pagination-sort-and-filter)) |
| `filterColumns` | `HxTableFilterColumns` | — | Filterkolommen en hun initiële waarden ([zie hieronder](#pagination-sort-and-filter)) |
| `fuzzyFilter` | `HxTableFuzzyFilterMode` | `'none'` | Triggeringsmodus voor fuzzyfilter: `'none'` / `'enter'` / `'enter+blur'` / `'change'` ([zie hieronder](#pagination-sort-and-filter)) |
| `fuzzyPlaceholderKey` | `ReactNode` | `'~HxCommon.TableFuzzyPlaceholder'` | Tekst of i18n-sleutel voor de placeholder van de fuzzy-invoer ([zie hieronder](#pagination-sort-and-filter)) |
| `sortPopupZIndex` | `number` | — | z-index van de sorteer-popup |
| `sortPopupGapToEdge` | `number` | — | Minimale ruimte tussen de sorteer-popup en de rand van de viewport |
| `filterPopupZIndex` | `number` | — | z-index van de filter-popup |
| `filterPopupGapToEdge` | `number` | — | Minimale ruimte tussen de filter-popup en de rand van de viewport |
| `onCriteriaChanged` | `HxTableOnCriteriaChanged<T>` | — | Wijzigingshandler voor paginerings-/sorteer-/filtercriteria — de haak voor ophalen, optioneel — resolven accepteert de wijziging, weigeren draait deze terug ([zie hieronder](#pagination-sort-and-filter)) |
| `renderPrepare` | `HxTableDataRenderPreparer<T>` | — | Leid de te renderen rijen af uit het model en de huidige criteria ([zie hieronder](#pagination-sort-and-filter)) |
| `$model` | `HxObject<T>` | — | **Vereist.** Reactief model (automatisch doorgegeven aan kinderen) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | **Vereist.** Pad naar een modelfeld |

## HxTableHeaderCell

| Veld | Type | Beschrijving |
|-------|------|-------------|
| `title` | `ReactNode` | Koptekst |
| `width` | `string \| number` | Breedte van de kolomtrack. Een getal levert `minmax(<n>px, auto)` op (een minimum, zodat de kolom kan groeien); een string met een CSS-functieaanroep (`minmax()`, `fit-content()`, `calc()`, …), eindigend op `fr`, of met `auto` erin wordt ongewijzigd als track gebruikt; andere strings worden het minimum van een `minmax(<width>, auto)`-track |
| `indent` | `HxPadding` | Inline-padding voor de cel |
| `row` | `number` | Rijnummer (1-gebaseerd); vereist voor cellen die niet in de eerste rij staan |
| `col` | `number` | Kolomnummer (1-gebaseerd); standaard de declaratievolgorde |
| `rows` | `number` | Aantal rijen dat de cel overspant; alleen vereist wanneer >= 2 |
| `cols` | `number` | Aantal kolommen dat de cel overspant; alleen vereist wanneer >= 2 |

Er zijn geen `tipTitle` / `tipContent`-velden; voeg indien nodig een tooltip in de `title`-node in. `minWidth` en `maxWidth` zijn gedeclareerd in het type maar worden **niet toegepast** door de layout — alleen `width` beheert de maatvoering.

De kop moet een matrix vormen. Lege plekken worden automatisch opgevuld met lege hulpcellen; overlappende cellen worden genegeerd met een fout in de console.

## HxTableColumnCell

Elk item van `columns` (of teruggegeven door de `columns`-functie) beschrijft één bodycel per gegevensrij: `content` (gerenderd met het rijmodel ertussen), `indent` voor inline-padding, en dezelfde samenvoegvelden als de kopcel: `row`, `col`, `rows`, `cols`. Het aantal kolommen moet overeenkomen met `headerColumnCount`; samengevoegde cellen moeten binnen de kopmatrix blijven.

## Geneste rijen en groeprijen

Wanneer `columns` een functie is, kunnen de teruggegeven cellen extra rijen onder een specifieke gegevensrij toevoegen. Dit is onzichtbaar voor een statische `columns`-array — groepcellen gelden meestal maar voor sommige rijen, niet voor allemaal.

### Geneste cel

Een element met `nested: true` (type `HxTableNestedCell`) achteraan de teruggegeven array toevoegen, voegt onder elke gegevensrij een uitklapbare geneste rij toe. De geneste cel overspant alle kolommen behalve de eerste (de cel met de uitklap-/samenvouwbediening):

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

- De uitklap-/samenvouwbediening (+/−) deelt de rij-indexkolom wanneer `rowIndex` aan staat; anders wordt een bedieningskolom van `nestedRowOperatorWidth` px als eerste kolom ingevoegd.
- Wanneer de bediening de rij-indexkolom deelt, wisselt hoveren erover het rijnummer voor het bedieningspictogram; anders wordt het rijnummer getoond.
- De geneste rij klapt samen tot nul hoogte; uitklappen laat de rij groeien. Wanneer een tabel met geneste cellen geen `rowIndex`-kolom heeft, moet `nestedRow` op `true` worden gezet (met `rowIndex` aan, of met een statische `columns`-array, wordt het automatisch gedetecteerd).

### Groepcellen

Een extra array achteraan de teruggegeven cellen toevoegen, voegt een groeprij onder de standaardrij toe. De array bevat standaardgroepcellen (gewone `HxTableColumnCell`s, die het tabelkolomraster volgen, inclusief de rij-index-/bedieningskolom) en optioneel groepcellen over de volledige breedte:

- **Standaardgroepcel** — een gewone `HxTableColumnCell`; wordt net als een gewone rij op het kolomraster geplaatst, ondersteunt samenvoegen met `cols` / `rows` en `content`.
- **Groepcel over de volledige breedte** — gedeclareerd met `fullLine: true` (type `HxTableGroupFullLineCell`); neemt automatisch alle kolommen, negeert `col` / `cols` en blijft altijd vastgezet aan de inline-start-rand (de breedte wordt gezet op de volledige tabelbreedte zodat deze intact blijft bij horizontaal scrollen).
- Wanneer een groepcel meerdere rijen overspant (`rows >= 2` of meerdere gestapelde cellen over de volledige breedte), moeten cellen die in een andere rij dan de eerste beginnen `row` instellen (1-gebaseerd, **opnieuw beginnend bij 1 binnen de groepcellen**, ongeacht hoeveel rijen de standaardcellen innemen).
- Standaardcellen en cellen over de volledige breedte kunnen worden gemengd: standaardcellen vormen de eerste groepregel, elke cel over de volledige breedte neemt daarna een hele volgende regel in.
- Groepcellen worden na de geneste cel toegevoegd (wanneer beide bestaan), en een groeprij geldt alleen voor de gegevensrij die deze heeft geproduceerd.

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

## Verticaal scrollen

Het instellen van `scrollHeight` begrenst de hoogte van de tabelinhoud (kop en body) in px; wanneer de inhoud deze overschrijdt, verschijnt een verticale scrollbalk. De kop blijft zichtbaar tijdens scrollen: kopcellen blijven vastgezet aan de bovenkant van de scrollcontainer (de cellen van elke koprij behouden hun eigen sticky-offset, zodat koppen over meerdere rijen worden ondersteund). Kolommen kunnen ook horizontaal overlopen wanneer hun totale breedte de tabelbreedte overschrijdt; de kop scrolt horizontaal mee. Wanneer `rowIndex` aan staat, blijft de rij-indexkolom vastgezet aan de inline-start-rand tijdens horizontaal scrollen (de kopcel overlapt de andere sticky-top-kopcellen, die boven normale bodycellen stapelen). `fixedStartColumns` / `fixedEndColumns` houden op dezelfde manier de eerste/laatste N kolommen vastgezet aan de inline-start- / inline-end-randen (per rasterkolom gemeten, zodat ze werken met koppen over meerdere rijen en samengevoegde cellen); de grens van de laatste vaste kolom wordt getekend met de sterkere randkleur `--hx-border-color-fix` om zich te onderscheiden van normale rasterlijnen. De no-data-rij overspant alle kolommen en blijft ook vastgezet aan de inline-start-rand, zodat het hovergebied intact blijft tijdens scrollen.

### Vaste kolommen

`fixedStartColumns` en `fixedEndColumns` tellen rasterkolommen, inclusief de rij-indexkolom. Het voorbeeld zet de rij-index- en ID-kolommen aan het begin vast en Score aan het einde; scroll de tabel zijwaarts om te zien dat ze op hun plaats blijven.

## Rasterlijnen

`columnGridLines` en `rowGridLines` tekenen haarlijnranden op de interne randen van het raster:

- **Kolomrasterlijnen** lopen tussen kolommen; de buitenrand van de laatste kolom krijgt geen lijn.
- **Rijrasterlijnen** (`rowGridLines`) lopen tussen gegevensrijen. Er wordt geen lijn getekend aan de onderrand van de laatste gegevensrij — die grens is al de eigen onderrand van de tabel, en een rijrasterlijn daar zou die verdubbelen.
- Een cel die niet het blokeinde van zijn rijsjabloon bereikt (een verticaal samengevoegde cel overspant meer rasterrijen dan zijn buren) rendert altijd zijn eigen onderrand. Dit is de eigen grens van de cel, geen rasterlijn, dus geen enkele instelling schakelt deze uit; deze blijft zichtbaar, ook in de laatste gegevensrij, omdat de onderkant de binnenkant van een verticale span is, niet de onderrand van de tabel.

## Paginering, sorteren en filteren

Paginering, sorteren en filteren vormen één **criteriapijplijn**: de props declareren ze en twee functies sturen ze aan.

- `pagination` / `sortColumns` / `filterColumns` — declareren de footerbalk, de sorteerbare kolommen en de filterkolommen, samen met hun initiële criteria (pageringswaarden gelezen uit het pageringsmodel, sorteerrichtingen uit de `defaultMethod` van elke kolom, filterwaarden uit de `defaultValue` van elke kolom).
- `fuzzyFilter` — triggeringsmodus voor fuzzyfilter: `'none'` rendert geen fuzzy-invoer; `'enter'` bevestigt alleen op Enter; `'enter+blur'` bevestigt ook bij blur wanneer de tekst is gewijzigd (zodat de zichtbare tekst na het verlaten van het veld altijd overeenkomt met de toegepaste criteria); `'change'` bevestigt gedebounced tijdens typen (vriendelijk voor client-side, verspillerig voor server-side). Enter-aanslagen zijn IME-veilig (de Enter die een samenstelling bevestigt, bevestigt niet) en gedebounced, zodat snelle aanslagen samenvallen in één wijziging. De `'change'`- en Enter-debounces lopen op 200 ms; de `'enter+blur'`-blurbevestiging vuurt onmiddellijk, en alleen wanneer de tekst verschilt van de laatst bevestigde waarde.
- `fuzzyPlaceholderKey` — tekst of i18n-sleutel getoond in de fuzzy-invoer; ook instelbaar via `configHxTable`. De standaard (`~HxCommon.TableFuzzyPlaceholder`) eindigt op "enter to search" — wanneer de `fuzzyFilter`-modus niet op Enter bevestigt (`'change'`), pas de formulering aan via `configHxTable` of deze prop; één globale formulering verdient de voorkeur boven overschrijvingen per tabel.
- `onCriteriaChanged` — de wijzigingshandler, afgevuurd bij elke criteriumwijziging. Optioneel: de pageringsbalk rendert op basis van de `pagination`-declaratie en de werkbalk op basis van de declaraties `sortColumns` / `filterColumns` / `fuzzyFilter`, ongeacht deze handler. Zonder deze wordt niets opgehaald — criteriumwijzigingen blijven lokaal (client-side slicen en `renderPrepare`); geef hem mee voor server-side tabellen.
- `renderPrepare` — leidt de te renderen rijen af uit het model en de huidige criteria.

`pagination` / `sortColumns` / `filterColumns` / `fuzzyFilter` geven de pijplijn vorm bij de eerste render; wijzigen in een latere render wordt ondersteund. De tabel verzoent de toegepaste criteria: items waarvan de definities blijven bestaan worden behouden, items waarvan de definities weg zijn (of waarvan het filtertype is veranderd) worden verwijderd, fuzzy/paginering worden verworpen wanneer hun declaraties verdwijnen, en paginering wordt geïnitialiseerd wanneer deze verschijnt. Wanneer de toegepaste criteria daadwerkelijk zijn gewijzigd, vuurt een `'props-change'`-criteriumwijziging via `onCriteriaChanged` en tekenen de werkbalk en body opnieuw. Houd de declaraties toch wanneer mogelijk statisch — elke wijziging kost een datafetch wanneer een handler is meegegeven, en inline opnieuw gemaakte objecten activeren de (goedkope) verzoening bij elke host-render.

### De criteriapijplijn

Elke wijziging (paginagrootte, paginanummer, sortering, filter, fuzzy, of een wijziging in declaratieprops) produceert een criteriummomentopname `HxTableDataCriteria` — het gewijzigde deel plus alles wat tot dan toe is opgebouwd:

```tsx
interface HxTableDataCriteria {
    type: 'props-change' | 'page-size-change' | 'page-number-change' | 'sort-change' | 'filter-change' | 'clear-sort-and-filter' | 'fuzzy-change';
    pagination?: HxPaginationData;   // { pageNumber, pageSize, totalPages, totalItems }
    sort?: HxTableSortCriteria;      // [{ key, method: 'asc' | 'desc' }]
    filter?: HxTableFilterCriteria;  // [{ key, method?, value? }]
    fuzzy?: HxTableFuzzyCriteria;    // parsed words: and/or arrays, see below
}
```

De momentopname wordt doorgegeven aan `onCriteriaChanged($model, data, context)`:

- **De momentopname is muteerbaar** — aanpassingen in de handler (bijv. `totalPages` herberekenen na een fetch) blijven behouden in de toegepaste criteria.
- **Resolven** om te accepteren: de criteria worden bijgewerkt en de tabelbody rendert opnieuw met de nieuwe criteria.
- **Weigeren** om af te breken: de interactie wordt teruggedraaid en de vorige criteria blijven behouden.

Bij het renderen voert de body `renderPrepare($model, data, context)` uit met de huidige criteria en slicet vervolgens de teruggegeven rijen volgens de waarden van het pageringsmodel — een paginanummer buiten het bereik valt terug op de laatste pagina (25 items, pagina 5, grootte 10 → de laatste 5 items).

Het wijzigen van de pagina — via paginanummer of paginagrootte — herstelt ook de scrollpositie van de inhoud naar boven en naar inline-start. Filter-, sorteer- en fuzzywijzigingen behouden de huidige positie: hun resultatensets veranderen meestal ter plaatse, en de browser begrenst de positie alleen wanneer de nieuwe inhoud niet zo ver meer reikt.

### onCriteriaChanged

De wijzigingshandler, afgevuurd bij **elke** criteriumwijziging — paginagrootte, paginanummer, sortering, filter, fuzzy en wijzigingen in declaratieprops (`type: 'props-change'`). Resolven accepteert de wijziging; weigeren breekt af en draait deze terug (een mislukte fetch behoudt de vorige pagina). De momentopname is muteerbaar, en na de volgende bodyrender vergelijkt de tabel de criteriumpagineringswaarden met het pageringsmodel en schrijft verschillen stil terug — dus correcties die je op `data.pagination` maakt (totalen, gecorrigeerd paginanummer) belanden zonder extra werk op de footerbalk.

Hoe je het schrijft hangt af van waar de gegevens leven:

- **Server-side** (het model bevat één pagina): haal de nieuwe rijen op in het model en corrigeer daarna de totalen op de momentopname — en het paginanummer wanneer de gevraagde pagina deze overschrijdt.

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

- **Client-side** (het model bevat alles): meestal gewoon resolven — sorteer-, filter-, fuzzy- en paginanummerwijzigingen veranderen de dataset nooit, en wijzigingen van paginagrootte worden automatisch rechtgezet zolang `totalItems` nog gelijk is aan de lengte van de hele dataset (zie de opmerking onder `renderPrepare`). Het echte werk zit in `renderPrepare` (hieronder).
- **Hybride** (rijen opgehaald van de server, fuzzy/filter/sorteer lokaal toegepast op de huidige pagina): resolven en `renderPrepare` het lokale werk laten doen.

Opmerkingen: omdat het model maar één pagina bevat, klemt server-side slicen `pageNumber` op `1`, zodat de rij-indexkolom op elke pagina opnieuw bij `1` begint — alleen de client-side modus zet deze door over pagina's. Een handler die de totalen nooit corrigeert, laat de pageringsbalk op zijn vorige waarden staan.

### Gelijktijdigheid

Er is tegelijkertijd altijd maar één criteriumwijzigingsverzoek bezig. De criteriummomentopname wordt bij de start van de wijziging uit de toegepaste criteria gelezen en teruggeschreven nadat `onCriteriaChanged` resolvet, en externe antwoorden kunnen in een andere volgorde terugkomen dan ze zijn verzonden. Een tweede wijziging die aankomt terwijl de eerste nog loopt, wordt daarom **onmiddellijk geweigerd**: de callback ontvangt `false` met een fout, de toegepaste criteria worden niet aangeraakt en de body wordt niet opnieuw getekend.

Weigeren in plaats van in een wachtrij zetten: een wachtrij zou nog steeds eindigen met "het eerste verzoek slaagt, het tweede mislukt", en er is geen verdedigbare eindtoestand om op terug te vallen — het doel van het tweede verzoek werd nooit toegepast, terwijl het besturingselement dat het startte het al toont.

Wat elke bron doet wanneer deze wordt geweigerd:

- **Paginering** — `HxPagination` zet het paginanummer / de paginagrootte terug naar de waarde van vóór de interactie, zodat de getoonde waarde altijd overeenkomt met de toegepaste criteria. Terwijl zijn eigen wijziging bezig is, bedekt het de balk ook met een laadoverlay (`pointer-events: auto`) en zet het `data-hx-temporary-paralysis` op de paginanummer- en paginagrootteselects, zodat een tweede wijziging sowieso niet vanuit de UI kan worden gestart.
- **Sorteren / filteren** — de popup blijft open en er wordt niets toegepast; de lokale bewerkingsstatus blijft behouden, zodat de gebruiker later opnieuw kan bevestigen. Sortering/filter wissen gedraagt zich hetzelfde.
- **Fuzzy** — zie [de fuzzy-afwijking](#the-fuzzy-divergence).

Een wijziging in declaratieprops (`type: 'props-change'`) wordt opzettelijk niet door deze bewaking geblokkeerd: het is een grote wijziging, en blokkeren zou de tabel op verouderde criteria achterlaten. Deze mag overlappen met een gebruikersverzoek dat in hetzelfde venster is gestart; dat is geaccepteerd.

### De weigerings-overlay

Elke geweigerde wijziging toont de overlay `HxTableCriteriaChangeRequestRejected`, geëxporteerd uit `@hxbl/components`. Een overlay tonen waarvan de id geen sjabloon heeft, is een stille no-op, dus dit kost niets totdat de applicatie ervoor kiest:

```tsx
<HxRoot>
	{/* anywhere under the root */}
	<HxToast id={HxTableCriteriaChangeRequestRejected} type="warn"
	         message="Please wait for the current change to finish"
	         dismissDelay={3000}/>
	<App/>
</HxRoot>
```

- Eén overlay wordt getoond per geweigerde bewerking — één klik op bevestigen in een popup, of één gedebounchte fuzzy-bevestiging per venster van 200 ms.
- De `$model` van de overlay bevat `{type}` (`'page-number-change'`, `'sort-change'`, `'fuzzy-change'`, …), zodat het sjabloon het bericht per bron kan variëren.
- Stel een sluitvertraging in: zonder deze stapelen geweigerde bewerkingen toasts op die de gebruiker handmatig moet sluiten.

### De fuzzy-afwijking

Fuzzy is de enige bron waarvan de intentie niet kan worden teruggedraaid, omdat de intentie in het invoerveld leeft en bij het typen van de gebruiker hoort. Het veld houdt twee waarden bij: de tekst, en `lastCommittedValue`, de tekst waarvoor een bevestiging is geprobeerd. De bevestiging werkt `lastCommittedValue` **bij vóór** het aanroepen van `fuzzyChange`, dus deze schuift door zelfs wanneer de wijziging niet wordt toegepast.

Daardoor zijn er twee manieren om dezelfde schermtoestand te bereiken — het veld toont tekst X terwijl de toegepaste fuzzycriteria nog een oudere waarde bevatten:

- **Geweigerd door de bewaking** — het verzoek bereikt `onCriteriaChanged` nooit.
- **Verzonden en mislukt** — het verzoek ging weg en mislukte; de body behoudt de gegevens van de vorige fuzzytekst.

Beide corrigeren zichzelf bij de volgende geslaagde fuzzy-bevestiging: de tekst bewerken (`'change'`-modus bevestigt bij de volgende debounce) of opnieuw op Enter drukken. Let op dat `'enter+blur'` **niet** opnieuw probeert bij blur na een geweigerde of mislukte bevestiging: de blur-handler slaat over wanneer de tekst gelijk is aan `lastCommittedValue`, die al is bijgewerkt. De tekst bewerken of op Enter drukken is vereist.

De afwijking staat los van gelijktijdigheid — elk mislukt fuzzy-verzoek laat dezelfde toestand achter — dus het is een eigenschap van de fuzzy-trigger, niet van de bewaking voor lopende verzoeken.

### renderPrepare

Leidt de rijen die de body rendert af door filter, sortering en paginering toe te passen. Het draait bij **elke bodyrender** en ontvangt het **live** criteriaobject — geen kopie — waardoor het pagineringscontract hieronder werkt. Woord- en fuzzycriteria komen **geparsed** binnen — `and` / `or`-arrays van termen, niet de getypte tekst — dus `renderPrepare` implementeert zelf de matching-semantiek (de filterpopup serialiseert ze alleen voor weergave weer naar tekst). De tabel slicet de teruggegeven rijen daarnaast volgens de waarden van het pageringsmodel; een paginanummer buiten het bereik valt terug op de laatste pagina (25 items, pagina 5, grootte 10 → de laatste 5 items).

- **Server-side**: meestal niet ingesteld — het model bevat al de te tonen rijen; stel het alleen in voor extra verwerking per render over de opgehaalde rijen.
- **Client-side**: pas filter en sortering toe op de hele in-memory dataset, geef de overeenkomende rijen terug en corrigeer de gefilterde paginering (het contract hieronder).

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

- **Hybride**: fuzzy/filter/sortering gelden alleen voor de huidige pagina; geef de verwerkte rijen terug en laat `criteria.pagination` ongemoeid.

Het pagineringscorrectiecontract: schrijf de gefilterde totalen en een geldig paginanummer door **`criteria.pagination` ter plaatse te muteren** — vervang het object nooit. Nadat `renderPrepare` terugkeert, vergelijkt de tabel de criteriumpagineringswaarden met het pageringsmodel en schrijft verschillen stil terug, en tekent daarna de footerbalk opnieuw — de criterium-`pageSize` wordt eerst uitgelijnd op de huidige waarde van het pageringsmodel, zodat de terugschrijving deze nooit wijzigt; nadat een filter de rijenset vervangt, toont de balk de gecorrigeerde pagina en totalen zonder extra werk. Houd de correctie idempotent (`renderPrepare` draait bij elke render): klem, reset nooit — een onvoorwaardelijke `pageNumber = 1` zou paginanavigatie inslikken. En zodra de gefilterde totalen in het pageringsmodel staan, past de automatische correctie van de paginagrootte niet meer (`totalItems` is niet langer gelijk aan de lengte van de hele dataset) — de klem hierboven dekt dat pad al.

### Sorteer- en filterdeclaraties

- `sortColumns`: `HxTableSortColumns` (`HxTableSortColumn[]`) — `{ key, text, defaultMethod?: 'asc' | 'desc' }`. `key` identificeert de kolom in de sorteercriteria; `defaultMethod` bepaalt de initiële richting.
- `filterColumns`: `HxTableFilterColumns` (`HxTableFilterColumn[]`) — `{ key, text, type: 'words' | 'select' | 'm-select' | 'range', options?, defaultMethod?, defaultValue? }`. `type` selecteert de popup-editor en de vorm van de waarde: `words` — vrije tekst waarbij spaties alternatieven scheiden en komma's ze met and combineren, standaardwaarden worden getrimd en in kleine letters gezet waarbij leeg geen waarde betekent; `select` / `m-select` — kies uit `options` (ontbrekende `options` degradeert de kolom naar `words`), enkele of meervoudige optiewaarden; `range` — twee waarden die een interval definiëren (`between` = binnen, `not-between` = buiten); grenzen worden getrimd waarbij leeg geen waarde betekent, en een bereikrij met beide grenzen leeg wordt verwijderd wanneer de filterpopup bevestigt. `defaultMethod` staat standaard op `match` (`between` voor `range`); `defaultValue` bepaalt de initiële criteria.
- `fuzzyFilter`: `HxTableFuzzyFilterMode`, standaard `'none'` — triggeringsmodus voor fuzzyfilter (`'none'` / `'enter'` / `'enter+blur'` / `'change'`, zie de props-rij hierboven voor de semantiek). Ook globaal instelbaar via `configHxTable`. Ongeacht de modus wordt de bevestigde tekst geparseerd met de woordsyntaxis (spaties = alternatieven, komma's = and) naar `HxTableFuzzyCriteria` en stuurt deze de criteriapijplijn aan zoals elke andere interactie.

### Werkbalk

De werkbalk rendert boven de inhoud wanneer ten minste één van `sortColumns` / `filterColumns` (niet-lege arrays) of `fuzzyFilter !== 'none'` is gedeclareerd; anders rendert er helemaal geen werkbalk. Deze heeft twee rijen:

- **Criteriumrij** — de fuzzy-invoer (indien ingeschakeld), de sorteer-knop en de filterknop.
- **Rij met toegepaste criteria** — rendert wanneer sorteer- of filtercriteria actief zijn: een badge per toegepaste sorteer-kolom (met een asc/desc-pictogram) en per toegepast filter (methodelabel + waarde), plus een knop om criteria te wissen. Wissen verwijdert de sorteer- en filtercriteria maar behoudt de fuzzytekst; het geëmitteerde criteriumtype hangt af van wat aanwezig was (`'clear-sort-and-filter'`, `'sort-change'` of `'filter-change'`).

De sorteer-popup bewerkt een geordende kolomlijst: per kolom een asc/desc-schakelaar, omhoog/omlaag verplaatsen en per rij wissen, een select om een kolom toe te voegen, en knoppen voor bevestigen / annuleren / wissen. Bevestigen past een `'sort-change'` toe en sluit de popup alleen wanneer de handler resolvet — een geweigerde `onCriteriaChanged` laat de popup open met de voorbereide bewerkingen. De filterpopup spiegelt dit: een select om een kolom toe te voegen, een methodedropdown beperkt door het kolomtype (`match` / `not-match` versus `between` / `not-between`), een waarde-editor per type (tekstinvoer, `HxSelect` / `HxMSelect`, of twee invoervelden voor bereikgrenzen), bereikrijen die volledig leeg zijn worden verwijderd bij bevestigen, en bevestigen / annuleren / wissen met hetzelfde sluit-bij-resolve-gedrag.

### i18n-sleutels voor werkbalk en popup

| Prop | Standaard | Doel |
|------|---------|---------|
| `noSortColumnKey` | `'~HxCommon.TableNoSortColumn'` | Select om kolom toe te voegen in sorteer-popup, geen kolommen over |
| `addToSortKey` | `'~HxCommon.TableAddToSort'` | Label voor kolom toevoegen in sorteer-popup |
| `noMoreSortColumnKey` | `'~HxCommon.TableNoMoreSortColumn'` | Select in sorteer-popup, lege opties |
| `sortPopupConfirmKey` / `sortPopupCancelKey` / `sortPopupClearKey` | `Apply` / `Discard` / `Clear`-sleutels | Footerknoppen van sorteer-popup |
| `filterMatchKey` / `filterNotMatchKey` | `'~HxCommon.TableFilterMatch'` / `TableFilterNotMatch` | Methodelabels voor words/select/m-select |
| `filterBetweenKey` / `filterNotBetweenKey` | `'~HxCommon.TableFilterBetween'` / `TableFilterNotBetween` | Methodelabels voor range |
| `noFilterColumnKey` | `'~HxCommon.TableNoFilterColumn'` | Select om kolom toe te voegen in filterpopup, geen kolommen over |
| `filterMatchPlaceholderKey` | `'~HxCommon.TableFilterMatchPlaceholder'` | Placeholder van het woorden-waarde-invoerveld |
| `addToFilterKey` | `'~HxCommon.TableAddToFilter'` | Label voor kolom toevoegen in filterpopup |
| `noMoreFilterColumnKey` | `'~HxCommon.TableNoMoreFilterColumn'` | Select in filterpopup, lege opties |
| `filterPopupConfirmKey` / `filterPopupCancelKey` / `filterPopupClearKey` | `Apply` / `Discard` / `Clear`-sleutels | Footerknoppen van filterpopup |
| `clearCriteriaKey` | `'~HxCommon.TableClearCriteria'` | Wis-knop in rij met toegepaste criteria |

### Footerbalk

`footerLayout` plaatst de pageringsbalk en de actieknoppen aan weerszijden van de footer: `'page-end'` (standaard) plaatst paginering aan het einde en knoppen aan het begin, `'page-start'` draait ze om. De footer rendert pas nadat de tabelindeling is geïnitialiseerd, samen met de kop en body; wanneer er noch paginering noch een footerknop is, is de footer verborgen.

De pageringsprops worden doorgegeven aan `HxPagination` ([zie HxPagination](/components/pagination)), behalve `onPageNumberChange` / `onPageSizeChange` / `onPageChanged` — die worden hier niet geaccepteerd en worden in plaats daarvan via `onCriteriaChanged` gerouteerd. `keepPageNumberWhenSizeChange` (standaard `true`) beheert de automatische paginanummeraanpassing bij een client-side wijziging van de paginagrootte — `true` behoudt de huidige pagina (afgekapt op de laatste pagina wanneer deze buiten het bereik valt), `false` keert altijd terug naar pagina 1; de aanpassing geldt zolang `totalItems` nog gelijk is aan de lengte van de hele dataset (zie de opmerking onder `renderPrepare`). In client-side modus loopt de rij-indexkolom door over pagina's; in server-side modus begint deze op elke pagina opnieuw bij `1`. In client-side modus moeten `totalPages` / `totalItems` aanwezig zijn in het pageringsmodel vóór het renderen.

`buttons` schakelt de ingebouwde acties in; elk rendert alleen wanneer ingeschakeld (en twee of meer worden gegroepeerd in een knopbalk):

| Veld | Type | Beschrijving |
|-------|------|-------------|
| `addInlineRow` | `boolean \| () => object` | Voegt één rij toe aan het model — een leeg object, of het object dat de fabriek teruggeeft — en rendert deze ter plaatse |
| `removeSelectedRows` | `boolean` | Verwijdert de rijen in de verwijderwachtrij |
| `removeRenderedRows` | `boolean` | Verwijdert de momenteel gerenderde rijen (de huidige pagina) |
| `removeAllRows` | `boolean` | Maakt het model leeg |
| `custom` | `ReactNode` | Extra inhoud naast de ingebouwde knoppen |
| `addInlineRowKey` / `removeSelectedRowsKey` / `removeRenderedRowsKey` / `removeAllRowsKey` | `ReactNode` | i18n-sleutel of node voor elk knoplabel; de globale standaarden staan in `HxTableDefaults` en `configHxTable` |

De rijen die voor verwijdering zijn geselecteerd, staan in een verwijderwachtrij op tabelniveau die wordt blootgesteld via `HxTableContext`: `selectToRemoveQueue(rows, selected)`, `askSelectedOfRemoveQueue(callback)`, `askIfRowIsSelectedOfRemoveQueue(row, callback)` en `askRenderedRows(callback)`. `HxTableBodyRowContext` biedt `selectToRemoveQueue(selected)`, `isSelectedOfRemoveQueue(callback)`, `rowData()` en `remove()` voor inhoud gerenderd in een rij. De wachtrij wordt bij elke opvraag ingekort tot de huidige dataset; `acrossPagesRemoveQueue` bepaalt daarnaast of op andere pagina's geselecteerde rijen erin blijven of alleen de rijen van de huidige pagina.

Selectiebesturingselementen voor rijen en koppen worden geleverd als voorgedefinieerde componenten, bedoeld om direct in `columns` / `headers` te gebruiken:

- `HxTableRowSelectToRemoveQueue` — een checkbox voor een rijcel die het lidmaatschap van die rij in de verwijderwachtrij schakelt; `HxTableRowSelectToCategory({name})` doet hetzelfde voor een benoemde categorie.
- `HxTableHeaderSelectToRemoveQueue` — een select-all-checkbox voor de kop van de selectiekolom, die de rijen van de huidige pagina dekt; deze leidt zijn status opnieuw af wanneer rijen worden geselecteerd, toegevoegd, verwijderd of de pagina wisselt. `HxTableHeaderSelectToCategory({name})` spiegelt dit voor een categorie.

Selectie kan vanuit twee perspectieven worden aangestuurd, en elk luistert naar het event van het andere:

- **Rijperspectief** — `selectToRemoveQueue(rows, selected)` / `selectToCategory(rows, name, selected)` wijzigen concrete rijen, meestal één rij. Een besturingselement dat zo werkt (de rij-checkbox) luistert naar de gerenderde events, `onSelectRenderedToRemoveQueue` / `onSelectRenderedToCategory`.
- **Gerenderde-rijenperspectief** — `selectRenderedToRemoveQueue(selected)` / `selectRenderedToCategory(name, selected)` wijzigen elke momenteel gerenderde rij. Een besturingselement dat zo werkt (de select-all-checkbox in de kop) luistert naar de rij-events, `onSelectToRemoveQueue` / `onSelectToCategory`.

Een wijziging komt daardoor nooit terug aan de kant die deze initieerde: bulkselectie emitteert de rij-events niet, en enkelvoudige rijselectie emitteert de gerenderde events niet.

Benoemde categorieën worden blootgesteld via `HxTableContext` als `selectToCategory(rows, name, selected)`, `askIfRowIsSelectedOfCategory(row, name, callback)`, `askSelectedRowsOfCategory(name, callback)` en `clearRowsOfCategory(name?)`; `HxTableBodyRowContext` biedt dezelfde set, beperkt tot de huidige rij.

## Rij-hover

Hover over een bodycel markeert de hele gegevensrij waartoe deze behoort (een rij behoudt zijn hoverachtergrond zelfs over verticaal samengevoegde cellen). De rij onder de aanwijzer blijft ook gemarkeerd wanneer je tussen de eigen cellen beweegt.

Wanneer geneste cellen of groepcellen bestaan, splitst de rij in drie hoverzones, elk afzonderlijk te markeren:

- **Standaardcellen** (inclusief de rij-index-/bedieningscel) markeren altijd samen als één rij.
- **Groepcellen** hoveren altijd onafhankelijk: hover over een groepcel markeert alleen de groepcellen van die rij, nooit de standaardcellen erboven of de geneste cel eronder.
- **Geneste cel**: aangestuurd door de twee hoverprops.

  | `nestedRowIndependentHover` | `nestedRowHover` | Hover over de standaardrij | Hover over de geneste cel |
  |---|---|---|---|
  | `true` (standaard) | `true` | Alleen standaardcellen | Geneste cel + bedieningscel |
  | `true` (standaard) | `false` | Alleen standaardcellen | Standaardcellen (hetzelfde als hover over de standaardrij) |
  | `false` | `true` | Standaardcellen + geneste cel | Standaardcellen + geneste cel (één hele zone) |
  | `false` | `false` | Alleen standaardcellen | Standaardcellen (hetzelfde als hover over de standaardrij) |

## Tabelcontexten

De tabel neemt deel aan de hiërarchiecontextketen (zie [Hooks](/components/hooks)): `HxTableProvider`, `HxTableBodyProvider` en de per-rij / per-cel `HxTableBodyRowProvider` / `HxTableBodyCellProvider` registreren `HxTableContext`, `HxTableBodyContext`, `HxTableBodyRowContext` en `HxTableBodyCellContext`. De tabelroot, de startmarkering van de body en elke bodycel binden hun DOM-elementen, zodat DOM-side lookup vanuit een cel de cel- en tabelcontexten resolveert; de rij- en bodyniveaus zijn alleen via de React-keten bereikbaar (noch een rij noch de body heeft een eigen DOM-node).

`HxTableBodyContext` bezit de uitklapstatus van geneste rijen, gesleuteld op het door `ERO.revoke`de ruwe rijobject — proxied en ruwe rijgegevens van dezelfde rij delen één entry. `useHxTableBody` biedt `isNestedRowExpanded` / `setNestedRowExpansionState` / `clearNestedRowExpansionState`; de rij- en celcontexten bieden `hasNestedRow` / `isNestedRowExpanded` / `collapseNestedRow` / `expandNestedRow` zodat inhoud in een cel zijn rij kan opvragen en wisselen — de uitklap-/samenvouwbedieningen in de rij-indexkolom delegeren naar dezelfde methoden. `findClosestHxTableBodyRow` / `findClosestHxTableBodyCell` resolven de contexten vanuit een `HxContext`.

## Aanvullend gedrag

- `fixedStartColumns` telt de rij-indexkolom als rasterkolom 1.
- `renderAsForm` schakelt rij-hover uit.
- `pagination` geeft elke `HxPaginationProps` door behalve de drie wijzigingscallbacks: `$model` (standaard het tabelmodel), `$field`, `read`, `write`, `allowedPageSizes` (standaard `[20]`), `showPageSize`, `loading` en de i18n-sleutels.
- `configHxTable` accepteert ook `headerCellIndent` / `bodyCellIndent` (standaard `'sm'`).
- De barrel exporteert `HxTable`, `HxTableType`, `configHxTable`, `HxTableSettings`, elk type in `table/types.ts`, en de contextketen — `HxTableProvider` / `useHxTable`, `HxTableBodyProvider` / `useHxTableBody`, `HxTableBodyRowProvider` / `useHxTableBodyRow`, `HxTableBodyCellProvider` / `useHxTableBodyCell`, plus de context- en criteriumtypen die ze definiëren. `HxTableBody`, `HxTableToolbar`, `HxTableFooter` en de andere interne componenten worden niet geëxporteerd.

## Native DOM-events

Alle standaard `<div>`-events worden doorgegeven via `HxHtmlElementProps`.

## Globale configuratie

```ts
import { configHxTable } from '@hxbl/components';
configHxTable({ rowIndex: true, rowIndexMinWidth: 48, nestedRowOperatorWidth: 32, borderRadius: 'sm', footerLayout: 'page-end' });
```

## Kolombreedtes

Elke kolom declareert een `width` en de tabel declareert er geen: de tabel is precies de som van de kolombreedtes (48 + 90 + 140 + 160 + 80 = 518) en rekt niet uit naar de container.

## Vaste tabelbreedte

Dezelfde kolommen, maar de tabel zelf declareert `width: 700px`. De gedeclareerde breedtes worden minimums: de resterende 180px wordt gelijk verdeeld over de vier gegevenskolommen (elk +45), terwijl de rij-indexkolom begrensd blijft op 48.

## Koppen over meerdere rijen

Koppen worden samengevoegd over `rows` / `cols`; cellen in latere koprijen declareren hun start-`row`. Het raster voegt ze samen tot gegroepeerde kolomtitels.

## Geneste rijen

Het toevoegen van een cel `{nested: true}` maakt van elke gegevensrij een uitklapbare rij. Met `rowIndex` aan deelt de +/−-bediening de rij-indexkolom.

## Groeprijen

Een `columns`-functie kan groepcellen onder specifieke rijen toevoegen: standaardcellen volgen het kolomraster, `fullLine`-cellen pakken de volledige breedte.

## Paginering

`pagination` koppelt een footerpager aan de tabel. Slicen gebeurt in de tabelbody; `renderPrepare` geeft de volledige (gefilterde) rijen terug en zet de totalen ter plaatse op het criteriaobject.

## Ingebouwde footerknoppen

`buttons` schakelt de voorgedefinieerde footeracties in — ze worden gerenderd als een knopbalk en werken rechtstreeks op het gebonden model: `addInlineRow` (voegt een rij toe, optioneel vanuit een fabriek), `removeSelectedRows` (de verwijderwachtrij gevuld door de rij-checkboxes), `removeRenderedRows` (de huidige pagina) en `removeAllRows`. `custom` voegt extra inhoud ernaast toe.

## Horizontaal scrollen

Met vaste voorloopkolommen scrolt het raster horizontaal terwijl de eerste kolommen vastgezet blijven. Een groepcel over de volledige breedte neemt de breedte van het scrollport over en blijft vastgezet aan de inline-start-rand, zodat het label zichtbaar blijft terwijl de inhoud eronder scrolt.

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

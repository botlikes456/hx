# Pagination

## Basisgebruik

Pagineringselement voor paginanavigatie met optionele paginagroottekeuze.

```tsx
// With page size selector
<HxPagination
  $model={form}
  $field="pagination"
  allowedPageSizes={[10, 20, 50]}
  showPageSize
  onPageNumberChange={async () => await fetchData()}
  onPageSizeChange={async (_, data) => { data.pageNumber = 1; await fetchData(); }}
/>

// Minimal — just page navigation
<HxPagination
  $model={form}
  $field="pagination"
  onPageNumberChange={async () => await loadPage()}
/>
```

## Props

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | **Vereist.** Reactief model; een interne genormaliseerde kopie stuurt het renderen aan en wijzigingen worden erin teruggeschreven (of via `write`) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Pad naar een modelfeld voor `HxPaginationData` |
| `allowedPageSizes` | `[number, ...Array<number>]` | `[20]` | Beschikbare opties voor paginagrootte. De huidige `pageSize` wordt samengevoegd en de lijst wordt gesorteerd |
| `showPageSize` | `boolean` | `false` | Alleen relevant bij één grootte: rendert de grootte als alleen-lezen tekst. Bij meer dan één grootte wordt de selector altijd gerenderd |
| `gapX` | `HxGap` | `'xs'` | Horizontale ruimte tussen de besturingselementen |
| `read` | `($model, value, context) => Partial<HxPaginationData>` | — | Zet een niet-standaard modelvorm om naar pagineringsgegevens |
| `write` | `($model, data, context) => void` | — | Aangepaste terugschrijving (vervangt de standaard modelschrijving) |
| `ofTotalPagesKey` | `ReactNode` | `'~HxCommon.OfTotalPages'` | Tekst of i18n-sleutel na het paginanummer, bijv. de `/` in `1 / 5` |
| `perPageKey` | `ReactNode` | `'~HxCommon.PerPage'` | Tekst of i18n-sleutel na het paginagroottegetal, bijv. `/ Page` |
| `totalItemsKey1` | `ReactNode` | `'~HxCommon.TotalItems1'` | Tekst of i18n-sleutel vóór het totaal aantal items, bijv. `Total` |
| `totalItemsKey2` | `ReactNode` | `'~HxCommon.TotalItems2'` | Tekst of i18n-sleutel na het totaal aantal items, bijv. `Items` |
| `totalCommaKey` | `ReactNode` | `'~HxCommon.TotalComma'` | Tekst of i18n-sleutel tussen het totaal en de paginagrootte, bijv. `,` |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | Draaiende indicator boven het besturingselement tonen terwijl een wijzigingscallback bezig is (`start` / `end`-positie) |
| `onPageNumberChange` | `($model, data, context) => Promise<void>` | — | Async-callback bij paginawijziging; de wijziging wordt teruggedraaid als deze wordt geweigerd |
| `onPageSizeChange` | `($model, data, context) => Promise<void>` | — | Async-callback bij wijziging van paginagrootte; de wijziging wordt teruggedraaid als deze wordt geweigerd |
| `onPageChanged` | `($model, data, context) => Promise<void>` | — | Wordt één keer afgevuurd nadat een wijziging van paginanummer/grootte is toegepast en teruggeschreven; fouten worden gelogd en draaien de wijziging nooit terug |

## Renderopmerkingen

De knop voor de vorige pagina is uitgeschakeld op pagina 1; de knop voor de volgende pagina wordt niet gerenderd op de laatste pagina. Het totaal aantal items wordt weergegeven met het duizendtalsscheidingstekenformaat `nf0`.

## Wijzigingscallbacks

`onPageNumberChange` / `onPageSizeChange` ontvangen een **eenvoudige momentopname** van de interne pagineringsgegevens als `data`. Het wijzigen van `totalPages` / `totalItems` op de momentopname binnen de callback is de ondersteunde manier om serverresultaten door te geven — gewijzigde velden worden automatisch teruggeschreven naar `$model` en het besturingselement tekent opnieuw. Een callback voor paginagrootte mag ook `pageNumber` resetten (bijv. terugspringen naar pagina 1 na het wijzigen van de grootte); het wijzigen van het veld dat de wijziging zelf heeft veroorzaakt, heeft geen effect. Wanneer de teruggegeven promise wordt geweigerd, wordt het triggerveld teruggedraaid naar de vorige waarde in zowel het interne model als `$model`.

Terwijl een callback bezig is, blokkeert het besturingselement verdere interacties met een volledige overlay (inclusief muisklikken). De prop `loading` bepaalt alleen of de draaiende indicator zichtbaar is in dat venster — het blokkeren van interacties geldt in alle modi. Toetsenbordinvoer op een al geopende popup valt niet onder de overlay.

`onPageChanged` wordt afgevuurd nadat `onPageNumberChange` / `onPageSizeChange` is afgerond en de (mogelijk gewijzigde) momentopname is teruggeschreven naar `$model`, één keer per geslaagde interactie. Anders dan de andere twee callbacks draait een afwijzing niets terug — de wijziging blijft toegepast en de fout wordt naar de console gelogd. Gebruik het voor vervolgwerk dat de wijziging niet mag blokkeren, zoals het vernieuwen van een tabelbody die aan hetzelfde pageringsmodel is gebonden (`HxTable` koppelt het vernieuwen van zijn body via deze callback).

## Voorwaardelijk renderen

- De knoppen voor vorige/volgende en het paginanummer-dropdown worden alleen gerenderd wanneer `totalPages > 1`.
- De paginagroottekeuze wordt gerenderd wanneer de samengevoegde groottelijst meer dan één item heeft. Bij precies één item toont `showPageSize` alleen-lezen grootte tekst.
- Het totaal-kommalabel wordt alleen gerenderd wanneer er een paginagrootte-element bestaat.

## Intern model (`HxPaginationData`)

| Veld | Type | Beschrijving |
|-------|------|-------------|
| `pageSize` | `number` | Items per pagina |
| `pageNumber` | `number` | Huidige pagina (1-gebaseerd) |
| `totalPages` | `number` | Totaal aantal pagina's |
| `totalItems` | `number` | Totaal aantal items |

> **Koppel geen `ERO.on`-listeners aan de velden van de pagineringsgegevens.** De component synchroniseert zijn interne paginastatus en het model in meerdere stappen bij elke wijziging, dus veldlisteners zouden meerdere events per interactie ontvangen en tussenwaarden zien. Reageer op pagineringswijzigingen via `onPageNumberChange` / `onPageSizeChange` — deze vuren één keer per interactie, nadat het model is geschreven, en hun afwijzing activeert een terugdraaiing naar de vorige waarde.

## Hulpprogramma

```ts
import { readPaginationData } from '@hxbl/components';

// Reads $model.$field (with the optional `read` mapper) and normalizes it
readPaginationData({ $model, $field: 'pagination', allowedPageSizes: [20] }, context);
// => { pageSize: 20, pageNumber: 1, totalPages: 1, totalItems: ... }
```

## Globale configuratie

```ts
import { configHxPagination } from '@hxbl/components';
configHxPagination({ allowedPageSizes: [20], showPageSize: false, gapX: 'xs' });
```

## Paginagroottekeuze

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 20, totalItems: 200});

export default () => (
	<HxPagination
		$model={model}
		allowedPageSizes={[10, 20, 50]}
		showPageSize
		onPageNumberChange={async () => void 0}
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 8, totalItems: 80});

export default () => (
	<HxPagination $model={model} onPageNumberChange={async () => void 0}/>
);
```

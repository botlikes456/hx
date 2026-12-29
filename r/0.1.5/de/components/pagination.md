# Pagination

## Grundlegende Verwendung

Seitennavigations-Steuerelement mit optionaler Seitenmodus-Auswahl.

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

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | **Erforderlich.** Reaktives Modell; eine interne normalisierte Kopie steuert das Rendering und Änderungen werden zurückgeschrieben (oder über `write`) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Modellfeldpfad für `HxPaginationData` |
| `allowedPageSizes` | `[number, ...Array<number>]` | `[20]` | Verfügbare Seitenmodus-Optionen. Die aktuelle `pageSize` wird eingemischt und die Liste sortiert |
| `showPageSize` | `boolean` | `false` | Ist nur bei einer einzigen Größe relevant: rendert die Größe als schreibgeschützten Text. Bei mehr als einer Größe rendert die Auswahl immer |
| `gapX` | `HxGap` | `'xs'` | Horizontaler Abstand zwischen den Steuerelementen |
| `read` | `($model, value, context) => Partial<HxPaginationData>` | — | Eine nicht-standardmäßige Modellform auf Pagination-Daten abbilden |
| `write` | `($model, data, context) => void` | — | Benutzerdefiniertes Zurückschreiben (ersetzt den Standard-Modellschreibvorgang) |
| `ofTotalPagesKey` | `ReactNode` | `'~HxCommon.OfTotalPages'` | Text oder i18n-Schlüssel nach der Seitenzahl, z. B. der `/` in `1 / 5` |
| `perPageKey` | `ReactNode` | `'~HxCommon.PerPage'` | Text oder i18n-Schlüssel nach der Seitenmodus-Zahl, z. B. `/ Page` |
| `totalItemsKey1` | `ReactNode` | `'~HxCommon.TotalItems1'` | Text oder i18n-Schlüssel vor der Gesamtanzahl, z. B. `Total` |
| `totalItemsKey2` | `ReactNode` | `'~HxCommon.TotalItems2'` | Text oder i18n-Schlüssel nach der Gesamtanzahl, z. B. `Items` |
| `totalCommaKey` | `ReactNode` | `'~HxCommon.TotalComma'` | Text oder i18n-Schlüssel zwischen Gesamtanzahl und Seitenmodus, z. B. `,` |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | Einen Spinner-Indikator über dem Steuerelement anzeigen, während ein Änderungs-Callback läuft (`start` / `end`-Position) |
| `onPageNumberChange` | `($model, data, context) => Promise<void>` | — | Async-Callback bei Seitenänderung; die Änderung wird zurückgerollt, wenn er ablehnt |
| `onPageSizeChange` | `($model, data, context) => Promise<void>` | — | Async-Callback bei Seitenmodus-Änderung; die Änderung wird zurückgerollt, wenn er ablehnt |
| `onPageChanged` | `($model, data, context) => Promise<void>` | — | Wird einmal ausgelöst, nachdem eine Seitenzahl-/Seitenmodus-Änderung angewendet und zurückgeschrieben wurde; Fehler werden protokolliert und rollen die Änderung nie zurück |

## Rendering-Hinweise

Die Vorherige-Seite-Schaltfläche ist auf Seite 1 deaktiviert; die Nächste-Seite-Schaltfläche wird auf der letzten Seite nicht gerendert. Die Gesamtanzahl wird im `nf0`-Tausendertrennzeichen-Format gerendert.

## Änderungs-Callbacks

`onPageNumberChange` / `onPageSizeChange` erhalten einen **einfachen Snapshot** der internen Pagination-Daten als `data`. Das Mutieren von `totalPages` / `totalItems` am Snapshot innerhalb des Callbacks ist der unterstützte Weg, Serverergebnisse widerzuspiegeln — geänderte Felder werden automatisch in `$model` zurückgeschrieben und das Steuerelement zeichnet neu. Ein Seitenmodus-Callback darf auch `pageNumber` zurücksetzen (z. B. nach einer Größenänderung auf Seite 1 zurückspringen); das Feld zu mutieren, das die Änderung selbst ausgelöst hat, hat keine Wirkung. Wenn das zurückgegebene Promise ablehnt, wird das auslösende Feld sowohl im internen Modell als auch in `$model` auf seinen vorherigen Wert zurückgerollt.

Solange ein Callback läuft, blockiert das Steuerelement weitere Interaktionen mit einem vollflächigen Overlay (Mausklicks eingeschlossen). Die `loading`-Prop steuert nur, ob der Spinner-Indikator in diesem Fenster sichtbar ist — die Interaktionssperre gilt in allen Modi. Tastatureingaben in einem bereits geöffneten Popup werden vom Overlay nicht abgedeckt.

`onPageChanged` wird ausgelöst, nachdem `onPageNumberChange` / `onPageSizeChange` aufgelöst und der (möglicherweise mutierte) Snapshot in `$model` zurückgeschrieben wurde, einmal pro erfolgreicher Interaktion. Anders als die anderen beiden Callbacks rollt seine Ablehnung nichts zurück — die Änderung bleibt angewendet und der Fehler wird in der Konsole protokolliert. Verwende es für Folgearbeit, die die Änderung nicht verhindern soll, etwa das Aktualisieren eines Tabellen-Bodys, der an dasselbe Pagination-Modell gebunden ist (`HxTable` verdrahtet seine Body-Aktualisierung über diesen Callback).

## Bedingtes Rendering

- Die Vorherige-/Nächste-Buttons und das Seitenzahl-Dropdown rendern nur, wenn `totalPages > 1`.
- Die Seitenmodus-Auswahl rendert, wenn die zusammengeführte Größenliste mehr als einen Eintrag hat. Bei genau einem Eintrag zeigt `showPageSize` stattdessen schreibgeschützten Größen-Text.
- Das Total-Comma-Label rendert nur, wenn ein Seitenmodus-Element existiert.

## Internes Modell (`HxPaginationData`)

| Feld | Typ | Beschreibung |
|-------|------|-------------|
| `pageSize` | `number` | Elemente pro Seite |
| `pageNumber` | `number` | Aktuelle Seite (1-basiert) |
| `totalPages` | `number` | Gesamtseitenanzahl |
| `totalItems` | `number` | Gesamtanzahl der Elemente |

> **Hänge keine `ERO.on`-Listener an die Pagination-Datenfelder.** Die Komponente synchronisiert ihren internen Seitenzustand und das Modell bei jeder Änderung in mehreren Schritten, sodass Feld-Listener mehrere Events pro Interaktion empfangen und Zwischenwerte beobachten würden. Reagiere stattdessen auf Pagination-Änderungen über `onPageNumberChange` / `onPageSizeChange` — sie werden einmal pro Interaktion ausgelöst, nachdem das Modell geschrieben wurde, und ihre Ablehnung löst einen Rollback auf den vorherigen Wert aus.

## Hilfsfunktion

```ts
import { readPaginationData } from '@hxbl/components';

// Reads $model.$field (with the optional `read` mapper) and normalizes it
readPaginationData({ $model, $field: 'pagination', allowedPageSizes: [20] }, context);
// => { pageSize: 20, pageNumber: 1, totalPages: 1, totalItems: ... }
```

## Globale Konfiguration

```ts
import { configHxPagination } from '@hxbl/components';
configHxPagination({ allowedPageSizes: [20], showPageSize: false, gapX: 'xs' });
```

## Seitenmodus-Auswahl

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

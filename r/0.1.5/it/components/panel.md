# Panel

## Utilizzo base

Pannello comprimibile con titolo nell'intestazione e area di contenuto nel corpo.

```tsx
// Simple panel
<HxPanel title="User Information" border borderRadius="md">
  <HxInput $model={form} $field="name" />
  <HxInput $model={form} $field="email" />
</HxPanel>

// Collapsible with scroll restoration
<HxPanel
  title="Advanced Settings"
  collapsible
  defaultCollapsed
  restoreScroll
>
  <HxInput $model={form} $field="apiKey" type="password" />
</HxPanel>

// Grid body layout
<HxPanel title="Details" bodyColumns={12}>
  <HxDiv style={{ gridColumn: 'span 6' }}>Left</HxDiv>
  <HxDiv style={{ gridColumn: 'span 6' }}>Right</HxDiv>
</HxPanel>
```

## Props

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modello reattivo |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Percorso del campo del modello |
| `title` | `ReactNode` | — | Contenuto del titolo dell'intestazione |
| `border` | `boolean` | `true` | Mostra il bordo del pannello |
| `borderRadius` | `HxBorderRadius` | `'md'` | Raggio del bordo |
| `collapsible` | `boolean` | `false` | Abilita il toggle compressione/espansione |
| `defaultCollapsed` | `boolean` | `false` | Parte compresso |
| `restoreScroll` | `boolean` | `true` | Azzera lo scorrimento del corpo all'inizio quando il pannello viene compresso, così la riespansione parte dalla posizione di scorrimento iniziale |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | Colonne della griglia CSS per il contenuto del corpo |
| `$domHeader` | attributi HTML | — | Attributi extra sull'elemento di intestazione |
| `$domBody` | attributi HTML | — | Attributi extra sull'elemento del corpo |

Prop di layout dell'intestazione: `headerJustifyContent` (predefinito `'space-between'`), `headerAlignItems` (`'start'`), `headerAlignContent` (`'start'`), `headerGapX`, `headerGapY`, `headerPaddingX`, `headerPaddingT`, `headerPaddingB`. Prop di layout del corpo: `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` (tutti `'normal'`), `bodyGapX`, `bodyGapY`, `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB`. Tutto il contenuto del corpo viene posizionato in una griglia CSS di `bodyColumns` colonne.

`$visible` e `$change` sono ereditati da `HxStdProps`.

## Sotto-componenti

Questi componenti interni **non** sono esportati dal barrel del pacchetto.

- **`HxPanelHeader`** — Riga di intestazione: titolo più un bottone dedicato di compressione ghost (`data-hx-panel-collapse-button`). L'intestazione/titolo stesso non è cliccabile e non viene scritto `aria-expanded`.
- **`HxPanelBody`** — Area di contenuto del corpo. Resta montata quando compresso; il CSS `data-hx-panel-collapsed` della radice la nasconde.
- **`HxPanelProvider`** — Contesto guidato da eventi: `checkCollapsed`, `collapse`, `expand`, ciascuno con listener `on…` / `off…`.

## Tastiera (modalità comprimibile)

- **Invio / Spazio** sul **bottone** di compressione — Attiva/disattiva compressione/espansione. Il titolo non è un bottone e non risponde ai tasti.

## Eventi DOM nativi

Il bottone di compressione inoltra gli eventi dei bottoni; il corpo inoltra gli eventi di `<div>`. Compressione/espansione viene comunque attivata dal bottone dedicato.

## Configurazione globale

```ts
import { configHxPanel } from '@hxbl/components';
configHxPanel({ border: true, borderRadius: 'md', bodyColumns: 12, restoreScroll: true });
```

## Pannello comprimibile

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="Advanced Settings" collapsible defaultCollapsed border borderRadius="md" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
		</HxPanel>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: '', email: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="User Information" border borderRadius="md" bodyGapY="sm" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
			<HxInput $model={model} $field="email" placeholder="Email" gCols={12}/>
		</HxPanel>
	</div>
);
```

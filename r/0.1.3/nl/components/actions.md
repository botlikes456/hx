# Actions

## Basisgebruik

Dropdown-actiemenu — combineert een triggerknop met een popup met actie-items.

`tailing` accepteert alleen `HxButton`-elementen, vlak of genest in arrays. Een vlakke array is één groep; geneste arrays zijn groepen gescheiden door een scheidingslijn. Elk ander element wordt gelogd en weggegooid. `leading` accepteert daarnaast een `HxLabel` (weergegeven als het triggerlabel) of een groep knoppen (een array van `HxButton`, geen fragment); in dat geval wordt een "Meer"-knop met een pictogram (beletselteken) toegevoegd om de popup te openen.

```tsx
<HxActions
  $model={form}
  leading={<HxButton text="Actions" />}
  tailing={[
    <HxButton text="Edit" onClick={edit} />,
    <HxButton text="Duplicate" onClick={dup} />,
    [
      <HxButton text="Delete" color="danger" onClick={del} />
    ]
  ]}
  color="primary"
  variant="outline"
/>
```

Popupknoppen worden geforceerd naar `variant="ghost"`; `color` wordt alleen geïnjecteerd wanneer het item er geen instelt. Door op een item te klikken wordt de popup automatisch gesloten.

## Props

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Optioneel reactief model |
| `$visible` | `VisiblePropValue<T>` | `true` | Dezelfde drie vormen als `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | Schakelt de trigger uit en verwijdert deze uit de tabvolgorde |
| `$change` | `ChangePropValue<T>` | — | Listener(s) die met `(event, model, context)` worden aangeroepen wanneer een bewaakt pad verandert |
| `color` | `HxColor` | `'primary'` | Kleur van de triggerknop |
| `variant` | `Exclude<HxButtonVariant, 'link'>` | `'solid'` | Variant van de triggerknop |
| `leading` | `HxActionsLeading` | — | Triggerinhoud (klikken om de popup te schakelen); standaard een "Meer"-knop (beletselteken) als weggelaten |
| `tailing` | `HxActionsTailing` | **Vereist** | Popup-dropdowninhoud |
| `zIndex` | `number` | `2000` | z-index van de popup; `configHxActions({zIndex})` overschrijft de gedeelde popup-standaard |
| `gapToEdge` | `number` | `5` | Minimale ruimte tussen de popup en de rand van de viewport (px), niet de trigger; deelt de popup-standaarden, `configHxActions({gapToEdge})` overschrijft |
| `popupPosition` | `'top' \| 'bottom'` | — | Forceer de popup onder / boven de trigger in plaats van automatisch detecteren |
| `popupAlignTo` | `'left' \| 'right'` | — | Forceer horizontale uitlijning met de trigger; logisch, dus gespiegeld in RTL |

Plus de container-props van `HxFlex` (padding / marge / rand, `alignItems`, `alignContent`, `justifyContent`, `gapY` en de flex- / gridcel-props; `direction` en `wrap` zijn op de trigger vastgezet op `dir-x` / no-wrap).

## Subcomponenten

De interne `HxActionsLeadingContent` / `HxActionsTailingContent` worden **niet** geëxporteerd uit de package-barrel. Hun taken: leading regelt tonen/verbergen, detectie van klikken buiten en toetsenbordevents; tailing rendert de popup en beheert hover via `data-hx-hover`.

Toetsenbordnavigatie loopt rond en slaat uitgeschakelde items over. De popup is minstens zo breed als de trigger (`sameWidthAtMinimum`).

## Toetsenbordnavigatie

- **Escape** — Popup sluiten
- **Enter / Space** — Met de popup open: selecteer het momenteel gehoverde item
- **Arrow Up / Down** — Met de popup gesloten: open deze; met de popup open: verplaats de hover naar het vorige / volgende item

## Native DOM-events

Alle events op de triggerknop en popupinhoud worden doorgegeven. In de praktijk verloopt interactie via de eigen events van de `leading`/`tailing`-inhoud (`onClick` op menu-items), terwijl toetsenbordnavigatie intern wordt afgehandeld.

## Globale configuratie

```ts
import { configHxActions } from '@hxbl/components';
configHxActions({ color: 'primary', variant: 'solid' });
```

## Gegroepeerde acties

`leading` accepteert een groep knoppen; een "Meer"-trigger (beletselteken) wordt toegevoegd om de popup te openen.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={[
			<HxButton text="Save"/>,
			<HxButton text="Cancel" variant="outline"/>
		]}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Archive"/>],
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={<HxButton text="Actions"/>}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```

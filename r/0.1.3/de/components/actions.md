# Actions

## Grundlegende Verwendung

Dropdown-Aktionsmenü — kombiniert einen Trigger-Button mit einem Popup, das Aktionselemente enthält.

`tailing` akzeptiert nur `HxButton`-Elemente, flach oder in Arrays verschachtelt. Ein flaches Array ist eine Gruppe; verschachtelte Arrays sind Gruppen, die durch einen Trenner getrennt werden. Jedes andere Element wird protokolliert und verworfen. `leading` akzeptiert zusätzlich ein `HxLabel` (gerendert als Trigger-Label) oder eine Gruppe von Buttons (ein Array von `HxButton`, kein Fragment); in diesem Fall wird ein „More“-Icon-Button (Auslassungspunkte) angehängt, um das Popup zu öffnen.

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

Popup-Buttons werden auf `variant="ghost"` gezwungen; `color` wird nur injiziert, wenn das Element keins setzt. Ein Klick auf ein Element schließt das Popup automatisch.

## Props

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Optionales reaktives Modell |
| `$visible` | `VisiblePropValue<T>` | `true` | Dieselben drei Formen wie `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | Deaktiviert den Trigger und entfernt ihn aus der Tab-Reihenfolge |
| `$change` | `ChangePropValue<T>` | — | Listener, die mit `(event, model, context)` aufgerufen werden, wenn sich ein überwachter Pfad ändert |
| `color` | `HxColor` | `'primary'` | Farbe des Trigger-Buttons |
| `variant` | `Exclude<HxButtonVariant, 'link'>` | `'solid'` | Variante des Trigger-Buttons |
| `leading` | `HxActionsLeading` | — | Trigger-Inhalt (klicken, um das Popup umzuschalten); standardmäßig ein „More“-Button (Auslassungspunkte), wenn weggelassen |
| `tailing` | `HxActionsTailing` | **required** | Inhalt des Popup-Dropdowns |
| `zIndex` | `number` | `2000` | Popup-z-index; `configHxActions({zIndex})` überschreibt den gemeinsamen Popup-Standard |
| `gapToEdge` | `number` | `5` | Minimaler Abstand zwischen Popup und Viewport-Rand (px), nicht zum Trigger; teilt die Popup-Standards, `configHxActions({gapToEdge})` überschreibt |
| `popupPosition` | `'top' \| 'bottom'` | — | Das Popup unter/halb bzw. über dem Trigger erzwingen, statt automatisch zu erkennen |
| `popupAlignTo` | `'left' \| 'right'` | — | Horizontale Ausrichtung am Trigger erzwingen; logisch, also in RTL gespiegelt |

Dazu kommen die `HxFlex`-Container-Props (Padding / Margin / Rahmen, `alignItems`, `alignContent`, `justifyContent`, `gapY` und die Flex-/Grid-Zell-Props; `direction` und `wrap` sind am Trigger auf `dir-x` / kein Umbruch festgelegt).

## Unterkomponenten

Die internen `HxActionsLeadingContent` / `HxActionsTailingContent` werden **nicht** aus dem Paket-Barrel exportiert. Ihre Aufgaben: `leading` behandelt Anzeigen/Verbergen, Outside-Click-Erkennung und Tastatur-Events; `tailing` rendert das Popup und verwaltet Hover über `data-hx-hover`.

Die Tastaturnavigation läuft zyklisch um und überspringt deaktivierte Elemente. Das Popup ist mindestens so breit wie der Trigger (`sameWidthAtMinimum`).

## Tastaturnavigation

- **Escape** — Popup schließen
- **Enter / Leertaste** — Bei geöffnetem Popup das aktuell überfahrene Element auswählen
- **Pfeil hoch / runter** — Bei geschlossenem Popup es öffnen; bei geöffnetem Popup den Hover zum vorherigen/nächsten Element bewegen

## Native DOM-Events

Alle Events am Trigger-Button und im Popup-Inhalt werden durchgereicht. In der Praxis erfolgt die Interaktion über die eigenen Events des `leading`-/`tailing`-Inhalts (`onClick` auf Menüelementen), während die Tastaturnavigation intern behandelt wird.

## Globale Konfiguration

```ts
import { configHxActions } from '@hxbl/components';
configHxActions({ color: 'primary', variant: 'solid' });
```

## Gruppierte Aktionen

`leading` akzeptiert eine Gruppe von Buttons; ein More-Trigger (Auslassungspunkte) wird angehängt, um das Popup zu öffnen.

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

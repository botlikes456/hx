# Panel

## Grundlegende Verwendung

Einklappbares Panel mit Kopfzeilentitel und Inhaltsbereich im Rumpf.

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

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reaktives Modell |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Pfad des Modellfelds |
| `title` | `ReactNode` | — | Inhalt des Kopfzeilentitels |
| `border` | `boolean` | `true` | Rahmen des Panels anzeigen |
| `borderRadius` | `HxBorderRadius` | `'md'` | Rahmenradius |
| `collapsible` | `boolean` | `false` | Umschalten zwischen Ein- und Ausklappen aktivieren |
| `defaultCollapsed` | `boolean` | `false` | Initial eingeklappt starten |
| `restoreScroll` | `boolean` | `true` | Setzt den Scroll des Rumpfs beim Einklappen nach oben zurück, sodass beim erneuten Ausklappen die ursprüngliche Scrollposition gilt |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | CSS-Grid-Spalten für den Rumpfinhalt |
| `$domHeader` | HTML-Attribute | — | Zusätzliche Attribute am Kopfelement |
| `$domBody` | HTML-Attribute | — | Zusätzliche Attribute am Rumpfelement |

Layout-Props der Kopfzeile: `headerJustifyContent` (Standard `'space-between'`), `headerAlignItems` (`'start'`), `headerAlignContent` (`'start'`), `headerGapX`, `headerGapY`, `headerPaddingX`, `headerPaddingT`, `headerPaddingB`. Layout-Props des Rumpfs: `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` (alle `'normal'`), `bodyGapX`, `bodyGapY`, `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB`. Der gesamte Rumpfinhalt wird in einem CSS-Grid mit `bodyColumns` Spalten platziert.

`$visible` und `$change` werden von `HxStdProps` geerbt.

## Unterkomponenten

Diese internen Komponenten werden **nicht** aus dem Paket-Barrel exportiert.

- **`HxPanelHeader`** — Kopfzeile: Titel plus ein eigener Ghost-Einklappknopf (`data-hx-panel-collapse-button`). Kopfzeile/Titel selbst sind nicht klickbar, und es wird kein `aria-expanded` geschrieben.
- **`HxPanelBody`** — Bereich für den Rumpfinhalt. Er bleibt im eingeklappten Zustand gemountet; das CSS des Wurzelelements blendet ihn über `data-hx-panel-collapsed` aus.
- **`HxPanelProvider`** — Ereignisgesteuerter Kontext: `checkCollapsed`, `collapse`, `expand`, jeweils mit `on…`- / `off…`-Listenern.

## Tastatur (einklappbarer Modus)

- **Enter / Leertaste** auf dem Einklapp-**Knopf** — Ein- und Ausklappen umschalten. Der Titel ist kein Knopf und reagiert nicht auf Tasten.

## Native DOM-Events

Der Einklappknopf leitet Knopf-Events weiter; der Rumpf leitet `<div>`-Events weiter. Ein- und Ausklappen wird ansonsten durch den eigenen Knopf ausgelöst.

## Globale Konfiguration

```ts
import { configHxPanel } from '@hxbl/components';
configHxPanel({ border: true, borderRadius: 'md', bodyColumns: 12, restoreScroll: true });
```

## Einklappbares Panel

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

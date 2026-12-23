# Tabs

## Grundlegende Verwendung

Tab-Inhalte mit Kopfzeilen-Navigation und Wechsel des Rumpfs. Jeder Tab wird als Objekt im `content`-Array definiert.

Der Aktiv-Indikator und das Scrollen der Kopfzeile verwenden logische Offsets. In RTL-Richtung werden die Tabs von rechts nach links angeordnet, der Indikator wird vom Inline-Start-Rand (rechts) positioniert und das „Mehr“-Dropdown für den Überlauf haftet am Inline-Ende (links).

```tsx
<HxTabs
  $model={form}
  content={[
    { mark: 'general', header: 'General', body: <GeneralTab />, defaultActive: true },
    { mark: 'security', header: 'Security', body: <SecurityTab /> },
    { mark: 'billing', header: 'Billing', body: <BillingTab />,
      $disabled: {on: 'canBill', handle: (_ev, m) => !m.canBill, default: (m) => !m.canBill} },
  ]}
  border
  borderRadius="md"
  contentPaddingX="lg"
  restoreScroll
/>
```

## Props

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reaktives Modell, wird an alle Tab-Rümpfe übergeben |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Verschachtelter Pfad des Modellfelds |
| `content` | `HxTab[]` | **erforderlich** | Array von Tab-Definitionen |
| `border` | `boolean` | `false` | Rahmen um Kopfzeilenleiste und Inhaltsbereich anzeigen; wenn aktiv, wird der gleitende Aktiv-Indikator ausgeblendet |
| `borderRadius` | `HxTabsBorderRadius` | — | Rahmenradius |
| `contentPaddingX` | `HxTabsPaddingX` | — | Horizontaler Abstand des Rumpfs. Der 12px-Fallback gilt nur, wenn weder `padding-x` noch `padding-y` gesetzt ist |
| `contentPaddingT` | `HxTabsPaddingT` | — | Oberer Abstand des Rumpfs |
| `contentPaddingB` | `HxTabsPaddingB` | — | Unterer Abstand des Rumpfs |
| `contentContainerType` | `'block' \| 'flex' \| 'grid'` | `'grid'` | CSS-Display für den Inhalt des Tab-Rumpfs |
| `restoreScroll` | `boolean` | `true` | Scrollposition wiederherstellen, wenn zu einem zuvor angezeigten Tab zurückgekehrt wird |

## HxTab-Definition

Jedes Element in `content`:

| Prop | Typ | Erforderlich | Beschreibung |
|------|------|----------|-------------|
| `mark` | `string` | nein | Eindeutige Kennung für programmatische Navigation und als Wert von `data-hx-tab-mark` |
| `header` | `ReactNode` | nein | Inhalt, der in der Tab-Kopfzeile gerendert wird |
| `body` | `ReactNode` | nein | Inhalt, der gerendert wird, wenn dieser Tab aktiv ist |
| `defaultActive` | `boolean` | nein | Anfangs aktiver Tab; andernfalls ist der erste Tab aktiv |
| `$visible` | `VisiblePropValue<T>` | nein | Boolean, Funktion, ausgewertet beim Mounten / Neu-Rendern des Elternteils, oder `{on, handle}`-Monitor. Verborgene Tabs werden weiterhin mit `data-hx-visible="no"` gerendert; ihre Rümpfe bleiben gemountet (inaktive Rümpfe haben `display: none`), sodass der Tab-Zustand erhalten bleibt. Verborgene Tabs gelangen nie in das „Mehr“-Überlauf-Dropdown und können nicht aktiviert werden, auch nicht über `active()`. Wird der aktive Tab verborgen, springt die Aktivierung automatisch zum nächstgelegenen verfügbaren Tab |
| `$disabled` | `DisabledPropValue<T>` | nein | Boolean, Funktion, ausgewertet beim Mounten / Neu-Rendern des Elternteils, oder `{on, handle}`-Monitor — kann nicht ausgewählt werden; wird ein aktiver Tab deaktiviert, springt die Aktivierung auf dieselbe Weise weiter |

## Unterkomponenten

Die internen `HxTabsHeader` / `HxTabsBody` / `HxTabHeader` / `HxTabBody` werden **nicht** aus dem Paket-Barrel exportiert.

- **`HxTabsHeader`** — Zeile der Tab-Kopfzeilen, einschließlich des gleitenden Aktiv-Indikators und des „Mehr“-Überlauf-Selektors
- **`HxTabsBody`** — Container für alle Tab-Rümpfe
- **`HxTabHeader`** — Einzelne Tab-Kopfzeile (Klick oder Tastatur zum Wechseln)
- **`HxTabBody`** — Einzelner Tab-Rumpf; inaktive Rümpfe bleiben gemountet und werden mit `display: none` ausgeblendet

## Tastaturnavigation

- **Enter / Leertaste** — Fokussierte Tab-Kopfzeile aktivieren
- **Tab** — Fokus mit der normalen Reihenfolge des Browsers in die Kopfzeilenzeile / den aktiven Tab-Inhalt bewegen

Es gibt keine Navigation mit Pfeil links/rechts auf Gruppenebene. Jede Kopfzeile ist ein eigener Tab-Stopp.

## Hooks

- `useHxTabs()` — ereignisgesteuerter Container-Kontext: `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged`, jeweils mit `on…`- / `off…`-Listenern
- `useHxTabHeader()` — ereignisgesteuerter Tab-Kopfzeilen-Kontext: `checkActive`, `active`, nur Listener-Registrierung
- `useHxTabBody()` — ereignisgesteuerter Tab-Rumpf-Kontext: `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` — ermöglicht einer Komponente innerhalb eines Tabs, selbst einen Tab zu aktivieren

Diese Hooks werden aus dem Paket-Barrel exportiert. Von außerhalb eines Tabs-Teilbaums erreichst du sie über die Hierarchie: `findClosestHxTabs(useHxContext())` / `findClosestHxTabBody(useHxContext())` (siehe [Hooks](/components/hooks#usehxhierarchy)).

## Native DOM-Events

Alle Events werden weitergeleitet. In der Praxis wird das Umschalten von Tabs intern über Klicks auf Kopfzeilen und Tastaturnavigation behandelt. `onClick` auf Tab-Kopfzeilen ist verfügbar, aber meist unnötig — reagiere stattdessen über `$model`-Bindungen oder den gemeinsamen Kontext.

## Globale Konfiguration

```ts
import { configHxTabs } from '@hxbl/components';
configHxTabs({ restoreScroll: true, containerType: 'grid' });
```

## Deaktivierter Tab

## Rahmenlos

`border` ist standardmäßig aus: Der gleitende Aktiv-Indikator wird angezeigt und weder Kopfzeile noch Rumpf erhalten einen Rahmen.

## Überlauf-„Mehr“-Tabs

Wenn in der Kopfzeile der Platz ausgeht, klappen die übrigen Tabs in ein „Mehr“-Dropdown, das am Inline-Ende fixiert ist (in RTL am linken Rand).

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({canBill: false});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{
				mark: 'billing',
				header: 'Billing',
				body: <div style={{padding: 12}}>Billing requires the billing role.</div>,
				$disabled: {on: 'canBill', handle: (_event, m) => !(m as {canBill?: boolean}).canBill, default: (m) => !(m as {canBill?: boolean}).canBill}
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{
				mark: 'general',
				header: 'General',
				body: <div style={{padding: 12}}>General settings.</div>,
				defaultActive: true
			},
			{
				mark: 'security',
				header: 'Security',
				body: <div style={{padding: 12}}>Security settings.</div>
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: borderless

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{mark: 'security', header: 'Security', body: <div style={{padding: 12}}>Security settings.</div>},
			{mark: 'billing', header: 'Billing', body: <div style={{padding: 12}}>Billing settings.</div>}
		]}
	/>
);
```


#### Demo: overflow

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<div style={{width: 420}}>
		<HxTabs
			$model={model}
			content={[
			{mark: 'tab-0', header: 'Overview', body: <div style={{padding: 12}}>Overview content.</div>, defaultActive: true},
			{mark: 'tab-1', header: 'Members', body: <div style={{padding: 12}}>Members content.</div>},
			{mark: 'tab-2', header: 'Billing', body: <div style={{padding: 12}}>Billing content.</div>},
			{mark: 'tab-3', header: 'Security', body: <div style={{padding: 12}}>Security content.</div>},
			{mark: 'tab-4', header: 'Integrations', body: <div style={{padding: 12}}>Integrations content.</div>},
			{mark: 'tab-5', header: 'Notifications', body: <div style={{padding: 12}}>Notifications content.</div>},
			{mark: 'tab-6', header: 'Audit log', body: <div style={{padding: 12}}>Audit log content.</div>},
			{mark: 'tab-7', header: 'API keys', body: <div style={{padding: 12}}>API keys content.</div>},
			{mark: 'tab-8', header: 'Danger zone', body: <div style={{padding: 12}}>Danger zone content.</div>}
			]}
		/>
	</div>
);
```

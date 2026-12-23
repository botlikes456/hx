# Button

## Grundlegende Verwendung

Rendert `<button type="button">`. Der primäre Aktionsauslöser in Formularen und Dialogen.

```tsx
// Basic click handler
<HxButton text="Submit" onClick={() => submit()} />

// Variants
<HxButton text="Delete" color="danger" variant="outline" onClick={remove} />
<HxButton text="Cancel" variant="ghost" onClick={close} />
<HxButton text="Learn More" variant="link" />

// i18n: static text only resolves with the ~ prefix
<HxButton text="~Common.Save" />

// Model value translated (valueUseI18N only applies when the text comes from $field)
<HxButton $model={form} $field="label" valueUseI18N />

// Reactive disabled
<HxButton text="Save"
          $disabled={{on: 'dirty', handle: (_ev, m) => !m.dirty, default: (m) => !m.dirty}} />

// Model-bound text
<HxButton $model={form} $field="submitLabel" onClick={submit} />
```

## Props

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Inhalt des Button-Labels |
| `color` | `HxColor` | `'primary'` | Farbschema |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | Visueller Stil |
| `uppercase` | `boolean` | `true` | CSS `text-transform: uppercase`. Wenn der Text aus `$field` kommt, wird es abgeschaltet, sofern `valueUseI18N` nicht gesetzt ist |
| `valueUseI18N` | `boolean` | `false` | i18n-Übersetzung auf den Modellfeldwert anwenden, wenn `$field` gesetzt ist. Hat keine Wirkung, wenn `text` verwendet wird |
| `$model` | `HxObject<T>` | — | Reaktives Modell für Wert-/Deaktiviert-Bindung |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Wenn gesetzt, wird der Button-Text aus diesem Modellfeld gelesen und `text` ignoriert; `uppercase` wird abgeschaltet, sofern `valueUseI18N` nicht gesetzt ist |
| `$visible` | `VisiblePropValue<T>` | `true` | Dieselben drei Formen wie `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | Boolean, Funktion (ausgewertet beim Mounten / erneuten Rendern des Parents) oder `{on, handle}`-Monitor für modellgesteuerten Zustand |
| `$change` | `ChangePropValue<T>` | — | Listener, die mit `(event, model, context)` aufgerufen werden, wenn sich ein überwachter Pfad ändert |

## Native DOM-Events

`onClick` ist das primäre Event für Button. Alle anderen Standard-`<button>`-Events werden durchgereicht, aber selten benötigt:

`onClick` ist durch den Mechanismus für wiederholte Events (AEMT) gesichert: Solange ein Handler
noch läuft, wird ein zweiter `click` auf denselben Button ignoriert. Ein synchroner
Handler gibt den Schutz frei, sobald er zurückkehrt; ein Handler, der ein Promise zurückgibt,
hält ihn, bis das Promise erfüllt ist. Siehe
[Dienstprogramme](/components/utilities#repeated-event-guard) für die Schutzregeln.

**Häufig verwendet**: `onClick`.

**Verfügbar, aber meist unnötig** (die Komponente behandelt dies intern): value/disabled über `$model`/`$disabled`.

**Verfügbar, falls nötig**: `onFocus`, `onBlur`, `onKeyDown`, `onKeyUp`, `onMouseEnter`, `onMouseLeave`, `onMouseDown`, `onMouseUp`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`.

**Ausgeschlossene native Attribute**: `disabled` (verwende `$disabled`), `type` (fest auf `"button"`), `value`, `color`, `children`, `defaultValue`, `defaultChecked`, `radioGroup`, `prefix`.

Alle anderen Standard-`<button>`-Attribute (einschließlich `autoFocus`, `form`, `name`) werden durchgereicht.

## Globale Konfiguration

```ts
import { configHxButton } from '@hxbl/components';
configHxButton({ color: 'primary', variant: 'solid', uppercase: true });
```

## Reaktiver Zustand

## Alle Stile

Jede Kombination aus `color` × `variant`. Buttons sind standardmäßig in Großbuchstaben (`uppercase`-Prop); `link` ignoriert die Füllung und verhält sich wie Inline-Text.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex} from '@hxbl/components';

const model = ERO.reactive({locked: true});

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton $model={model} text="Save" $disabled={{on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: (m) => Boolean((m as {locked?: boolean}).locked)}}/>
		<HxButton text="Force save" variant="outline"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxButton text="Primary"/>
		<HxButton text="Danger" color="danger" variant="outline"/>
		<HxButton text="Ghost" variant="ghost"/>
		<HxButton text="Link" variant="link"/>
		<HxButton text="Disabled" $disabled/>
	</div>
);
```


#### Demo: styles

```tsx
import {Fragment} from 'react';
import {HxButton, HxLabel} from '@hxbl/components';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;
const variants = ['solid', 'outline', 'ghost', 'link'] as const;

export default () => (
	<div style={{display: 'grid', gridTemplateColumns: '80px repeat(4, auto)', gap: 8, alignItems: 'center'}}>
		<span/>
		{variants.map(variant => <HxLabel key={variant} text={variant}/>)}
		{colors.map(color => { return <Fragment key={color}>
			<HxLabel text={color}/>
			{variants.map(variant => (
				<HxButton key={variant} text={color} color={color} variant={variant}/>
			))}
		</Fragment>; })}
	</div>
);
```

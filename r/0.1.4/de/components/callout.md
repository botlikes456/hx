# Callout

## Grundlegende Verwendung

Inline-Alert-Nachricht mit Icon und Text.

```tsx
<HxCallout kind="info" message="Changes saved." />
<HxCallout kind="success" message="Operation completed." />
<HxCallout kind="warn" message="Subscription expires in 3 days." />
<HxCallout kind="error" message="Payment failed." />
<HxCallout kind="question" message="Proceed with deletion?" />

// Custom icon
<HxCallout kind={<CustomWarning />} message="Custom callout" />
```

## Props

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `kind` | `HxCalloutKind \| ReactNode` | — | `'info'`, `'success'`, `'question'`, `'warn'`, `'error'` oder ein benutzerdefiniertes Icon-Element |
| `message` | `ReactNode` | — | Nachrichteninhalt |

`HxCalloutProps` erweitert `HxFlexProps` (außer `direction`, `wrap` und `children`), sodass `$model`, `$field`, `justifyContent`, `alignItems`, `alignContent`, `gapX`, `gapY`, `border`, `borderRadius`, `paddingX/T/B`, Flex-/Grid-Zell-Props und die Durchreichung von Datenattributen alle akzeptiert werden. `configHxCallout` liefert Standardwerte für `border`, `borderRadius` und Padding.

## Art-Zuordnungen

| `kind` | Icon | Farbe |
|--------|------|-------|
| `'info'` | `Info` | blau |
| `'success'` | `Success` | grün |
| `'question'` | `Question` | primary (blau) |
| `'warn'` | `Exclamation` | gelb |
| `'error'` | `Error` | rot |

## Native DOM-Events

Alle Standard-`<div>`-Events werden durchgereicht. Callout ist ein reines Anzeigeelement — braucht in der Praxis selten Event-Listener.

## Globale Konfiguration

```ts
import { configHxCallout } from '@hxbl/components';
configHxCallout({border: false, borderRadius: 'lg', paddingX: 'xl', paddingT: 'xl', paddingB: 'xl'});
```

## Art „Question“

#### Demo: advanced

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{width: 360}}>
		<HxCallout kind="question" message="Proceed with deletion?"/>
	</div>
);
```


#### Demo: basic

```tsx
import {HxCallout} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8, width: 360}}>
		<HxCallout kind="info" message="Changes saved."/>
		<HxCallout kind="success" message="Operation completed."/>
		<HxCallout kind="warn" message="Subscription expires in 3 days."/>
		<HxCallout kind="error" message="Payment failed."/>
	</div>
);
```

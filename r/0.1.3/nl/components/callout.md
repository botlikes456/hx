# Callout

## Basisgebruik

Inline waarschuwingsbericht met pictogram en tekst.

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

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `kind` | `HxCalloutKind \| ReactNode` | — | `'info'`, `'success'`, `'question'`, `'warn'`, `'error'`, of een aangepast pictogramelement |
| `message` | `ReactNode` | — | Berichtinhoud |

`HxCalloutProps` breidt `HxFlexProps` uit (behalve `direction`, `wrap` en `children`), dus `$model`, `$field`, `justifyContent`, `alignItems`, `alignContent`, `gapX`, `gapY`, `border`, `borderRadius`, `paddingX/T/B`, flex-/gridcel-props en de doorgegeven data-attributen worden allemaal geaccepteerd. `configHxCallout` voorziet in standaardwaarden voor `border`, `borderRadius` en padding.

## Koppelingen per soort

| `kind` | Icoon | Kleur |
|--------|------|-------|
| `'info'` | `Info` | blauw |
| `'success'` | `Success` | groen |
| `'question'` | `Question` | primair (blauw) |
| `'warn'` | `Exclamation` | geel |
| `'error'` | `Error` | rood |

## Native DOM-events

Alle standaard `<div>`-events worden doorgegeven. Callout is een element dat alleen voor weergave dient — heeft in de praktijk zelden eventlisteners nodig.

## Globale configuratie

```ts
import { configHxCallout } from '@hxbl/components';
configHxCallout({border: false, borderRadius: 'lg', paddingX: 'xl', paddingT: 'xl', paddingB: 'xl'});
```

## Vraagvariant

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

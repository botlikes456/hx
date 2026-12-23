# Badge

## Basisgebruik

Kleine tag/pill voor statusaanduiding. Rendert `<span>`.

```tsx
<HxBadge text="New" color="success" />
<HxBadge text="Draft" color="warn" variant="outline" size="std" />
<HxBadge text="Archived" color="waive" variant="dashed" />
<HxBadge text="~Status.Active" />

// Model-bound — text reflects field value
<HxBadge $model={form} $field="status" color="primary" />
```

## Props

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Inhoud van de badge |
| `color` | `HxColor` | `'primary'` | Tekst- en achtergrondkleur |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | Visuele stijl |
| `size` | `'sm' \| 'std'` | `'sm'` | Maatvariant |
| `borderRadius` | `HxBadgeBorderRadius` | `'round'` | Hoekradius. `'round'` = volledig afgeronde pill |
| `paddingX` | `HxLabelPaddingX` | `'md'` | Horizontale padding |
| `valueUseI18N` | `boolean` | `false` | i18n toepassen op de waarde uit `$model` / `$field` |
| `$model` | `HxObject<T>` | — | Reactief model |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Pad naar een modelfeld voor reactieve tekst |

Plus alle `HxLabel`-props behalve `opaque`, `borderRadius`. `variant="solid"` (de standaard) rendert het onderliggende label opaque, zodat de kleur de badge vult; `outline` en `dashed` doen dat niet.

## Native DOM-events

Alle standaard `<span>`-events worden doorgegeven: `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onFocus`, `onBlur`. In de praktijk is Badge meestal een element dat alleen voor weergave dient.

## Globale configuratie

Stelt de standaarden in voor elke `HxBadge`. Standaarden worden tijdens het renderen gelezen, dus configuratie geldt globaal en onmiddellijk; een prop die aan een badge wordt meegegeven, wint altijd.

```ts
import { configHxBadge } from '@hxbl/components';

configHxBadge({
  color: 'primary',       // default: primary
  variant: 'solid',       // default: solid
  size: 'sm',             // default: sm
  borderRadius: 'round',  // default: round
  paddingX: 'md',         // default: md
});
```

## Statusvarianten

#### Demo: advanced

```tsx
import {HxBadge, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxBadge text="Active" color="success"/>
		<HxBadge text="Pending" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Failed" color="danger"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxBadge} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxBadge text="New" color="success"/>
		<HxBadge text="Draft" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Primary" color="primary"/>
		<HxBadge text="Danger" color="danger"/>
	</div>
);
```

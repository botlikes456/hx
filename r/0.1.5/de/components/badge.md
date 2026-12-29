# Badge

## Grundlegende Verwendung

Kleines Tag/Pille für Statusanzeigen. Rendert `<span>`.

```tsx
<HxBadge text="New" color="success" />
<HxBadge text="Draft" color="warn" variant="outline" size="std" />
<HxBadge text="Archived" color="waive" variant="dashed" />
<HxBadge text="~Status.Active" />

// Model-bound — text reflects field value
<HxBadge $model={form} $field="status" color="primary" />
```

## Props

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | Badge-Inhalt |
| `color` | `HxColor` | `'primary'` | Text- und Hintergrundfarbe |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | Visueller Stil |
| `size` | `'sm' \| 'std'` | `'sm'` | Größenvariante |
| `borderRadius` | `HxBadgeBorderRadius` | `'round'` | Eckenradius. `'round'` = vollständig abgerundete Pille |
| `paddingX` | `HxLabelPaddingX` | `'md'` | Horizontales Padding |
| `valueUseI18N` | `boolean` | `false` | i18n auf den aus `$model` / `$field` gelesenen Wert anwenden |
| `$model` | `HxObject<T>` | — | Reaktives Modell |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Modellfeldpfad für reaktiven Text |

Dazu alle `HxLabel`-Props außer `opaque` und `borderRadius`. `variant="solid"` (der Standard) rendert das zugrunde liegende Label deckend, sodass die Farbe das Badge füllt; `outline` und `dashed` nicht.

## Native DOM-Events

Alle Standard-`<span>`-Events werden durchgereicht: `onClick`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onFocus`, `onBlur`. In der Praxis ist Badge meist ein reines Anzeigeelement.

## Globale Konfiguration

Setzt die Standardwerte für jedes `HxBadge`. Standards werden zur Renderzeit gelesen, sodass die Konfiguration global und sofort gilt; eine an ein Badge übergebene Prop gewinnt immer.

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

# Box

## Grundlegende Verwendung

Der einfachste Layout-Container — ein `<div>` mit konfigurierbarem Rahmen, Padding und Eckenradius.

```tsx
<HxBox border borderRadius="md" paddingX="lg" paddingT="md" paddingB="md">
  <p>Boxed content</p>
</HxBox>

<HxBox paddingX="sm">
  <HxLabel text="Padded content" />
</HxBox>
```

## Props

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reaktives Modell (automatisch an Kinder weitergegeben) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Modellfeldpfad |
| `border` | `boolean` | `false` | Rahmen anzeigen |
| `borderRadius` | `HxBorderRadius` | — | Radius-Token für den Rahmen |
| `paddingX` | `HxPadding` | — | Horizontales Padding |
| `paddingY` | `HxPadding` | — | Vertikales Padding |
| `paddingT` | `HxPadding` | — | Padding oben |
| `paddingB` | `HxPadding` | — | Padding unten |

Box deklariert eigene Standardwerte für Padding oben/unten, sodass `paddingY` von ihnen überschattet wird — verwende stattdessen `paddingT` und `paddingB` zusammen.

Alle `HxCommonProps` werden ebenfalls akzeptiert: Breiten-/Höhenbeschränkungen, Margins, Flex-/Grid-Zell-Props, `color` und die `data-hx-*`-Durchreichung.

## Native DOM-Events

Alle Standard-`<div>`-Events werden durchgereicht: `onClick`, `onScroll`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`.

In der Praxis brauchen Layout-Container selten DOM-Event-Listener.

## Globale Konfiguration

```ts
import { configHxBox } from '@hxbl/components';
configHxBox({ border: false });
```

## Karten-Layout

#### Demo: advanced

```tsx
import {HxBox, HxButton, HxFlex, HxLabel} from '@hxbl/components';

export default () => (
	<HxBox border borderRadius="md" paddingX="md" paddingT="md" paddingB="md" style={{width: 260}}>
		<HxFlex direction="dir-y" gapY="sm" alignItems="start">
			<HxLabel text="Project settings"/>
			<HxLabel text="Manage members and permissions."/>
			<HxButton text="Open"/>
		</HxFlex>
	</HxBox>
);
```


#### Demo: basic

```tsx
import {HxBox, HxLabel} from '@hxbl/components';

export default () => (
	<HxBox border borderRadius="md" paddingX="md" paddingT="md" paddingB="md" style={{width: 240}}>
		<HxLabel text="Boxed content"/>
	</HxBox>
);
```

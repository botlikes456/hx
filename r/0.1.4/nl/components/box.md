# Box

## Basisgebruik

De eenvoudigste layoutcontainer — een `<div>` met configureerbare rand, padding en hoekradius.

```tsx
<HxBox border borderRadius="md" paddingX="lg" paddingT="md" paddingB="md">
  <p>Boxed content</p>
</HxBox>

<HxBox paddingX="sm">
  <HxLabel text="Padded content" />
</HxBox>
```

## Props

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Reactief model (automatisch doorgegeven aan kinderen) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Pad naar een modelfeld |
| `border` | `boolean` | `false` | Een rand tonen |
| `borderRadius` | `HxBorderRadius` | — | Token voor hoekradius |
| `paddingX` | `HxPadding` | — | Horizontale padding |
| `paddingY` | `HxPadding` | — | Verticale padding |
| `paddingT` | `HxPadding` | — | Bovenste padding |
| `paddingB` | `HxPadding` | — | Onderste padding |

Box declareert zijn eigen standaardwaarden voor bovenste/onderste padding, dus `paddingY` wordt daardoor overschaduwd — gebruik in plaats daarvan `paddingT` en `paddingB` samen.

Alle `HxCommonProps` worden ook geaccepteerd: breedte-/hoogtebeperkingen, marges, flex-/gridcel-props, `color` en de doorgegeven `data-hx-*`-attributen.

## Native DOM-events

Alle standaard `<div>`-events worden doorgegeven: `onClick`, `onScroll`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`.

In de praktijk hebben layoutcontainers zelden DOM-eventlisteners nodig.

## Globale configuratie

```ts
import { configHxBox } from '@hxbl/components';
configHxBox({ border: false });
```

## Kaartlayout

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

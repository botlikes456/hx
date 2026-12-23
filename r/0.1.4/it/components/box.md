# Box

## Utilizzo base

Il contenitore di layout più semplice — un `<div>` con bordo, padding e raggio del bordo configurabili.

```tsx
<HxBox border borderRadius="md" paddingX="lg" paddingT="md" paddingB="md">
  <p>Boxed content</p>
</HxBox>

<HxBox paddingX="sm">
  <HxLabel text="Padded content" />
</HxBox>
```

## Props

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Modello reattivo (auto-propagato ai figli) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Percorso del campo del modello |
| `border` | `boolean` | `false` | Mostra un bordo |
| `borderRadius` | `HxBorderRadius` | — | Token di dimensione del raggio del bordo |
| `paddingX` | `HxPadding` | — | Padding orizzontale |
| `paddingY` | `HxPadding` | — | Padding verticale |
| `paddingT` | `HxPadding` | — | Padding superiore |
| `paddingB` | `HxPadding` | — | Padding inferiore |

Box dichiara i propri valori predefiniti per padding superiore/inferiore, quindi `paddingY` viene ombreggiato da essi — usa invece `paddingT` e `paddingB` insieme.

Sono accettate anche tutte le `HxCommonProps`: vincoli di larghezza/altezza, margini, prop di cella flex/grid, `color` e pass-through `data-hx-*`.

## Eventi DOM nativi

Tutti gli eventi standard di `<div>` vengono inoltrati: `onClick`, `onScroll`, `onMouseDown`, `onMouseUp`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onKeyDown`, `onKeyUp`, `onFocus`, `onBlur`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`.

Nella pratica, i contenitori di layout raramente hanno bisogno di listener di eventi DOM.

## Configurazione globale

```ts
import { configHxBox } from '@hxbl/components';
configHxBox({ border: false });
```

## Layout a card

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

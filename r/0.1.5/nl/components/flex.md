# Flex

## Basisgebruik

Flexboxcontainer met besturing voor richting, uitlijning, ruimte en padding. Rendert `<div>`.

```tsx
// Horizontal row, centered items
<HxFlex direction="dir-x" justifyContent="center" alignItems="center" gapX="md">
  <HxButton text="Cancel" />
  <HxButton text="Save" />
</HxFlex>

// Vertical stack with gap
<HxFlex direction="dir-y" gapY="sm" paddingX="lg">
  <HxInput $model={form} $field="name" />
  <HxInput $model={form} $field="email" />
</HxFlex>

// No-wrap, space-between
<HxFlex wrap={false} justifyContent="space-between" paddingX="md">
  <HxLabel text="Title" />
  <HxButton text="Edit" variant="ghost" />
</HxFlex>

// Alignment examples
<HxFlex alignItems="start">Top-aligned items</HxFlex>
<HxFlex alignItems="stretch">Full-height items</HxFlex>
<HxFlex alignItems="baseline">Baseline-aligned text</HxFlex>
```

## Props

| Prop | Type | Standaard | Beschrijving |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Flexrichting (rij / kolom) |
| `wrap` | `boolean` | `true` | `flex-wrap` inschakelen |
| `justifyContent` | `'start' \| 'end' \| 'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'normal'` | `'normal'` | Uitlijning op de hoofd-as |
| `alignItems` | `'start' \| 'end' \| 'center' \| 'baseline' \| 'stretch' \| 'normal'` | `'normal'` | Uitlijning op de kruis-as |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around'` | `'normal'` | Uitlijning op de kruis-as bij meerdere regels |
| `border` | `boolean` | `false` | Rand tonen |
| `borderRadius` | `HxBorderRadius` | — | Hoekradius |
| `gapX` | `HxGap` | — | Horizontale ruimte (`column-gap`) |
| `gapY` | `HxGap` | — | Verticale ruimte (`row-gap`) |
| `paddingX` | `HxPadding` | — | Horizontale padding |
| `paddingY` | `HxPadding` | — | Verticale padding |
| `paddingT` | `HxPadding` | — | Bovenste padding |
| `paddingB` | `HxPadding` | — | Onderste padding |

| `$model` | `HxObject<T>` | — | Reactief model (automatisch doorgegeven aan kinderen) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Pad naar een modelfeld |

Alle `HxCommonProps` worden ook geaccepteerd: breedte-/hoogtebeperkingen, marges, randen, flex-/gridcelprops (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`), `color` en de doorgegeven `data-hx-*`-attributen.

## Native DOM-events

Alle standaard `<div>`-events worden doorgegeven. Als layoutcontainer zijn DOM-eventlisteners in de praktijk zelden nodig.

## Globale configuratie

```ts
import { configHxFlex } from '@hxbl/components';
configHxFlex({ direction: 'dir-x', wrap: true, alignItems: 'center' });
```

## Verticale stapel

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxInput} from '@hxbl/components';

const model = ERO.reactive({name: '', email: ''});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" style={{width: 240}}>
		<HxInput $model={model} $field="name" placeholder="Name"/>
		<HxInput $model={model} $field="email" placeholder="Email"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm" alignItems="center">
		<HxButton text="Cancel" variant="outline"/>
		<HxButton text="Save"/>
	</HxFlex>
);
```

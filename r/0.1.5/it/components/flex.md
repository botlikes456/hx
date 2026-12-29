# Flex

## Utilizzo base

Contenitore Flexbox con controlli di direzione, allineamento, spaziatura e padding. Renderizza `<div>`.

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

| Prop | Tipo | Predefinito | Descrizione |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Direzione flex (riga / colonna) |
| `wrap` | `boolean` | `true` | Abilita `flex-wrap` |
| `justifyContent` | `'start' \| 'end' \| 'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'normal'` | `'normal'` | Allineamento sull'asse principale |
| `alignItems` | `'start' \| 'end' \| 'center' \| 'baseline' \| 'stretch' \| 'normal'` | `'normal'` | Allineamento sull'asse trasversale |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around'` | `'normal'` | Allineamento trasversale multi-riga |
| `border` | `boolean` | `false` | Mostra il bordo |
| `borderRadius` | `HxBorderRadius` | — | Raggio del bordo |
| `gapX` | `HxGap` | — | Spazio orizzontale (`column-gap`) |
| `gapY` | `HxGap` | — | Spazio verticale (`row-gap`) |
| `paddingX` | `HxPadding` | — | Padding orizzontale |
| `paddingY` | `HxPadding` | — | Padding verticale |
| `paddingT` | `HxPadding` | — | Padding superiore |
| `paddingB` | `HxPadding` | — | Padding inferiore |

| `$model` | `HxObject<T>` | — | Modello reattivo (auto-propagato ai figli) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Percorso del campo del modello |

Sono accettate anche tutte le `HxCommonProps`: vincoli di larghezza/altezza, margini, bordi, prop di cella flex/grid (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`), `color` e pass-through `data-hx-*`.

## Eventi DOM nativi

Tutti gli eventi standard di `<div>` vengono inoltrati. Essendo un contenitore di layout, i listener di eventi DOM raramente sono necessari nella pratica.

## Configurazione globale

```ts
import { configHxFlex } from '@hxbl/components';
configHxFlex({ direction: 'dir-x', wrap: true, alignItems: 'center' });
```

## Stack verticale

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

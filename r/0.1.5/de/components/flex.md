# Flex

## Grundlegende Verwendung

Flexbox-Container mit Richtung, Ausrichtung, Abstand und Padding. Rendert `<div>`.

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

| Prop | Typ | Standard | Beschreibung |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Flex-Richtung (Zeile / Spalte) |
| `wrap` | `boolean` | `true` | `flex-wrap` aktivieren |
| `justifyContent` | `'start' \| 'end' \| 'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'normal'` | `'normal'` | Ausrichtung der Hauptachse |
| `alignItems` | `'start' \| 'end' \| 'center' \| 'baseline' \| 'stretch' \| 'normal'` | `'normal'` | Ausrichtung der Querachse |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around'` | `'normal'` | Querachsenausrichtung mehrerer Zeilen |
| `border` | `boolean` | `false` | Rahmen anzeigen |
| `borderRadius` | `HxBorderRadius` | — | Eckenradius des Rahmens |
| `gapX` | `HxGap` | — | Horizontaler Abstand (`column-gap`) |
| `gapY` | `HxGap` | — | Vertikaler Abstand (`row-gap`) |
| `paddingX` | `HxPadding` | — | Horizontales Padding |
| `paddingY` | `HxPadding` | — | Vertikales Padding |
| `paddingT` | `HxPadding` | — | Padding oben |
| `paddingB` | `HxPadding` | — | Padding unten |

| `$model` | `HxObject<T>` | — | Reaktives Modell (automatisch an Kinder weitergegeben) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Modellfeldpfad |

Alle `HxCommonProps` werden ebenfalls akzeptiert: Breiten-/Höhenbeschränkungen, Margins, Rahmen, Flex-/Grid-Zell-Props (`fGrow`, `fAlignSelf`, `gRow`, `gRows`, `gCol`, `gCols`, `gJustifySelf`, `gAlignSelf`), `color` und die `data-hx-*`-Durchreichung.

## Native DOM-Events

Alle Standard-`<div>`-Events werden durchgereicht. Als Layout-Container brauchen sie in der Praxis selten DOM-Event-Listener.

## Globale Konfiguration

```ts
import { configHxFlex } from '@hxbl/components';
configHxFlex({ direction: 'dir-x', wrap: true, alignItems: 'center' });
```

## Vertikaler Stapel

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

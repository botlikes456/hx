# Separator

## Basic Usage

Visual divider line. Renders `<div>`.

```tsx
// Horizontal divider with vertical margin
<HxSeparator direction="dir-x" color="waive" marginY="md" />

// Vertical divider between inline elements
<HxFlex direction="dir-x" alignItems="center">
  <span>Left</span>
  <HxSeparator direction="dir-y" marginX="sm" />
  <span>Right</span>
</HxFlex>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Orientation. `'dir-x'` = horizontal, `'dir-y'` = vertical |
| `color` | `HxColor` | — | Line color |
| `size` | size token | — | Line length (horizontal) or height (vertical). Thickness is fixed at 1px |
| `marginX` | size token | `none` | Horizontal margin |
| `marginY` | size token | `none` | Vertical margin |
| `$model` | `HxObject<T>` | — | Reactive model |

## Native DOM Events

All standard `<div>` events forwarded. As a visual divider, DOM event listeners are rarely needed in practice.

## Global Config

```ts
import { configHxSeparator } from '@hxbl/components';
configHxSeparator({ color: 'waive' });
```

## Vertical Divider

#### Demo: advanced

```tsx
import {HxFlex, HxSeparator} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" alignItems="center" gapX="sm" style={{width: 240}}>
		<span>Left</span>
		<HxSeparator direction="dir-y"/>
		<span>Middle</span>
		<HxSeparator direction="dir-y"/>
		<span>Right</span>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxFlex, HxSeparator} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 12, width: 240}}>
		<span>Above</span>
		<HxSeparator direction="dir-x" color="waive"/>
		<HxFlex direction="dir-x" alignItems="center" gapX="sm">
			<span>Left</span>
			<HxSeparator direction="dir-y"/>
			<span>Right</span>
		</HxFlex>
	</div>
);
```

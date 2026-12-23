# Flex

## 基本的な使い方

方向、配置、間隔、padding を制御できる Flexbox コンテナ。`<div>` をレンダリングします。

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

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | Flex の方向（行 / 列） |
| `wrap` | `boolean` | `true` | `flex-wrap` を有効化 |
| `justifyContent` | `'start' \| 'end' \| 'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'normal'` | `'normal'` | 主軸方向の配置 |
| `alignItems` | `'start' \| 'end' \| 'center' \| 'baseline' \| 'stretch' \| 'normal'` | `'normal'` | 交差軸方向の配置 |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around'` | `'normal'` | 複数行の交差軸方向の配置 |
| `border` | `boolean` | `false` | ボーダーを表示 |
| `borderRadius` | `HxBorderRadius` | — | 角の丸み |
| `gapX` | `HxGap` | — | 水平方向の間隔（`column-gap`） |
| `gapY` | `HxGap` | — | 垂直方向の間隔（`row-gap`） |
| `paddingX` | `HxPadding` | — | 水平方向の padding |
| `paddingY` | `HxPadding` | — | 垂直方向の padding |
| `paddingT` | `HxPadding` | — | 上方向の padding |
| `paddingB` | `HxPadding` | — | 下方向の padding |

| `$model` | `HxObject<T>` | — | リアクティブモデル（子に自動的に伝播） |
| `$field` | `ModelPath<T> \| HxDataPath` | — | モデルフィールドパス |

すべての `HxCommonProps` も受け付けられます: 幅/高さの制約、margin、ボーダー、flex/grid セル props（`fGrow`、`fAlignSelf`、`gRow`、`gRows`、`gCol`、`gCols`、`gJustifySelf`、`gAlignSelf`）、`color`、`data-hx-*` パススルー。

## ネイティブ DOM イベント

すべての標準 `<div>` イベントが転送されます。レイアウトコンテナとして、実際に DOM イベントリスナーが必要になることはほとんどありません。

## グローバル設定

```ts
import { configHxFlex } from '@hxbl/components';
configHxFlex({ direction: 'dir-x', wrap: true, alignItems: 'center' });
```

## 縦積み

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

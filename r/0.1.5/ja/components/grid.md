# Grid

## 基本的な使い方

CSS Grid コンテナ。`<div>` をレンダリングします。子は `gCols`（スパン）、`gCol`（開始）、`gRow`、`gRows`、`gJustifySelf`、`gAlignSelf` でセルの配置を設定します。同等の `data-hx-grid-cell-*` 属性も機能します。

```tsx
// Standard 12-column layout
<HxGrid columns={12} gapX="md" gapY="md">
  <HxDiv gCols={4}>Sidebar</HxDiv>
  <HxDiv gCols={8}>Main Content</HxDiv>
</HxGrid>

// 15-column with center alignment
<HxGrid columns={15} gapX="sm" justifyContent="center">
  <HxDiv gCols={5}>Column A</HxDiv>
  <HxDiv gCols={10}>Column B</HxDiv>
</HxGrid>

// With border, centered items
<HxGrid columns={12} border borderRadius="md" gapX="md" gapY="md">
  <HxDiv gCols={6}>Left</HxDiv>
  <HxDiv gCols={6}>Right</HxDiv>
</HxGrid>
```

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `columns` | `12 \| 15 \| 16` | `12` | グリッドの列数 |
| `justifyItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch'` | `'normal'` | アイテム自身のセル内でのインライン軸方向の配置 |
| `justifyContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | グリッドトラックのインライン軸方向の分散 |
| `alignItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'baseline'` | `'normal'` | 行内でのアイテムのブロック軸方向の配置 |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | 行のブロック軸方向の分散 |
| `border` | `boolean` | `false` | ボーダーを表示 |
| `borderRadius` | `HxBorderRadius` | — | 角の丸み |
| `gapX` | `HxGap` | `'md'` | 水平方向の間隔 |
| `gapY` | `HxGap` | — | 垂直方向の間隔 |
| `paddingX` / `paddingY` | `HxPadding` | — | 水平 / 垂直方向の padding |
| `paddingT` | `HxPadding` | — | 上方向の padding |
| `paddingB` | `HxPadding` | — | 下方向の padding |
| `$model` | `HxObject<T>` | — | リアクティブモデル（子に自動的に伝播） |
| `$field` | `ModelPath<T> \| HxDataPath` | — | モデルフィールドパス |

## ネイティブ DOM イベント

すべての標準 `<div>` イベントが転送されます。レイアウトコンテナとして、実際に DOM イベントリスナーが必要になることはほとんどありません。

## グローバル設定

```ts
import { configHxGrid } from '@hxbl/components';
configHxGrid({ columns: 12, gapX: 'md', borderRadius: 'md' });
```

## 中央揃えの列

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxGrid} from '@hxbl/components';

const model = ERO.reactive({});
const cell = {background: 'var(--hx-bg-color-hover)', padding: '8px 12px', borderRadius: 4};

export default () => (
	<HxGrid $model={model} columns={15} gapX="sm" justifyContent="center" style={{width: 420}}>
		<div data-hx-grid-cell-cols="5" style={cell}>5 / 15</div>
		<div data-hx-grid-cell-cols="10" style={cell}>10 / 15</div>
	</HxGrid>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxGrid} from '@hxbl/components';

const model = ERO.reactive({});
const cell = {
	background: 'var(--hx-bg-color-hover)',
	padding: '8px 12px',
	borderRadius: 4
};

export default () => (
	<HxGrid $model={model} columns={12} gapX="sm" gapY="sm" style={{width: 420}}>
		<div data-hx-grid-cell-cols="4" style={cell}>4 / 12</div>
		<div data-hx-grid-cell-cols="8" style={cell}>8 / 12</div>
		<div data-hx-grid-cell-cols="6" style={cell}>6 / 12</div>
		<div data-hx-grid-cell-cols="6" style={cell}>6 / 12</div>
	</HxGrid>
);
```

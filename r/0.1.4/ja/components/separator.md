# Separator

## 基本的な使い方

視覚的な区切り線。`<div>` をレンダリングします。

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

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | 向き。`'dir-x'` = 水平、`'dir-y'` = 垂直 |
| `color` | `HxColor` | — | 線の色 |
| `size` | サイズトークン | — | 線の長さ（水平）または高さ（垂直）。太さは 1px に固定 |
| `marginX` | サイズトークン | `none` | 水平方向の margin |
| `marginY` | サイズトークン | `none` | 垂直方向の margin |
| `$model` | `HxObject<T>` | — | リアクティブモデル |

## ネイティブ DOM イベント

すべての標準 `<div>` イベントが転送されます。視覚的な区切りとして、実際に DOM イベントリスナーが必要になることはほとんどありません。

## グローバル設定

```ts
import { configHxSeparator } from '@hxbl/components';
configHxSeparator({ color: 'waive' });
```

## 垂直区切り線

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

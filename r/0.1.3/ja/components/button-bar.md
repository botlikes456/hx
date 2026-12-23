# ButtonBar

## 基本的な使い方

ボタンを leading（左）と tailing（右）のセクションにグループ化する水平バー。`HxFlex` を継承します。

```tsx
<HxButtonBar
  leading={
    <>
      <HxButton text="Save" onClick={save} />
      <HxButton text="Save & Close" onClick={saveClose} />
    </>
  }
  tailing={
    <HxButton text="Cancel" variant="outline" onClick={close} />
  }
/>

// Compact variant (no horizontal padding)
<HxCompactButtonBar
  leading={<HxButton text="Back" variant="ghost" />}
  tailing={<HxButton text="Next" />}
/>
```

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `leading` | `ReactNode` | — | 左側のボタン |
| `tailing` | `ReactNode` | — | 右側のボタン |
| `gapX` | サイズトークン | `'xs'` | ボタン間の水平方向の間隔 |
| `gapY` | サイズトークン | `'xs'` | ボタン間の垂直方向の間隔 |
| `paddingX` | サイズトークン | `'lg'` | 水平方向の padding |
| `paddingT` | サイズトークン | `'md'` | 上方向の padding |
| `paddingB` | サイズトークン | `'md'` | 下方向の padding |

`justifyContent` と `children` を除くすべての `HxFlex` props を継承します。

## 配置ロジック

| 状態 | `justify-content` |
|-------|-------------------|
| `leading` と `tailing` の両方が存在 | `space-between` |
| `leading` のみ | `start` |
| `tailing` のみ | `end` |

値は `data-hx-justify-content` として書き込まれます（`flex-start` / `flex-end` ではなく `start` / `end`）。

## HxCompactButtonBar

`HxButtonBar` と同じですが、`paddingX`、`paddingT`、`paddingB` がすべて `'none'` に設定されます。`gapX` / `gapY` は `'xs'` のままです。

## ネイティブ DOM イベント

`HxFlex` と同じです: すべての `<div>` イベントが転送されますが、レイアウトコンテナではほとんど必要ありません。

## グローバル設定

```ts
import { configHxButtonBar } from '@hxbl/components';
configHxButtonBar({ gap: 'xs', paddingX: 'lg', paddingY: 'md' }); // config keys still use gap/paddingY
```

## グループ化されたボタン

#### Demo: advanced

```tsx
import {HxButton, HxButtonBar} from '@hxbl/components';

export default () => (
	<HxButtonBar
		leading={<>
			<HxButton text="New"/>
			<HxButton text="Import" variant="outline"/>
			<HxButton text="Export" variant="outline"/>
		</>}
		tailing={<>
			<HxButton text="Discard" variant="ghost"/>
			<HxButton text="Apply"/>
		</>}
	/>
);
```


#### Demo: basic

```tsx
import {HxButton, HxButtonBar} from '@hxbl/components';

export default () => (
	<HxButtonBar
		leading={<>
			<HxButton text="Save"/>
			<HxButton text="Save & Close" variant="outline"/>
		</>}
		tailing={<HxButton text="Cancel" variant="ghost"/>}
	/>
);
```

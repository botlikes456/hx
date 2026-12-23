# Box

## 基本的な使い方

最もシンプルなレイアウトコンテナ — ボーダー、padding、角の丸みを設定できる `<div>` です。

```tsx
<HxBox border borderRadius="md" paddingX="lg" paddingT="md" paddingB="md">
  <p>Boxed content</p>
</HxBox>

<HxBox paddingX="sm">
  <HxLabel text="Padded content" />
</HxBox>
```

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | リアクティブモデル（子に自動的に伝播） |
| `$field` | `ModelPath<T> \| HxDataPath` | — | モデルフィールドパス |
| `border` | `boolean` | `false` | ボーダーを表示 |
| `borderRadius` | `HxBorderRadius` | — | 角の丸みのサイズトークン |
| `paddingX` | `HxPadding` | — | 水平方向の padding |
| `paddingY` | `HxPadding` | — | 垂直方向の padding |
| `paddingT` | `HxPadding` | — | 上方向の padding |
| `paddingB` | `HxPadding` | — | 下方向の padding |

Box は独自の上下 padding のデフォルトを宣言しているため、`paddingY` はそれらに隠されてしまいます。代わりに `paddingT` と `paddingB` を組み合わせて使用してください。

すべての `HxCommonProps` も受け付けられます: 幅/高さの制約、margin、flex/grid セル props、`color`、`data-hx-*` パススルー。

## ネイティブ DOM イベント

すべての標準 `<div>` イベントが転送されます: `onClick`、`onScroll`、`onMouseDown`、`onMouseUp`、`onMouseEnter`、`onMouseLeave`、`onMouseMove`、`onMouseOver`、`onMouseOut`、`onKeyDown`、`onKeyUp`、`onFocus`、`onBlur`、`onTouchStart`、`onTouchEnd`、`onTouchMove`、`onPointerDown`、`onPointerUp`、`onPointerEnter`、`onPointerLeave`。

実際には、レイアウトコンテナが DOM イベントリスナーを必要とすることはほとんどありません。

## グローバル設定

```ts
import { configHxBox } from '@hxbl/components';
configHxBox({ border: false });
```

## カードレイアウト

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

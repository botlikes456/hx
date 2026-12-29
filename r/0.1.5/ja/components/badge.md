# Badge

## 基本的な使い方

ステータス表示用の小さなタグ/ピル。`<span>` をレンダリングします。

```tsx
<HxBadge text="New" color="success" />
<HxBadge text="Draft" color="warn" variant="outline" size="std" />
<HxBadge text="Archived" color="waive" variant="dashed" />
<HxBadge text="~Status.Active" />

// Model-bound — text reflects field value
<HxBadge $model={form} $field="status" color="primary" />
```

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | バッジの内容 |
| `color` | `HxColor` | `'primary'` | テキストと背景の色 |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | 見た目のスタイル |
| `size` | `'sm' \| 'std'` | `'sm'` | サイズバリアント |
| `borderRadius` | `HxBadgeBorderRadius` | `'round'` | 角の丸み。`'round'` = 完全に丸いピル |
| `paddingX` | `HxLabelPaddingX` | `'md'` | 水平方向の padding |
| `valueUseI18N` | `boolean` | `false` | `$model` / `$field` から読み取った値に i18n を適用します |
| `$model` | `HxObject<T>` | — | リアクティブモデル |
| `$field` | `ModelPath<T> \| HxDataPath` | — | リアクティブテキスト用のモデルフィールドパス |

`opaque`、`borderRadius` を除くすべての `HxLabel` props も受け付けます。`variant="solid"`（デフォルト）は下にあるラベルを不透明でレンダリングするため、色がバッジ全体を塗りつぶします。`outline` と `dashed` はそうしません。

## ネイティブ DOM イベント

すべての標準 `<span>` イベントが転送されます: `onClick`、`onMouseDown`、`onMouseUp`、`onMouseEnter`、`onMouseLeave`、`onMouseMove`、`onFocus`、`onBlur`。実際には、Badge は通常表示専用の要素です。

## グローバル設定

すべての `HxBadge` のデフォルトを設定します。デフォルトはレンダリング時に読み取られるため、設定はグローバルかつ即座に適用されます。バッジに渡された props が常に優先されます。

```ts
import { configHxBadge } from '@hxbl/components';

configHxBadge({
  color: 'primary',       // default: primary
  variant: 'solid',       // default: solid
  size: 'sm',             // default: sm
  borderRadius: 'round',  // default: round
  paddingX: 'md',         // default: md
});
```

## ステータスバリアント

#### Demo: advanced

```tsx
import {HxBadge, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxBadge text="Active" color="success"/>
		<HxBadge text="Pending" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Failed" color="danger"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxBadge} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxBadge text="New" color="success"/>
		<HxBadge text="Draft" color="warn" variant="outline"/>
		<HxBadge text="Archived" color="waive" variant="dashed"/>
		<HxBadge text="Primary" color="primary"/>
		<HxBadge text="Danger" color="danger"/>
	</div>
);
```

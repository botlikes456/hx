# Label

## 基本的な使い方

ホバー/アクティブ状態とオプションのモデルバインディングを備えたスタイル付きテキストラベル。`<span>` をレンダリングします。

```tsx
<HxLabel text="Username" />
<HxLabel text="~Common.Price" />

// Model-bound with value format converter
<HxLabel $model={form} $field="price" format="nf2" />

// Interactive states
<HxLabel text="Click me" clickable hoverable onClick={handleClick} />
<HxLabel text="Selected" active />
```

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | ラベルの内容。i18n キーには `~` を付けます; 先頭の `~` をそのまま表示するには `\~` と書きます。`$model` と `$field` の両方が指定されている場合は無視されます |
| `color` | `HxColor` | — | テキストの色 |
| `opaque` | `boolean` | — | テキストの後ろに不透明な背景を表示 |
| `clickable` | `boolean` | — | `cursor: pointer` スタイル |
| `hoverable` | `boolean` | — | ホバーの視覚効果を有効化 |
| `hovered` | `boolean` | — | ホバー状態を強制（制御） |
| `active` | `boolean` | — | アクティブ/押下状態を強制（制御） |
| `borderRadius` | `HxBorderRadius` | — | 角の丸み |
| `valueUseI18N` | `boolean` | `false` | `$model` / `$field` から読み取った値に i18n を適用します。静的な `text` は代わりに `~` プレフィックスから解決されます |
| `format` | `HxFormats` | — | 静的な `text` を含むあらゆるラベルテキストに適用される書式コンバーター。定義済みコード（`ng` / `nf0`-`nf6`（英語の桁区切り）、`df` / `tf` / `dtf`）または `(value) => ReactNode` 関数; それ以外のすべてのコード（定義済みコードのローカライズ版を含む）は、先に `HxFmt.install(code, func, languageCode?)` で登録する必要があります |
| `paddingX` | `HxLabelPaddingX` | — | 水平方向の padding（`HxPadding` または `'text-indent'`） |
| `paddingY` | `HxPadding` | — | 垂直方向の padding |
| `indent` | `boolean` | — | コンテンツを両側でインラインインデントします（`paddingX="text-indent"` と同じ） |
| `singleLineEllipsis` *(data attr)* | — | — | props ではありません; 入力はテキストのみのラベルに `data-hx-label-single-line-ellipsis` を設定し、オーバーフロー時に省略記号付きの 1 行でレンダリングされるようにします（要素の子はデフォルトの flex レイアウトを維持） |
| `data-hx-label-input-embed` *(data attr)* | — | — | 入力ボックスのプレフィックス/サフィックス内に埋め込まれたラベル用のユーザー設定マーカー; 高さ、padding、状態色を周囲の入力ボックスにリンクします（コンポーネントも自身の埋め込みラベルに内部的に設定します） |
| `data-hx-label-input-prefix` / `data-hx-label-input-suffix` *(data attr)* | — | — | 入力の先頭/末尾側に埋め込まれたテキストラベル用のユーザー設定マーカー; `data-hx-label-input-embed` が必要で、標準の水平 padding を追加し（アイコンラベルの隣ではアイコン側が 4px に狭まる）、同じ側の後続テキストラベル間で重複する左 padding を除去します。アイコンラベルには使用しないでください |
| `data-hx-label-svg-icon` *(data attr)* | — | — | アイコンのみの埋め込みラベル用のユーザー設定マーカー; ラベルを正方形にサイズ設定し、アイコンを中央揃えにします。`data-hx-label-input-embed` が必要で、プレフィックス/サフィックスマーカーと組み合わせてはいけません |
| `$model` | `HxObject<T>` | — | リアクティブモデル |
| `$field` | `ModelPath<T> \| HxDataPath` | — | バインドされると、`text` の代わりにモデルフィールド値を表示します |

## ネイティブ DOM イベント

すべての `<span>` イベントが転送されます。`clickable` または `hoverable` が有効な場合に便利です: `onClick`、`onMouseEnter`、`onMouseLeave`。それ以外の場合、Label は通常表示専用で、イベントリスナーは不要です。

## グローバル設定

すべての `HxLabel` のデフォルトを設定します。デフォルトはレンダリング時に読み取られるため、設定はグローバルかつ即座に適用されます。ラベルに渡された props が常に優先されます。

```ts
import { configHxLabel } from '@hxbl/components';

configHxLabel({
  valueUseI18N: true,       // default: false
  paddingX: 'md',           // default: none, HxPadding only (the 'text-indent' mode is a component-prop value)
  paddingY: 'xs',           // default: none, HxPadding
});
```

## インタラクティブ状態

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({price: 1234.5});

export default () => (
	<HxFlex direction="dir-y" gapY="xs" alignItems="start">
		<HxLabel $model={model} $field="price" format="nf2"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxLabel} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', gap: 16, alignItems: 'center'}}>
		<HxLabel text="Username"/>
		<HxLabel text="Clickable" clickable/>
		<HxLabel text="Selected" active/>
	</div>
);
```

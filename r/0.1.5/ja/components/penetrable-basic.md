# PenetrableBasic コンポーネント

## 基本的な使い方

ネイティブ HTML 要素をラップし、`$model` を自動伝播するファクトリー生成のコンポーネントです。追加の属性はすべて基になる DOM 要素に展開されます。

```tsx
<HxMain $model={form}>
  <HxHeader>
    <HxH1>Dashboard</HxH1>
  </HxHeader>
  <HxSection style={{paddingInline: 16}}>
    <HxP>Welcome back.</HxP>
  </HxSection>
</HxMain>
```

## 共通の props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | リアクティブモデル（子に自動伝播されます） |

その他のすべての props は、その要素タイプのネイティブ DOM イベントを含め、基になる HTML 要素に転送されます。`ref` も基になる要素に転送されるため、フォーカス、計測、スクロールの対象として使用できます。

`paddingX` のようなデザインシステムの props はここでは**解釈されません** — `$model` のみが消費され、それ以外はすべて生の DOM 属性になります。レイアウトには `style` または `className` を使用してください。

ファクトリーは `PenetrableBasic(tag)` としてエクスポートされ、同じ `$model` 伝播と ref 転送を備えたコンポーネントを返します。以下の名前付きコンポーネントはその定義済みインスタンスです。

## セマンティック要素

| コンポーネント | タグ | コンポーネント | タグ |
|-----------|-----|-----------|-----|
| `HxMain` | `<main>` | `HxNav` | `<nav>` |
| `HxHeader` | `<header>` | `HxAside` | `<aside>` |
| `HxFooter` | `<footer>` | `HxSection` | `<section>` |
| `HxArticle` | `<article>` | `HxBlockquote` | `<blockquote>` |

## 汎用要素

| コンポーネント | タグ | コンポーネント | タグ |
|-----------|-----|-----------|-----|
| `HxDiv` | `<div>` | `HxSpan` | `<span>` |

## 見出し要素

| コンポーネント | タグ | コンポーネント | タグ |
|-----------|-----|-----------|-----|
| `HxH1` | `<h1>` | `HxH4` | `<h4>` |
| `HxH2` | `<h2>` | `HxH5` | `<h5>` |
| `HxH3` | `<h3>` | `HxH6` | `<h6>` |

## テキスト要素

| コンポーネント | タグ | コンポーネント | タグ |
|-----------|-----|-----------|-----|
| `HxP` | `<p>` | `HxPre` | `<pre>` |
| `HxCode` | `<code>` | | |

## リスト要素

| コンポーネント | タグ | コンポーネント | タグ |
|-----------|-----|-----------|-----|
| `HxUl` | `<ul>` | `HxLi` | `<li>` |
| `HxOl` | `<ol>` | `HxDl` | `<dl>` |
| `HxDd` | `<dd>` | `HxDt` | `<dt>` |

## HxFragment

DOM ラッパーを追加せずに `$model` を子に伝播します。ここでは `$model` は**必須**で、伝播は hx コンポーネントにのみ届きます — ネイティブ要素には何も渡されません:

```tsx
<HxFragment $model={form}>
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxFragment>
```

## ページスケルトン

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxH1, HxHeader, HxMain, HxP, HxSection} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxMain $model={model} style={{width: 360}}>
		<HxHeader>
			<HxH1>Dashboard</HxH1>
		</HxHeader>
		<HxSection style={{paddingInline: 16, display: 'flex', flexDirection: 'column', gap: 8}}>
			<HxP>Everything below the header flows in normal document order.</HxP>
			<HxButton text="Get started"/>
		</HxSection>
	</HxMain>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxH1, HxHeader, HxMain, HxP, HxSection} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxMain $model={model} style={{width: 360}}>
		<HxHeader>
			<HxH1>Dashboard</HxH1>
		</HxHeader>
		<HxSection style={{paddingInline: 16}}>
			<HxP>Welcome back.</HxP>
		</HxSection>
	</HxMain>
);
```

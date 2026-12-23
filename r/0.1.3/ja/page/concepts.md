# 概念

ページ DSL は HX React コンポーネントの宣言的な形式です。すべてのノードはちょうど1つの HX コンポーネントをレンダリングするため、ページツリーは論理的には同じコンポーネントを React/JSX で書くのと同じです。このページでは、すべてのノードが共有する規約について説明します。

## ページはプレーンなデータツリー

コンストラクターは `$nodeType` ディスクリミネーターを持つプレーンオブジェクトを返します。コンテナーの子は常に最後の `$children` に格納されます。コンストラクターは何もレンダリングしません。レンダリングは `renderRoot` / `renderPage` でのみ行われます。

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

ディスクリミネーターはコンポーネントの prop や DOM 属性と衝突しないよう `$` を付けています。`color`、`variant`、`$disabled` などのコンポーネントの props はノードのトップレベルに置かれます。

コンテナーノードは `flex`、`grid`、`box`、`panel`、`basic`、`overlay`、`dialog`、`drawer` です。その他のコンテナー風ノード（`tabs`、テーブルセル）は代わりにそのフィールド内にネストされたページコンテンツを持ちます。コンテンツスロットは、フィールドの型が `PageContentOrReactNode` である箇所ならどこでも、文字列、数値、React 要素、配列、ネストされたページノードを受け付けます。

## コンストラクターの呼び出し規約

すべてのコンストラクターは親オプションを先に、子を最後に取ります。どちらの部分も、コンポーネントがそれなしでも意味をなす場合は省略できます:

```ts
flex.vertical([...]);                    // children only
flex.vertical({gapY: 'md'});             // options only
flex.vertical({gapY: 'md'}, [...]);      // options then children
```

コンテンツファースト引数を持つファクトリーは、ラベルやメッセージについても同じ考え方に従います:

| 呼び出し | 第1引数 | 注意点 |
| --- | --- | --- |
| `button(text, options?)` | ラベルテキストまたはコンテンツ | `text` は必須です。 |
| `label(text?, options?)` | ラベルテキストまたはコンテンツ | `$model`/`$field` でバインドする場合は `text` を省略します。`label(options)` も有効です。 |
| `badge(text?, options?)` | バッジのテキストまたはコンテンツ | `$model`/`$field` でバインドする場合は `text` を省略します。`badge(options)` も有効です。 |
| `checkbox(text?, options?)` / `radio(text?, options?)` | コントロールのラベルテキストまたはコンテンツ | コントロールにラベルがない場合はテキストを省略します。`checkbox(options)` も有効です。 |
| `basic(tag, options?, children?)` | セマンティックタグ | `tag` は `HxBasicTag` の値か `fragment` のいずれかです。 |
| `icon(name, options?)` | プリセットアイコン名 | 62 個の組み込みアイコン名のいずれかを使用します。 |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | オプションのみ | 書式バリアントはパターンを先に取ります: `input.number(pattern, options)`。 |
| `callout({kind, message, ...})` | オプションのみ | `callout.<kind>({message, ...})` でプリセットの kind を指定します。 |
| `page.flex.*` / `page.grid.*` | オプションおよび/または子 | 構築されたノードをページルートとしてマークします。 |

## Props と4つのグループ

コンポーネントの props はノードのトップレベルにフラットに置かれます。4つのグループは、コンポーネントの props ではなく DOM 関心事またはページレベルの構成であるため、分けて保持されます:

- `$attrs` — レンダリングされる要素のパススルー DOM 属性。
- `$style` — インライン CSS（`CSSProperties`）。
- `$events` — `(event, model, context)` シグネチャを持つ DOM イベントハンドラー。
- `$tooltip` — テキスト、ページコンテンツ、または `{content, position, zIndex, showDelay, hideDelay}`。

```ts
button('Export', {
	color: 'primary',
	$attrs: {'data-testid': 'export', 'data-clicks': model => model.clicks ?? 0},
	$style: {letterSpacing: '0.02em'},
	$events: {onClick: (event, model, context) => (void 0)},
	$tooltip: {content: 'Download the current page', position: 'top', showDelay: 100}
});
```

### `$attrs`

`$attrs` はオブジェクトまたは属性名の配列を受け付けます:

- オブジェクト形式は HTML 属性をプレーンな値にマップします。`data-*` 属性はさらに `(model, context) => value` 関数を受け付け、変更のたびにモデルから再計算されます。`data-*` の値では、`true` は空の属性値としてレンダリングされ、`false`/`null`/`undefined` は属性を省略し、その他の値は文字列化されます。
- 配列形式は、すべての属性が空文字列フラグである場合の省略形です。例: `$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']`。
- オブジェクト形式の内部では、`emptyValued` が空文字列として書き込む属性を列挙するので、フラグと値付き属性を1つのオブジェクトに混在させられます:

```ts
$attrs: {
	emptyValued: ['data-hx-label-input-embed', 'data-hx-label-input-prefix'],
	'data-testid': 'price-prefix',
	'data-active': true
}
```

明示的なプロパティは `emptyValued` の同じ名前より優先されます。利用可能な属性名はレンダリングされる要素によって異なります。ボキャブラリの `bases` セクションに要素タイプごとの一覧があります。

カスタムスタイリングやコンポーネントの特定には、`className` よりも `data-*` 属性を優先してください。コンポーネントは独自の `data-hx-*` 属性も自動的に書き込みます（`data-hx-model-path`、`data-hx-visible`、`data-hx-disabled`、ラッパーマーカー、状態マーカー、...）。生成されたこれらの属性を `$attrs` を通じて渡さないでください。

### `$events`

ハンドラーは `(event, model, context)` を受け取ります:

- `event` は React の合成イベントです。
- `model` は解決されたリアクティブモデル（明示的または継承。なければ `undefined`）です。
- `context` は HX コンテキスト（`overlay`、`checks`、ツールチップ、階層、テーマ、言語）です。

利用可能な `onXxx` 名はレンダリングされる要素によって異なります。ボタンとラベルの `onClick` ハンドラーはコンポーネントの連続イベント（AEMT）ガードによって保護されます: ハンドラーが実行中の間は2回目のクリックが無視され、Promise を返すハンドラーは解決するまでガードを保持します。

### `$tooltip`

```ts
$tooltip: 'Plain text';
$tooltip: label('Rich tooltip content');
$tooltip: {content: label('Rich tooltip content'), position: 'top-left', showDelay: 100, hideDelay: 50};
```

オブジェクト形式は `content`、`position`、`zIndex`、`showDelay`、`hideDelay` をちょうど受け付けます。`content` はテキスト、ページノード、React ノードのいずれかです。アイコンと基本要素は、そのコンポーネントがサポートする DOM グループのみを受け付けます。詳細は各セクションを参照してください。

## 共有 Hx Props

各ノードは、そのコンポーネントが実際に受け付ける共有 props のみを列挙します。すべてのノードで利用できるわけではありません。

| Prop | 形式 | 意味 |
| --- | --- | --- |
| `$model` | `HxObject` | ノードが読み書きするリアクティブモデル。コンテナーはそれを（または自身の `$field` から解決されたサブモデルを）直接の子に伝播します。 |
| `$field` | パス文字列 | ノードの `$model` に対する相対フィールドパス。`a.b`、`a.b.[0]`、`./`、`../`、`/abs` をサポートします。解決されたパスは自動的に `data-hx-model-path` として公開されます。 |
| `$visible` | boolean \| `(model) => boolean` \| monitor | 要素が表示されるか（デフォルト `true`）。非表示の要素は `data-hx-visible="no"` になります。 |
| `$disabled` | boolean \| `(model) => boolean` \| monitor | 要素が無効か（デフォルト `false`）。 |
| `$readonly` | boolean \| `(model) => boolean` \| monitor | input、format-input、textarea、日時ピッカーの読み取り専用状態。 |
| `$change` | `{on, handle}` \| ルールの配列 | モデル変更リスナー。再ペイントを要求するには `'repaint'`（またはそれを含む配列）を返します。 |
| Sizes | `minWidth`, `width`, `maxWidth`, `minHeight`, `height`, `maxHeight` | サイズトークン（`xs`、`sm`、`md`、`lg`、`xl`）。 |
| Padding | `paddingX`, `paddingY`, `paddingT`, `paddingB` | パディングトークン（`xs`、`sm`、`md`、`lg`、`xl`、`none`）。 |
| Margin | `marginX`, `marginY`, `marginT`, `marginR`, `marginB`, `marginL` | マージントークン（`xs`、`sm`、`md`、`lg`、`xl`、`none`）。 |
| Border | `border`, `borderRadius` | ボーダーフラグと角丸トークン。 |
| Cell placement | `flexGrow`, `flexAlignSelf`, `gridRow`, `gridRowSpan`, `gridColumn`, `gridColumnSpan`, `gridJustifySelf`, `gridAlignSelf` | flex またはグリッド親内でのセル配置。内部的にコンポーネントの `fGrow` / `gCol` スタイル props にマップされます。 |

適用可否の注意点:

- `HxStdProps` コンポーネントは `$visible` + `$change` を追加します。`HxEditProps` は `$disabled` を追加します。読み取り専用フィールドは `$readonly` を追加します。単一フィールドのフォームコンポーネントは `$model`/`$field` を追加し、`$field` が必須です。
- `HxCommonProps` はサイズ、間隔、ボーダー、セル配置の props を追加します。ノードはそのフィールドセットに列挙されている DOM グループと `$tooltip` も受け付ける場合があります。
- `$disabled` は `flex`、`grid`、`panel`、`tabs`、`table`、`pagination` にはありません。オーバーレイノードはサイズ/間隔トークンを取らず、代わりにオーバーレイ固有のフィールドを公開します。
- `basic` 要素は `$model` と DOM グループのみを受け付けます。`icon` はマージン、`$style`、`data-hx-*` の `$attrs` のみを受け付けます。
- `$model` の伝播は `flex`、`grid`、`box`、`panel`、`tabs`、`basic` を通ります。子の明示的な `$model` は継承されたものを上書きします。オーバーレイテンプレートは `context.overlay.show(id, model)` に渡されたモデルを受け取ります。

### リアクティブ状態の形式

真偽値、関数、モニターの形式は、`$visible`、`$disabled`、`$readonly` で同じように動作します:

```ts
$disabled: true;
$disabled: model => model.locked === true;
$disabled: {
	on: 'locked',
	handle: (event, model) => model.locked === true,
	default: false
};
```

関数形式はマウント時と関数の同一性が変わったときに評価されますが、モデルの変更時には再評価されません。モデル駆動の状態にはモニター形式を使用してください。モニターでは、`on` は `$model` に対するパスまたはパスの配列、`handle` は新しい真偽値を返し、`default` は `handle` を呼ばずに初期値を提供します。`undefined` の戻り値は、`$visible` では `true`、`$disabled`/`$readonly` では `false` として扱われます。

### `$change`

```ts
$change: {
	on: ['order.locked', 'order.status'],
	handle: (event, model, context) => {
		// side effects here
		return 'repaint';
	}
};
```

`$change` はルールまたはルールの配列を受け付けます。パスを解決して購読するには `$model` が必要です。再ペイントしない場合は `null`、`undefined`、何も返さない、またはその他の値を返します。

## モデルバインディングと継承

[`@hxbl/data`](/data/overview) の `ERO.reactive` でモデルを作成し、`$model` でルートコンテナーをバインドし、子孫で `$field` を使います:

```ts
const form = ERO.reactive({customer: {name: '', email: ''}});

page.flex.vertical({$model: form}, [
	flex.vertical({$field: 'customer'}, [
		input({$field: 'name', $label: 'Name'}),
		input({$field: 'email', $label: 'Email'})
	])
]);
```

`$field` を持つコンテナーは、子に渡す前にそのパスをサブモデルとして解決します。ネストされたコンテナーは伝播を続けます。したがって子孫ノードは `$model` を省略し、継承されたモデルに対して相対的に `$field` を使用できます。パス構文はドットパス、配列インデックス（`items.[0].name`）、ドット相対（`./name`）、親相対（`../name`）、絶対（`/customer.name`）形式をサポートします。

モデルがバインドされると、レンダリングされる要素は解決されたパスを持つ `data-hx-model-path`（例: `data-hx-model-path="customer.name"`）を取得します。リアクティブモデルがバインドされていない場合は省略されます。

## With-Label と With-Check のラッパー

ラベルとバリデーションをサポートするフォームノードは、追加のレイアウトノードを必要とせずにラッパーフィールドを直接受け付けます。

### With-label フィールド

`$label`、`$labelTooltip`、`$labelBox` はラベルとバッジ、およびサポートされるフォームフィールドに存在します。`$label` または `$labelTooltip` がある場合、ノードは `HxWithLabel` を通じてレンダリングされ、コンポーネントの上にラベル行が追加されます。どちらもない場合、プレーンなコンポーネントがレンダリングされ、`$labelBox` は無視されます。

```ts
input({
	$field: 'email',
	$label: 'Email',
	$labelTooltip: {content: 'Used for order updates', icon: 'info'},
	$labelBox: {$attrs: {'data-testid': 'email-label-box'}}
});
```

`$labelTooltip.content` はページコンテンツです。`icon` は `'required'`（デフォルト）、`'info'`、`'question'`、または任意のカスタムページコンテンツ/React ノードを選択します。

### With-check フィールド

`$check`、`alwaysKeepMessageDOM`、`$checkBox`、`$checkMsg` は with-check ラッパーを持つフォームノードに存在します。upload は `$check` と `$checkMsg` をサポートしますが、`$checkBox` はサポートしません。

```ts
input({
	$field: 'email',
	$check: {
		on: 'email',
		handle: (event, model) =>
			model.email ? (model.email.includes('@') ? undefined : 'Invalid email') : 'Email is required'
	},
	alwaysKeepMessageDOM: true
});
```

`$check` は単一のルールです:

- `on` — 監視するパス（複数可）。デフォルトはノードの `$field`。`handle` が読み取るすべてのフィールドを列挙してください。
- `handle(event, model, context)` — 成功なら `undefined`、エラーメッセージなら文字列、または `{level: 'warn' | 'error', message: ReactNode}` を返します。
- `scopes` — どの手動の `context.checks.check(...)` ディスパッチがルールを実行するかを制限します。値の変更では無視されます。
- `alwaysKeepMessageDOM` — レイアウトシフトを防ぐため、メッセージ要素を常にレンダリングします。

1つのフィールドの複数のチェックを1つの `handle` 内で実行し、最初の失敗を返してください。

## 国際化

コンポーネントに渡す文字列は、`~` で始まる場合に i18n キーになります。例: `label('~Common.Save')`。`~` プレフィックスはインストールされている HX 言語パックを通じて解決されます。リテラルのチルダは `\~` でエスケープします。モデルにバインドされた値は、label、badge、button で `valueUseI18N` を使って翻訳を有効にできます。

## バリデーションとレンダリング

`validatePage(tree)` は例外をスローする代わりに、見つけたすべての問題を収集します。`renderRoot` と `renderPage` は最初に検証し、ツリーが無効な場合はすべての問題を列挙した `<pre>` エラー要素を返します。[ランタイムとバリデーション](/page/runtime) を参照してください。

#### Demo: model

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, grid, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com', locked: false},
	submitted: false
});

const toggleLock = (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {customer?: {locked?: boolean}};
		if (target.customer != null) {
			target.customer.locked = !target.customer.locked;
		}
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Toggle lock', {$events: {onClick: toggleLock}}),
			label('Customer:'),
			label({$field: 'customer.name', color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		grid.c12({gapX: 'md', gapY: 'sm', $field: 'customer'}, [
			input({
				$field: 'name',
				gridColumnSpan: 6,
				$label: 'Customer name',
				$labelTooltip: {content: 'Legal name', icon: 'required'},
				$readonly: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const name = (m as {name?: string}).name ?? '';
						return name.trim().length >= 3 ? (void 0) : 'At least 3 characters';
					}
				},
				alwaysKeepMessageDOM: true
			}),
			input({
				$field: 'email',
				gridColumnSpan: 6,
				$label: 'Email',
				$disabled: {on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: false},
				$check: {
					handle: (_event, m) => {
						const email = (m as {email?: string}).email ?? '';
						return email.includes('@') ? (void 0) : 'Enter a valid email';
					}
				},
				alwaysKeepMessageDOM: true
			})
		])
	])
);
```

# フォーム入力

フォームコントロールノードはリアクティブモデルに直接バインドされます: `$field` は必須で読み取り/書き込みするパスを指定し、`$model` は祖先コンテナー（`flex`、`grid`、`box`、`panel`、`tabs`、`basic`）から継承される場合は省略できます。特に明記しない限り、すべてのノードが `$visible`、`$disabled`、`$change`、および [概念](/page/concepts) で説明されている with-label フィールドと with-check フィールドをサポートします。

## `input`

コンストラクター: `input(options)`、`input.text(options)`、`input.pwd(options)`。

- `input` は `type` を `HxInput` に任せます。`input.text` は `text` を書き込み、`input.pwd` は `password` を書き込みます。
- `input.number(pattern, options)`、`input.integer(pattern, options)`、`input.datetime(pattern, options)` は後述する書式入力のファクトリーで、同じ `input` 名前空間オブジェクトでも利用できます。

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `$model` | `HxObject` | — | リアクティブモデル。継承できます。 |
| `$field` | 文字列 | 必須 | バインドするフィールドパス。 |
| `placeholder` | ページコンテンツ | — | 空のときに表示されるプレースホルダー。文字列は `~key` の i18n セマンティクスを保ちます。 |
| `prefix`, `suffix` | ページコンテンツの配列 | — | HxInputBox ラッパー内で入力欄の前後に表示されるコンテンツ。 |
| `selectAll` | `boolean` | `true` | フォーカス時にすべてのテキストを選択します。 |
| `emitChangeOnBlur` | `boolean` | `false` | フォーカスが外れたとき（blur）または Enter のときだけモデルを更新します。それ以外は `emitChangeDelay` を適用します。 |
| `emitChangeDelay` | `number` | `150` | コミット前のデバウンス遅延（ミリ秒）。負の値は `0` に丸められます。 |
| `toModel` | `(value, context) => any` | — | 表示値を保存されたモデル値に変換します。 |
| `fromModel` | `(value, context) => string` | — | モデル値を表示値に変換します。 |
| `$box` | DOM グループオブジェクト | — | HxInputBox ラッパー div の `$attrs` / `$style` / `$events`。 |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | with-check フィールド | — | with-check ラッパーとバリデーションメッセージ。 |
| `$label`, `$labelTooltip`, `$labelBox` | with-label フィールド | — | 入力欄の上方のラベル行。 |

レンダリングは適切な HX コンポーネントを自動的に選択します: プレーンな `HxInput`、`HxWithCheckInput`、または対応する `HxWithLabel` / `HxWithLabel(HxWithCheckInput)` の合成。

### 埋め込みのプレフィックス/サフィックスラベル

埋め込みの装飾には、コンテンツを `label(...)` でラップし、オプトインのスタイルフックを `$attrs` を通じて渡します:

```ts
input.number('@ngd8f2x', {
	$field: 'price',
	$label: 'Price',
	prefix: [
		label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
		label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
	],
	suffix: [
		label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})
	]
});
```

- `data-hx-label-input-embed` — プレフィックス/サフィックス内のすべての埋め込み `HxLabel`。
- `data-hx-label-input-prefix` / `data-hx-label-input-suffix` — その側のテキストラベルのみ（アイコンラベルは対象外）。同じ側の隣り合うテキストラベルは重複したパディングを自動的に取り除きます。
- `data-hx-label-svg-icon` — アイコンのみの埋め込みラベル。`data-hx-label-input-embed` と組み合わせてのみ使用します。
- 値を必要とする属性がある場合は、フラグに `emptyValued` を使うオブジェクト形式を使用します。

`input` と書式入力ノードはすべて `HxInputBox` を通じてレンダリングされるため、同じ属性が機能します。[Input コンポーネント](/components/input) と [Format Input](/components/format-input) を参照してください。

## 書式入力

コンストラクター:

```ts
input.number(pattern, options);    // @n... number pattern or parsed number pattern
input.integer(pattern, options);   // @i... integer pattern or parsed integer pattern
input.datetime(pattern, options);  // @d... datetime pattern or parsed datetime pattern
```

パターンは第1引数で、`options` では `$field` が必須です。`input` と同じ共通の入力オプション（`placeholder`、`prefix`、`suffix`、`selectAll`、`emitChangeOnBlur`、`emitChangeDelay`、`toModel`、`fromModel`、`$box`、`$check` フィールド、`$label` フィールド）を受け付け、さらに次を追加します:

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `pattern` | パターン文字列またはパース済みパターン | 必須 | `@n...`、`@i...`、または `@d...` パターン。 |
| `valueFormat` | `HxDateTimeRelatedFormat` | — | 日時パターンのモデル値フォーマット。日時パターンでのみ有効です。 |
| `defaultValue` | テンポラルのデフォルト | — | 日時パターンのデフォルトの部分。日時パターンでのみ有効です。 |
| `charPlaceholderOnEmpty` | `boolean` | — | 日時パターンの入力が空のときにアンダースコアのプレースホルダーを表示します。日時パターンでのみ有効です。 |

バリデーションはパターン固有のオプションもチェックします: `valueFormat`、`defaultValue`、`charPlaceholderOnEmpty` は数値パターンと整数パターンでは拒否されます。ノードは `HxFormatInput`、または必要に応じて with-check / with-label の合成をレンダリングします。

```ts
input.number('@ngd8f2x', {$field: 'price', $label: 'Unit price'});
input.integer({type: 'integer', min: 0, max: 999, padZero: true}, {$field: 'quantity', $label: 'Quantity'});
input.datetime('@d/ymd :hns', {
	$field: 'createdAt',
	valueFormat: 'y-m-dTh:n:s',
	defaultValue: 'y2026m1d1h0n0s0',
	charPlaceholderOnEmpty: true
});
```

パターンの構文については、[Format Input](/components/format-input) のドキュメントを参照してください。

## `textarea`

コンストラクター: `textarea(options)`。`$field` は必須で、`$model` は継承できます。

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `rows` | `number` | `5` | 初期の表示行数。 |
| `autoRows` | `boolean \| number` | — | 自動拡張の挙動。数値を指定すると行数の上限を設定します。 |
| `resize` | `'none' \| 'both' \| 'dir-x' \| 'dir-y'` | `'none'` | CSS のリサイズ挙動。 |
| `charLimit` | `number` | — | 最大文字数。 |
| `placeholder` | ページコンテンツ | — | プレースホルダーテキスト。 |
| `selectAll` | `boolean` | `true` | フォーカス時にすべてのテキストを選択します。 |
| `emitChangeOnBlur` | `boolean` | `false` | フォーカスが外れたとき（blur）/Enter のときだけコミットします。 |
| `emitChangeDelay` | `number` | `150` | デバウンス遅延（ミリ秒）。 |
| `$box` | DOM グループオブジェクト | — | ラッパー div の DOM グループ。バリデーションがある場合は `$checkBox` がそれにマージされます。 |
| `$check`, `alwaysKeepMessageDOM`, `$checkBox`, `$checkMsg` | with-check フィールド | — | バリデーションラッパーとメッセージ。 |
| `$label`, `$labelTooltip`, `$labelBox` | with-label フィールド | — | ラベル行。 |

`HxTextarea`、`HxWithCheckTextarea`、または with-label の合成をレンダリングします。[Textarea](/components/textarea) を参照してください。

## `checkbox`

コンストラクター: `checkbox(text?, options?)` または `checkbox(options)`。`$field` は必須で、`$model` は継承できます。

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `text` | ページコンテンツ | — | ラベルテキスト、ページノード、React ノード。省略可能な第1引数。 |
| `values` | `HxCheckboxValuePair` | `[true, false]` | チェック/未チェックの値のペア。3番目の要素は、モデル値がチェックされているかを決める述語です。 |
| `enterToSwitchValue` | `boolean` | `false` | Enter で値を切り替えるかどうか。 |
| `spaceToSwitchValue` | `boolean` | `true` | Space で値を切り替えるかどうか。 |
| `$check` フィールド | with-check フィールド | — | バリデーションラッパーとメッセージ。 |
| `$label` フィールド | with-label フィールド | — | ラベル行。 |

```ts
checkbox('Accept terms', {
	$field: 'accepted',
	$check: {handle: (_event, model) => (model.accepted ? undefined : 'Required')}
});
checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']});
```

`HxCheckbox` または `HxWithCheckCheckbox` を、任意の with-label ラップ付きでレンダリングします。[Checkbox](/components/checkbox) を参照してください。

## `radio`

コンストラクター: `radio(text?, options?)` または `radio(options)`。`$field` は必須で、`$model` は継承できます。

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `text` | ページコンテンツ | — | ラベルテキスト、ページノード、React ノード。省略可能な第1引数。 |
| `values` | `HxRadioValuePair` | `[true, false]` | 選択/未選択の値のペア。任意で述語を追加できます。 |
| `allowUnchecked` | `boolean` | `false` | すでに選択されているラジオボタンの選択を解除できるようにします。 |
| `enterToSwitchValue` | `boolean` | `false` | Enter でラジオボタンを選択するかどうか。 |
| `spaceToSwitchValue` | `boolean` | `true` | Space でラジオボタンを選択するかどうか。 |
| `$check` フィールド | with-check フィールド | — | バリデーションラッパーとメッセージ。 |
| `$label` フィールド | with-label フィールド | — | ラベル行。 |

```ts
radio('Standard', {$field: 'tier', values: ['standard', 'gold']});
radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true});
```

`HxRadio` または `HxWithCheckRadio` を、任意の with-label ラップ付きでレンダリングします。[Radio](/components/radio) を参照してください。

#### Demo: inputs

```tsx
import {ERO} from '@hxbl/data';
import {checkbox, flex, grid, icon, input, label, page, radio, renderPage, textarea} from '@hxbl/page';

const model = ERO.reactive({
	name: 'Ada Lovelace',
	password: 'hunter2',
	price: 1234.5,
	quantity: 12,
	createdAt: '2026-01-15T10:30:00',
	notes: '',
	accepted: true,
	newsletter: 'Y',
	tier: 'gold'
});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			input({$field: 'name', gridColumnSpan: 6, $label: 'Name', placeholder: 'Your name'}),
			input.pwd({$field: 'password', gridColumnSpan: 6, $label: 'Password', placeholder: 'Password'}),
			input.number('@ngd8f2x', {
				$field: 'price',
				gridColumnSpan: 6,
				$label: 'Price',
				$labelTooltip: {content: 'Formatted amount', icon: 'info'},
				prefix: [
					label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
					label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
				],
				suffix: [label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})]
			}),
			input.integer({type: 'integer', min: 0, max: 999}, {
				$field: 'quantity',
				gridColumnSpan: 6,
				$label: 'Quantity'
			}),
			input.datetime('@d/ymd :hns', {
				$field: 'createdAt',
				gridColumnSpan: 6,
				valueFormat: 'y-m-dTh:n:s',
				charPlaceholderOnEmpty: true,
				$label: 'Created at'
			}),
			textarea({
				$field: 'notes',
				gridColumnSpan: 6,
				rows: 3,
				autoRows: 6,
				resize: 'dir-y',
				placeholder: 'Add notes',
				$label: 'Notes'
			})
		]),
		flex.horizontal({gapX: 'lg', wrap: true, alignItems: 'center'}, [
			checkbox('Accept terms', {
				$field: 'accepted',
				$check: {handle: (_event, m) => ((m as {accepted?: boolean}).accepted ? (void 0) : 'Required')},
				alwaysKeepMessageDOM: true
			}),
			checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']}),
			radio('Standard', {$field: 'tier', values: ['standard', 'gold']}),
			radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true})
		])
	])
);
```

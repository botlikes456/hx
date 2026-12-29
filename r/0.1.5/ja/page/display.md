# 表示

表示ノードは読み取り専用のコンテンツをレンダリングします: テキスト、ステータスタグ、コールアウトバナー、オプションの表示テキスト。基になるコンポーネントが許可する範囲で、共有の `$model`/`$field` バインディング、リアクティブ状態、DOM グループをサポートします。

## `label`

コンストラクター: `label(text?, options?)` または `label(options)`。ラベルが `$model`/`$field` を通じてモデルにバインドされている場合は、テキストを省略できます。

`label` は `HxLabel` をレンダリングします: 静的なテキスト、モデルの値、またはネストされたページノード/React ノード。

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `text` | ページコンテンツ | — | テキスト、ページノード、React ノード。`~` で始まる文字列は i18n キーです。 |
| `color` | `HxColor` | — | テキストカラートークン（`primary`、`success`、`warn`、`danger`、`info`、`waive`）。 |
| `opaque` | `boolean` | — | `color` を使った不透明な背景をレンダリングします。 |
| `clickable` | `boolean` | — | クリック可能なスタイルを有効にします。 |
| `hoverable` | `boolean` | — | ホバースタイルを有効にします。 |
| `hovered` | `boolean` | — | ポインターとは無関係にホバー状態を強制します。 |
| `active` | `boolean` | — | ラベルをアクティブとしてマークします。 |
| `indent` | `boolean` | — | コンテンツを両側にインラインでインデントします。 |
| `valueUseI18N` | `boolean` | `false` | `$model`/`$field` を通じてバインドされた値に i18n 翻訳を実行します。 |
| `format` | `HxFormats` | — | バインドされた値をフォーマットします（`df`、`nf0`、`nf2`、...）。i18n 翻訳を上書きします。 |
| `$label`, `$labelTooltip`, `$labelBox` | with-label フィールド | — | `$label` または `$labelTooltip` が設定されているとき、`HxWithLabel` を通じてラベルをレンダリングします。 |

モデルにバインドされたラベルは `$model`/`$field` を受け付け、`$disabled`、`$visible`、`$change` をサポートします。`data-hx-label-single-line-ellipsis` のようなシナリオのスタイルフックは、`$attrs` を通じて渡すオプトインの `data-hx-*` 属性です。基になるコンポーネントの詳細は [Label コンポーネント](/components/label) を参照してください。

```ts
label('User name');
label('~Common.Save');
label({$field: 'createdAt', format: 'df', color: 'primary'});
label(createElement('em', null, 'Rich text'));
label('Reminder', {$label: 'Field', $labelTooltip: {content: 'Info', icon: 'info'}});
```

## `badge`

コンストラクター: `badge(text?, options?)` または `badge(options)`。`$model`/`$field` でバインドする場合はテキストを省略できます。

ステータスタグ、件数、注釈のための、`HxLabel` ベースのバッジです。

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `text` | ページコンテンツ | — | バッジのテキスト、ページノード、React ノード。`$model` と `$field` が設定されている場合、バッジのテキストは代わりにモデルの値から取得されます。 |
| `color` | `HxColor` | `'primary'` | バッジのカラーテーマ。 |
| `variant` | `'solid' \| 'outline' \| 'dashed'` | `'solid'` | 見た目のスタイル。 |
| `size` | `'sm' \| 'std'` | `'sm'` | バッジのサイズ。 |
| `borderRadius` | `'none' \| 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'round'` | `'round'` | 角丸の半径（ピル半径を含む）。 |
| `paddingX` | `HxLabelPaddingX` | `'md'` | 水平パディング。ラベルのインデントと揃えるための `text-indent` を含みます。 |
| `clickable`, `hoverable`, `hovered`, `active` | `boolean` | — | インタラクティブなスタイルのフラグ。 |
| `indent` | `boolean` | — | コンテンツを両側にインラインでインデントします。 |
| `valueUseI18N` | `boolean` | `false` | `$model`/`$field` を通じてバインドされたモデル値を翻訳します。 |
| `format` | `HxFormats` | — | バインドされた値をフォーマットします。i18n 翻訳を上書きします。 |
| `$label`, `$labelTooltip`, `$labelBox` | with-label フィールド | — | `HxWithLabel` でラップします。 |

バッジは `$disabled`、`$visible`、`$change` をサポートします。[Badge コンポーネント](/components/badge) を参照してください。

```ts
badge('Active', {color: 'success', variant: 'outline'});
badge({$field: 'status', color: 'info', variant: 'outline'});
badge('1,234', {format: 'nf0', color: 'warn'});
```

## `callout`

コンストラクター: `callout({kind, message, ...options})` と、プリセットのファクトリー `callout.info`、`callout.success`、`callout.question`、`callout.warn`、`callout.error`。

アイコンとメッセージを持つバナーです。基本形式では `kind` が必須で、`HxCalloutKind` のプリセット値（`info`、`success`、`question`、`warn`、`error`）またはカスタムアイコンのページノード/React ノードを指定できます。プリセットのファクトリーは kind を自動で設定し、`message` のみを必須とします。

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `kind` | `HxCalloutKind` \| ページコンテンツ | — | 基本ファクトリーでは必須。プリセットの kind またはカスタムアイコンのノード。 |
| `message` | ページコンテンツ | — | 必須。アイコンの隣に表示されるコンテンツ。 |
| `justifyContent`, `alignItems`, `alignContent` | flex の配置値 | — | コールアウトコンテナーの flex 配置。 |
| `gapX`, `gapY` | `HxGap` | — | コールアウト内の間隔。 |

標準の `HxFlex` 共通 props（サイズ、パディング、マージン、ボーダー、セル配置）、`$model`、DOM グループ、`$tooltip` も受け付けます。

```ts
callout.info({message: 'Saved successfully.'});
callout({
	kind: icon('magnifying-glass'),
	message: label('Results are limited to the last 90 days'),
	border: true,
	borderRadius: 'md'
});
```

[Callout コンポーネント](/components/callout) を参照してください。

## `optionsLabel`

コンストラクター: `optionsLabel({options, $field, ...options})`。`options` と `$field` は必須で、`$model` は継承できます。

モデルで選択されたオプション（または選択されたオプションのリスト）の表示テキストをレンダリングします。[フォームオプションとピッカー](/page/form-options) で説明されている共有のオプションソースを受け付けます:

- `options` — `{value, label, selectedLabel?, $visible?, $disabled?}` の静的な配列、または同期/非同期の関数 `(model, context) => options`。
- `optionsDependsOn` — 値が変わると動的オプションを再読み込みするパス（複数可）。
- `onOptionsChange` — `'none'`、`'clear'`、またはマッピング関数。
- `optionsOnLoadKey`, `noOptionsKey`, `optionNotFoundKey` — 読み込み中、空、見つからない状態のページコンテンツ（デフォルトは i18n キー `~HxCommon.SelectOptionsOnLoad`、`~HxCommon.SelectNoOptions`、`~HxCommon.SelectOptionNotFound`）。
- `$label`, `$labelTooltip`, `$labelBox` — with-label ラッパー。

```ts
optionsLabel({
	$field: 'status',
	options: [
		{value: 'open', label: 'Open'},
		{value: 'closed', label: 'Closed'}
	],
	$label: 'Status'
});
```

[Options Label コンポーネント](/components/options-label) を参照してください。

#### Demo: display

```tsx
import {ERO} from '@hxbl/data';
import {badge, callout, flex, label, optionsLabel, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({status: 'open', total: 1234});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			label('Status:', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
			label({$field: 'status'}),
			badge({$field: 'status', color: 'info', variant: 'outline'}),
			badge({$field: 'total', format: 'nf0', color: 'warn'}),
			optionsLabel({
				$field: 'status',
				options: [
					{value: 'open', label: label('Open')},
					{value: 'closed', label: label('Closed')}
				],
				$label: 'Selected status'
			})
		]),
		callout.info({message: 'Preset callout built with callout.info.', border: true, borderRadius: 'md'}),
		callout.warn({message: label('Custom page content inside a callout banner.'), border: true, borderRadius: 'md'}),
		callout.success({message: 'Saved successfully.', border: true, borderRadius: 'md'})
	])
);
```

# アクションと構造

このページでは、アクション系コントロールとデータを整理する構造ノード（ボタン、ドロップダウンメニュー、ボタンバー、タブ、テーブル、ページネーション）について説明します。

## `button`

コンストラクター: `button(text, options?)`。`text` は必須で、文字列、ページノード、React ノードを受け付けます。

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `color` | `HxColor` | `'primary'` | カラースキーム。 |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | 見た目のスタイル。 |
| `uppercase` | `boolean` | `true` | テキストを大文字に変換します。`valueUseI18N` が設定されていない限り、`$field` が指定された場合は無視されます。 |
| `valueUseI18N` | `boolean` | `false` | `$field` が設定されているとき、モデルにバインドされたテキストを翻訳します。 |
| `$model`, `$field` | モデルバインディング | — | `$field` が設定されている場合、ボタンのテキストはモデルのフィールドから読み取られ、`text` は無視されます。 |

ボタンは `$visible`、`$disabled`、`$change`、共通のサイズ/間隔/ボーダー/セル props、DOM グループ、`$tooltip` をサポートします。クリックは `$events.onClick` に記述します。ハンドラーは `(event, model, context)` を受け取り、コンポーネントの連続イベント（AEMT）ガードによって保護されます。

```ts
button('Save', {
	color: 'primary',
	$events: {onClick: (_event, model) => save(model)}
});
button('Export', {$tooltip: 'Download the current page'});
```

[Button](/components/button) を参照してください。

## `actions`

コンストラクター: `actions({tailing, leading?, ...options})`。`tailing` は必須です。

設定可能なトリガーと、ポップアップ内にグループ化されたアクションボタンを持つドロップダウンアクションメニューです。

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `tailing` | ページコンテンツ / アクショングループ | 必須 | ポップアップアクション: ボタン、グループ、またはネストされたグループ。ネストされた配列は区切り線で区切られたグループを形成します。 |
| `leading` | ページコンテンツ / アクショングループ | アイコンのみのメニュートリガー | トリガーコンテンツ: 文字列、ページノード/React ノード（`HxLabel`/`HxButton`）、またはアクショングループ。 |
| `color` | `HxColor` | `'primary'` | トリガーのカラースキーム。 |
| `variant` | `'solid' \| 'outline' \| 'ghost'` | `'solid'` | トリガーのバリアント。`link` はサポートされません。 |
| `popupPosition` | `'top' \| 'bottom'` | — | ポップアップの配置。 |
| `popupAlignTo` | `'left' \| 'right'` | — | トリガーに対するポップアップの揃え方。 |
| `zIndex`, `gapToEdge` | `number` | — | ポップアップのレイヤーとビューポート端からの余白。 |
| `justifyContent`, `alignItems`, `alignContent` | flex の配置値 | — | アクションの flex コンテナーの配置。 |
| `gapX`, `gapY` | `HxGap` | — | アクションの flex コンテナーの間隔。 |

`actions` は `$visible`、`$change`、`$disabled`、`$model` の伝播、共通のサイズ/間隔/ボーダー/セル props、DOM グループ、`$tooltip` をサポートします。`$field` はありません。

```ts
actions({
	leading: 'Row actions',
	tailing: [
		button('Edit', {$events: {onClick: edit}}),
		button('Delete', {color: 'danger', $events: {onClick: remove}})
	],
	color: 'primary',
	variant: 'outline'
});
```

[Actions](/components/actions) を参照してください。

## `buttonBar`

コンストラクター: `buttonBar(options?)` と `buttonBar.compact(options?)`。

先頭と末尾のグループ、および自動配置を備えた柔軟なボタンバーです。`leading` と `tailing` はページコンテンツまたはページコンテンツの配列を受け付けます。

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `leading`, `tailing` | ページコンテンツまたは配列 | — | 先頭と末尾のボタングループ。 |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | バーのレイアウト方向。 |
| `wrap` | `boolean` | `true` | ボタングループを複数行に折り返します。 |
| `alignItems`, `alignContent` | flex の配置値 | — | バーコンテンツの交差軸方向の配置。 |
| `gapX`, `gapY` | `HxGap` | `'xs'` | ボタン間の間隔。 |
| `compact` | `boolean` | — | `buttonBar.compact` によって書き込まれます。内部パディングがゼロの `HxCompactButtonBar` をレンダリングします。 |

配置は自動です: 両方のグループがある場合は `space-between`、leading のみの場合は `start`、tailing のみの場合は `end` になります。バーは `$visible`、`$change`、共通のレイアウト props、DOM グループ、`$tooltip` を受け付けます。`$disabled` と `$field` はありません。

```ts
buttonBar({
	leading: [button('Back', {variant: 'ghost'})],
	tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
});
buttonBar.compact({leading: button('Reset'), tailing: button('Publish', {color: 'success'})});
```

[ButtonBar](/components/button-bar) を参照してください。

## `tabs`

コンストラクター: `tabs({content, ...options})`。`content` は空でないタブ記述子の配列です。

各タブ記述子は `{mark?, header?, body?, defaultActive?, $visible?, $disabled?}` です。`header` と `body` はページコンテンツを受け付けるので、ページノードをタブ内にネストできます。タブごとの `$visible`/`$disabled` は真偽値、関数、モニターの各形式を受け付けます。tabs ノードはそのモデルをタブコンテンツに伝播します。

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `content` | `PageTab[]` | 必須 | `{mark, header, body, defaultActive, $visible, $disabled}` の空でない配列。 |
| `contentContainerType` | `'grid' \| 'flex' \| 'block'` | `'grid'` | タブボディに使用されるコンテナー。 |
| `contentPaddingX`, `contentPaddingT`, `contentPaddingB` | タブパディングトークン | — | タブコンテンツ領域内のパディング。 |
| `restoreScroll` | `boolean` | `true` | タブを切り替えたときにスクロール位置を復元します。 |

`tabs` は共通のボーダー、サイズ/間隔、セル配置 props、`$visible`、`$change`、`$model`、DOM グループ、`$tooltip` も受け付けます。`$disabled` と `$field` はありません。

```ts
tabs({
	content: [
		{mark: 'profile', header: 'Profile', body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [input({$field: 'name', gridColumnSpan: 6})]), defaultActive: true},
		{mark: 'notes', header: 'Notes', body: textarea({$field: 'notes'})},
		{mark: 'disabled', header: 'Disabled', body: label('Unavailable'), $disabled: true}
	]
});
```

デフォルトの `contentContainerType: 'grid'` は各タブボディを 12 カラムのグリッドでラップするので、全幅のボディグリッドには `gridColumnSpan: 12` が必要です（または `contentContainerType: 'block'` を設定します）。

[Tabs](/components/tabs) を参照してください。

## `table`

コンストラクター: `table({headers, columns, $field, ...options})`。`headers`、`columns`、`$field` は必須で、`$model` は継承できます。

`$field` のモデル値は行の配列です。セルコンテンツ内のページノードは各行を自身の `$model` として受け取るので、セルは行に対する相対パスで `$field` を使って行のフィールドをバインドします。ヘッダー、セル、オプション、i18n キーはページコンテンツを受け付けます。

- `headers` — ヘッダーセルの配列。`title` はページコンテンツを受け付け、さらに HxTable のヘッダーオプション（`width`、...）も指定できます。
- `columns` — カラムエントリーの配列 `{content}`、または関数 `(tableModel, rows, row, rowIndex) => column entries`。カラムは通常のセル、ネストされたセル、グループの全幅セルにできます。

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `headers` | ヘッダーセル | 必須 | ヘッダー行の定義。 |
| `columns` | カラムエントリーまたは関数 | 必須 | セルのレンダラー。ページコンテンツは各行を `$model` として受け取ります。 |
| `$field` | 文字列 | 必須 | 行の配列のモデルパス。 |
| `columnGridLines`, `rowGridLines` | `boolean` | `false` | グリッド線の表示。 |
| `stripeRow` | `boolean` | `true` | 行の背景を交互にします。 |
| `scrollHeight` | `number` | — | スクロールコンテナーの高さ。 |
| `fixedStartColumns`, `fixedEndColumns` | `number` | — | 先頭/末尾のカラムを固定します。 |
| `rowIndex` | `boolean` | `false` | 行インデックスのカラムを表示します。 |
| `rowIndexMinWidth`, `rowIndexMaxWidth` | `number` | `40`, `48` | 行インデックスカラムのサイズ。 |
| `nestedRow`, `nestedRowOperatorWidth`, `nestedRowHover`, `nestedRowIndependentHover` | ネスト行オプション | `32`, `false`, `true` | ネスト行のレイアウトとホバーの挙動。 |
| `pagination` | テーブルページネーション設定 | — | ページコンテンツのキーと専用の `$field`/`$model` を持つ、ネストされた `HxPagination` の設定。 |
| `buttons` | テーブルボタン設定 | — | フッターボタン（`addInlineRow`、`removeSelectedRows`、`removeRenderedRows`、`removeAllRows`、`custom`）。 |
| `acrossPagesRemoveQueue` | `boolean` | `true` | ページをまたいで削除キューを保持します。 |
| `footerLayout` | `'page-start' \| 'page-end'` | `'page-end'` | フッターボタンのレイアウト。 |
| `sortColumns` | ソートカラムエントリー | — | ソートを有効にします。エントリーは `key`、ページコンテンツの `text`、`defaultMethod`（`asc`/`desc`）を持ちます。 |
| `filterColumns` | フィルターカラムエントリー | — | フィルターを有効にします。エントリーは `key`、ページコンテンツの `text`、`type`（`words`、`select`、`m-select`、`range`）、`defaultMethod`（`match`、`not-match`、`between`、`not-between`）、ページの `options` を持ちます。 |
| `fuzzyFilter` | `'none' \| 'change' \| 'enter' \| 'enter+blur'` | `'none'` | ファジー検索のトリガーモード。 |
| `onCriteriaChanged` | 関数 | — | ソート/フィルター/ファジー/ページネーションの条件が変わったときにサーバー側で取得します。 |
| `renderPrepare` | 関数 | — | ソート、フィルター、ファジー検索、ページネーションのためのクライアント側の行準備。 |
| `renderAsForm`, `ignoreHeaders` | `boolean` | — | フォームレンダリング / ヘッダー省略モード。 |
| `sortPopupZIndex`, `sortPopupGapToEdge`, `filterPopupZIndex`, `filterPopupGapToEdge` | `number` | — | ソート/フィルターパネルのポップアップレイヤー設定。 |
| `noDataKey`, `fuzzyPlaceholderKey`, `sortPopupConfirmKey`, ... | ページコンテンツ | i18n デフォルト | すべてのテーブルテキストキーはページコンテンツを受け付けます。デフォルトは `~HxCommon.Table*` / `~HxCommon.*Button` キーです。 |
| `$check` フィールド | with-check フィールド | — | バリデーションラッパー。既製のテーブルラッパーがないため、`HxWithCheckWithSupplyOn` で合成されます。 |
| `$label` フィールド | with-label フィールド | — | ラベル行。 |

クライアント側レンダリングは `renderPrepare` とネストされた `pagination` オブジェクトを組み合わせます。サーバー側レンダリングは `onCriteriaChanged` で行を差し替えます。テーブルには `$disabled` がありません。完全な criteria の形状と準備の契約については [Table](/components/table) を参照してください。

```ts
table({
	$field: 'orders',
	rowIndex: true,
	headers: [{title: 'Order', width: 120}, {title: 'Customer'}, {title: 'Actions'}],
	columns: [
		{content: label({$field: 'id'})},
		{content: label({$field: 'customer'})},
		{content: actions({tailing: button('Edit', {$events: {onClick: edit}}), leading: 'Manage'})}
	],
	sortColumns: [{key: 'customer', text: 'Customer'}],
	fuzzyFilter: 'change'
});
```

## `pagination`

コンストラクター: `pagination({$model?, $field?, ...options})`。`$model` は継承されない限り必須です。`$field` は任意です。

モデル（または `$field` のサブオブジェクト）は `HxPaginationData` のフィールドを保持します: `pageNumber`、`pageSize`、`totalPages`、`totalItems`。

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `allowedPageSizes` | `[number, ...number[]]` | — | ページサイズのセレクトで提供される値。 |
| `showPageSize` | `boolean` | `false` | ページサイズセレクターを表示します。 |
| `read` / `write` | 関数 | — | ページネーションのストレージをカスタマイズします。 |
| `onPageNumberChange` | async コールバック | — | ページ番号変更のコールバック。拒否するとロールバックできます。 |
| `onPageSizeChange` | async コールバック | — | ページサイズ変更のコールバック。拒否するとロールバックできます。 |
| `onPageChanged` | async コールバック | — | ページ変更を統合したコールバック。 |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | ローディングインジケーターの位置。 |
| `ofTotalPagesKey`, `perPageKey`, `totalItemsKey1`, `totalItemsKey2`, `totalCommaKey` | ページコンテンツ | i18n デフォルト | 合計/ページテキストのキー。 |
| `alignContent` | flex の align-content 値 | — | ページネーションコンテンツのレイアウト。 |
| `gapX`, `gapY` | `HxGap` | `gapX: 'xs'` | ページネーションコントロール間の間隔。 |

ページネーションノードは `$visible`、`$change`、`$model`/`$field`、共通の flex/レイアウト props、DOM グループ、`$tooltip` をサポートします。`$disabled` はサポートしません。[Pagination](/components/pagination) を参照してください。

```ts
pagination({
	$field: 'paging',
	allowedPageSizes: [10, 20, 50],
	showPageSize: true,
	onPageChanged: async () => (void 0)
});
```

#### Demo: structure

```tsx
import {ERO} from '@hxbl/data';
import {
	actions,
	badge,
	box,
	button,
	buttonBar,
	flex,
	grid,
	input,
	label,
	page,
	pagination,
	panel,
	renderPage,
	table,
	tabs
} from '@hxbl/page';

const model = ERO.reactive({
	selected: 'None',
	profile: {name: 'Ada Lovelace', email: 'ada@example.com'},
	orders: [
		{id: 'SO-1001', customer: 'Ada Lovelace', status: 'Open'},
		{id: 'SO-1002', customer: 'Grace Hopper', status: 'Shipped'},
		{id: 'SO-1003', customer: 'Alan Turing', status: 'Open'}
	],
	paging: {pageNumber: 1, pageSize: 10, totalPages: 4, totalItems: 36}
});

const mark = (name: string) => (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {selected?: string};
		target.selected = name;
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			actions({
				leading: 'Row actions',
				tailing: [
					button('Edit', {$events: {onClick: mark('edit')}}),
					button('Delete', {color: 'danger', $events: {onClick: mark('delete')}})
				]
			}),
			label('Last action:'),
			label({$field: 'selected', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		buttonBar({
			leading: [button('Back', {variant: 'ghost'})],
			tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
		}),
		panel({title: label('Customer'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			tabs({
				gridColumnSpan: 12,
				content: [
					{
						mark: 'profile',
						header: 'Profile',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							input({$field: 'profile.name', gridColumnSpan: 6, $label: 'Name'}),
							input({$field: 'profile.email', gridColumnSpan: 6, $label: 'Email'})
						]),
						defaultActive: true
					},
					{
						mark: 'orders',
						header: 'Orders',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							table({
								$field: 'orders',
								gridColumnSpan: 12,
								rowIndex: true,
								headers: [{title: 'Order', width: 110}, {title: 'Customer'}, {title: 'Status'}],
								columns: [
									{content: label({$field: 'id'})},
									{content: label({$field: 'customer'})},
									{content: badge({$field: 'status', color: 'info', variant: 'outline'})}
								]
							})
						])
					}
				]
			})
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			pagination({
				$field: 'paging',
				allowedPageSizes: [10, 20, 50],
				showPageSize: true
			})
		])
	])
);
```

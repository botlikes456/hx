# レイアウト

レイアウトノードは HX のレイアウトコンポーネントに対応します。[概念](/page/concepts) で説明されている共通のサイズ、間隔、ボーダー、セル配置の props に加え、以下に示すコンテナ固有のオプションを受け付けます。flex、grid、box、panel、basic のコンテナは、自分のモデル（`$field` が設定されている場合はまずそれを通じて解決されます）を子要素へ伝播します。

## ページルート

ページルートは最も外側の `$hx-flex` または `$hx-grid` ノードです。ルートに `data-hx-page` マーカーが付くように、`page` 名前空間で構築します。

```ts
page.flex({gapY: 'md'}, [...]);            // bare flex root; HxFlex defaults direction to dir-x
page.flex.horizontal({gapX: 'md'}, [...]); // dir-x
page.flex.vertical({gapY: 'md'}, [...]);   // dir-y
page.grid({gapX: 'md'}, [...]);            // columns default to 12
page.grid.c12([...]);
page.grid.c15([...]);
page.grid.c16([...]);
```

## `flex`

コンストラクター: `flex`、`flex.horizontal`、`flex.vertical`。`flex(options?, children?)` または `flex(children)` を呼び出します。

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | `flex.horizontal`（`dir-x`）と `flex.vertical`（`dir-y`）で設定されます。手動で書かないでください。 |
| `wrap` | `boolean` | `true` | 子要素を複数行に折り返せるようにします。 |
| `justifyContent` | flex justify value | `'normal'` | 主軸方向の分布（`start`、`end`、`center`、`normal`、`space-between`、`space-around`、`space-evenly`）。 |
| `alignItems` | flex align value | `'normal'` | 交差軸方向の揃え（`start`、`end`、`center`、`baseline`、`stretch`、`normal`）。 |
| `alignContent` | flex align-content value | `'normal'` | 折り返された行の交差軸方向の分布（`start`、`end`、`center`、`stretch`、`normal`、`space-between`、`space-around`）。 |
| `gapX`、`gapY` | `HxGap` | — | 水平/垂直の間隔トークン（`xs`、`sm`、`md`、`lg`、`xl`、`none`）。 |

素の `flex` コンストラクターは `direction` を `HxFlex` に任せます。レイアウトのオプションはレンダリングされた要素の `data-hx-*` 属性としても表れます。子要素はセルごとの配置に `flexGrow` と `flexAlignSelf` を使用できます。

## `grid`

コンストラクター: `grid`、`grid.c12`、`grid.c15`、`grid.c16`。`grid(options?, children?)` または `grid(children)` を呼び出します。

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `columns` | `12 \| 15 \| 16` | `12` | `grid.c12`/`c15`/`c16` で設定されます。素のコンストラクターは `HxGrid` に任せます。 |
| `justifyItems` | grid justify-items value | `'normal'` | アイテムのインライン軸方向の揃え（`start`、`end`、`center`、`stretch`、`normal`）。 |
| `justifyContent` | grid justify-content value | `'normal'` | 列の分布（`start`、`end`、`center`、`stretch`、`normal`、`space-between`、`space-around`、`space-evenly`）。 |
| `alignItems` | `HxGridAlignItems` | `'normal'` | アイテムのブロック軸方向の揃え。 |
| `alignContent` | `HxGridAlignContent` | `'normal'` | 行の分布。 |
| `gapX`、`gapY` | `HxGap` | `gapX: 'md'` | 列と行の間隔。 |

子要素は `gridColumn`、`gridColumnSpan`、`gridRow`、`gridRowSpan`、`gridJustifySelf`、`gridAlignSelf` を使って自身を配置します。

```ts
grid.c12({gapX: 'md', gapY: 'sm'}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'}),
	button('Save', {gridColumnSpan: 12})
]);
```

## `box`

コンストラクター: `box(options?, children?)` または `box(children)`。

共通のサイズ、間隔、ボーダー、セルの props を持つ `HxBox` のグループ化コンテナです。解決されたモデルを直接の子要素へ伝播するため、ネストされた入力は `$model` を省略できます。

```ts
box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
	label('Profile'),
	input({$field: 'name', $label: 'Name'})
]);
```

## `panel`

コンストラクター: `panel(options?, children?)`、`panel(options)`、`panel(children)`。

ヘッダー行とグリッドのボディを持つ折りたたみ可能なパネルです。子要素はボディの `HxGrid` 内でレンダリングされ、パネルのモデルを継承します。

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `title` | page content | — | パネルのタイトル。ネストされたページノードを受け付けます。 |
| `collapsible` | `boolean` | `false` | パネルを折りたためるかどうか。 |
| `defaultCollapsed` | `boolean` | `false` | 初期の折りたたみ状態。 |
| `restoreScroll` | `boolean` | `true` | 切り替え時にスクロール位置を復元するかどうか。 |
| `headerJustifyContent` | flex justify value | `'space-between'` | ヘッダーの主軸方向の揃え。 |
| `headerAlignItems`、`headerAlignContent` | flex align values | `'start'` | ヘッダーの交差軸方向の揃え。 |
| `headerGapX`、`headerGapY` | `HxGap` | — | ヘッダーの間隔。 |
| `headerPaddingX`、`headerPaddingT`、`headerPaddingB` | `HxPadding` | — | ヘッダーのパディングトークン。 |
| `$header` | DOM groups object | — | ヘッダー div の `$attrs`、`$style`、`$events`。 |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | ボディのグリッド列数。 |
| `bodyJustifyItems`、`bodyJustifyContent`、`bodyAlignItems`、`bodyAlignContent` | grid alignment values | `'normal'` | ボディのグリッド配置。 |
| `bodyGapX`、`bodyGapY` | `HxGap` | — | ボディの間隔。 |
| `bodyPaddingX`、`bodyPaddingT`、`bodyPaddingB` | `HxPadding` | — | ボディのパディングトークン。 |
| `$body` | DOM groups object | — | ボディグリッドの `$attrs`、`$style`、`$events`。 |

```ts
panel({
	title: label('Customer details'),
	collapsible: true,
	bodyColumns: 12,
	bodyGapX: 'md',
	$field: 'customer'
}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'})
]);
```

## `separator`

コンストラクター: `separator(options?)`。子を持たないリーフノードです。

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | 水平または垂直の区切り線。 |
| `color` | `HxColor` | — | 区切り線の色トークン。 |
| `size` | `HxSize` | — | 線の長さ（水平）または垂直方向の高さ。 |

間隔には `marginX` / `marginY` を使用します。

## `basic`

コンストラクター: `basic(tag, options?, children?)`。

セマンティックな HX 基本要素をレンダリングします。`tag` は `main`、`header`、`footer`、`nav`、`aside`、`section`、`article`、`blockquote`、`div`、`span`、`h1`-`h6`、`p`、`pre`、`code`、`ul`、`ol`、`li`、`dl`、`dd`、`dt`、`fragment` のいずれかです。

基本要素は HxCommonProps のサイズ/間隔トークン、`$visible`、`$disabled` をサポートしません。受け付けるのは `$model` と `$attrs` / `$style` / `$events` のグループのみです。`$events` のハンドラーは従来どおり `(event, model, context)` シグネチャを使用します。`fragment` タグは `HxFragment` をレンダリングし、モデル（自身または継承）が必要です。

```ts
basic('article', [
	basic('h1', ['Order details']),
	basic('p', ['Customer: ', label({$field: 'customer.name'})]),
	basic('ul', [basic('li', ['First item']), basic('li', ['Second item'])])
]);
```

## `icon`

コンストラクター: `icon(name, options?)`。`name` は 62 個の組み込みアイコンプリセット（`@hxbl/page` がエクスポートする `ICON_NAMES`）のいずれかです。アイコンはコンテンツであり、ボタン、ラベル、コールアウトの中で使用するのが最適です。

アイコンは `marginT`/`marginR`/`marginB`/`marginL`、`$style`、および `data-hx-*` の `$attrs`（オブジェクトまたは `data-hx-*` 名の配列）のみを受け付けます。その他の共通 props、ツールチップ、イベントハンドラーはサポートしません。プリセットの全一覧については [アイコン](/components/icons) ページを参照してください。

```ts
flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
	icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
	label('Home')
]);
```

#### Demo: layout

```tsx
import {ERO} from '@hxbl/data';
import {basic, box, flex, grid, icon, input, label, page, panel, renderPage, separator} from '@hxbl/page';

const model = ERO.reactive({customer: {name: 'Ada Lovelace', email: 'ada@example.com'}});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		basic('header', [
			flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
				icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
				basic('h1', ['Customer card'])
			])
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			grid.c12({gapX: 'md', gapY: 'sm'}, [
				label('Profile', {gridColumnSpan: 12, color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
				input({$field: 'customer.name', gridColumnSpan: 6, $label: 'Name'}),
				input({$field: 'customer.email', gridColumnSpan: 6, $label: 'Email'})
			])
		]),
		separator({marginY: 'sm'}),
		panel({title: label('Preferences'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			label('Collapsible panel body in a 12-column grid', {gridColumnSpan: 12})
		])
	])
);
```

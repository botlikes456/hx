# @hxbl/page

`@hxbl/page` は、HX デザインシステムのための小さく読みやすいページ DSL です。ページは素のツリーとして記述されるため、画面上のコードは画面上のページと同じ形になります。コンストラクターは素のオブジェクトを返し、それ自体では何もレンダリングしません。`renderRoot` がツリーを検証し、[`@hxbl/components`](/components/overview) でドキュメント化されている HX React コンポーネントを通じてレンダリングします。

```tsx
import '@hxbl/components/hx-components.css';
import {page, flex, button, renderRoot} from '@hxbl/page';

const ordersPage = page.flex.vertical(
	{gapY: 'md'},
	[
		flex.horizontal([
			button('New order', {color: 'primary'}),
			button('Export')
		])
	]
);

const element = renderRoot(ordersPage);
```

## インストール

```bash
pnpm add @hxbl/page
```

`@hxbl/components` と `@hxbl/data` はランタイムの依存関係として自動的に取り込まれます。コンポーネントのスタイルシートをアプリのエントリーで一度だけインポートしてください。例えば `import '@hxbl/components/hx-components.css';` です。ページ DSL は HX コンポーネントをレンダリングしますが、その CSS はバンドルしません。

## クイックスタート

この例は、アクション行を持つ flex カラムのルートを構築し、`renderRoot` でレンダリングします。`renderRoot` はツリーを検証してレンダリングし、結果を `HxRoot` でラップするため、返された要素を直接マウントできます。アプリケーションがすでに `HxRoot` を提供している場合は `renderPage` を使用します。

## ページレイアウトの選択

ページルートは最初にそのレイアウトモードを選択する必要があります。

```ts
page.flex.vertical({gapY: 'md'}, [...]);   // flex column
page.flex.horizontal({gapX: 'md'}, [...]); // flex row
page.grid({gapX: 'md'}, [...]);            // 12-column grid by default
page.grid.c15([...]);                      // 15-column grid
```

すべてのコンストラクターは親オプションを先頭に、子を最後に受け取ります。どちらの部分も省略できるため、`page.flex.vertical([...])`、`page.flex.vertical({gapY: 'md'})`、`page.flex.vertical({gapY: 'md'}, [...])` はすべて有効です。

`page.flex` と `page.grid` は、ネストされた `flex` と `grid` のコンストラクターと同じ `$hx-flex` ノードと `$hx-grid` ノードを構築します。唯一の違いは、ルートノードに追加される `data-hx-page` マーカーです。ページルートは単に最も外側の flex または grid ノードであり、専用のページノード型はありません。

## オプション、props、グループ

オプションオブジェクトはコンポーネントの props をトップレベルにフラットに並べます（`gapX`、`alignItems`、`$visible`、`$model`、...）。DOM 属性、CSS、イベントハンドラー、ツールチップは別々のグループです。

```ts
flex.vertical(
	{
		gapY: 'md',
		$attrs: {'data-testid': 'orders', className: 'orders'},
		$style: {minHeight: '100vh'},
		$events: {onClick: (event, model, context) => (void 0)},
		$tooltip: {content: 'Orders', position: 'top'}
	},
	[...]
);
```

- `$attrs` — リアクティブな `data-*` 値を含む、そのまま渡される DOM 属性。
- `$style` — インライン CSS。
- `$events` — `(event, model, context)` シグネチャを持つ `onXxx` ハンドラー。
- `$tooltip` — テキスト、ページノード、または `{content, position, showDelay, hideDelay}`。

すべてのノードは、レンダリングされる要素がサポートするグループを受け付けます。完全なルールと共通の `$` プレフィックス付き props については [概念](/page/concepts) を参照してください。

## ノードカタログ

| ノード | 意味 |
| --- | --- |
| `page.flex.vertical(children)` または `(options, children)` | 上から下へレイアウトされる flex ページ。 |
| `page.flex.horizontal(children)` または `(options, children)` | 左から右へレイアウトされる flex ページ。 |
| `page.grid(children)` または `(options, children)` | グリッドページ。`page.grid.c12/c15/c16` が列数を固定します。 |
| `flex` / `flex.horizontal` / `flex.vertical` | ネストされた flex コンテナ。 |
| `grid` / `grid.c12` / `grid.c15` / `grid.c16` | ネストされたグリッドコンテナ。 |
| `box` | モデルを伝播する、スタイル付きのグループ化コンテナ。 |
| `panel` | ヘッダーとグリッドボディを持つ折りたたみ可能なパネル。 |
| `separator` | 水平/垂直の区切り線。 |
| `basic(tag, options?, children?)` | セマンティックな基本要素（`div`、`section`、`h1`-`h6`、リスト、...）または `fragment`。 |
| `icon(name, options?)` | 組み込みの SVG アイコンプリセット。 |
| `label(text?, options?)` / `badge(text?, options?)` | テキストラベルとバッジ（モデルバインド、i18n/書式対応）。 |
| `callout({kind, message, ...})` / `callout.<kind>({message, ...})` | アイコン + メッセージのコールアウトバナー。`callout.info/success/question/warn/error` がプリセットの種類を供給します。 |
| `optionsLabel({options, $field, ...})` | 選択されたオプションの表示テキスト。 |
| `button(text, options?)` | ボタン。`text` は文字列、React ノード、またはページノードです。 |
| `actions({tailing, ...})` | ネイティブのポップアップ/キーボード操作を備えたドロップダウンアクションメニュー。 |
| `buttonBar` / `buttonBar.compact` | 先頭/末尾のグループを持つボタンバー。 |
| `input(options)` / `input.text(options)` / `input.pwd(options)` | `$model`/`$field` にバインドされたテキスト/パスワード入力。 |
| `input.number(pattern, options)` / `input.integer(pattern, options)` / `input.datetime(pattern, options)` | 数値、整数、日時の書式入力。datetime のパターンは `valueFormat`、`defaultValue`、`charPlaceholderOnEmpty` を担います。 |
| `textarea(options)` | 複数行のテキスト入力。 |
| `checkbox(text?, options?)` / `radio(text?, options?)` | 単一のチェックボックス/ラジオボタンコントロール。 |
| `mCheckbox` / `mRadio` / `select` / `mSelect` | 静的/同期/async オプションを備えた、オプションベースの複数コントロールとドロップダウン。 |
| `datetime({...})` / `date({...})` / `time({...})` | カレンダー/時刻ポップアップを備えた日時、日付、時刻のピッカー。表示のデフォルトは `@d/ymd :hns`、`@d/ymd`、`@d:hns` です。 |
| `upload({upload, download, ...})` | ボタン、ドラッグ＆ドロップ、またはギャラリーのアップロード。 |
| `tabs({content, ...})` | ページコンテンツのヘッダー/ボディを持つタブ。 |
| `table({headers, columns, ...})` | ソート、フィルタリング、あいまい検索、ページネーション、フッターアクションを備えたデータテーブル。 |
| `pagination(options)` | モデルバインディングとコールバックを備えたページネーションコントロール。 |
| `overlay`、`dialog`、`drawer`、`alert`、`toast` | 一意の id を持つオーバーレイテンプレート。名前付きハンドルのショートハンドは id をメソッド名に固定し、プリセットはネストされたハンドルを使用するか、直接呼び出しで明示的な `id` を使用します。 |
| `hxc(component, options?, children?)` | ページの共通 props を持つ HX React コンポーネントのためのエスケープハッチ。 |
| `rc(type, props?, children?)` | 標準の React コンポーネント/タグのための高度なエスケープハッチ。 |

## ドキュメントマップ

| 分野 | ページ | 内容 |
| --- | --- | --- |
| ガイド | [概要](/page/overview) | インストール、クイックスタート、レイアウトルート、ノードカタログ。 |
| ガイド | [概念](/page/concepts) | 素のデータツリー、共通 props、モデルバインディング、バリデーション、レンダリング。 |
| レイアウト | [レイアウト](/page/layout) | `flex`、`grid`、`box`、`panel`、`separator`、`basic`、`icon`、レイアウトトークン。 |
| 表示 | [表示](/page/display) | `label`、`badge`、`callout`、`optionsLabel`。 |
| フォーム | [フォーム入力](/page/form-inputs) | `input`、書式入力、`textarea`、`checkbox`、`radio`。 |
| フォーム | [フォームオプションとピッカー](/page/form-options) | `mCheckbox`、`mRadio`、`select`、`mSelect`、`datetime`/`date`/`time`、`upload`。 |
| 構造 | [アクションと構造](/page/actions-structure) | `button`、`actions`、`buttonBar`、`tabs`、`table`、`pagination`。 |
| オーバーレイ | [オーバーレイ](/page/overlays) | `overlay`、`dialog`、`drawer`、`alert`、`toast`、名前付きハンドル、`context.overlay`。 |
| 開発 | [エスケープハッチ](/page/escape-hatch) | `hxc` と `rc`。 |
| 開発 | [ランタイムとバリデーション](/page/runtime) | `renderRoot`、`renderPage`、`validatePage`、エラー結果。 |
| 開発 | [AI ボキャブラリ](/page/ai-vocabulary) | `@hxbl/page/ai/vocabulary.json`、スキーマ、ガイド、パターン。 |

## 素のデータと AI による作成

ツリーは素のデータであるため、検査、テスト、保存、AI による生成が可能です。

```ts
page.flex.vertical({gapY: 'md'}, [button('Save')]);
// {
//   $nodeType: '$hx-flex',
//   direction: 'dir-y',
//   gapY: 'md',
//   $children: [{$nodeType: '$hx-button', text: 'Save'}]
// }
```

機械可読なボキャブラリは、`@hxbl/page/ai/vocabulary.json` で配布される静的な JSON アセットです。ライブラリを実行することなく、ランタイムのエクスポートに依存することなく利用できます。[AI ボキャブラリ](/page/ai-vocabulary) を参照してください。

## ライセンス

非商用利用は MIT の条件でライセンスされます。商用利用には無料の登録と認証が必要です。商用プロジェクトはそれぞれ個別に登録する必要があります。[LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE) を参照してください。


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {button, flex, input, label, page, renderPage} from '@hxbl/page';

const model = ERO.reactive({customer: 'Ada Lovelace', orderNo: 'SO-1001'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		label('New order', {color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'end'}, [
			input({$field: 'customer', placeholder: 'Customer', $label: 'Customer'}),
			input({$field: 'orderNo', placeholder: 'Order number', $label: 'Order number'})
		]),
		flex.horizontal({gapX: 'sm'}, [
			button('Save', {color: 'primary'}),
			button('Export', {variant: 'outline'})
		])
	])
);
```

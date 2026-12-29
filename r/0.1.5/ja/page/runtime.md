# ランタイムとバリデーション

コンストラクターは素のデータを構築するだけです。ランタイムはツリーを検証し、HX React 要素にレンダリングします。公開エントリーポイントは、ノードの型と `HxPageRuntime` クラスとともにパッケージルートからエクスポートされます。

## レンダリング

### `renderRoot(node, initializer?)`

ツリーを検証してレンダリングし、結果を `HxRoot` でラップするため、返された要素は追加のプロバイダー設定なしで直接マウントできます。ルートノードは `$hx-flex` または `$hx-grid` ノードである必要があります（ページルートとしてマークするには `page.flex` または `page.grid` を使用します）。

```tsx
import {page, button, renderRoot} from '@hxbl/page';
import {createRoot} from 'react-dom/client';

const element = renderRoot(page.flex.vertical({gapY: 'md'}, [button('Save')]));
createRoot(document.getElementById('root')!).render(element);
```

### `renderPage(node, initializer?)`

ツリーを検証し、`HxRoot` でラップせずにレンダリングします。アプリケーションがすでに `HxRoot` を提供している場合（例えばアプリシェルやドキュメントのデモ内）に使用します。`renderRoot` と `renderPage` はどちらも任意の [`PageInitOptions`](#page-initialization) を受け付けます。ツリーが無効な場合はスローする代わりに `<pre>` 要素を返します。その要素のテキストには、すべての検証問題が番号付きの `Path=..., Message=...` 行として列挙されます。

```text
1. Path=$hx-flex[0] > $hx-button, Message=Property[text] must be a non-empty string, a page node or a React element.
```

レンダリングはツリーを再帰的にたどります。ページノードはその `$nodeType` に対応する登録済みレンダラーへディスパッチされ、配列とコンテンツスロットは再帰的にレンダリングされ、React ノードはそのまま渡されます。

### ページの初期化

`renderRoot(node, initializer?)` と `renderPage(node, initializer?)` は、ページレベルの非同期セットアップのための `PageInitOptions` オブジェクトを受け付けます。

| オプション | 型 | 動作 |
| --- | --- | --- |
| `authorize` | `() => Promise<PageAuthorization>` | 任意。現在の認可を解決し、モデルの取得に渡されます。 |
| `params` | `() => PageParameters` | 任意。ページパラメーターを同期的に読み取り、モデルの取得に渡されます。 |
| `model` | `(params?, auth?) => Promise<M extends object>` | 任意。ページモデルを取得し、その結果はレンダリング前にルートの `$model` としてアタッチされます。 |
| `ReadyPage` | `FC<ReadyPageProps>` | 任意。初期化が保留中の間 `{page}` をレンダリングします。 |
| `ErrorPage` | `FC<ErrorPageProps>` | 任意。`authorize`、`params`、`model` がスローしたときに `{page, error, reload}` をレンダリングします。`reload()` を呼び出すと初期化がリセットされて再試行されます。 |
| `Page` | `FC<PageProps>` | 任意の高度なラッパーで、デフォルトの `PageWithHxRoot`（`renderRoot` 用）または `PageWithoutHxRoot`（`renderPage` 用）を置き換えます。`{page, options}` を受け取ります。 |

```tsx
import {ERO} from '@hxbl/data';
import {page, input, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: ERO.reactive({name: ''})}, [
	label({$field: 'name'}),
	input({$field: 'name'})
]);

const element = renderPage(tree, {
	authorize: () => authService.current(),
	params: () => ({orderId: 'SO-1001'}),
	model: async (params, auth) => {
		await Promise.resolve();
		return api.loadOrder(params.orderId, auth);
	},
	ReadyPage: () => label('Loading...'),
	ErrorPage: ({error, reload}) => button('Retry', {
		$events: {onClick: reload}
	})
});
```

初期化はページがマウントされたときに実行され、`page` prop が変わるたびにリセット/再実行されます。`authorize`、`params`、`model` はその順序で実行され、失敗するとエラー状態が設定され、ページの代わりに `ErrorPage` がレンダリングされます。バリデーションは初期化の前に実行されるため、子孫が `$field` をバインドするページは、プレースホルダーのルート `$model` を持つ（上記のように）か、バリデーションを無効化する必要があります。

## バリデーション

### `validatePage(tree)`

コンストラクターで生成されたツリー、または素のデータとして記述されたツリーを検証し、スローする代わりにすべての問題を収集します。返されるコレクターには `result()` があります。

```ts
import {validatePage} from '@hxbl/page';

const {valid, errors} = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button'}]
}).result();

// valid === false
// errors === [{
//   path: '$hx-flex[0] > $hx-button',
//   message: 'Property[text] must be a non-empty string, a page node or a React element.'
// }]
```

`$nodeType` を持たないノードは、そのノードのパス自体を報告します。

```ts
validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{type: '$hx-button'}]
}).result();
// errors[0] === {path: '$hx-flex[0]', message: 'Node.$nodeType must be a non-empty string.'}
```

結果の形状は次のとおりです。

```ts
interface PageContentNodeValidationResult {
	readonly valid: boolean;
	readonly errors: readonly {readonly path: string; readonly message: string;}[];
}
```

パスは失敗したノードとフィールドを特定します。ルートのパスはルートの `$nodeType` で、子は `parent[index] > $hx-child` としてアドレス指定され、ネストされたフィールドは `parent.field` または `parent > $tooltip > $hx-child` を使用します。

検証チェック:

- ノードの形状と `$nodeType` の存在および登録。不明なノード型は `Unknown node type "..."` を報告します。
- 必須フィールド、フィールドの型、列挙値、リテラル値、コンテンツ値（空でない文字列、ページノード、React ノード、配列）。
- リアクティブ状態、変更ルール、バリデーションルール、ツールチップのキー/位置/遅延、DOM グループ（`$attrs`/`$style`/`$events`）、with-label/with-check フィールド。
- モデルバインディング: 祖先のコンテナがモデル伝播を通じて提供しない限り、`$model` が必須です。単一フィールドのフォームノードでは `$field` が必須です。
- オーバーレイのテンプレート id: id はページツリー全体で一意である必要があります（同じノードオブジェクトが 2 回参照されている場合も、重複として引き続き拒否されます）。走査中はモデルデータと React 要素を無視します。

### 設定の切り替え

バリデーションと `[hx-page]` の AI ガイダンスのコンソールメッセージは、本番環境以外ではデフォルトで有効で、本番環境では無効になります（`NODE_ENV=production` または `import.meta.env.PROD` / `MODE=production`）。本番環境では、`validatePage(tree).result()` はツリーを走査せずに `{valid: true, errors: []}` を返し、`renderPage` / `renderRoot` は直接レンダリングします。

```ts
import {configHxPageAiGuidance, configHxPageValidation} from '@hxbl/page';

configHxPageValidation({enabled: true});   // force validation in production
configHxPageAiGuidance({enabled: false});  // silence console guidance
configHxPageValidation({enabled: undefined}); // restore the environment default
```

ガイダンスメッセージは、バリデーションが成功したか失敗したかに関係なく、バリデーションまたはレンダリングのたびにログ出力され、バリデーションの切り替えとは独立しています。

## エクスポートと型

パッケージルート（`@hxbl/page`）は次をエクスポートします。

- コンストラクター: `page`、`flex`、`grid`、`box`、`separator`、`badge`、`callout`、`basic`、`icon`、`button`、`label`、`input`、`textarea`、`checkbox`、`radio`、`mCheckbox`、`mRadio`、`select`、`mSelect`、`optionsLabel`、`datetime`、`date`、`time`、`upload`、`actions`、`buttonBar`、`pagination`、`panel`、`tabs`、`table`、`overlay`、`dialog`、`drawer`、`alert`、`toast`、`rc`、`hxc`。
- 定数: `ICON_NAMES`。
- ランタイム: `renderRoot`、`renderPage`、`validatePage`、`configHxPageValidation`、`configHxPageAiGuidance`、`HxPageRuntime`。
- 型: `PageContentNode`、`PageContentOrReactNode`、`PageContentNodeValidationResult`、`PageContentNodeValidationError`、`PageInitOptions`、`PageProps`、`ReadyPageProps`、`ErrorPageProps`、`PageAuthorization`、`PageParameters`、`FlexNode`、`GridNode`、`InputNode`、`TableNode` などのノード型とオプション型、およびコンポーネント固有のノード/オプション型。

`HxPageRuntime` は、エクスポートされたランタイムヘルパーの背後にあるクラスです。ノードレジストリ（`register(type, render, validate)`）、`validatePage` / `renderPage` / `renderRoot` / `renderContent` / `renderNode` メソッド、ノードファクトリーヘルパー（`buildContentNode`、`isContentNode`、`isReactNode`、`isChildrenNodes`、`isNodeOptions`）、共有ヘルパー（`resolveAttrs`、`resolveDomAttrs`、`buildDomGroup`、`buildReactProps`、`renderTooltip`、`renderWithLabelTooltip`、`buildWithLabelProps`、`validateDomGroup`、`validateTooltip`、`validateContentValue`、`validateChildren`、...）を保持します。標準的なページではこれを直接呼び出す必要はありませんが、高度な統合やカスタムノードの作業のために公開されています。

#### Demo: validation

```tsx
import {callout, flex, label, page, renderPage, validatePage} from '@hxbl/page';

const invalidResult = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button', text: ''}]
}).result();

const validResult = validatePage(
	page.flex.vertical([label('Valid page')])
).result();

export default () => renderPage(
	page.flex.vertical({gapY: 'sm', paddingX: 'md', paddingY: 'md'}, [
		label(`Valid tree: ${String(validResult.valid)}`),
		label(`Invalid tree: ${String(invalidResult.valid)}`),
		label(`Errors found: ${String(invalidResult.errors.length)}`),
		flex.vertical({gapY: 'xs'}, invalidResult.errors.map(error => callout.error({
			message: label(`${error.path} — ${error.message}`)
		})))
	])
);
```

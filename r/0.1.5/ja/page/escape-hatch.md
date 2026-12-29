# エスケープハッチ

ほとんどの HX コンポーネントには専用のページノードがあります。残りをカバーする2つのエスケープハッチがあります: HX props の規約に従う HX コンポーネント用の `hxc` と、標準の React コンポーネントやネイティブタグ用の `rc` です。

## `hxc`

コンストラクター: `hxc(component, options?, children?)`。

ページの共有 props を持つ HX React コンポーネントをレンダリングします。`component` は必須です（コンポーネント型またはタグ名）。オプションは自動的に分割されます:

- ノードに格納される共有 HX フィールド: `$model`、`$field`、`$visible`、`$change`、`$disabled`、`$readonly`、`minWidth`/`width`/`maxWidth`/`minHeight`/`height`/`maxHeight`、`paddingX`/`paddingY`/`paddingT`/`paddingB`、`marginX`/`marginY`/`marginT`/`marginR`/`marginB`/`marginL`、`border`、`borderRadius`、`flexGrow`/`flexAlignSelf`、`gridRow`/`gridRowSpan`/`gridColumn`/`gridColumnSpan`/`gridJustifySelf`/`gridAlignSelf`、`$attrs`、`$style`、`$events`、`$tooltip`。
- その他のすべてのオプションは `props` に残り、変更されずにコンポーネントへ渡されます。

コンポーネントは HX スタイルの props を受け取ります: `$model`/`$field`、リアクティブ状態、HX 共通のレイアウトトークン、DOM グループ、レンダリングされたツールチップ。`$children` はページコンテンツとしてレンダリングされ、React の children として渡されます。`$model` が省略された場合、親の HX レイアウトコンテナーが通常のモデル伝播を通じて提供できます。`hxc` 自身は伝播の境界ではありませんが、独自に伝播を追加することもありません。

```ts
import {HxInput} from '@hxbl/components';
import {hxc, page} from '@hxbl/page';

const tree = page.flex.vertical({$model: form}, [
	hxc(HxInput, {$field: 'name', placeholder: 'Name', paddingX: 'sm'})
]);
```

`hxc` はセマンティックなコンストラクターを持たない HX コンポーネントにのみ使用してください。`hxc` は共有フィールド、コンポーネントの有無、`props` の形状、DOM グループを検証します。`input(...)` のようなセマンティックなコンストラクターが常に好ましいです: ノードを文書化し、適切なラッパーを選択し、コンポーネント固有の props をトップレベルに公開します。

## `rc`

コンストラクター: `rc(component, props?, children?)`。

HX の prop 処理を行わずに、標準の React コンポーネントまたはネイティブタグを使うための上級エスケープハッチです。`props` はそのまま渡され、children はページコンテンツとしてレンダリングされて位置引数の children として渡されます。`component` は必須です（コンポーネント型、`forwardRef`/`memo` コンポーネント、またはタグ名）。

```ts
import {button, rc, page} from '@hxbl/page';

const tree = page.flex.vertical([
	rc('span', {className: 'muted', 'data-testid': 'muted-text'}, ['Rendered by React']),
	button(rc('strong', null, ['Bold label']))
]);
```

`rc` は HX props、`$model`/`$field`、`$attrs`、`$style`、`$events`、`$tooltip` を解決せず、`props` とレンダリングされた children のみを渡します。HX コンポーネントには `hxc` を使用し、セマンティックなコンストラクターがある HX コンポーネントにはそちらを優先してください。

#### Demo: escape

```tsx
import {ERO} from '@hxbl/data';
import {HxInput} from '@hxbl/components';
import {flex, hxc, label, page, rc, renderPage} from '@hxbl/page';

const model = ERO.reactive({name: 'Ada Lovelace'});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		hxc(HxInput, {
			$field: 'name',
			placeholder: 'Name',
			paddingX: 'sm',
			$attrs: {'data-testid': 'escape-hx-input'}
		}),
		flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
			label('Rendered by rc:'),
			rc('strong', {'data-testid': 'escape-rc-text'}, ['rich React content'])
		])
	])
);
```

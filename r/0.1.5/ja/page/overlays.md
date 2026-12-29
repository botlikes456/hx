# オーバーレイ

オーバーレイノードは `HxOverlay`、`HxDialog`、`HxDrawer`、`HxAlert`、`HxToast` のテンプレートを記述します。表示されるまで可視にはなりません。すべてのテンプレートは一意の文字列 id で登録され、`validatePage` が重複する id を報告します。

## テンプレートと名前付きハンドル

- 直接コンストラクターは明示的な `id` を受け取ります: `dialog({id: 'edit', ...}, children)`。
- 名前付きハンドルのショートハンドは、id をメソッド名に固定します: `dialog.edit(options, children?)` は id `'edit'` を登録し、`drawer.filters(...)` は `'filters'` を、`overlay.detail(...)` は `'detail'` を登録します。
- 基本の alert と toast のハンドルも同様に動作します: `alert.confirm(...)` と `toast.notice(...)` はそれらのメソッド名を登録します。
- プリセットの alert と toast のハンドルはネストされたメソッドを使用します: `alert.question.deleteConfirm(...)` は id `'deleteConfirm'` を、`toast.info.infoToast(...)` は id `'infoToast'` を登録します。プリセットをエイリアスしても動作は保たれます: `const infoToast = toast.info; infoToast.customHandle(...)`。
- 直接のプリセット呼び出し（例えば `alert.question({...})` や `toast.success({...})`）は、複数のインスタンスが決して衝突しないように、依然として明示的な一意の `id` が必要です。

テンプレートはイベントハンドラーからトリガーします。その第 3 引数は `HxContext` です。

```ts
button('Edit', {
	$events: {
		onClick: (_event, model, context) => context.overlay.show('edit', model)
	}
});

dialog.edit({width: 'md', hideOnEscape: true}, [
	input({$field: 'name', $label: 'Name'}),
	button('Save', {
		$events: {
			onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))
		}
	})
]);
```

- `context.overlay.show(id, model)` はテンプレートをレンダリングし、`model` をその内容に渡します。モデルは内容に挿入されるため、オーバーレイ内のページノードは `$model` を省略して、表示されたモデルを基準に `$field` をバインドできます。
- 外部からは、show コールバックに渡されるネイティブのインスタンスハンドルを使用して `context.overlay.hide(instanceHandle, callback?)` で非表示にします。
- オーバーレイの内容内にレンダリングされる閉じるアクションでは、`@hxbl/components` から `findClosestHxOverlayInstance` をインポートし、`findClosestHxOverlayInstance(context)?.hide(...)` を呼び出します。これはコンテキスト階層をたどって最も近いオーバーレイインスタンスを見つけるため、オーバーレイの内容内でのみ動作し、オーバーレイの外では `undefined` を返します。ネイティブのインスタンスハンドルの一般的な代替として使用しないでください。

オーバーレイノードは、レンダリングされた内容がサポートする範囲で DOM グループと `$tooltip` を受け付け、テンプレートノードでは `$model` が利用可能です。`HxCommonProps` のサイズ/間隔トークンは継承しません。

## `overlay`

コンストラクター: `overlay({id, role, ...options}, children?)` または `overlay.<handle>({role, ...options}, children?)`。基本ファクトリーでは `id` と `role` が必須で、ハンドルのショートハンドが `id` を供給します。

明示的なロールを持つ基本のオーバーレイテンプレートです。フィールド:

| オプション | 型 | 説明 |
| --- | --- | --- |
| `id` | `string` | 直接呼び出しでは必須の一意のテンプレート id。 |
| `role` | `HxOverlayRole` | 必須のロール: `alert`、`dialog`、`drawer-top`/`drawer-left`/`drawer-right`/`drawer-bottom`、`toast-tl`/`toast-tr`/`toast-br`/`toast-bl`。 |
| `width` | `HxSize` | オーバーレイの幅トークン。 |
| `maxHeight` | `HxSize` | オーバーレイの最大高さトークン。 |
| `autoGrabFocus` | `boolean` | 開いたときにフォーカスを取得します。 |
| `zIndex` | `number` | ポータルの重なり順。 |
| `hideOnClickBackdrop` | `boolean` | 背景をクリックすると閉じます。 |
| `hideOnEscape` | `boolean` | Escape で閉じます。 |
| `tabTrap` | `boolean` | キーボードフォーカスをオーバーレイ内に閉じ込めます。 |

子要素はページコンテンツを受け付け、表示されたモデルを受け取ります。DOM グループと `$tooltip` はオーバーレイのコンテンツコンテナに適用されます。

```ts
overlay.detail({role: 'dialog', width: 'md', hideOnEscape: true}, [
	flex.vertical({gapY: 'sm'}, [label({$field: 'name'}), button('Close', {$events: {onClick: close}})])
]);
```

## `dialog`

コンストラクター: `dialog({id, ...options}, children?)` または `dialog.<handle>({...options}, children?)`。直接呼び出しでは `id` が必須です。

ロール `"dialog"` を持つモーダルダイアログテンプレートです。`HxDialog` をレンダリングし、`width`、`maxHeight`、`autoGrabFocus`、`zIndex`、`hideOnClickBackdrop`、`hideOnEscape`、`tabTrap` を受け付けます。子要素は表示されたモデルを受け取り、DOM グループと `$tooltip` はダイアログのコンテンツコンテナに適用されます。

```ts
dialog.edit({width: 'md', hideOnClickBackdrop: true}, [
	flex.vertical({gapY: 'sm'}, [
		input({$field: 'name', $label: 'Name'}),
		button('Save', {$events: {onClick: save}})
	])
]);
```

## `drawer`

コンストラクター: `drawer({id, position?, ...options}, children?)` または `drawer.<handle>({position?, ...options}, children?)`。直接呼び出しでは `id` が必須です。

`HxDrawer` でレンダリングされるエッジドロワーテンプレートです。`dialog` と同じ表示フィールドに加えて `position` を受け付けます。

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `position` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'right'` | ドロワーの端。 |

```ts
drawer.filters({position: 'bottom', width: 'lg', hideOnClickBackdrop: true}, [
	flex.horizontal({gapX: 'md'}, [label('Filters'), button('Apply', {color: 'primary'})])
]);
```

## `alert`

コンストラクター: `alert({id, kind, message, ...options})`、`alert.<handle>({kind, message, ...options})`、プリセット `alert.<preset>({id, message, ...options})`、プリセットハンドル `alert.<preset>.<handle>({message, ...options})`。

アラートのオーバーレイテンプレートです。基本の `HxAlert` または組み込みの `HxInfoAlert`、`HxSuccessAlert`、`HxWarnAlert`、`HxErrorAlert`、`HxQuestionAlert` のバリアントです。プリセットは `info`、`success`、`warn`、`error`、`question` です。直接呼び出しでは `id` が必要で、名前付きの基本/プリセットハンドルメソッドはメソッド名を id として使用します。

| オプション | 型 | 説明 |
| --- | --- | --- |
| `id` | `string` | 直接呼び出しでは必須の一意の id。 |
| `kind` | `HxCalloutKind \| page content` | プリセットの種類またはカスタムアイコン。基本ファクトリーでは必須。 |
| `message` | page content | 必須のメインメッセージ。 |
| `leadingFooter`、`tailingFooter` | page content | カスタムのフッターボタン。基本ファクトリーのみ。 |
| `confirm` | function | `info`、`success`、`warn`、`error` プリセットの OK コールバック。 |
| `yes` | function | `alert.question` の必須の確認コールバック。 |
| `no` | function | `alert.question` の任意のキャンセルコールバック。 |
| `width`、`autoGrabFocus`、`zIndex`、`tabTrap` | overlay display fields | サイズ、フォーカス、重なり順のオプション。 |

アラートの閉じ方はコンポーネントのセマンティクスに従います。アラートは背景クリックや Escape では閉じません。プリセットのバリアントは手作りのフッターを置き換えます。確認には `alert.question` を使用します。

```ts
alert.question.deleteConfirm({
	width: 'sm',
	message: 'Delete this order?',
	yes: (_event, model) => remove(model),
	no: () => (void 0)
});
```

## `toast`

コンストラクター: `toast({id, type, message, ...options})`、`toast.<handle>({type, message, ...options})`、プリセット `toast.<preset>({id, message, ...options})`、プリセットハンドル `toast.<preset>.<handle>({message, ...options})`。

トースト通知のテンプレートです。基本の `HxToast` または組み込みの `HxInfoToast`、`HxSuccessToast`、`HxQuestionToast`、`HxWarnToast`、`HxErrorToast` のバリアントです。プリセットは `info`、`success`、`question`、`warn`、`error` です。直接呼び出しでは `id` が必要で、ハンドルメソッドはメソッド名を id として使用します。

| オプション | 型 | デフォルト | 説明 |
| --- | --- | --- | --- |
| `id` | `string` | 直接呼び出しでは必須 | 一意の id。 |
| `type` | `HxCalloutKind \| page content` | — | 基本ファクトリーでのプリセットの種類またはカスタムアイコン。 |
| `message` | page content | — | 必須のメッセージ。 |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | トーストの隅。 |
| `dismissDelay` | `boolean \| number` | — | 自動クローズの切り替えまたは遅延。 |
| `onDismissed` | function | — | クローズ時のコールバック。 |
| `leadingFooter`、`tailingFooter` | page content | — | カスタムのフッター。基本ファクトリーのみ。 |
| `zIndex` | `number` | — | ポータルの重なり順。 |

プリセットのトーストは Dismiss ボタンをレンダリングします。`info`、`success`、`question`、`warn` はデフォルトで自動的に閉じ、`error` は開いたままです。トーストは共通のレイアウト props をサポートしません。

```ts
toast.success.saved({message: 'Order saved'});
toast.error.saveFailed({message: 'Could not save the order'});
```

トーストには `width`/`maxHeight`/`hideOnClickBackdrop`/`hideOnEscape`/`tabTrap`/`autoGrabFocus` のフィールドはありません。[Overlay](/components/overlay)、[Alert](/components/alert)、[Toast](/components/toast) を参照してください。

#### Demo: overlays

```tsx
import {ERO} from '@hxbl/data';
import {findClosestHxOverlayInstance, type HxContext} from '@hxbl/components';
import {alert, button, dialog, flex, input, label, page, renderPage, toast} from '@hxbl/page';

const model = ERO.reactive({
	customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
	lastAction: 'None'
});

const show = (id: string) => (_event: unknown, boundModel: unknown, context: HxContext) => {
	context.overlay.show(id, (boundModel ?? model) as never);
};

const record = (name: string) => (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {lastAction?: string};
		target.lastAction = name;
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			button('Edit customer', {$events: {onClick: show('edit')}}),
			button('Delete', {color: 'danger', $events: {onClick: show('deleteConfirm')}}),
			button('Show toast', {variant: 'outline', $events: {onClick: show('savedToast')}})
		]),
		flex.horizontal({gapX: 'sm', alignItems: 'center'}, [
			label('Last action:'),
			label({$field: 'lastAction', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		dialog.edit({width: 'md', hideOnClickBackdrop: true, hideOnEscape: true}, [
			flex.vertical({gapY: 'sm'}, [
				input({$field: 'customer.name', $label: 'Name'}),
				input({$field: 'customer.email', $label: 'Email'}),
				flex.horizontal({gapX: 'sm', justifyContent: 'end'}, [
					button('Cancel', {
						variant: 'ghost',
						$events: {onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}
					}),
					button('Save', {
						color: 'primary',
						$events: {onClick: (_event, _model, context) => findClosestHxOverlayInstance(context)?.hide(() => (void 0))}
					})
				])
			])
		]),
		alert.question.deleteConfirm({
			width: 'sm',
			message: label('Delete this customer?'),
			yes: record('deleted'),
			no: record('kept')
		}),
		toast.success.savedToast({message: label('Customer saved'), onDismissed: record('toast dismissed')})
	])
);
```

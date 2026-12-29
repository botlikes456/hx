# Overlay

## 基本的な使い方

ベースのオーバーレイコンポーネント — ポータルベースのモーダル/ドロワー/トーストシステムです。コンテンツはポータルルートを介して `document.body` にレンダリングされます。通常は上位コンポーネント（`HxAlert`、`HxToast`、`HxDialog`、`HxDrawer`）を通じて使用されます。

オーバーレイにはツリー内に `HxOverlayProvider` が必要です。`HxRoot` にはすでに含まれています。すべてのオーバーレイは**テンプレート**です。`id` は必須であり、コンポーネントは `useHxOverlay().show(id, $model)` が呼び出されるまで何もレンダリングしません。同じ id を繰り返し表示して、同時に複数のインスタンスを生成できます。配置とスライドインアニメーションには論理プロパティが使用されるため、RTL 方向ではドロワーとトーストが反対側の端にミラーリングされます。

```tsx
const overlay = useHxOverlay();

// Register the template
<HxDialog id="profile-dialog" width="md" hideOnClickBackdrop hideOnEscape>
  <h2>Dialog Title</h2>
  <p>Content here</p>
</HxDialog>

// Open it
overlay.show('profile-dialog', form);

// Thin wrappers
<HxDrawer id="side-drawer" position="right" width="xs">...</HxDrawer>
<HxToast id="saved-toast" message="Saved" />
```

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `id` | `string` | — | **必須。** `show()` で使用されるテンプレート id |
| `role` | `HxOverlayRole` | — | オーバーレイの種類（後述） |
| `width` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | コンテンツの幅 |
| `maxHeight` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | コンテンツの最大高さ |
| `zIndex` | `number` | `1000` | CSS z-index。デフォルト値（および `configHxOverlay` で設定される値）は最低でも `10` にクランプされます。インスタンス単位の `zIndex` prop はそのまま使用されます |
| `hideOnClickBackdrop` | `boolean` | config (`false`) | バックドロップのクリックでオーバーレイを閉じる |
| `hideOnEscape` | `boolean` | config (`false`) | Escape キーでオーバーレイを閉じる |
| `autoGrabFocus` | `boolean` | `true` | 開いたとき、`[data-hx-first-element]`（または最初のフォーカス可能な要素）にフォーカスします。フォーカス可能な要素がない場合はコンテンツコンテナーにフォールバックします |
| `tabTrap` | `boolean` | `true` | `Tab` / `Shift+Tab` の循環をオーバーレイ内に保持します |

## プログラムによる表示と非表示

```tsx
const overlay = useHxOverlay();
overlay.show('confirm', model, handle => {
  // Called once after the instance is mounted; capture the handle here
});
```

- show コールバックは、インスタンスがマウントされてそのポータルが DOM に存在するようになった後、オープンアニメーションが完了する前に **1 回**実行されます。
- `hide(handle, callback)` はオーバーレイが画面に表示されてから受け付けられます。コールバックは `accepted: boolean` を受け取ります。`true` になるのは実際に終了処理を開始した hide のみです。マウント中のフレームで発行された hide（たとえば show コールバック内から）はコンソール警告とともに拒否され、`accepted` は `false` になります。開いてすぐに閉じるのではなく、`show()` を呼び出す**前に**データを検証してください。
- オーバーレイのコンテンツ内では、`useHxOverlayInstance().hide(callback)` が同じルールに従います。任意の hx コンテキストからも `findClosestHxOverlayInstance(useHxContext())?.hide(callback)` としてアクセスできます。結果が不要な場合は `AnyUtils.noop`（パッケージからエクスポート）を渡してください。

## フォーカスとキーボード

開いているオーバーレイはキーボードを占有します:

- コンテンツコンテナーとバックドロップはプログラムでフォーカス可能（`tabindex="-1"`）なので、空の領域をクリックしてもフォーカスはオーバーレイ内に保たれます。
- `Escape` は、フォーカスがコンテンツ、バックドロップ、または内部の任意のコントロールにあるかに関係なく、オーバーレイを閉じます（`hideOnEscape` が有効な場合）。
- **ポータルルート**が `Tab` / `Shift+Tab` のトラップを実装しています（コンテンツコンテナーではありません）。バックドロップからは、順方向は `[data-hx-first-element]`（または最初のフォーカス可能な要素）から入り、逆方向は最後のフォーカス可能な要素から入ります。
- 閉じると、オーバーレイが開いたときにフォーカスされていた要素にフォーカスが戻ります（その要素がまだドキュメント内に存在する場合に限ります）。`HxToast` はこのような復元を行いません。
- `HxToast` は両方をオプトアウトします（`autoGrabFocus={false} tabTrap={false}`）。

## ロールの値

| ロール | 動作 |
|------|----------|
| `'alert'` | バックドロップ付きの中央モーダル |
| `'dialog'` | バックドロップ付きの中央モーダル |
| `'drawer-left'` | 左からスライドイン |
| `'drawer-right'` | 右からスライドイン |
| `'drawer-top'` | 上からスライドイン |
| `'drawer-bottom'` | 下からスライドイン |
| `'toast-tl'` | 固定、左上隅 |
| `'toast-tr'` | 固定、右上隅 |
| `'toast-bl'` | 固定、左下隅 |
| `'toast-br'` | 固定、右下隅 |

## ラッパーコンポーネント

| コンポーネント | 書き込まれるロール | 追加の prop |
|-----------|--------------|------------|
| `HxDialog` | `role="dialog"` | — |
| `HxDrawer` | `position` からマッピング | `position: 'top' \| 'right' \| 'bottom' \| 'left'`（デフォルト `'right'`、または設定の `drawerPosition`） |

`HxDialog` / `HxDrawer` の props では `role` を省略します。

## サブコンポーネント

| コンポーネント | 役割 |
|-----------|------|
| `HxOverlayBackdrop` | アニメーション付きのトランジションを持つバックドロップ。ボディのスクロールロックを担います（トーストロールではスキップされます） |
| `HxOverlayContent` | コンテンツコンテナ。自動フォーカスとフォーカス復元を行います |
| `HxOverlayPortal` | 1 つのオーバーレイインスタンスを `document.body` にレンダリングします |
| `HxOverlayPortalRoot` | インスタンスごとのポータル出力先。タブトラップも担います |
| `HxOverlayInternalContextProvider` | インスタンスレベルのコンテキスト: `hide`、`hideComplete`、`onHide` / `offHide` |

観測可能なライフサイクル状態はバックドロップの `data-hx-overlay-state` に書き込まれます: `hidden → prepare → active → hide`。`HxOverlayInternalProvider` というエクスポートはなく、`entering → entered → exiting → exited` という状態機械もありません。

## ネイティブ DOM イベント

バックドロップとコンテンツのコンポーネントは data 属性の props のみを受け付け、標準のイベントハンドラーは受け付けません。オーバーレイの動作は props で制御します。`HxToast` はさらに `onDismissed` を受け取ります。

## グローバル設定

```ts
import { configHxOverlay } from '@hxbl/components';
configHxOverlay({
  zIndex: 1000,               // min 10
  hideOnClickBackdrop: false,
  hideOnEscape: false,
  toastDismissDelay: 5000,    // min 2000
  toastPosition: 'top-right',
  drawerPosition: 'right'
});
```

## カスタムコンテンツ

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxFlex, HxInput, HxLabel, HxPanel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	const close = () => handle.current && overlay.hide(handle.current, () => void 0);
	return <>
		<HxButton text="Open form dialog" onClick={() => {
			overlay.show('demo-dialog-form', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog-form" width="sm">
			<HxPanel title="Rename" bodyGapY="sm">
				<HxLabel text="New name" gCols={12}/>
				<HxInput $model={model} $field="name" gCols={12}/>
				<HxFlex justifyContent="end" gapX="sm" gCols={12}>
					<HxButton text="Cancel" variant="outline" onClick={close}/>
					<HxButton text="Save" onClick={close}/>
				</HxFlex>
			</HxPanel>
		</HxDialog>
	</>;
};
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxLabel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Open dialog" onClick={() => {
			overlay.show('demo-dialog', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog" width="sm" hideOnClickBackdrop hideOnEscape>
			<div style={{display: 'flex', flexDirection: 'column', gap: 12, padding: 20}}>
				<HxLabel text="Dialog content"/>
				<HxButton text="Close" onClick={() => {
					handle.current && overlay.hide(handle.current, () => void 0);
				}}/>
			</div>
		</HxDialog>
	</>;
};
```

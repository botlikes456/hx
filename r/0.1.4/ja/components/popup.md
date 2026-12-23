# Popup

## 基本的な使い方

トリガー要素を基準に配置されるアンカー付きのポップアップオーバーレイです。公開されたエントリポイントは `HxPopupProvider` で、トリガーを `trigger` prop で、ポップアップの本体を `children` で受け取ります。`HxPopup` 自体はパッケージのバレルからエクスポートされないため、直接レンダリングしないでください。

ビューポートの境界を自動検出します — 下側を優先し、収まらない場合は上側にフォールバックします。配置を強制するには `position` / `alignTo` を渡します。RTL ではインライン方向の配置がミラーリングされます。

```tsx
// The provider renders the trigger but does not wire it: the trigger opens the popup
// through usePopupVisibleRef (outside-click / scroll handling included).
const MenuTrigger = () => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
  return (
    <div ref={triggerRef} style={{display: 'inline-flex'}}>
      <HxButton text="Open Menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})} />
    </div>
  );
};

<HxPopupProvider
  zIndex={2000}
  gapToEdge={5}
  sameWidthAtMinimum
  trigger={<MenuTrigger />}
>
  <HxFlex direction="dir-y">
    <HxButton text="Edit" variant="ghost" onClick={edit} />
    <HxButton text="Delete" variant="ghost" color="danger" onClick={del} />
  </HxFlex>
</HxPopupProvider>

// Match trigger width (sameWidthAtMinimum is required on the provider)
<HxPopupProvider sameWidthAtMinimum trigger={<HxInput $model={form} $field="search" />}>
  {/* Popup width >= input width */}
</HxPopupProvider>
```

## Props (HxPopupProvider)

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `trigger` | `ReactNode` | — | **必須。** トリガー要素 |
| `children` | `ReactNode` | — | **必須。** ポップアップのコンテンツ |
| `sameWidthAtMinimum` | `boolean` | — | **必須。** ポップアップの min-width はトリガーの幅に従います。`false` の場合、`minWidth` レンダリングオプションは無視されます |
| `zIndex` | `number` | `2000` | CSS z-index。最低でも `20` にクランプされます |
| `gapToEdge` | `number` | `5` | ポップアップと**ビューポート**の端との最小間隔（px）。最低でも `2` にクランプされます |
| `steady` | `ReactNode` | — | ポップアップが閉じているときも保持される定常の children（例: データローダー） |

data 属性（`data-hx-popup` / `data-hx-popup-state` を除く）はポップアップのルートに転送されます。

## レンダリングオプション (HxPopupRenderOptions)

`show()` / `relayout()` に渡します。`HxRectRange` を継承します。

| オプション | 型 | デフォルト | 説明 |
|--------|------|---------|-------------|
| `position` | `'top' \| 'bottom'` | auto | ポップアップをトリガーの上 / 下に強制配置します |
| `alignTo` | `'left' \| 'right'` | auto | トリガーに対する水平方向の配置を強制します。論理方向: `left` はインライン開始を意味するため、RTL ではミラーリングされます |
| `minWidth` / `maxWidth` / `minHeight` / `maxHeight` | `number` | — | サイズ制約。`minWidth` はプロバイダーの `sameWidthAtMinimum` が `true` の場合にのみ適用されます |

## 遅延ポータルレンダリング

ポップアップのポータルは、ポップアップが表示されているときにのみ DOM にレンダリングされます。非表示のときはポータルの DOM ノードは存在しません。表示状態に関係なくマウントされたままにしたいコンポーネント（例: `HxSelectOptionsHolder`）には `steady` を使用してください。

## ライフサイクル状態機械

```
hidden → prepare → prepared → active → hide → hidden
```

`hide → hidden` のステップはクローズトランジションによって駆動されます。時間ベースのフォールバックが常にこのステップを完了するため、トランジションが発火しないポップアップが `hide` でスタックすることはありません。

## フック

`useHxPopup()` — ポップアップのコンテンツ内からアクセスできます:

```ts
const {hide, show, relayout, isVisible, checkFocusElement, on, off, emit} = useHxPopup();
```

`hide()` はポップアップを閉じます。`relayout(triggerEl, options)` は位置を再計算します。`show(triggerEl, options)` はトリガー要素を必要とします。`isVisible(callback)` はポータルのライフサイクル状態から同期的に応答します。

## トリガーの動作は `usePopupVisibleRef` にあります

ポップアップ自体は、外部クリック/フォーカス検出や祖先のスクロール/リサイズによる再レイアウトを**インストールしません**。カスタムトリガーはこれらのために `usePopupVisibleRef` を使用する必要があります。そうしないとポップアップは開いたままになります。

ネストされたポップアップは内部とみなされます。このポップアップのコンテンツ内にレンダリングされた `HxPopupProvider` は、そのポップアップ要素を最も近い祖先に登録するため、コンテンツ内の `HxSelect`（またはポップアップを持つその他のコントロール）のオプションをクリックしても外側のポップアップは閉じません。兄弟のポップアップは独立しており、互いに閉じ合います。

```ts
const {context, visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
visibleRef.current.show(disabled, {position: 'bottom'});
visibleRef.current.hide();
```

[Hooks](/components/hooks#usepopupvisibleref) を参照してください。

## ネイティブ DOM イベント

`HxPopup` は data 属性の props（および上記のサイズ指定 props）のみを受け付け、標準の DOM イベントハンドラーは受け付けません。ハンドラーはトリガーまたはポップアップコンテンツ内の要素にアタッチしてください。

## グローバル設定

| 設定 | 型 | デフォルト | 説明 |
|---------|------|---------|-------------|
| `zIndex` | `number` | `2000` | ポップアップレイヤーのベース z-index。最小値は `20` |
| `gapToEdge` | `number` | `5` | ポップアップとビューポートの端との最小間隔（px）。最小値は `2` |
| `showAnimationTime` | `number` | `200` | 表示時のフォールバック待機時間（ms）。トランジションまたはアニメーションが宣言されていない場合にのみ使用されます |
| `closeAnimationTime` | `number` | `50` | 閉じるときのフォールバック待機時間（ms） |

```ts
import { configHxWithPopup } from '@hxbl/components';
configHxWithPopup({zIndex: 2000, gapToEdge: 5, showAnimationTime: 200, closeAnimationTime: 50});
```

## カスタムトリガー

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const ActionTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Select action" color="primary" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<ActionTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Open" variant="ghost"/>
			<HxButton text="Rename" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const MenuTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Open menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<MenuTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Edit" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```

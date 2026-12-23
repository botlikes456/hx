# Tabs

## 基本的な使い方

ヘッダーナビゲーションとボディ切り替えを備えたタブ付きコンテンツ。各タブは `content` 配列内のオブジェクトとして定義されます。

アクティブタブのインジケーターとヘッダースクロールは論理オフセットを使用します。RTL 方向では、タブは右から左にレイアウトされ、インジケーターはインライン開始（右）端から位置決めされ、オーバーフローの more タブドロップダウンはインライン終了（左）端に固定されます。

```tsx
<HxTabs
  $model={form}
  content={[
    { mark: 'general', header: 'General', body: <GeneralTab />, defaultActive: true },
    { mark: 'security', header: 'Security', body: <SecurityTab /> },
    { mark: 'billing', header: 'Billing', body: <BillingTab />,
      $disabled: {on: 'canBill', handle: (_ev, m) => !m.canBill, default: (m) => !m.canBill} },
  ]}
  border
  borderRadius="md"
  contentPaddingX="lg"
  restoreScroll
/>
```

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | リアクティブモデル、すべてのタブボディに渡されます |
| `$field` | `ModelPath<T> \| HxDataPath` | — | ネストされたモデルフィールドパス |
| `content` | `HxTab[]` | **必須** | タブ定義の配列 |
| `border` | `boolean` | `false` | ヘッダーストリップとコンテンツ領域の周りにボーダーを表示; オンのとき、スライドするアクティブインジケーターは隠れます |
| `borderRadius` | `HxTabsBorderRadius` | — | 角の丸み |
| `contentPaddingX` | `HxTabsPaddingX` | — | ボディの水平 padding。12px のフォールバックは `padding-x` も `padding-y` も設定されていない場合にのみ適用されます |
| `contentPaddingT` | `HxTabsPaddingT` | — | ボディの上方向の padding |
| `contentPaddingB` | `HxTabsPaddingB` | — | ボディの下方向の padding |
| `contentContainerType` | `'block' \| 'flex' \| 'grid'` | `'grid'` | タブボディコンテンツの CSS display |
| `restoreScroll` | `boolean` | `true` | 以前に表示したタブに戻ったときにスクロール位置を復元 |

## HxTab の定義

`content` の各要素:

| Prop | 型 | 必須 | 説明 |
|------|------|----------|-------------|
| `mark` | `string` | いいえ | プログラムによるナビゲーションに使用され、`data-hx-tab-mark` の値としても使用される一意の識別子 |
| `header` | `ReactNode` | いいえ | タブヘッダーにレンダリングされるコンテンツ |
| `body` | `ReactNode` | いいえ | このタブがアクティブなときにレンダリングされるコンテンツ |
| `defaultActive` | `boolean` | いいえ | 最初にアクティブなタブ; なければ最初のタブがアクティブ |
| `$visible` | `VisiblePropValue<T>` | いいえ | 真偽値、マウント時/親の再レンダリング時に評価される関数、または `{on, handle}` モニター。非表示のタブは `data-hx-visible="no"` でレンダリングされます; ボディはマウントされたまま（非アクティブのボディは `display: none`）なので、タブの状態は保持されます。非表示のタブはオーバーフローの more ドロップダウンに入らず、`active()` を含めアクティブ化できません。アクティブなタブが非表示になると、アクティベーションは利用可能な最も近いタブへ自動的に進みます |
| `$disabled` | `DisabledPropValue<T>` | いいえ | 真偽値、マウント時/親の再レンダリング時に評価される関数、または `{on, handle}` モニター — 選択できません; アクティブなタブが無効になると同じように自動的に進みます |

## サブコンポーネント

内部の `HxTabsHeader` / `HxTabsBody` / `HxTabHeader` / `HxTabBody` はパッケージの barrel から**エクスポートされません**。

- **`HxTabsHeader`** — タブヘッダーの行。スライドするアクティブインジケーターとオーバーフローの「more」セレクターを含みます
- **`HxTabsBody`** — すべてのタブボディのコンテナ
- **`HxTabHeader`** — 個々のタブヘッダー（クリックまたはキーボードで切り替え）
- **`HxTabBody`** — 個々のタブボディ; 非アクティブのボディはマウントされたままで `display: none` で隠されます

## キーボード操作

- **Enter / Space** — フォーカスされたタブヘッダーをアクティブ化
- **Tab** — ブラウザの通常の順序でヘッダー行 / アクティブタブコンテンツにフォーカスを移動

グループレベルの Arrow Left / Right ナビゲーションはありません。各ヘッダーが独自のタブストップです。

## Hooks

- `useHxTabs()` — イベント駆動のコンテナコンテキスト: `getActiveMarkAndIndex`、`checkActive`、`checkActiveable`、`active`、`doActive`、`activeChanged`、それぞれに `on…` / `off…` リスナー
- `useHxTabHeader()` — イベント駆動のタブヘッダーコンテキスト: `checkActive`、`active`、リスナー登録のみ
- `useHxTabBody()` — イベント駆動のタブボディコンテキスト: `checkActive`、`checkActiveable`、`active({markOrIndex, activeCheck?, activeableCheck?})` — タブ内のコンポーネントが自身でタブをアクティブ化できるようにします

これらのフックはパッケージの barrel からエクスポートされます。タブのサブツリー外からは階層を通じて到達します: `findClosestHxTabs(useHxContext())` / `findClosestHxTabBody(useHxContext())`（[Hooks](/components/hooks#usehxhierarchy) を参照）。

## ネイティブ DOM イベント

すべてのイベントが転送されます。実際には、タブの切り替えはヘッダーのクリックとキーボード操作を通じて内部的に処理されます。タブヘッダーの `onClick` は利用可能ですが通常不要です — 代わりに `$model` バインディングまたは共有コンテキストを通じて反応してください。

## グローバル設定

```ts
import { configHxTabs } from '@hxbl/components';
configHxTabs({ restoreScroll: true, containerType: 'grid' });
```

## 無効なタブ

## ボーダーなし

`border` はデフォルトでオフです: スライドするアクティブインジケーターが表示され、ヘッダーやボディの周りに枠は描かれません。

## オーバーフローする More タブ

ヘッダーの余地がなくなると、残りのタブはインライン端（RTL では左端）に固定された「more」ドロップダウンに折りたたまれます。

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({canBill: false});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{
				mark: 'billing',
				header: 'Billing',
				body: <div style={{padding: 12}}>Billing requires the billing role.</div>,
				$disabled: {on: 'canBill', handle: (_event, m) => !(m as {canBill?: boolean}).canBill, default: (m) => !(m as {canBill?: boolean}).canBill}
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{
				mark: 'general',
				header: 'General',
				body: <div style={{padding: 12}}>General settings.</div>,
				defaultActive: true
			},
			{
				mark: 'security',
				header: 'Security',
				body: <div style={{padding: 12}}>Security settings.</div>
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: borderless

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{mark: 'security', header: 'Security', body: <div style={{padding: 12}}>Security settings.</div>},
			{mark: 'billing', header: 'Billing', body: <div style={{padding: 12}}>Billing settings.</div>}
		]}
	/>
);
```


#### Demo: overflow

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<div style={{width: 420}}>
		<HxTabs
			$model={model}
			content={[
			{mark: 'tab-0', header: 'Overview', body: <div style={{padding: 12}}>Overview content.</div>, defaultActive: true},
			{mark: 'tab-1', header: 'Members', body: <div style={{padding: 12}}>Members content.</div>},
			{mark: 'tab-2', header: 'Billing', body: <div style={{padding: 12}}>Billing content.</div>},
			{mark: 'tab-3', header: 'Security', body: <div style={{padding: 12}}>Security content.</div>},
			{mark: 'tab-4', header: 'Integrations', body: <div style={{padding: 12}}>Integrations content.</div>},
			{mark: 'tab-5', header: 'Notifications', body: <div style={{padding: 12}}>Notifications content.</div>},
			{mark: 'tab-6', header: 'Audit log', body: <div style={{padding: 12}}>Audit log content.</div>},
			{mark: 'tab-7', header: 'API keys', body: <div style={{padding: 12}}>API keys content.</div>},
			{mark: 'tab-8', header: 'Danger zone', body: <div style={{padding: 12}}>Danger zone content.</div>}
			]}
		/>
	</div>
);
```

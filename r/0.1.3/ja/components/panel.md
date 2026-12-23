# Panel

## 基本的な使い方

ヘッダータイトルとボディコンテンツ領域を備えた折りたたみ可能なパネル。

```tsx
// Simple panel
<HxPanel title="User Information" border borderRadius="md">
  <HxInput $model={form} $field="name" />
  <HxInput $model={form} $field="email" />
</HxPanel>

// Collapsible with scroll restoration
<HxPanel
  title="Advanced Settings"
  collapsible
  defaultCollapsed
  restoreScroll
>
  <HxInput $model={form} $field="apiKey" type="password" />
</HxPanel>

// Grid body layout
<HxPanel title="Details" bodyColumns={12}>
  <HxDiv style={{ gridColumn: 'span 6' }}>Left</HxDiv>
  <HxDiv style={{ gridColumn: 'span 6' }}>Right</HxDiv>
</HxPanel>
```

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | リアクティブモデル |
| `$field` | `ModelPath<T> \| HxDataPath` | — | モデルフィールドパス |
| `title` | `ReactNode` | — | ヘッダーのタイトル内容 |
| `border` | `boolean` | `true` | パネルのボーダーを表示 |
| `borderRadius` | `HxBorderRadius` | `'md'` | 角の丸み |
| `collapsible` | `boolean` | `false` | 折りたたみ/展開の切り替えを有効化 |
| `defaultCollapsed` | `boolean` | `false` | 折りたたんだ状態で開始 |
| `restoreScroll` | `boolean` | `true` | パネルが折りたたまれたときにボディのスクロールを先頭にリセットするため、再展開時は初期スクロール位置から始まります |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | ボディコンテンツの CSS グリッド列 |
| `$domHeader` | HTML attributes | — | ヘッダー要素の追加属性 |
| `$domBody` | HTML attributes | — | ボディ要素の追加属性 |

ヘッダーレイアウト props: `headerJustifyContent`（デフォルト `'space-between'`）、`headerAlignItems`（`'start'`）、`headerAlignContent`（`'start'`）、`headerGapX`、`headerGapY`、`headerPaddingX`、`headerPaddingT`、`headerPaddingB`。ボディレイアウト props: `bodyJustifyItems`、`bodyJustifyContent`、`bodyAlignItems`、`bodyAlignContent`（すべて `'normal'`）、`bodyGapX`、`bodyGapY`、`bodyPaddingX`、`bodyPaddingT`、`bodyPaddingB`。すべてのボディコンテンツは `bodyColumns` 列の CSS グリッドに配置されます。

`$visible` と `$change` は `HxStdProps` から継承されます。

## サブコンポーネント

これらの内部コンポーネントはパッケージの barrel から**エクスポートされません**。

- **`HxPanelHeader`** — ヘッダー行: タイトルと専用のゴースト折りたたみボタン（`data-hx-panel-collapse-button`）。ヘッダー/タイトル自体はクリックできず、`aria-expanded` も書き込まれません。
- **`HxPanelBody`** — ボディコンテンツ領域。折りたたまれてもマウントされたままで、ルートの `data-hx-panel-collapsed` CSS がそれを隠します。
- **`HxPanelProvider`** — イベント駆動コンテキスト: `checkCollapsed`、`collapse`、`expand`、それぞれに `on…` / `off…` リスナー。

## キーボード（折りたたみモード）

- 折りたたみ**ボタン**上の **Enter / Space** — 折りたたみ/展開を切り替え。タイトルはボタンではなく、キーに反応しません。

## ネイティブ DOM イベント

折りたたみボタンはボタンイベントを転送します; ボディは `<div>` イベントを転送します。それ以外の場合、折りたたみ/展開は専用のボタンによってトリガーされます。

## グローバル設定

```ts
import { configHxPanel } from '@hxbl/components';
configHxPanel({ border: true, borderRadius: 'md', bodyColumns: 12, restoreScroll: true });
```

## 折りたたみ可能なパネル

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="Advanced Settings" collapsible defaultCollapsed border borderRadius="md" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
		</HxPanel>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxPanel} from '@hxbl/components';

const model = ERO.reactive({name: '', email: ''});

export default () => (
	<div style={{width: 320}}>
		<HxPanel title="User Information" border borderRadius="md" bodyGapY="sm" bodyPaddingX="md" bodyPaddingT="md" bodyPaddingB="md">
			<HxInput $model={model} $field="name" placeholder="Name" gCols={12}/>
			<HxInput $model={model} $field="email" placeholder="Email" gCols={12}/>
		</HxPanel>
	</div>
);
```

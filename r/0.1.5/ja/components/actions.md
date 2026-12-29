# Actions

## 基本的な使い方

ドロップダウン操作メニュー — トリガーボタンと、操作項目を含むポップアップを組み合わせます。

`tailing` は `HxButton` 要素のみを受け付け、フラットまたは配列でネストできます。フラット配列は 1 つのグループ、ネスト配列は区切り線で分けられた複数のグループです。それ以外の要素はログに記録され、破棄されます。`leading` はさらに `HxLabel`（トリガーのラベルとしてレンダリングされます）またはボタンのグループ（fragment ではなく `HxButton` の配列）を受け付けます。その場合、ポップアップを開くための「More」（省略記号）アイコンボタンが末尾に追加されます。

```tsx
<HxActions
  $model={form}
  leading={<HxButton text="Actions" />}
  tailing={[
    <HxButton text="Edit" onClick={edit} />,
    <HxButton text="Duplicate" onClick={dup} />,
    [
      <HxButton text="Delete" color="danger" onClick={del} />
    ]
  ]}
  color="primary"
  variant="outline"
/>
```

ポップアップ内のボタンは `variant="ghost"` に強制されます。`color` は項目が色を設定していない場合にのみ注入されます。項目をクリックするとポップアップが自動的に閉じます。

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 任意のリアクティブモデル |
| `$visible` | `VisiblePropValue<T>` | `true` | `$disabled` と同じ 3 つの形式 |
| `$disabled` | `DisabledPropValue<T>` | — | トリガーを無効化し、Tab 順序から除外します |
| `$change` | `ChangePropValue<T>` | — | 監視対象のパスが変化したときに `(event, model, context)` で呼び出されるリスナー |
| `color` | `HxColor` | `'primary'` | トリガーボタンの色 |
| `variant` | `Exclude<HxButtonVariant, 'link'>` | `'solid'` | トリガーボタンのバリアント |
| `leading` | `HxActionsLeading` | — | トリガーの内容（クリックでポップアップを切り替え）; 省略時は「More」（省略記号）ボタンがデフォルト |
| `tailing` | `HxActionsTailing` | **必須** | ポップアップのドロップダウン内容 |
| `zIndex` | `number` | `2000` | ポップアップの z-index; `configHxActions({zIndex})` が共有ポップアップのデフォルトを上書きします |
| `gapToEdge` | `number` | `5` | ポップアップとビューポートの端との最小間隔（px）。トリガーではありません; 共有ポップアップのデフォルトを共有し、`configHxActions({gapToEdge})` が上書きします |
| `popupPosition` | `'top' \| 'bottom'` | — | 自動検出せずに、ポップアップをトリガーの下 / 上に強制します |
| `popupAlignTo` | `'left' \| 'right'` | — | トリガーとの水平方向の配置を強制します; 論理方向のため RTL では左右が反転します |

さらに `HxFlex` のコンテナ props（padding / margin / border、`alignItems`、`alignContent`、`justifyContent`、`gapY`、および flex / grid セルの props; トリガー上の `direction` と `wrap` は `dir-x` / no-wrap に固定されます）を受け付けます。

## サブコンポーネント

内部の `HxActionsLeadingContent` / `HxActionsTailingContent` はパッケージの barrel から**エクスポートされません**。責務は次のとおりです。leading は表示/非表示、外部クリック検出、キーボードイベントを担当し、tailing はポップアップをレンダリングし、`data-hx-hover` を介してホバーを管理します。

キーボード操作は循環し、無効な項目をスキップします。ポップアップの幅は少なくともトリガーと同じです（`sameWidthAtMinimum`）。

## キーボード操作

- **Escape** — ポップアップを閉じる
- **Enter / Space** — ポップアップが開いているとき、現在ホバーしている項目を選択する
- **Arrow Up / Down** — ポップアップが閉じているときは開き、開いているときはホバーを前 / 次の項目へ移動する

## ネイティブ DOM イベント

トリガーボタンとポップアップ内容のすべてのイベントが転送されます。実際には、操作は `leading`/`tailing` 内容自身のイベント（メニュー項目の `onClick`）を通じて行い、キーボード操作は内部的に処理されます。

## グローバル設定

```ts
import { configHxActions } from '@hxbl/components';
configHxActions({ color: 'primary', variant: 'solid' });
```

## グループ化されたアクション

`leading` はボタンのグループを受け付けます。ポップアップを開くための More（省略記号）トリガーが追加されます。

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={[
			<HxButton text="Save"/>,
			<HxButton text="Cancel" variant="outline"/>
		]}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Archive"/>],
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={<HxButton text="Actions"/>}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```

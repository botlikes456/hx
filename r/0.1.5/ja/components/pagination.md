# Pagination

## 基本的な使い方

ページサイズセレクターを任意で備えたページナビゲーションコントロールです。

```tsx
// With page size selector
<HxPagination
  $model={form}
  $field="pagination"
  allowedPageSizes={[10, 20, 50]}
  showPageSize
  onPageNumberChange={async () => await fetchData()}
  onPageSizeChange={async (_, data) => { data.pageNumber = 1; await fetchData(); }}
/>

// Minimal — just page navigation
<HxPagination
  $model={form}
  $field="pagination"
  onPageNumberChange={async () => await loadPage()}
/>
```

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | **必須。** リアクティブモデル。内部の正規化されたコピーがレンダリングを駆動し、変更はモデルに書き戻されます（または `write` 経由） |
| `$field` | `ModelPath<T> \| HxDataPath` | — | `HxPaginationData` 用のモデルフィールドパス |
| `allowedPageSizes` | `[number, ...Array<number>]` | `[20]` | 使用可能なページサイズオプション。現在の `pageSize` がマージされ、リストはソートされます |
| `showPageSize` | `boolean` | `false` | サイズが 1 つの場合にのみ意味があります: サイズを読み取り専用テキストとしてレンダリングします。サイズが複数の場合は常にセレクターがレンダリングされます |
| `gapX` | `HxGap` | `'xs'` | コントロール間の水平方向の間隔 |
| `read` | `($model, value, context) => Partial<HxPaginationData>` | — | 非標準のモデル形状をページネーションデータにマッピングします |
| `write` | `($model, data, context) => void` | — | カスタムの書き戻し（デフォルトのモデル書き込みを置き換えます） |
| `ofTotalPagesKey` | `ReactNode` | `'~HxCommon.OfTotalPages'` | ページ番号の後ろに表示するテキストまたは i18n キー。例: `1 / 5` の `/` |
| `perPageKey` | `ReactNode` | `'~HxCommon.PerPage'` | ページサイズ番号の後ろに表示するテキストまたは i18n キー。例: `/ Page` |
| `totalItemsKey1` | `ReactNode` | `'~HxCommon.TotalItems1'` | 総アイテム数の前に表示するテキストまたは i18n キー。例: `Total` |
| `totalItemsKey2` | `ReactNode` | `'~HxCommon.TotalItems2'` | 総アイテム数の後ろに表示するテキストまたは i18n キー。例: `Items` |
| `totalCommaKey` | `ReactNode` | `'~HxCommon.TotalComma'` | 総数とページサイズの間に表示するテキストまたは i18n キー。例: `,` |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | 変更コールバックの実行中にコントロール上に回転インジケーターを表示します（`start` / `end` の位置） |
| `onPageNumberChange` | `($model, data, context) => Promise<void>` | — | ページ変更時の非同期コールバック。拒否された場合、変更はロールバックされます |
| `onPageSizeChange` | `($model, data, context) => Promise<void>` | — | ページサイズ変更時の非同期コールバック。拒否された場合、変更はロールバックされます |
| `onPageChanged` | `($model, data, context) => Promise<void>` | — | ページ番号/サイズの変更が適用され書き戻された後に 1 回発火します。エラーはログに記録され、変更がロールバックされることはありません |

## レンダリングの注意点

前のページボタンは 1 ページ目で無効になります。次のページボタンは最後のページではレンダリングされません。総アイテム数は `nf0` の桁区切り形式でレンダリングされます。

## 変更コールバック

`onPageNumberChange` / `onPageSizeChange` は、内部のページネーションデータの**プレーンなスナップショット**を `data` として受け取ります。コールバック内でスナップショットの `totalPages` / `totalItems` を変更することが、サーバーの結果を反映するためのサポートされた方法です — 変更されたフィールドは自動的に `$model` に書き戻され、コントロールが再描画されます。ページサイズのコールバックでは `pageNumber` をリセットすることもできます（例: サイズ変更後に 1 ページ目に戻す）。変更をトリガーしたフィールド自体を変更しても効果はありません。返された promise が拒否されると、トリガーとなったフィールドは内部モデルと `$model` の両方で以前の値にロールバックされます。

コールバックの実行中、コントロールはフルサイズのオーバーレイでそれ以降の操作（マウスクリックを含む）をブロックします。`loading` prop はその間回転インジケーターを表示するかどうかを制御するだけです — 操作のブロックはすべてのモードで適用されます。すでに開いているポップアップでのキーボード入力はオーバーレイの対象外です。

`onPageChanged` は、`onPageNumberChange` / `onPageSizeChange` が解決し、（変更された可能性のある）スナップショットが `$model` に書き戻された後に、成功した操作ごとに 1 回発火します。他の 2 つのコールバックとは異なり、拒否されても何もロールバックされません — 変更は適用されたままで、エラーはコンソールにログ記録されます。同じページネーションモデルにバインドされたテーブル本体の更新（`HxTable` はこのコールバックを通じて本体の更新を行います）など、変更を拒否すべきでないフォローアップ処理に使用してください。

## 条件付きレンダリング

- 前/次のボタンとページ番号ドロップダウンは、`totalPages > 1` の場合にのみレンダリングされます。
- ページサイズセレクターは、マージ後のサイズリストに 2 つ以上のエントリがある場合にレンダリングされます。エントリがちょうど 1 つの場合は、代わりに `showPageSize` により読み取り専用のサイズテキストが表示されます。
- total-comma ラベルは、ページサイズ要素が存在する場合にのみレンダリングされます。

## 内部モデル (`HxPaginationData`)

| フィールド | 型 | 説明 |
|-------|------|-------------|
| `pageSize` | `number` | 1 ページあたりのアイテム数 |
| `pageNumber` | `number` | 現在のページ（1 始まり） |
| `totalPages` | `number` | 総ページ数 |
| `totalItems` | `number` | 総アイテム数 |

> **ページネーションデータのフィールドに `ERO.on` リスナーをアタッチしないでください。** コンポーネントは変更のたびに内部のページ状態とモデルを複数ステップで同期するため、フィールドリスナーは 1 回の操作につき複数のイベントを受け取り、中間の値を観測してしまいます。代わりに `onPageNumberChange` / `onPageSizeChange` を通じてページネーションの変更に反応してください — これらはモデルが書き込まれた後に 1 回の操作につき 1 回発火し、拒否されると以前の値へのロールバックが発生します。

## ユーティリティ

```ts
import { readPaginationData } from '@hxbl/components';

// Reads $model.$field (with the optional `read` mapper) and normalizes it
readPaginationData({ $model, $field: 'pagination', allowedPageSizes: [20] }, context);
// => { pageSize: 20, pageNumber: 1, totalPages: 1, totalItems: ... }
```

## グローバル設定

```ts
import { configHxPagination } from '@hxbl/components';
configHxPagination({ allowedPageSizes: [20], showPageSize: false, gapX: 'xs' });
```

## ページサイズセレクター

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 20, totalItems: 200});

export default () => (
	<HxPagination
		$model={model}
		allowedPageSizes={[10, 20, 50]}
		showPageSize
		onPageNumberChange={async () => void 0}
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 8, totalItems: 80});

export default () => (
	<HxPagination $model={model} onPageNumberChange={async () => void 0}/>
);
```

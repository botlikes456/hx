# Select

## 基本的な使い方

フィルター、ソート、クリアをオプションで備えたドロップダウンセレクト。位置決めに内部で `HxPopup` を使用します。

`HxWithCheckSelect` はバリデーションを追加します（[WithCheck](/components/with-check) を参照）。

長い選択済みラベルは省略記号で切り捨てられます（1 行）。

```tsx
// Static options
<HxSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>

// Full configuration
<HxSelect
  $model={form} $field="product"
  options={productOpts}
  filter
  sort
  clearable
  placeholderKey="Select a product..."
  minPopupWidth={300}
  maxPopupHeight={400}
  popupPosition="bottom"
  popupAlignTo="right"
  zIndex={1050}
  gapToEdge={4}
/>
```

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | リアクティブモデル |
| `$field` | `ModelPath<T> \| HxDataPath` | — | モデルフィールドパス |
| `options` | `HxSelectOptions<T>` | — | オプションのソース（[共通](/components/common#select-options) を参照） |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | 指定したパスが変化したときにオプションを再読み込み |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | オプションが変化したときに現在の値をどう扱うか |
| `clearable` | `boolean` | — | 値をリセットするクリア/X ボタンを表示; Delete（および Mac では Backspace）も有効にします |
| `filter` | `boolean \| undefined` | — | フィルター入力を表示。省略時、オプション数が `filterWhenOptionExceed` に達すると表示されます; `false` で無効化 |
| `sort` | `boolean` | — | オプションをラベルでアルファベット順にソート |
| `selectedLabel` | `(option: HxSelectOption) => ReactNode` | — | 選択されたオプションから閉じたコントロールのラベルをレンダリング（オプション自身の `selectedLabel` フィールドが優先されます） |
| `placeholder` | `boolean` | `true` | 何も選択されていないときにプレースホルダーテキストを表示するか |
| `placeholderKey` | `ReactNode` | `'~HxCommon.SelectPlaceholder'` | プレースホルダーテキストまたは i18n キー |
| `downIcon` | `ReactNode` | — | カスタムのドロップダウンアイコン |
| `showSelectedOnPopupOpen` | `boolean` | `true` | 開いたときに現在の選択へスクロール/ハイライト |
| `filterWhenOptionExceed` | `number` | `8` | オプション数がこの値**以上**のときにフィルターを自動有効化（設定は少なくとも 8 にクランプ） |
| `minPopupWidth` | `number` | — | ポップアップの最小幅（px） |
| `maxPopupHeight` | `number` | `258` | ポップアップの最大高さ（px）; 設定は少なくとも 200 にクランプ |
| `sameWidthAtMinimum` | `boolean` | `true` | ポップアップの幅を少なくともトリガーと同じに |
| `enterToOpenPopup` | `boolean` | `false` | 閉じているときに Enter でポップアップを開く |
| `spaceToOpenPopup` | `boolean` | `true` | 閉じているときに Space でポップアップを開く |
| `popupPosition` | `'top' \| 'bottom'` | — | 自動検出せずにポップアップをトリガーの下 / 上に強制 |
| `popupAlignTo` | `'left' \| 'right'` | — | トリガーとの水平方向の配置を強制; 論理方向のため RTL では反転 |
| `zIndex` | `number` | — | ポップアップの z-index |
| `gapToEdge` | `number` | — | ポップアップと**ビューポート**の端との最小間隔（px） |

## ポップアップ Props（HxSelectPopup）

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | 非同期オプションの読み込み中のラベル |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | 一致するオプションがないときのラベル |
| `filterPlaceholderKey` | `ReactNode` | `'~HxCommon.SelectFilterPlaceholder'` | フィルター入力のプレースホルダー |

フィルタリングは読み込まれたオプションに対するクライアント側の、大文字小文字を区別しないラベル部分文字列一致です; フィルターに入力してもオプションソースは再クエリされません。フィルターテキストはオプションの変化をまたいで保持されます: 新しいオプションが到着するとテキストは残り、それらに再適用されます。後のオプション読み込みで `filterWhenOptionExceed` を下回るまで減ると、フィルター入力は非表示になりテキストがクリアされ、隠れていたオプションが復元されます。

## キーボード操作

- **Arrow Up / Down** — ポップアップが閉じているときは開き、開いているときはハイライトを移動（DOM 属性操作で大規模リストの再レンダリングを回避）。無効なオプションはスキップ
- **Enter** — ハイライトされたオプションを選択; ポップアップが閉じているときは `enterToOpenPopup` が設定されている場合にのみ開く
- **Space** — ポップアップが閉じているときは `spaceToOpenPopup` が設定されている場合に開く; 開いているときは選択
- **Escape** — ポップアップを閉じる
- **Delete** / **Backspace（Mac）** — `clearable` のとき値をクリア
- **Tab** — フォーカストラップはありません: トリガーで Tab はフィルター入力へフォーカスを移動します; フィルターで Shift+Tab はトリガーに戻り、Tab は次のフォーカス可能なノードへ移動します

## 内部イベントシステム

セレクトはトリガーとポップアップの通信に `EventEmitter` を使用します:
- `EvtHxSelect_OptionSelect` — オプションがクリック/選択された
- `EvtHxSelect_HoverPreviousOption` — Arrow Up
- `EvtHxSelect_HoverNextOption` — Arrow Down
- `EvtHxSelect_SelectHoverOption` — ハイライト上で Enter
- `EvtHxSelect_ClosePopup` — Escape または外部クリック
- `EvtHxSelect_GetSelect` — トリガーがセレクトの DOM ノードを要求
- `EvtHxSelect_GetFilterInput` — トリガーがフィルター入力の DOM ノードを要求

## ネイティブ DOM イベント

トリガー入力とポップアップはすべての標準 DOM イベントを転送しますが、実際にはほとんど必要ありません — 選択は `$model`/`$field` バインディングで管理され、キーボード操作は内部的に処理されます。フォーカス状態を追跡する必要がある場合は `onFocus`/`onBlur` を使用してください。

## グローバル設定

```ts
import { configHxSelect } from '@hxbl/components';
configHxSelect({
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

## 非同期オプション

## バリデーション付き

バリデーションは変更時に実行されます。国を選択してから、× ボタンでクリアしてみてください。

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxSelect} from '@hxbl/components';

const model = ERO.reactive({country: ''});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxSelect $model={model} $field="country" options={options} clearable filter/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: 'cn'});

export default () => (
	<HxSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckSelect} from '@hxbl/components';

const model = ERO.reactive({country: 'cn'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckSelect
			$model={model}
			$field="country"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => (m as {country?: string}).country ? void 0 : 'Country is required'}}
		/>
	</div>
);
```

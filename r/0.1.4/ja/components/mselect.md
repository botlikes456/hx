# MSelect

## 基本的な使い方

単一の [Select](/components/select) をベースにした複数選択ドロップダウン — 同じポップアップ、フィルター、キーボード動作を備え、複数選択のセマンティクスを持ちます: モデル値は選択されたオプション値の配列で、ポップアップ内で選択がトグルされ、選択されたオプションは入力内で削除可能なバッジとしてレンダリングされます。

`HxWithCheckMSelect` はバリデーションを追加します（[WithCheck](/components/with-check) を参照）。

モデル値は `toModel`/`fromModel` コンバーターを通じて任意の形にできます; それらがなければフィールドは単純な選択配列を保持します。空の選択はモデルへ `(void 0)` を書き込みます。

コンパクトモードでは選択されたオプションが 1 行にレンダリングされます; あふれたオプションは `+N` バッジに折りたたまれます。デフォルト（非コンパクト）モードでは、選択された各オプションが削除ボタン付きのバッジとしてレンダリングされます。

**セレクト入力**で Delete（または Mac では Backspace）を押すと、`clearValue()` を介して**すべて**の選択がクリアされます — この経路には `clearable` が必要です。個々の**バッジ**ではその 1 つの選択を削除します — バッジごとの削除ボタンとバッジレベルの Delete / Backspace は、`clearable` に関係なくコンポーネントが `$disabled` でないことのみが必要です。選択されたオプションはポップアップ内でチェックアイコンでマークされ、コンパクトモードでは先頭にソートされます（オプションのソートが有効な場合、各グループ内では引き続き適用されます）。

```tsx
// Static options
<HxMSelect $model={form} $field="country" options={[
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
]} />

// Async with filter and clear button — options receives (model, context), not a search string
<HxMSelect
  $model={form} $field="user"
  options={async (model, context) => fetchUsers(model, context)}
  filter
  clearable
/>

// Auto-show filter when options exceed 5
<HxMSelect
  $model={form} $field="city"
  options={cityList}
  filterWhenOptionExceed={5}
/>
```

## Props

[Select の props](/components/select#props) と同じで、さらに:

`clearable` は `HxMSelect` ではデフォルトで `true` です（単一セレクトにはデフォルトがありません）; `configHxMSelect({ clearable: false })` でグローバルに設定します。

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `toModel` | `(value, context) => any` | — | 選択された表示配列をモデル値に変換 |
| `fromModel` | `(value, context) => Array<any>` | — | モデル値を選択された表示配列に変換 |
| `compact` | `boolean` | `false` | 1 行レンダリングで、あふれを `+N` バッジに折りたたむ; 選択されたオプションはポップアップで先頭にソート |

さらにサポート（`HxSelect` と同じ意味）: `downIcon`、`placeholderKey`、`filterPlaceholderKey`、`optionsOnLoadKey`、`noOptionsKey`、`optionsDependsOn`、`onOptionsChange`（デフォルト `'clear'`）、`enterToOpenPopup`（デフォルト `false`）、`spaceToOpenPopup`（デフォルト `true`）、`sameWidthAtMinimum`（デフォルト `true`）。

`HxMSelect` に `maxChecked` props はありません; 選択数を制限するのは `HxMCheckbox` のみです。ポップアップはオプションをトグルする間も開いたままで、オプションは緩い `==` で比較されます。

## ポップアップ Props（HxMSelectPopup）

[Select のポップアップ props](/components/select#popup-props-hxselectpopup) と同じで、単一セレクトと同じ i18n キーのデフォルトを持ちます。

## キーボード操作

[Select のキーボード操作](/components/select#keyboard-navigation) と同じで、2 点のみ異なります: 入力での Delete / Backspace は**すべて**の選択をクリア（バッジレベルの Delete / Backspace はそのバッジのみ削除）、トリガーでの Tab はコンパクトモードまたは何も選択されていない場合にのみフィルター入力へフォーカスします — バッジがレンダリングされている場合はバッジがデフォルトの Tab 順序に参加します。

## 内部イベントシステム

セレクトの `EventEmitter` を `EvtHxMSelect_*` 名でミラーリングします:
- `EvtHxMSelect_OptionSelectedChange` — オプションがクリック/トグルされた（入力がモデルを更新）
- `EvtHxMSelect_OptionDeselect` — バッジの削除ボタンでオプションが削除された（ポップアップがアクティブマークをクリア）
- `EvtHxMSelect_OptionDeselectAll` — すべての選択がクリアされた（ポップアップがすべてのアクティブマークをクリア）
- `EvtHxMSelect_HoverPreviousOption` — Arrow Up
- `EvtHxMSelect_HoverNextOption` — Arrow Down
- `EvtHxMSelect_SelectHoverOption` — ハイライト上で Enter
- `EvtHxMSelect_ClosePopup` — Escape または外部クリック
- `EvtHxMSelect_GetSelect` — トリガーがセレクトの DOM ノードを要求
- `EvtHxMSelect_GetFilterInput` — トリガーがフィルター入力の DOM ノードを要求

## グローバル設定

```ts
import { configHxMSelect } from '@hxbl/components';
configHxMSelect({
  clearable: false, // default: true
  filterWhenOptionExceed: 8,
  maxPopupHeight: 258,
  showSelectedOnPopupOpen: true,
});
```

連鎖設定 API でも利用可能です: `HxSettings.mSelect({...})`。

## 非同期オプション

## バリデーション付き

バリデーションは変更時に実行されます。× ボタンで選択をクリアしてみてください。

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const model = ERO.reactive({country: []});
const options = async () => {
	await new Promise(resolve => setTimeout(resolve, 400));
	return [
		{value: 'cn', label: 'China'},
		{value: 'us', label: 'United States'},
		{value: 'jp', label: 'Japan'}
	];
};

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMSelect} from '@hxbl/components';

const options = [
	{value: 'cn', label: 'China'},
	{value: 'us', label: 'United States'},
	{value: 'jp', label: 'Japan'}
];
const model = ERO.reactive({country: ['cn']});

export default () => (
	<HxMSelect $model={model} $field="country" options={options} clearable/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMSelect} from '@hxbl/components';

const model = ERO.reactive({countries: ['cn']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMSelect
			$model={model}
			$field="countries"
			clearable options={[{value: 'cn', label: 'China'}, {value: 'us', label: 'United States'}]}
			$check={{handle: (_event, m) => ((m as {countries?: string[]}).countries?.length ?? 0) > 0 ? void 0 : 'Pick at least one country'}}
		/>
	</div>
);
```

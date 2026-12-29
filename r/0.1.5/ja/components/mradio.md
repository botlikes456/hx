# MRadio

## 基本的な使い方

単一選択のラジオボタングループです。オプションソースからラジオボタンのリストをレンダリングします。

```tsx
const sizes = [
  { value: 's', label: 'Small' },
  { value: 'm', label: 'Medium' },
  { value: 'l', label: 'Large' },
];

// Vertical layout (default)
<HxMRadio $model={form} $field="size" options={sizes} />

// Horizontal with 3 columns
<HxMRadio $model={form} $field="size" options={sizes} direction="dir-x" lanes={3} />

// Async options — receives the model and context, not a search string
<HxMRadio
  $model={form}
  $field="category"
  options={async (model, context) => fetchCategories(model, context)}
/>
```

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | リアクティブモデル |
| `$field` | `ModelPath<T> \| HxDataPath` | — | モデルフィールドパス |
| `options` | `HxSelectOptions<T>` | — | オプションソース（[共通](/components/common#select-options) を参照） |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | 指定したパスが変化したときにオプションを再読み込みします |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | オプションが変化したときに現在の値に対して行う処理 |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | レイアウトの方向 |
| `lanes` | `number` | — | グリッドの列数、1〜10（`dir-x` レイアウト用。方向が縦の場合は無視されます） |
| `gapX` | size token | — | オプション間の水平方向の間隔 |
| `gapY` | size token | — | オプション間の垂直方向の間隔 |
| `enterToSwitchValue` | `boolean` | `false` | Enter キーで切り替え |
| `spaceToSwitchValue` | `boolean` | `true` | Space キーで切り替え |
| `$disabled` | `DisabledPropValue<T>` | — | グループ全体を無効にします |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | 読み込み中のテキスト |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | オプションが空のときのテキスト |

`option.$disabled` は個々のオプションを無効にします。選択の等価比較は厳密な `===` です。`toModel` / `fromModel` はなく、グループの `allowUnchecked` もありません — 選択されたオプションをクリックしても選択が解除されることはありません。

## キーボード操作

グループレベルの矢印キーによるナビゲーションはありません。各オプションが独自のタブストップになります。Enter/Space でフォーカス中のオプションを選択します。

## レンダリング

各オプションはネイティブの input ではなく ARIA の `<span role="radio">` をレンダリングします。個々のイベントリスナーが必要になることはほとんどありません — 選択は `$model`/`$field` バインディングによって処理されます。

## グローバル設定

```ts
import { configHxMRadio } from '@hxbl/components';
configHxMRadio({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` はオプションごとにラジオボタンのデフォルトから解決されます — `configHxMRadio` ではなく `configHxRadio` で設定してください。事前にラップされた `HxWithCheckMRadio` バリアントがあります（[WithCheck](/components/with-check) を参照）。

## 関連情報

- [HxMCheckbox](/components/mcheckbox) — 複数選択のバリアント
- [HxRadio](/components/radio) — 単一のラジオボタン

## 縦レイアウト

## バリデーション付き

バリデーションは変更時に実行されます。「Large」を選択してください。

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 's'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMRadio} from '@hxbl/components';

const options = [
	{value: 's', label: 'Small'},
	{value: 'm', label: 'Medium'},
	{value: 'l', label: 'Large'}
];
const model = ERO.reactive({size: 'm'});

export default () => (
	<HxMRadio $model={model} $field="size" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMRadio} from '@hxbl/components';

const model = ERO.reactive({size: 's'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMRadio
			$model={model}
			$field="size"
			options={[{value: 's', label: 'Small'}, {value: 'm', label: 'Medium'}, {value: 'l', label: 'Large'}]}
			$check={{handle: (_event, m) => (m as {size?: string}).size === 'l' ? 'Large is out of stock' : void 0}}
		/>
	</div>
);
```

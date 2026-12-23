# MCheckbox

## 基本的な使い方

複数選択のチェックボックスグループです。オプションソースからチェックボックスのリストをレンダリングします。

```tsx
const options = [
  { value: 'js', label: 'JavaScript' },
  { value: 'ts', label: 'TypeScript' },
  { value: 'rs', label: 'Rust' },
];

// Vertical layout (default)
<HxMCheckbox $model={form} $field="skills" options={options} />

// Horizontal with 3 columns
<HxMCheckbox $model={form} $field="items" options={opts} direction="dir-x" lanes={3} />

// Limit selections
<HxMCheckbox $model={form} $field="top3" options={opts} maxChecked={3} />

// Async options — receives the model and context, not a search string
<HxMCheckbox
  $model={form}
  $field="tags"
  options={async (model, context) => fetchTags(model, context)}
/>

// Custom spacing
<HxMCheckbox $model={form} $field="opts" options={opts} gapX="md" gapY="sm" />
```

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | リアクティブモデル |
| `$field` | `ModelPath<T> \| HxDataPath` | — | モデルフィールドパス（選択された値の配列を保持します） |
| `options` | `HxSelectOptions<T>` | — | オプションソース — 静的な配列、または配列 / promise を返す関数（[共通](/components/common#select-options) を参照） |
| `optionsDependsOn` | `HxDataPath \| HxDataPath[]` | — | 指定したパスが変化したときにオプションを再読み込みします |
| `onOptionsChange` | `'none' \| 'clear' \| (options) => HxSelectOption \| undefined` | `'clear'` | オプションが変化したときに現在の値に対して行う処理 |
| `toModel` | `(value, context) => any` | — | チェック済みの表示配列をモデルの値に変換します |
| `fromModel` | `(value, context) => Array<any>` | — | モデルの値をチェック済みの表示配列に変換します |
| `maxChecked` | `number` | — | 同時に選択できる最大数。上限に達すると、未チェックのオプションは無効になり、チェック済みのものは有効のままです |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | レイアウトの方向 |
| `lanes` | `number` | — | グリッドの列数、1〜10（`dir-x` レイアウト用。方向が縦の場合は無視されます） |
| `gapX` | size token | — | オプション間の水平方向の間隔 |
| `gapY` | size token | — | オプション間の垂直方向の間隔 |
| `enterToSwitchValue` | `boolean` | `false` | Enter キーで値を切り替え |
| `spaceToSwitchValue` | `boolean` | `true` | Space キーで値を切り替え |
| `$disabled` | `DisabledPropValue<T>` | — | グループ全体を無効にします |
| `optionsOnLoadKey` | `ReactNode` | `~HxCommon.SelectOptionsOnLoad` | 読み込み中のテキスト |
| `noOptionsKey` | `ReactNode` | `~HxCommon.SelectNoOptions` | オプションが空のときのテキスト |

`option.$disabled` は個々のオプションを無効にします。空の選択は `(void 0)` として書き込まれ、選択の等価比較には緩やかな `==` が使用されます。

## キーボード操作

グループレベルの矢印キーによるナビゲーションはありません。各オプションが独自のタブストップになります。Enter/Space でフォーカス中のオプションを切り替えます。

## レンダリング

各オプションはネイティブの input ではなく ARIA の `<span role="checkbox">` をレンダリングします。個々のイベントリスナーが必要になることはほとんどありません — 選択は `$model`/`$field` バインディングによって処理されます。

## グローバル設定

```ts
import { configHxMCheckbox } from '@hxbl/components';
configHxMCheckbox({ direction: 'dir-y' });
```

`enterToSwitchValue` / `spaceToSwitchValue` はオプションごとにチェックボックスのデフォルトから解決されます — `configHxMCheckbox` ではなく `configHxCheckbox` で設定してください。事前にラップされた `HxWithCheckMCheckbox` バリアントがあります（[WithCheck](/components/with-check) を参照）。

## 関連情報

- [HxMRadio](/components/mradio) — 単一選択のラジオバリアント
- [HxSelectOptions](/components/common#select-options) — オプションの型リファレンス

## 横方向のレーン

## バリデーション付き

バリデーションは変更時に実行されます。すべてのオプションのチェックを外してください。

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'},
	{value: 'go', label: 'Go'},
	{value: 'py', label: 'Python'},
	{value: 'java', label: 'Java'}
];
const model = ERO.reactive({skills: ['ts', 'go']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options} direction="dir-x" lanes={3}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxMCheckbox} from '@hxbl/components';

const options = [
	{value: 'js', label: 'JavaScript'},
	{value: 'ts', label: 'TypeScript'},
	{value: 'rs', label: 'Rust'}
];
const model = ERO.reactive({skills: ['ts']});

export default () => (
	<HxMCheckbox $model={model} $field="skills" options={options}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckMCheckbox} from '@hxbl/components';

const model = ERO.reactive({skills: ['js']});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckMCheckbox
			$model={model}
			$field="skills"
			options={[{value: 'js', label: 'JavaScript'}, {value: 'ts', label: 'TypeScript'}]}
			$check={{handle: (_event, m) => ((m as {skills?: string[]}).skills?.length ?? 0) > 0 ? void 0 : 'Pick at least one skill'}}
		/>
	</div>
);
```

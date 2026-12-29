# OptionsLabel

## 基本的な使い方

バインドされた値（単一または配列）をオプションのラベルに解決する表示コンポーネントです。`HxSelect` と同じオプションパイプライン（静的な配列、または同期/非同期の関数オプション）を使用します。`<span>` をレンダリングします。

```tsx
// Static options, single value -> 'Odd'
<HxOptionsLabel $model={model} $field="value"
                options={[{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}]}/>

// Array values are joined with commas -> 'Design,Marketing'
<HxOptionsLabel $model={model} $field="departments" options={departmentOptions}/>

// Async options show the loading state until resolved
<HxOptionsLabel $model={model} $field="value" options={fetchOptions}/>
```

一致したオプションは `option.selectedLabel ?? option.label` をレンダリングします。値の照合は緩やか（`==`）なので、数値のモデル値は数値のオプション値に一致します。一致した値は `data-hx-options-label-value` 属性にも反映されます。

## 状態 (`data-hx-options-label-state`)

| 状態 | 条件 | 内容 |
|-------|-----------|---------|
| `loading` | オプションがまだ解決されていない | `optionsOnLoadKey` |
| `no-options` | オプションが空の配列に解決された | `noOptionsKey` |
| `no-value` | バインドされた値が null/undefined | 空 |
| `option-found` | 単一の値が一致した、または配列のすべての値が一致した | 一致したラベル。配列は `,` で連結 |
| `some-option-not-found` | 一部の値のみ一致する配列 | 一致したラベルのみ。一致しない値はスキップ |
| `option-not-found` | 単一の値が一致しない、または配列でまったく一致がない | `optionNotFoundKey`（単一）/ 空（配列） |

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | リアクティブモデル（必須） |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 表示する値へのパス |
| `options` | `HxSelectOptions<T>` | — | オプションソース: 静的な配列、同期または非同期の関数 |
| `optionsDependsOn` | `HxDataPath \| Array<HxDataPath>` | — | オプションの再読み込みをトリガーするモデルパス |
| `onOptionsChange` | `'none' \| 'clear' \| ((options) => HxSelectOption \| undefined)` | — | `optionsDependsOn` を介してオプションが再読み込みされたときの値の調整。`'clear'` の場合、再読み込み時に値が null でない場合は常に `null` に設定されます（新しいオプションから消えた場合に限りません） |
| `optionsOnLoadKey` | `ReactNode` | `'~HxCommon.SelectOptionsOnLoad'` | 読み込み中の状態のテキスト |
| `noOptionsKey` | `ReactNode` | `'~HxCommon.SelectNoOptions'` | オプションが空の状態のテキスト |
| `optionNotFoundKey` | `ReactNode` | `'~HxCommon.SelectOptionNotFound'` | 見つからない状態のテキスト |

## グローバル設定

```ts
import { configHxOptionsLabel } from '@hxbl/components';

configHxOptionsLabel({
  optionsOnLoadKey: '~MyApp.Loading',    // default: '~HxCommon.SelectOptionsOnLoad'
  noOptionsKey: '~MyApp.NoOptions',      // default: '~HxCommon.SelectNoOptions'
  optionNotFoundKey: '~MyApp.NotFound',  // default: '~HxCommon.SelectOptionNotFound'
});
```

## 配列の値

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxOptionsLabel} from '@hxbl/components';

const options = [
	{value: 'design', label: 'Design'},
	{value: 'marketing', label: 'Marketing'}
];
const model = ERO.reactive({departments: ['design', 'marketing']});

export default () => (
	<HxOptionsLabel $model={model} $field="departments" options={options}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxOptionsLabel} from '@hxbl/components';

const options = [{value: 1, label: 'Odd'}, {value: 2, label: 'Even'}];
const model = ERO.reactive({value: 1});

export default () => (
	<HxOptionsLabel $model={model} $field="value" options={options}/>
);
```

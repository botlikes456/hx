# Radio

## 基本的な使い方

モデルフィールドにバインドされた単一のラジオボタンです。

`HxWithCheckRadio` はバリデーションを追加します（[WithCheck](/components/with-check) を参照してください）。

```tsx
<HxRadio $model={form} $field="gender" values={['male', 'female']} text="Male" />

// Allow deselect by clicking the already-checked radio
<HxRadio
  $model={form} $field="option"
  values={['A', undefined]}
  allowUnchecked
  text="Option A"
/>
```

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | リアクティブモデル |
| `$field` | `ModelPath<T> \| HxDataPath` | — | モデルフィールドパス |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | 1 番目の値 = チェック済み、2 番目 = 未チェック。任意の 3 番目の要素 `(modelValue) => boolean` は、モデルの値が最初の 2 つのどちらとも等しくない場合にのみ呼び出されます |
| `allowUnchecked` | `boolean` | `false` | すでにチェック済みのラジオボタンの選択解除を許可します。クリックとキーボードの両方に適用されます |
| `text` | `ReactNode` | — | ラジオボタンの横に表示するラベルテキスト |
| `enterToSwitchValue` | `boolean` | `false` | Enter キーで切り替え |
| `spaceToSwitchValue` | `boolean` | `true` | Space キーで切り替え |
| `$visible` | `VisiblePropValue<T>` | `true` | `HxEditSingleFieldProps` を通じた、`$disabled` と同じ 3 つの形式 |
| `$disabled` | `DisabledPropValue<T>` | — | クリックとキーボードをブロックし、コントロールを Tab 順序から外します |
| `$change` | `ChangePropValue<T>` | — | 監視対象のパスが変化したときに `(event, model, context)` で呼び出されるリスナー |

## レンダリングとイベント

このコントロールはネイティブの `<input>` ではなく ARIA の `<span role="radio">` をレンダリングします。切り替えは `ERO.setValue` を呼び出して再レンダリングするだけなので、ネイティブの `change` イベントは発火しません — `$model` / `$field` またはルートの `onClick` を通じて反応してください。

## グローバル設定

```ts
import { configHxRadio } from '@hxbl/components';
configHxRadio({ spaceToSwitchValue: true, allowUnchecked: false });
```

## チェック解除を許可

## バリデーション付き

バリデーションは変更時に実行されます。チェック済みのラジオボタンをもう一度クリックすると選択を解除します。

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxRadio} from '@hxbl/components';

const model = ERO.reactive({option: 'A'});

export default () => (
	<div style={{display: 'flex', gap: 16}}>
		<HxRadio $model={model} $field="option" values={['A', void 0]} allowUnchecked text="Option A"/>
		<HxRadio $model={model} $field="option" values={['B', void 0]} allowUnchecked text="Option B"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxRadio} from '@hxbl/components';

const model = ERO.reactive({gender: 'male'});

export default () => (
	<div style={{display: 'flex', gap: 16}}>
		<HxRadio $model={model} $field="gender" values={['male', void 0]} text="Male"/>
		<HxRadio $model={model} $field="gender" values={['female', void 0]} text="Female"/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckRadio} from '@hxbl/components';

const model = ERO.reactive({option: 'A'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckRadio
			$model={model}
			$field="option"
			values={['A', void 0]} allowUnchecked text="Choose A"
			$check={{handle: (_event, m) => (m as {option?: string}).option ? void 0 : 'An option is required'}}
		/>
	</div>
);
```

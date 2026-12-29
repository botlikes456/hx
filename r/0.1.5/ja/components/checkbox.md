# Checkbox

## 基本的な使い方

モデルフィールドにバインドされた単一のチェックボックス。値は設定可能な値ペアと照合されます。

`HxWithCheckCheckbox` はバリデーションを追加します（[WithCheck](/components/with-check) を参照）。

```tsx
// Boolean toggle (checked=true, unchecked=false)
<HxCheckbox $model={form} $field="agreed" text="I agree to the terms" />

// Custom value pair
<HxCheckbox $model={form} $field="status" values={['active', 'inactive']} text="Active" />

// Custom checked test as the 3rd element
<HxCheckbox
  $model={form}
  $field="selectAll"
  values={[true, false, (modelValue) => isPartialSelection(modelValue)]}
  text="Select All"
/>
```

## Props

| Prop | 型 | デフォルト | 説明 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | リアクティブモデル |
| `$field` | `ModelPath<T> \| HxDataPath` | — | モデルフィールドパス |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | 1 番目の値 = チェック状態、2 番目 = 非チェック状態。オプションの 3 番目の要素 `(modelValue) => boolean` は、モデル値が最初の 2 つのどちらとも一致しない場合にのみ呼び出されます |
| `text` | `ReactNode` | — | チェックボックスの横に表示されるラベルテキスト |
| `enterToSwitchValue` | `boolean` | `false` | Enter キーで値を切り替え |
| `spaceToSwitchValue` | `boolean` | `true` | Space キーで値を切り替え |

## レンダリングとイベント

コントロールはネイティブの `<input>` ではなく、ARIA の `<span role="checkbox">` をレンダリングします。切り替えは `ERO.setValue` を呼び出して再レンダリングします。そのためネイティブの `change` イベントは発火しません。`$model` / `$field`、またはルートの `onClick` を通じて反応してください。

`$disabled` はクリックとキーボード操作をブロックし、コントロールを Tab 順序から除外します。`$visible` は `HxEditSingleFieldProps` を通じて利用できます。

すべての標準 `<div>` イベントが転送されます。よく使用されるもの: `onKeyDown`、`onKeyUp`、`onFocus`、`onBlur`、`onClick`、`onMouseEnter`、`onMouseLeave`。

## グローバル設定

```ts
import { configHxCheckbox } from '@hxbl/components';
configHxCheckbox({ spaceToSwitchValue: true });
```

## カスタム値ペア

## バリデーション付き

バリデーションは変更時に実行されます。チェックボックスを外してみてください。

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxCheckbox} from '@hxbl/components';

const model = ERO.reactive({status: 'active'});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
		<HxCheckbox $model={model} $field="status" values={['active', 'inactive']} text="Active"/>
		<HxCheckbox $model={model} $field="status" values={['inactive', 'active']} text="Inactive"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxCheckbox} from '@hxbl/components';

const model = ERO.reactive({agreed: true, subscribed: false});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
		<HxCheckbox $model={model} $field="agreed" text="I agree to the terms"/>
		<HxCheckbox $model={model} $field="subscribed" text="Subscribe to updates"/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckCheckbox} from '@hxbl/components';

const model = ERO.reactive({agreed: true});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckCheckbox
			$model={model}
			$field="agreed"
			text="I agree to the terms"
			$check={{handle: (_event, m) => (m as {agreed?: boolean}).agreed ? void 0 : 'Please accept the terms'}}
		/>
	</div>
);
```

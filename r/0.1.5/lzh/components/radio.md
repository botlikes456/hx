# 单选框

## 基本用法

单单选按钮，系于模型字段。

`HxWithCheckRadio` 益以校验（见 [WithCheck](/components/with-check)）。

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

## 属性

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径 |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | 首值为选中，次值为未选。可择之第三元素 `(modelValue) => boolean`，惟模型之值不等于前二者时乃呼 |
| `allowUnchecked` | `boolean` | `false` | 许取消已选之单选框；施于点击及键盘 |
| `text` | `ReactNode` | — | 单选按钮旁之题字 |
| `enterToSwitchValue` | `boolean` | `false` | 回车键切换 |
| `spaceToSwitchValue` | `boolean` | `true` | 空格键切换 |
| `$visible` | `VisiblePropValue<T>` | `true` | 三式同于 `$disabled`，经由 `HxEditSingleFieldProps` |
| `$disabled` | `DisabledPropValue<T>` | — | 阻点击及键盘，并移控件于 Tab 序之外 |
| `$change` | `ChangePropValue<T>` | — | 所监视之路径变更时，以 `(event, model, context)` 调用之监听器 |

## 渲染与事件

其控件渲为 ARIA `<span role="radio">`，非原生 `<input>`。切换惟调 `ERO.setValue` 而重渲，故原生 `change` 事件不发——当由 `$model` / `$field`，或根上之 `onClick` 应之。

## 全局配置

```ts
import { configHxRadio } from '@hxbl/components';
configHxRadio({ spaceToSwitchValue: true, allowUnchecked: false });
```

## 许取消

## 附校验

校验随变而运。复击已选之单选框，以去其选。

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

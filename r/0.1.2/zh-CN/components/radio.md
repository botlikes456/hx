# Radio

## 基本用法

绑定到模型字段的单个单选框。

`HxWithCheckRadio` 增加校验（见 [WithCheck](/components/with-check)）。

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

| 属性 | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径 |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | 第 1 个值 = 选中，第 2 个 = 未选中。可选的第三个元素 `(modelValue) => boolean` 仅在模型值不等于前两个值时调用 |
| `allowUnchecked` | `boolean` | `false` | 允许取消选择已选中的单选框；适用于点击和键盘 |
| `text` | `ReactNode` | — | 单选框旁的标签文本 |
| `enterToSwitchValue` | `boolean` | `false` | 回车键切换 |
| `spaceToSwitchValue` | `boolean` | `true` | 空格键切换 |
| `$visible` | `VisiblePropValue<T>` | `true` | 与 `$disabled` 相同的三种形式，通过 `HxEditSingleFieldProps` 提供 |
| `$disabled` | `DisabledPropValue<T>` | — | 阻止点击和键盘操作，并将控件从 tab 顺序中移除 |
| `$change` | `ChangePropValue<T>` | — | 被监听路径变化时以 `(event, model, context)` 调用的监听器 |

## 渲染与事件

该控件渲染 ARIA `<span role="radio">`，而非原生 `<input>`。切换只会调用 `ERO.setValue` 并重新渲染，因此不会触发原生 `change` 事件——请通过 `$model` / `$field` 或根元素上的 `onClick` 响应。

## 全局配置

```ts
import { configHxRadio } from '@hxbl/components';
configHxRadio({ spaceToSwitchValue: true, allowUnchecked: false });
```

## 允许取消选中

## 配合校验

校验在变化时运行。再次点击已选中的单选框以取消选择。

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

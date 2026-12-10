# Checkbox

## 基本用法

绑定到模型字段的单个复选框。值与可配置的值对进行匹配。

`HxWithCheckCheckbox` 增加校验（见 [WithCheck](/components/with-check)）。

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

| 属性 | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径 |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | 第 1 个值 = 选中，第 2 个 = 未选中。可选的第三个元素 `(modelValue) => boolean` 仅在模型值不等于前两个值时调用 |
| `text` | `ReactNode` | — | 复选框旁显示的标签文本 |
| `enterToSwitchValue` | `boolean` | `false` | 回车键切换值 |
| `spaceToSwitchValue` | `boolean` | `true` | 空格键切换值 |

## 渲染与事件

该控件渲染 ARIA `<span role="checkbox">`，而非原生 `<input>`；切换会调用 `ERO.setValue` 并重新渲染。因此不会触发原生 `change` 事件——请通过 `$model` / `$field` 或根元素上的 `onClick` 响应。

`$disabled` 阻止点击和键盘操作，并将控件从 tab 顺序中移除。`$visible` 可通过 `HxEditSingleFieldProps` 使用。

所有标准 `<div>` 事件都会被转发——常用：`onKeyDown`、`onKeyUp`、`onFocus`、`onBlur`、`onClick`、`onMouseEnter`、`onMouseLeave`。

## 全局配置

```ts
import { configHxCheckbox } from '@hxbl/components';
configHxCheckbox({ spaceToSwitchValue: true });
```

## 自定义值对

## 配合校验

校验在变化时运行。取消勾选该复选框。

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

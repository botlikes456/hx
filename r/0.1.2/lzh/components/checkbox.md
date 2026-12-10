# 复选框

## 基本用法

单复选框，系于模型字段。其值与可配之值对相较。

`HxWithCheckCheckbox` 益以校验（见 [WithCheck](/components/with-check)）。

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

## 属性

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径 |
| `values` | `[checkedVal, uncheckedVal, checkFn?]` | `[true, false]` | 首值为选中，次值为未选。可择之第三元素 `(modelValue) => boolean`，惟模型之值不等于前二者时乃呼 |
| `text` | `ReactNode` | — | 复选框旁所显之题字 |
| `enterToSwitchValue` | `boolean` | `false` | 回车键切换其值 |
| `spaceToSwitchValue` | `boolean` | `true` | 空格键切换其值 |

## 渲染与事件

其控件渲为 ARIA `<span role="checkbox">`，非原生 `<input>`；切换则调 `ERO.setValue` 而重渲。故原生 `change` 事件不发——当由 `$model` / `$field`，或根上之 `onClick` 应之。

`$disabled` 阻点击及键盘，并移控件于 Tab 序之外。`$visible` 可经 `HxEditSingleFieldProps` 用之。

标准 `<div>` 事件皆转发——常用者：`onKeyDown`、`onKeyUp`、`onFocus`、`onBlur`、`onClick`、`onMouseEnter`、`onMouseLeave`。

## 全局配置

```ts
import { configHxCheckbox } from '@hxbl/components';
configHxCheckbox({ spaceToSwitchValue: true });
```

## 自定义值对

## 附校验

校验随变而运。去其勾选。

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

# 模型绑定

模型来自 [`@hxbl/data`](/data/overview)；组件通过两个 props（`$model` 和 `$field`）绑定到它。本页介绍模型是什么，以及所有组件共用的绑定规则。

## 什么是响应式模型

`reactive()` 用一个 `Proxy` 包装普通对象。读取和写入会被拦截，嵌套对象在访问时被包装，每次变更都会发出一个事件，携带旧值、新值以及从根开始的路径：

```ts
import {ERO, reactive} from '@hxbl/data';

const state = reactive({user: {name: 'John'}});

ERO.on(state, 'user.name', event => {
    console.log(event.oldValue, '->', event.newValue);
});

state.user.name = 'Jane'; // listener fires
```

根对象必须是对象；数组作为嵌套属性受支持，但不能作为根。路径使用点号记法（`user.name`、`items.[0].name`）寻址树，同时驱动值访问（`ERO.getValue` / `ERO.setValue`）和订阅（`ERO.on`）。完整的数据层 API 见 [`@hxbl/data` 概览](/data/overview)。

## 组件如何使用响应式数据

### `$model` / `$field` 模式

每个支持表单的组件都接受：

- `$model` — 一个响应式对象（`HxObject<T>`）。
- `$field` — 指向该对象中的路径（`ModelPath<T> | HxDataPath`）。

组件使用 `ERO.getValue(model, field)` 读取，使用 `ERO.setValue(model, field, value)` 写入；当写入不应发出变更事件时（例如输入防抖），则使用 `ERO.setValueSilent()`。

```tsx
const model = reactive({user: {name: 'John', role: 'admin'}});

<HxInput $model={model} $field="user.name"/>
<HxSelect $model={model} $field="user.role" options={roles}/>
```

### 模型自动传播

`$model` 通过 `DOMUtils.interposeToChildren()` 传播到后代。在容器上声明一次，其子级即可仅用 `$field` 绑定：

```tsx
<HxPanel $model={form} title="Profile">
    <HxInput $field="user.name"/>
    <HxSelect $field="user.role" options={roles}/>
</HxPanel>
```

如果没有祖先提供 `$model`，绑定的子级会收到 `undefined`，并在读取字段时抛错。这是有意为之：带有 `$field` 却没有模型的控件没有值可展示或写入，因此配置错误会立即暴露，而不是渲染一个空的输入框。解析为 `null` 的 `$field` 则不同——容器会在该位置物化 `{}`，子级仍保持绑定。

### 字段路径形式

`$field` 使用与 `@hxbl/data` 相同的记法，并针对组件的 `$model` 解析：

| 形式 | 示例 | 含义 |
|------|---------|---------|
| 点号路径 | `user.name` | 相对于 `$model` |
| 点号相对路径 | `./name`、`../name` | 从 `$model` 向下深入 / 向上回溯 |
| 绝对路径 | `/user.name` | 从响应式根开始；各段仍使用 `.` |

```tsx
const model = reactive({user: {name: 'John'}});

<HxInput $model={model} $field="user.name"/>
<HxInput $model={model.user} $field="./name"/>
<HxInput $model={model.user} $field="/user.name"/>
```

三者绑定的是同一个字段。通配符（`*`）仅用于事件模式，在 `$field` 中不被接受。

### 响应式状态 props

`$visible`、`$disabled` 和 `$readonly` 接受三种形式：

- `boolean` — 常量。
- `(model) => boolean` — 在挂载时及其标识变化时求值；它不会在模型变化时重新求值，因此适用于在父级渲染的整个生命周期内保持静态的值。
- `{on, handle, default}` — 监视器。`on` 是一个模型路径或路径数组，当其中之一变化时运行 `handle(event, model, context)`，`default` 提供初始值。`$visible` 默认为 `true`；`$disabled` 和 `$readonly` 默认为 `false`。

```tsx
<HxButton
    text="Save"
    $disabled={{on: 'dirty', handle: (_event, model) => !model.dirty, default: model => !model.dirty}}
/>
<HxInput
    $model={form}
    $field="name"
    $readonly={{on: 'locked', handle: (_event, model) => model.locked, default: model => model.locked}}
/>
```

初始值来自 `default`；不会执行 `handle` 来推导它。监视器处理器必须把模型视为只读。

### 细粒度订阅

组件通过 `ERO.on` 订阅它们实际使用的路径。`useDataMonitor` 将上述状态 props 转换为对声明路径的订阅，并仅在 `visible` / `disabled` / `readonly` 实际发生变化时，或在 `$change` 处理器请求重绘时调用 `forceUpdate()`。值绑定直接订阅其 `$field` 路径——例如 `HxLabel` 会在绑定路径上注册监听器，以便外部模型写入刷新文本。

因此，一次变更只会唤醒绑定到该路径的组件，而不是整棵 React 树。这就是为什么一个大模型可以被许多组件共享，而不会把每次按键都变成整树渲染。代价是模型不是 React state：除非有组件订阅了它，否则 React 不会察觉到直接变更。

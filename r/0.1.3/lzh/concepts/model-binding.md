# 模型系属

模型出于 [`@hxbl/data`](/data/overview)；组件以二 prop，`$model` 与 `$field`，系于其上。此页述模型为何，及诸组件共守之系属之则。

## 响应式模型为何

`reactive()` 以 `Proxy` 裹常对象。读写皆被拦截，嵌套对象于访问时被裹，每变则发一事件，携旧值、新值及自根之路径：

```ts
import {ERO, reactive} from '@hxbl/data';

const state = reactive({user: {name: 'John'}});

ERO.on(state, 'user.name', event => {
    console.log(event.oldValue, '->', event.newValue);
});

state.user.name = 'Jane'; // listener fires
```

根对象须为对象；数组可作嵌套属性，不可为根。路径以点记法（`user.name`、`items.[0].name`）指树，兼驱取值（`ERO.getValue` / `ERO.setValue`）与订阅（`ERO.on`）。数据层全 API 见 [`@hxbl/data` 总览](/data/overview)。

## 组件何以用响应式数据

### `$model` / `$field` 之式

凡可为表单之组件，皆受：

- `$model` —— 响应式对象（`HxObject<T>`）。
- `$field` —— 指向该对象之路径（`ModelPath<T> | HxDataPath`）。

组件以 `ERO.getValue(model, field)` 读，以 `ERO.setValue(model, field, value)` 写；若其写不宜发变更事件（如输入防抖），则用 `ERO.setValueSilent()`。

```tsx
const model = reactive({user: {name: 'John', role: 'admin'}});

<HxInput $model={model} $field="user.name"/>
<HxSelect $model={model} $field="user.role" options={roles}/>
```

### 模型之自动传布

`$model` 由 `DOMUtils.interposeToChildren()` 传于后裔。于容器一宣言，其子即可以 `$field` 独系：

```tsx
<HxPanel $model={form} title="Profile">
    <HxInput $field="user.name"/>
    <HxSelect $field="user.role" options={roles}/>
</HxPanel>
```

若无先祖供 `$model`，受系之子得 `undefined`，读字段时即抛。此乃有意：控件有 `$field` 而无模型，则无可示、无可写，故误置立现，不至于渲为空输入。若 `$field` 解为 `null`，则异——容器于其位实化 `{}`，子仍系焉。

### 字段路径之形

`$field` 用与 `@hxbl/data` 相同之记法，对组件之 `$model` 而解：

| 形 | 例 | 义 |
|------|---------|---------|
| 点路径 | `user.name` | 相对 `$model` |
| 点相对 | `./name`, `../name` | 自 `$model` 下探 / 上行 |
| 绝对 | `/user.name` | 自响应式根；各段仍用 `.` |

```tsx
const model = reactive({user: {name: 'John'}});

<HxInput $model={model} $field="user.name"/>
<HxInput $model={model.user} $field="./name"/>
<HxInput $model={model.user} $field="/user.name"/>
```

三者皆系同一字段。通配（`*`）仅为事件之式，`$field` 中不受。

### 响应式状态 props

`$visible`、`$disabled`、`$readonly` 受三形：

- `boolean` —— 常量。
- `(model) => boolean` —— 于挂载时及其标识变时求值；模型变时不复求，故宜于父渲染之期恒静之值。
- `{on, handle, default}` —— 监视器。`on` 为模型路径或路径之数组，`handle(event, model, context)` 于其一变时运行，`default` 供初值。`$visible` 默认 `true`；`$disabled` 与 `$readonly` 默认 `false`。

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

初值出于 `default`；不以执行 `handle` 而得之。监视处理器须以模型为只读。

### 细粒度之订阅

组件由 `ERO.on` 订阅其实际所用之路径。`useDataMonitor` 化上述状态 props 为对其所宣言路径之订阅，惟 `visible` / `disabled` / `readonly` 实变时，或 `$change` 处理器求重绘时，乃调 `forceUpdate()`。值之系属径订阅其 `$field` 路径——如 `HxLabel`，于所系路径登记一听者，故外间模型之写可刷新其文。

故一变惟醒系于该路径之组件，非整株 React 树。此大模型之所以可为众组件所共，而不至每击键皆致全树重渲。其代价者，模型非 React state 也：非有组件订阅之，React 不觉其直变。

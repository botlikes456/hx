# 校验组件

## 基本用法

校验 HOC 与独立的消息组件。通过响应式字段监听触发的自定义 `handle` 函数来校验模型数据。

---

## HxWithCheck (HOC)

用校验包装任意响应式组件。内部通过 `ERO.on()` 订阅字段变化，在受监听字段变化时调用 `handle` 函数，并将结果显示为被包装组件下方的错误/警告消息。

有两个入口：

- `HxWithCheckWithSupplyOn(C, options)` 在创建时通过必填的 `options.$supplyOn` 提供监听路径。
- `HxWithCheck(C)` 在每个实例上通过 props 传入 `$supplyOn`。

两者同时存在时，创建时的 `options.$supplyOn` 优先于实例 props。

```tsx
import { HxWithCheckWithSupplyOn } from '@hxbl/components';

// Creation-time $supplyOn supplies the monitor path for rules that omit `on`
const ValidatedInput = HxWithCheckWithSupplyOn(HxInput, {
  $supplyOn: props => props.$field
});

<ValidatedInput
  $model={form}
  $field="email"
  $check={{
    handle: (event, model) => {
      const v = model.email;
      if (!v) return 'Email is required';
      if (!/^[^\s@]+@[^\s@]+$/.test(v)) return 'Invalid email format';
      return undefined;  // pass
    },
  }}
/>
```

使用 `HxWithCheck(C)` 时，在实例上传入 `$supplyOn`：

```tsx
import { HxWithCheck } from '@hxbl/components';

const ValidatedInput = HxWithCheck(HxInput);

<ValidatedInput
  $model={form}
  $field="email"
  $supplyOn={props => props.$field}
  $check={{ handle: validateEmail }}
/>
```

### Props

| 属性 | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$check` | `DynamicCheck` | — | 校验检查（单条规则），见下文 DynamicCheck |
| `$supplyOn` | `(props: P) => string \| string[]` | — | 返回要监听的字段路径；用作未指定自身 `on` 的检查的 `on`。由 `HxWithCheck` 接受；创建时的选项优先 |
| `alwaysKeepMessageDOM` | `boolean` | `false` | 始终渲染消息 DOM 元素以防止布局偏移 |
| `$domCheckBox` | HTML 属性 | — | 包装 `<div>` 上的额外属性 |
| `$domCheckMsg` | HTML 属性 | — | 消息 `<span>` 上的额外属性 |

被包装组件的每个 prop 也会被接受并传递给它。HOC 自身解析 `$visible`、`$disabled` 和 `$readonly`——与其他组件相同的布尔值 / 函数 / 监听器形式（函数形式在挂载 / 父组件重渲染时求值，不跟随模型变化；对于模型驱动的变化请使用监听器形式）——并将解析后的布尔值向下传递，因此被包装组件和包装 `<div>` 在状态上始终一致。布局 props（`fGrow`、`fAlignSelf`、`gRow`、`gRows`、`gCol`、`gCols`、`gJustifySelf`、`gAlignSelf`）由包装器消费而非被包装组件，解析后的 `data-hx-visible`、`data-hx-disabled`、`data-hx-readonly` 会连同它们一起写到布局包装 `<div data-hx-with-check-box="">` 上，因此可以从外部为包装器设置样式。包装器还带有 `data-hx-with-check=""`，但仅在声明了 `$check` 规则时。

### DynamicCheck

```ts
interface DynamicCheck<T extends object> {
  on?: string | string[];          // field path(s) to monitor; $supplyOn applies when omitted
  handle: MonitorCheckFunc<T>;     // validation function
  scopes?: string | string[];      // scopes of the manual dispatches that run this rule
}

type MonitorCheckFunc<T> = (
  event: ValueChangedEvent,        // the change event that triggered validation, or the manual one
  model: HxObject<T>,              // the reactive model
  context: HxContext               // component context
) => HxCheckResult;

type HxCheckResult =
  | undefined                      // pass — no error
  | string                         // error message (shown in red)
  | { level: 'warn' | 'error'; message: ReactNode };  // message with level
```

`$check` 接受单条规则。在一个 `handle` 内对同一字段运行多个检查并返回第一个失败；当检查依赖其他字段时，将它们全部列在 `on` 中。

- **`on`**：要监听的模型字段路径。省略时，HOC 使用 `$supplyOn`——即 `HxWithCheckWithSupplyOn` 的创建选项或 `HxWithCheck` 的 `$supplyOn` prop（通常是被包装组件的 `$field`）。两者都没有时，该规则不会在值变化时运行：会记录一条警告，且该规则仅在[手动派发](#manual-check)时运行。只有预构建组件（使用 `HxWithCheckWithSupplyOn(HxInput, HxWithCheckWithSingleFieldOptions)` 创建）会自动提供 `$field`。
- **`handle`**：在受监听字段变化时以及规则被手动派发时调用。返回 `undefined` 表示通过，返回 `string` 表示错误消息，或返回 `{ level, message }` 表示警告/错误级别消息（warn=黄色，error=红色）。
- **`scopes`**：将规则限制为指定这些作用域之一的手动派发；值变化会忽略它。见[手动检查](#manual-check)。

### 常见模式

```tsx
// Single-field validation (omitting `on` — only works when $supplyOn is provided)
<ValidatedInput
  $model={form}
  $field="email"
  $check={{
    handle: (event, model) => {
      if (!model.email) return 'Required';
      return undefined;
    },
  }}
/>

// Multi-field validation (explicit `on`)
<ValidatedInput
  $model={form}
  $field="confirmPassword"
  $check={{
    on: ['password', 'confirmPassword'],
    handle: (event, model) => {
      if (model.password !== model.confirmPassword) return 'Passwords do not match';
      return undefined;
    },
  }}
/>

// Several checks on one field: one handle returns the first failure
<ValidatedInput
  $model={form}
  $field="username"
  $check={{
    handle: (event, model) => {
      if (!model.username) return 'Username is required';
      if (model.username.length < 3) return 'At least 3 characters';
      return undefined;
    },
  }}
/>

// Warning-level message (yellow, non-blocking)
$check={{
  handle: (event, model) => {
    if (model.stock < 10) return { level: 'warn', message: 'Low stock' };
    return undefined;
  },
}}
```

### alwaysKeepMessageDOM

当为 `true` 时，消息 DOM 元素始终存在（无错误时文本为空）。这可以防止校验消息出现/消失时的布局偏移。

它仅在声明了 `$check` 规则时生效：没有非空 `handle` 时该标志无效，并且完全不会渲染消息 DOM。

```tsx
<ValidatedInput
  $model={form} $field="email"
  $check={{ handle: validateEmail }}
  alwaysKeepMessageDOM
/>
```

### 手动检查

每个被校验的组件都会向 provider 注册其规则，因此一次调用即可运行所有规则，例如在提交时。`useHxContext().checks.check(callback, options?)` 运行已注册的规则并更新它们的消息。回调接收一个对象并异步调用：当某条规则返回消息时，它在所有规则运行且消息渲染完毕后调用 `callback({ hasError: true, errors })`；当没有规则返回消息时，它在规则运行后调用 `callback({ hasError: false })`。`options` 接受 `scopes`（与 `$check.scopes` 相同的形式），以及 `autofocus` 和 `ignoreWarn`，它们的默认值来自 `configHxWithCheckContext`。

- 当至少有一条规则返回消息时 `hasError` 为 `true`。`warn` 级别也算。
- `errors` 按规则运行顺序列出结果，每个为 `{ error, context, el }`：`HxCheckResultWithLevel`、引发它的组件上下文，以及其消息的元素。
- `el` 仅用于辅助滚动到或聚焦消息。该元素渲染后它就是消息元素，当规则不渲染消息时它不存在。
- `scopes` 选择要运行的规则。带 `scopes` 的规则仅在派发指定了其中之一时运行。`scopes` 中包含 `HxAnyCheckScope` 或没有 `scopes` 的规则会在每次派发时运行。没有 `scopes` 或其数组中包含 `HxAnyCheckScope` 的派发会运行每一条规则。

每条规则都有 `invokeTimeout` 的调用预算（默认 100 ms，最小 100）。同步抛出异常或在预算内未回报的规则会使派发失败关闭：回调得到 `{ hasError: true, errors: [] }`。`errors` 故意为空而不是部分列表，因此请将 `hasError: true` 且无错误视为“某条规则无法求值”。

```tsx
const context = useHxContext();

// run every rule, save when none of them returned a message
const onSave = () => {
  context.checks.check(({ hasError }) => {
    if (!hasError) save();
  });
};

// run the rules of the "save" scope, and every rule that runs on every dispatch
context.checks.check(onChecked, { scopes: 'save' });
```

```tsx
// a rule that only the "save" dispatch runs
$check={{ scopes: ['save'], handle: (event, model) => model.agreed ? undefined : 'Confirm the terms' }}
```

该规则接收一个 change 事件，其 `pathToParent` 为 `HxManualCheckField`，因为没有值发生变化。

---

## HxCheckMessage

独立校验消息——当消息需要与输入框分开显示，或用于不绑定单个输入框的跨字段校验时很有用。

```tsx
<HxCheckMessage
  $model={form}
  $check={{
    on: ['password', 'confirmPassword'],
    handle: (event, model) => {
      if (model.password !== model.confirmPassword) return 'Passwords do not match';
      return undefined;
    },
  }}
  $checkProps={{}}
  $supplyOn={() => ['password', 'confirmPassword']}
/>
```

### Props

| 属性 | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$check` | `DynamicCheck` | — | 校验检查（单条规则） |
| `$checkProps` | `P` | — | 转发给 `$supplyOn` 的 props |
| `$supplyOn` | `(props: P) => string \| string[]` | — | 返回要监听的字段路径；用作未指定自身 `on` 的检查的 `on` |
| `alwaysKeepMessageDOM` | `boolean` | `false` | 始终渲染消息 DOM |

消息显示时，元素带有 `data-hx-checked="warn"` 或 `data-hx-checked="error"`。

---

## 预构建的校验组件

每个都通过 `HxWithCheckWithSupplyOn(BaseComponent, HxWithCheckWithSingleFieldOptions)` 创建（textarea 和 upload 变体是手写包装器）。它们接受所有基础组件 props 外加 `$check`、`alwaysKeepMessageDOM`、`$domCheckBox`、`$domCheckMsg`：

| 组件 | 基础组件 |
|-----------|------|
| `HxWithCheckInput` | `HxInput` |
| `HxWithCheckFormatInput` | `HxFormatInput` |
| `HxWithCheckTextarea` | `HxTextarea` |
| `HxWithCheckSelect` | `HxSelect` |
| `HxWithCheckCheckbox` | `HxCheckbox` |
| `HxWithCheckRadio` | `HxRadio` |
| `HxWithCheckMCheckbox` | `HxMCheckbox` |
| `HxWithCheckMRadio` | `HxMRadio` |
| `HxWithCheckMSelect` | `HxMSelect` |
| `HxWithCheckDateTimePicker` | `HxDateTimePicker` |
| `HxWithCheckTable` | `HxTable` |
| `HxWithCheckUpload` | `HxUpload` |

---

## 创建自定义校验组件

```tsx
import { HxWithCheck, HxWithCheckWithSupplyOn } from '@hxbl/components';

// Creation-time $supplyOn (takes precedence over the instance prop)
const ValidatedCustom = HxWithCheckWithSupplyOn(MyComponent, {
  $supplyOn: (props) => props.$field,  // monitors the component's own $field by default
});

// Per-instance $supplyOn through props
const ValidatedCustomPerInstance = HxWithCheck(MyComponent);
<ValidatedCustomPerInstance $supplyOn={(props) => props.$field} />
```

提供 `$supplyOn` 时——无论是 `HxWithCheckWithSupplyOn` 的创建选项还是 `HxWithCheck` 的实例 prop——任何省略 `on` 的 `DynamicCheck` 都会将其用作监听路径。如果两者都提供，创建选项优先。`HxWithCheckInput` 就是这样工作的——`on` 从 `$field` 推断。

## 全局配置

```ts
import { configHxWithCheck, configHxWithCheckContext } from '@hxbl/components';
configHxWithCheck({ alwaysKeepMessageDOM: false });
// defaults used by the manual dispatch
configHxWithCheckContext({ autoFocusFirst: true, ignoreWarn: false, invokeTimeout: 100 });
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxInput, HxWithCheckWithSupplyOn} from '@hxbl/components';

const ValidatedInput = HxWithCheckWithSupplyOn(HxInput, {
	$supplyOn: props => props.$field
});
const model = ERO.reactive({email: ''});

export default () => (
	<div style={{width: 240}}>
		<ValidatedInput
			$model={model}
			$field="email"
			placeholder="you@example.com"
			$check={{
				handle: (_event, m) => (m as {email?: string}).email ? void 0 : 'Email is required'
			}}
		/>
	</div>
);
```

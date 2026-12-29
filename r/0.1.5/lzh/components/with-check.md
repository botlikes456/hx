# 校验

## 基本用法

校验高阶组件及独立之消息组件。藉响应式字段监视所触发之自定义 `handle` 函数，以校验模型之数据。

---

## HxWithCheck（高阶组件）

以校验裹任一响应式组件。内藉 `ERO.on()` 订阅字段之变，所监视之字段变则呼 `handle` 函数，并以所裹组件下之误/警消息示其结果。

入口有二：

- `HxWithCheckWithSupplyOn(C, options)`：创建之时，以必填之 `options.$supplyOn` 供监视之路径。
- `HxWithCheck(C)`：每实例以 props 供 `$supplyOn`。

二者并供，则创建时之 `options.$supplyOn` 优先于实例之属性。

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

用 `HxWithCheck(C)`，则每实例传 `$supplyOn`：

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

### 属性

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$check` | `DynamicCheck` | — | 校验之检（单条规则），见下之 DynamicCheck |
| `$supplyOn` | `(props: P) => string \| string[]` | — | 返所监视之字段路径；用作未指明自身 `on` 之检的 `on`。由 `HxWithCheck` 受之；创建时之选项优先 |
| `alwaysKeepMessageDOM` | `boolean` | `false` | 恒渲消息之 DOM 元素，以防布局之移 |
| `$domCheckBox` | HTML attributes | — | 外裹 `<div>` 之附加属性 |
| `$domCheckMsg` | HTML attributes | — | 消息 `<span>` 之附加属性 |

所裹组件之每一属性亦见受，而转予之。高阶组件自解 `$visible`、`$disabled` 及 `$readonly`——布尔、函数、监视三式同于他组件（函数之式于挂载或父级重渲时求值，不随模型之变；模型驱动之变当用监视之式）——而传所解之布尔于下，故所裹组件与外裹 `<div>` 于状态恒合。布局诸属性（`fGrow`、`fAlignSelf`、`gRow`、`gRows`、`gCol`、`gCols`、`gJustifySelf`、`gAlignSelf`）为外裹者所取，而非所裹组件；所解之 `data-hx-visible`、`data-hx-disabled`、`data-hx-readonly` 亦与焉，写于布局外裹 `<div data-hx-with-check-box="">`，故外可样式之。外裹者亦携 `data-hx-with-check=""`，惟于声明 `$check` 规则时。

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

`$check` 受单条规则。同一字段之数检，可于一 `handle` 中行之，而返首败；若检有赖于他字段，则尽列于 `on`。

- **`on`**：所监视之模型字段路径。省略则高阶组件用 `$supplyOn`——即 `HxWithCheckWithSupplyOn` 之创建选项，或 `HxWithCheck` 之 `$supplyOn` 属性（通常为所裹组件之 `$field`）。二者皆无，则规则不于值变时行：录一警，惟于[手动发](#manual-check)时行。惟预建之组件（以 `HxWithCheckWithSupplyOn(HxInput, HxWithCheckWithSingleFieldOptions)` 造者）自供 `$field`。
- **`handle`**：所监视之字段变时，及规则手动发时，皆呼之。返 `undefined` 则过，返 `string` 则误消息，返 `{ level, message }` 则警/误之级消息（警为黄，误为赤）。
- **`scopes`**：限规则于指名此诸域之手动发；值变则不问。见[手动校验](#manual-check)。

### 常用之式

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

为 `true`，则消息之 DOM 元素恒存（无误时其文空）。此防校验消息现没时布局之移。

惟于声明 `$check` 规则时有效：无不为空之 `handle`，则此标无用，消息之 DOM 亦不渲。

```tsx
<ValidatedInput
  $model={form} $field="email"
  $check={{ handle: validateEmail }}
  alwaysKeepMessageDOM
/>
```

### 手动校验

每一受校验之组件皆以其规则注册于供者，故一呼可尽行，如于提交之际。`useHxContext().checks.check(callback, options?)` 行所注之规则而更其消息。回调受一对象，而异步见呼：有规则返消息，则诸规行毕、消息渲后，呼 `callback({ hasError: true, errors })`；无规则返消息，则诸规行毕，呼 `callback({ hasError: false })`。`options` 受 `scopes`（式同 `$check.scopes`），另加 `autofocus` 及 `ignoreWarn`，其默认出自 `configHxWithCheckContext`。

- 至少一规返消息，则 `hasError` 为 `true`。`warn` 之级亦计。
- `errors` 依诸规所行之序列其结果，各为 `{ error, context, el }`：即 `HxCheckResultWithLevel`、发之组件之上下文，及其消息之元素。
- `el` 惟助滚至或聚于消息。消息元素既渲，则为其元素；规则不渲消息，则无之。
- `scopes` 择所行之规则。有 `scopes` 之规，惟于指名其一之发而行。`scopes` 中有 `HxAnyCheckScope` 者，或无 `scopes` 者，每发皆行。无 `scopes` 之发，或其数组中有 `HxAnyCheckScope` 者，行诸规。

每规有调用之限 `invokeTimeout`（默认 100 毫秒，至少 100）。规则同步而抛，或于限内不报，则其发闭而败：回调得 `{ hasError: true, errors: [] }`。`errors` 故为空，而非残列，故以 `hasError: true` 而无误者，解为「一规不能评」。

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

该规所受之变更事件，其 `pathToParent` 为 `HxManualCheckField`，以无值之变也。

---

## HxCheckMessage

独立之校验消息——消息宜别于输入而现，或跨字段之校验不系于单一输入时，用之。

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

### 属性

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$check` | `DynamicCheck` | — | 校验之检（单条规则） |
| `$checkProps` | `P` | — | 转予 `$supplyOn` 之属性 |
| `$supplyOn` | `(props: P) => string \| string[]` | — | 返所监视之字段路径；为未自定 `on` 之检作 `on` |
| `alwaysKeepMessageDOM` | `boolean` | `false` | 恒渲消息之 DOM |

消息见示之际，其元素携 `data-hx-checked="warn"` 或 `data-hx-checked="error"`。

---

## 预建之受校验组件

各以 `HxWithCheckWithSupplyOn(BaseComponent, HxWithCheckWithSingleFieldOptions)` 造之（多行文及上传之变体乃手书之裹）。皆受基组件之全部属性，另加 `$check`、`alwaysKeepMessageDOM`、`$domCheckBox`、`$domCheckMsg`：

| 组件 | 基组件 |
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

## 造自定义受校验组件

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

既供 `$supplyOn`——或为 `HxWithCheckWithSupplyOn` 之创建选项，或为 `HxWithCheck` 之实例属性——则凡略 `on` 之 `DynamicCheck`，皆以此为监视之路径。二者并供，则创建选项胜。`HxWithCheckInput` 即如此——`on` 自 `$field` 推之。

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

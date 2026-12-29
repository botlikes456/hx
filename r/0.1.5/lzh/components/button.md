# 按钮

## 基本用法

渲染为 `<button type="button">`。乃表单与对话框中之主动作触发器也。

```tsx
// Basic click handler
<HxButton text="Submit" onClick={() => submit()} />

// Variants
<HxButton text="Delete" color="danger" variant="outline" onClick={remove} />
<HxButton text="Cancel" variant="ghost" onClick={close} />
<HxButton text="Learn More" variant="link" />

// i18n: static text only resolves with the ~ prefix
<HxButton text="~Common.Save" />

// Model value translated (valueUseI18N only applies when the text comes from $field)
<HxButton $model={form} $field="label" valueUseI18N />

// Reactive disabled
<HxButton text="Save"
          $disabled={{on: 'dirty', handle: (_ev, m) => !m.dirty, default: (m) => !m.dirty}} />

// Model-bound text
<HxButton $model={form} $field="submitLabel" onClick={submit} />
```

## 属性

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | 按钮题字之内容 |
| `color` | `HxColor` | `'primary'` | 配色 |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | 外观风格 |
| `uppercase` | `boolean` | `true` | CSS `text-transform: uppercase`。若文字取自 `$field`，则强制关闭，除非设 `valueUseI18N` |
| `valueUseI18N` | `boolean` | `false` | 设 `$field` 时，对模型字段之值施以 i18n 译制。用 `text` 时无效 |
| `$model` | `HxObject<T>` | — | 响应式模型，用于值及禁用之系属 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 设之，则按钮文字自此模型字段读取，而 `text` 见弃；`uppercase` 强制关闭，除非设 `valueUseI18N` |
| `$visible` | `VisiblePropValue<T>` | `true` | 三式同于 `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | 布尔值、挂载或父级重渲染时求值之函数，或 `{on, handle}` 监视器，以应模型驱动之状态 |
| `$change` | `ChangePropValue<T>` | — | 所监视之路径变更时，以 `(event, model, context)` 调用之监听器 |

## 原生 DOM 事件

`onClick` 乃按钮之主事件。其余标准 `<button>` 事件皆转发，然罕有所需：

`onClick` 为重复事件（AEMT）之制所护：处理器尚行时，同钮再 `click` 则弃之。同步处理器归即释护；返 Promise 之处理器则守至其定。护之则见 [Utilities](/components/utilities#repeated-event-guard)。

**常用者**：`onClick`。

**可用而通常不必**（组件自内理之）：值及禁用，经由 `$model`/`$disabled`。

**需要时可用**：`onFocus`、`onBlur`、`onKeyDown`、`onKeyUp`、`onMouseEnter`、`onMouseLeave`、`onMouseDown`、`onMouseUp`、`onMouseMove`、`onMouseOver`、`onMouseOut`、`onTouchStart`、`onTouchEnd`、`onTouchMove`、`onPointerDown`、`onPointerUp`、`onPointerEnter`、`onPointerLeave`。

**所禁之原生属性**：`disabled`（用 `$disabled`）、`type`（固为 `"button"`）、`value`、`color`、`children`、`defaultValue`、`defaultChecked`、`radioGroup`、`prefix`。

其余标准 `<button>` 属性（含 `autoFocus`、`form`、`name`）皆转发。

## 全局配置

```ts
import { configHxButton } from '@hxbl/components';
configHxButton({ color: 'primary', variant: 'solid', uppercase: true });
```

## 响应式状态

## 所有风格

凡 `color` × `variant` 之组合皆备。按钮默认大写（`uppercase` 属性）；`link` 不取填充，行如行内文字。

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex} from '@hxbl/components';

const model = ERO.reactive({locked: true});

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton $model={model} text="Save" $disabled={{on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: (m) => Boolean((m as {locked?: boolean}).locked)}}/>
		<HxButton text="Force save" variant="outline"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxButton text="Primary"/>
		<HxButton text="Danger" color="danger" variant="outline"/>
		<HxButton text="Ghost" variant="ghost"/>
		<HxButton text="Link" variant="link"/>
		<HxButton text="Disabled" $disabled/>
	</div>
);
```


#### Demo: styles

```tsx
import {Fragment} from 'react';
import {HxButton, HxLabel} from '@hxbl/components';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;
const variants = ['solid', 'outline', 'ghost', 'link'] as const;

export default () => (
	<div style={{display: 'grid', gridTemplateColumns: '80px repeat(4, auto)', gap: 8, alignItems: 'center'}}>
		<span/>
		{variants.map(variant => <HxLabel key={variant} text={variant}/>)}
		{colors.map(color => { return <Fragment key={color}>
			<HxLabel text={color}/>
			{variants.map(variant => (
				<HxButton key={variant} text={color} color={color} variant={variant}/>
			))}
		</Fragment>; })}
	</div>
);
```

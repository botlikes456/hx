# 按钮

## 基本用法

渲染 `<button type="button">`。表单和对话框中的主要操作触发器。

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

## Props

| 属性 | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | 按钮标签内容 |
| `color` | `HxColor` | `'primary'` | 配色方案 |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | 视觉样式 |
| `uppercase` | `boolean` | `true` | CSS `text-transform: uppercase`。当文本来自 `$field` 时强制关闭，除非设置了 `valueUseI18N` |
| `valueUseI18N` | `boolean` | `false` | 当设置了 `$field` 时，对模型字段值应用 i18n 翻译。使用 `text` 时无效 |
| `$model` | `HxObject<T>` | — | 用于值与禁用状态绑定的响应式模型 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 设置后，按钮文本从该模型字段读取，`text` 被忽略；除非设置 `valueUseI18N`，否则 `uppercase` 强制关闭 |
| `$visible` | `VisiblePropValue<T>` | `true` | 与 `$disabled` 相同的三种形式 |
| `$disabled` | `DisabledPropValue<T>` | — | 布尔值、在挂载 / 父组件重渲染时求值的函数，或用于模型驱动状态的 `{on, handle}` 监听器 |
| `$change` | `ChangePropValue<T>` | — | 被监听路径变化时以 `(event, model, context)` 调用的监听器 |

## 原生 DOM 事件

`onClick` 是 Button 的主要事件。其他所有标准 `<button>` 事件会被转发，但很少需要：

`onClick` 受重复事件（AEMT）机制保护：处理器仍在执行时，同一按钮上的第二次 `click` 会被忽略。同步处理器在返回时释放保护；返回 Promise 的处理器会保持保护直到该 Promise 落定。保护规则见 [Utilities](/components/utilities#repeated-event-guard)。

**常用**：`onClick`。

**可用但通常不需要**（组件内部会处理）：通过 `$model`/`$disabled` 处理值与禁用状态。

**需要时可用**：`onFocus`、`onBlur`、`onKeyDown`、`onKeyUp`、`onMouseEnter`、`onMouseLeave`、`onMouseDown`、`onMouseUp`、`onMouseMove`、`onMouseOver`、`onMouseOut`、`onTouchStart`、`onTouchEnd`、`onTouchMove`、`onPointerDown`、`onPointerUp`、`onPointerEnter`、`onPointerLeave`。

**排除的原生属性**：`disabled`（请使用 `$disabled`）、`type`（硬编码为 `"button"`）、`value`、`color`、`children`、`defaultValue`、`defaultChecked`、`radioGroup`、`prefix`。

其他所有标准 `<button>` 属性（包括 `autoFocus`、`form`、`name`）都会被转发。

## 全局配置

```ts
import { configHxButton } from '@hxbl/components';
configHxButton({ color: 'primary', variant: 'solid', uppercase: true });
```

## 响应式状态

## 全部样式

每一种 `color` × `variant` 组合。按钮默认大写（`uppercase` 属性）；`link` 会忽略填充并表现得像内联文本。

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

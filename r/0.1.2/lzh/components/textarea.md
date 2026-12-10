# 多行文

## 基本用法

多行文本输入。渲染为 `<textarea>`。

`HxWithCheckTextarea` 益以校验（见 [WithCheck](/components/with-check)）。

```tsx
// Fixed rows
<HxTextarea $model={form} $field="desc" rows={8} placeholder="Enter description" />

// Auto-growing height, capped at 10 rows
<HxTextarea $model={form} $field="notes" autoRows={10} />

// With character counter
<HxTextarea $model={form} $field="bio" charLimit={500} />

// Resizable (dir-x is horizontal, dir-y is vertical)
<HxTextarea $model={form} $field="content" resize="dir-y" />

// Deferred update
<HxTextarea $model={form} $field="summary" emitChangeOnBlur />
```

## 属性

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径 |
| `selectAll` | `boolean` | `true` | 聚焦时尽选其文 |
| `autoRows` | `boolean \| number` | — | 随内容自长。`true` 则长而无羁；为数则限高至若干行，且惟大于 `rows` 时有效（否则自长关闭）。`true` 之式，CSS `max-height` 仍行 |
| `rows` | `number` | `5` | 初显之行数。不逐实例限之；全局默认至少限为 `1` |
| `resize` | `'none' \| 'dir-x' \| 'dir-y' \| 'both'` | `'none'` | 用户缩放之态；`dir-x` 为横向，`dir-y` 为纵向 |
| `placeholder` | `ReactNode` | — | 盒内所渲之叠层占位，非原生 `placeholder` 属性。禁用及只读而值为空时，亦示之 |
| `charLimit` | `number` | — | 于多行文旁示 `<count> / <limit>` 之数。惟示而已，输入不截。禁用或只读时隐 |
| `$domBox` | HTML attributes | — | 外裹 `<div>` 之附加属性 |
| `emitChangeOnBlur` | `boolean` | `false` | 每变皆默写于模型；变更事件于失焦或回车时发 |
| `emitChangeDelay` | `number` | `150` | `emitChangeOnBlur` 为 `false` 时，发变更事件前之延时。负值归零 |

`name` 省略时默认取模型路径。

## 原生 DOM 事件

**常用者**：`onFocus`、`onBlur`、`onKeyDown`（如 Ctrl+Enter 提交）。

**可用而通常不必**：`onChange`、`onInput`——值之变更由 `$model`/`$field` 之响应式系属自理。

**需要时可用**：`onBeforeInput`、`onKeyUp`、`onKeyPress`、`onClick`、`onMouseDown`、`onMouseUp`、`onMouseEnter`、`onMouseLeave`、`onCompositionStart`、`onCompositionEnd`、`onCompositionUpdate`（输入法事件内理）、`onTouchStart`、`onTouchEnd`、`onPointerDown`、`onPointerUp`。

**所禁之原生属性**：`disabled`（用 `$disabled`）、`value`、`placeholder`（用组件之 `placeholder` 属性）、`readOnly`（用 `$readonly`）、`rows`（用组件之 `rows` 属性）、`cols`、`wrap`、`children`、`minLength`、`maxLength`、`required`、`color`。

其余标准 `<textarea>` 属性（含 `autoFocus`、`spellCheck`）皆转发。

## 全局配置

```ts
import { configHxTextarea } from '@hxbl/components';
configHxTextarea({ rows: 5, resize: 'none', selectAll: true });
```

## 自长

## 附校验

校验随变而运。删其文至十字符以下。

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({notes: ''});

export default () => (
	<div style={{width: 300}}>
		<HxTextarea $model={model} $field="notes" autoRows={10} charLimit={500} placeholder="Type more…"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTextarea} from '@hxbl/components';

const model = ERO.reactive({desc: '', bio: ''});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 300}}>
		<HxTextarea $model={model} $field="desc" rows={4} placeholder="Enter description"/>
		<HxTextarea $model={model} $field="bio" charLimit={200} autoRows={6}/>
	</div>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckTextarea} from '@hxbl/components';

const model = ERO.reactive({bio: 'Hello there'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckTextarea
			$model={model}
			$field="bio"
			rows={3} placeholder="Tell us about yourself"
			$check={{handle: (_event, m) => ((m as {bio?: string}).bio?.length ?? 0) >= 10 ? void 0 : 'Write at least 10 characters'}}
		/>
	</div>
);
```

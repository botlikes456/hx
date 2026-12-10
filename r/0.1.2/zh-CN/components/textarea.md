# Textarea

## 基本用法

多行文本输入框。渲染 `<textarea>`。

`HxWithCheckTextarea` 增加校验（见 [WithCheck](/components/with-check)）。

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

## Props

| 属性 | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型 |
| `$field` | `ModelPath<T> \| HxDataPath` | — | 模型字段路径 |
| `selectAll` | `boolean` | `true` | 聚焦时选中全部文本 |
| `autoRows` | `boolean \| number` | — | 自动增长以适配内容。`true` 表示无上限增长；数字表示将高度限制为该行数，且仅当大于 `rows` 时生效（否则自动增长关闭）。`true` 模式下仍会应用 CSS `max-height` |
| `rows` | `number` | `5` | 初始可见行数。不会按实例钳制；全局默认值钳制为至少 `1` |
| `resize` | `'none' \| 'dir-x' \| 'dir-y' \| 'both'` | `'none'` | 用户调整大小的行为；`dir-x` 为水平，`dir-y` 为垂直 |
| `placeholder` | `ReactNode` | — | 渲染在框内的浮层占位文本，而非原生 `placeholder` 属性。在禁用和只读状态且值为空时也会显示 |
| `charLimit` | `number` | — | 在文本域旁显示 `<count> / <limit>` 计数器。仅用于显示，输入不会被截断。禁用或只读时隐藏 |
| `$domBox` | HTML 属性 | — | 包装 `<div>` 上的额外属性 |
| `emitChangeOnBlur` | `boolean` | `false` | 每次变化时静默写入模型；change 事件在失焦或回车时触发 |
| `emitChangeDelay` | `number` | `150` | 当 `emitChangeOnBlur` 为 `false` 时，触发 change 事件前的延迟。负值会被钳制为 0 |

省略时 `name` 默认为模型路径。

## 原生 DOM 事件

**常用**：`onFocus`、`onBlur`、`onKeyDown`（例如 Ctrl+Enter 提交）。

**可用但通常不需要**：`onChange`、`onInput`——值变化由 `$model`/`$field` 响应式绑定处理。

**需要时可用**：`onBeforeInput`、`onKeyUp`、`onKeyPress`、`onClick`、`onMouseDown`、`onMouseUp`、`onMouseEnter`、`onMouseLeave`、`onCompositionStart`、`onCompositionEnd`、`onCompositionUpdate`（IME 事件在内部处理）、`onTouchStart`、`onTouchEnd`、`onPointerDown`、`onPointerUp`。

**排除的原生属性**：`disabled`（请使用 `$disabled`）、`value`、`placeholder`（请使用组件的 `placeholder` 属性）、`readOnly`（请使用 `$readonly`）、`rows`（请使用组件的 `rows` 属性）、`cols`、`wrap`、`children`、`minLength`、`maxLength`、`required`、`color`。

其他所有标准 `<textarea>` 属性（包括 `autoFocus`、`spellCheck`）都会被转发。

## 全局配置

```ts
import { configHxTextarea } from '@hxbl/components';
configHxTextarea({ rows: 5, resize: 'none', selectAll: true });
```

## 自动增长

## 配合校验

校验在变化时运行。删除足够多的文本使其少于 10 个字符。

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

# Actions

## 基本用法

下拉操作菜单——将触发按钮与包含操作项的弹出层组合在一起。

`tailing` 只接受 `HxButton` 元素，可以是扁平的或嵌套在数组中。扁平数组是一个分组；嵌套数组是以分隔线分隔的多个分组。任何其他元素都会被记录并丢弃。`leading` 额外接受一个 `HxLabel`（渲染为触发器标签）或一组按钮（由 `HxButton` 组成的数组，而不是 fragment），此时会追加一个 "More"（省略号）图标按钮以打开弹出层。

```tsx
<HxActions
  $model={form}
  leading={<HxButton text="Actions" />}
  tailing={[
    <HxButton text="Edit" onClick={edit} />,
    <HxButton text="Duplicate" onClick={dup} />,
    [
      <HxButton text="Delete" color="danger" onClick={del} />
    ]
  ]}
  color="primary"
  variant="outline"
/>
```

弹出层中的按钮会被强制设为 `variant="ghost"`；仅当项未设置 `color` 时才会注入 `color`。点击某项会自动关闭弹出层。

## Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 可选的响应式模型 |
| `$visible` | `VisiblePropValue<T>` | `true` | 与 `$disabled` 相同的三种形式 |
| `$disabled` | `DisabledPropValue<T>` | — | 禁用触发器并将其从 tab 顺序中移除 |
| `$change` | `ChangePropValue<T>` | — | 受监视路径变化时以 `(event, model, context)` 调用的监听器 |
| `color` | `HxColor` | `'primary'` | 触发按钮颜色 |
| `variant` | `Exclude<HxButtonVariant, 'link'>` | `'solid'` | 触发按钮变体 |
| `leading` | `HxActionsLeading` | — | 触发器内容（点击切换弹出层）；省略时默认为 "More"（省略号）按钮 |
| `tailing` | `HxActionsTailing` | **必填** | 弹出层下拉内容 |
| `zIndex` | `number` | `2000` | 弹出层 z-index；`configHxActions({zIndex})` 覆盖共享的弹出层默认值 |
| `gapToEdge` | `number` | `5` | 弹出层与视口边缘（px）的最小间距，而非触发器；共享弹出层默认值，`configHxActions({gapToEdge})` 覆盖 |
| `popupPosition` | `'top' \| 'bottom'` | — | 强制弹出层位于触发器下方 / 上方，而非自动检测 |
| `popupAlignTo` | `'left' \| 'right'` | — | 强制与触发器水平对齐；逻辑方向，因此在 RTL 下会镜像 |

外加 `HxFlex` 容器 props（padding / margin / border、`alignItems`、`alignContent`、`justifyContent`、`gapY` 以及 flex / grid 单元格 props；触发器上的 `direction` 和 `wrap` 固定为 `dir-x` / no-wrap）。

## 子组件

内部的 `HxActionsLeadingContent` / `HxActionsTailingContent` **不会**从包 barrel 导出。它们的职责：leading 处理显示/隐藏、外部点击检测和键盘事件；tailing 渲染弹出层并通过 `data-hx-hover` 管理悬停。

键盘导航会循环并跳过禁用项。弹出层至少与触发器一样宽（`sameWidthAtMinimum`）。

## 键盘导航

- **Escape**——关闭弹出层
- **Enter / Space**——弹出层打开时，选择当前悬停的项
- **Arrow Up / Down**——弹出层关闭时，打开它；打开时，将悬停移动到上一个 / 下一个项

## 原生 DOM 事件

触发按钮和弹出层内容上的所有事件都会被转发。实践中，交互通过 `leading`/`tailing` 内容自身的事件（菜单项上的 `onClick`）进行，键盘导航由内部处理。

## 全局配置

```ts
import { configHxActions } from '@hxbl/components';
configHxActions({ color: 'primary', variant: 'solid' });
```

## 分组操作

`leading` 接受一组按钮；会追加一个 More（省略号）触发器以打开弹出层。

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={[
			<HxButton text="Save"/>,
			<HxButton text="Cancel" variant="outline"/>
		]}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Archive"/>],
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxActions, HxButton} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxActions
		$model={model}
		leading={<HxButton text="Actions"/>}
		tailing={[
			<HxButton text="Edit"/>,
			<HxButton text="Duplicate"/>,
			[<HxButton text="Delete" color="danger"/>]
		]}
		color="primary"
		variant="outline"
	/>
);
```

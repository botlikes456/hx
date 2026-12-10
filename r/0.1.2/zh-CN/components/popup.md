# Popup

## 基本用法

锚定于触发器元素的弹出层浮层。公开入口是 `HxPopupProvider`：它通过 `trigger` prop 接收触发器，并将弹出层主体作为 `children`。`HxPopup` 本身不会从包 barrel 导出，因此不要直接渲染它。

自动检测视口边界——优先下方，回退到上方。传入 `position` / `alignTo` 可强制放置位置。在 RTL 下内联对齐会镜像。

```tsx
// The provider renders the trigger but does not wire it: the trigger opens the popup
// through usePopupVisibleRef (outside-click / scroll handling included).
const MenuTrigger = () => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
  return (
    <div ref={triggerRef} style={{display: 'inline-flex'}}>
      <HxButton text="Open Menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})} />
    </div>
  );
};

<HxPopupProvider
  zIndex={2000}
  gapToEdge={5}
  sameWidthAtMinimum
  trigger={<MenuTrigger />}
>
  <HxFlex direction="dir-y">
    <HxButton text="Edit" variant="ghost" onClick={edit} />
    <HxButton text="Delete" variant="ghost" color="danger" onClick={del} />
  </HxFlex>
</HxPopupProvider>

// Match trigger width (sameWidthAtMinimum is required on the provider)
<HxPopupProvider sameWidthAtMinimum trigger={<HxInput $model={form} $field="search" />}>
  {/* Popup width >= input width */}
</HxPopupProvider>
```

## Props (HxPopupProvider)

| Prop | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `trigger` | `ReactNode` | — | **必填。** 触发器元素 |
| `children` | `ReactNode` | — | **必填。** 弹出层内容 |
| `sameWidthAtMinimum` | `boolean` | — | **必填。** 弹出层最小宽度跟随触发器宽度；当为 `false` 时，`minWidth` 渲染选项被忽略 |
| `zIndex` | `number` | `2000` | CSS z-index，钳制为至少 `20` |
| `gapToEdge` | `number` | `5` | 弹出层与**视口**边缘的最小间距（px），钳制为至少 `2` |
| `steady` | `ReactNode` | — | 稳定状态的 children，即使弹出层关闭也保持存在（例如数据加载器） |

数据属性（`data-hx-popup` / `data-hx-popup-state` 除外）会透传到弹出层根。

## 渲染选项（HxPopupRenderOptions）

传给 `show()` / `relayout()`。继承 `HxRectRange`。

| 选项 | 类型 | 默认值 | 描述 |
|--------|------|---------|-------------|
| `position` | `'top' \| 'bottom'` | 自动 | 强制弹出层位于触发器上方 / 下方 |
| `alignTo` | `'left' \| 'right'` | 自动 | 强制相对于触发器水平对齐。逻辑方向：`left` 表示内联起始，因此在 RTL 下会镜像 |
| `minWidth` / `maxWidth` / `minHeight` / `maxHeight` | `number` | — | 尺寸约束。仅当 provider 的 `sameWidthAtMinimum` 为 `true` 时 `minWidth` 才适用 |

## 延迟 Portal 渲染

弹出层 portal 仅在弹出层显示时才渲染到 DOM。隐藏时不存在 portal DOM 节点。对于无论可见性如何都必须保持挂载的组件（例如 `HxSelectOptionsHolder`），请使用 `steady`。

## 生命周期状态机

```
hidden → prepare → prepared → active → hide → hidden
```

`hide → hidden` 步骤由关闭过渡驱动。基于时间的回退始终会完成该步骤，因此过渡从未触发的弹出层永远不会卡在 `hide`。

## Hook

`useHxPopup()`——可在弹出层内容内访问：

```ts
const {hide, show, relayout, isVisible, checkFocusElement, on, off, emit} = useHxPopup();
```

`hide()` 关闭弹出层；`relayout(triggerEl, options)` 重新计算其位置；`show(triggerEl, options)` 需要触发器元素。`isVisible(callback)` 根据 portal 的生命周期状态同步回答。

## 触发器行为位于 `usePopupVisibleRef` 中

弹出层**本身不会**安装外部点击/焦点检测或祖先滚动/调整大小的重新布局。自定义触发器必须使用 `usePopupVisibleRef` 来实现这些；否则弹出层会保持打开。

嵌套弹出层被视为内部：渲染在此弹出层内容中的 `HxPopupProvider` 会将其弹出层元素注册到最近的祖先，因此点击内容中 `HxSelect`（或任何其他带弹出层的控件）的选项不会关闭外层弹出层。同级弹出层保持独立，并且仍然会彼此关闭。

```ts
const {context, visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
visibleRef.current.show(disabled, {position: 'bottom'});
visibleRef.current.hide();
```

参见 [Hooks](/components/hooks#usepopupvisibleref)。

## 原生 DOM 事件

`HxPopup` 只接受数据属性 props（加上上面列出的尺寸 props），不接受标准 DOM 事件处理器。请将处理器附加到触发器或弹出层内容内的元素上。

## 全局配置

| 设置 | 类型 | 默认值 | 描述 |
|---------|------|---------|-------------|
| `zIndex` | `number` | `2000` | 弹出层的基础 z-index，最小 `20` |
| `gapToEdge` | `number` | `5` | 弹出层与视口边缘的最小间距（px），最小 `2` |
| `showAnimationTime` | `number` | `200` | 显示时的回退等待时间（ms）。仅当未声明过渡或动画时使用 |
| `closeAnimationTime` | `number` | `50` | 关闭时的回退等待时间（ms） |

```ts
import { configHxWithPopup } from '@hxbl/components';
configHxWithPopup({zIndex: 2000, gapToEdge: 5, showAnimationTime: 200, closeAnimationTime: 50});
```

## 自定义触发器

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const ActionTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Select action" color="primary" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<ActionTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Open" variant="ghost"/>
			<HxButton text="Rename" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {HxButton, HxFlex, HxPopupProvider, usePopupVisibleRef} from '@hxbl/components';

const MenuTrigger = () => {
	const triggerRef = useRef<HTMLDivElement>(null);
	const {visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
	return (
		<div ref={triggerRef} style={{display: 'inline-flex'}}>
			<HxButton text="Open menu" onClick={() => visibleRef.current.show(false, {position: 'bottom'})}/>
		</div>
	);
};

export default () => (
	<HxPopupProvider sameWidthAtMinimum trigger={<MenuTrigger/>}>
		<HxFlex direction="dir-y" gapY="xs">
			<HxButton text="Edit" variant="ghost"/>
			<HxButton text="Delete" variant="ghost" color="danger"/>
		</HxFlex>
	</HxPopupProvider>
);
```

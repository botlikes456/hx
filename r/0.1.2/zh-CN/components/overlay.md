# Overlay

## 基本用法

基础浮层组件——基于 portal 的模态框 / 抽屉 / toast 系统。内容通过 portal 根渲染到 `document.body`。通常通过更高层级的组件（`HxAlert`、`HxToast`、`HxDialog`、`HxDrawer`）使用。

浮层需要在组件树中有 `HxOverlayProvider`；`HxRoot` 已内置它。每个浮层都是一个**模板**：`id` 为必填，在调用 `useHxOverlay().show(id, $model)` 之前组件不会渲染任何内容，且同一个 id 可以重复显示以产生同时存在的实例。定位与滑入动画使用逻辑属性，因此在 RTL 方向下抽屉与 toast 会镜像到相反边缘。

```tsx
const overlay = useHxOverlay();

// Register the template
<HxDialog id="profile-dialog" width="md" hideOnClickBackdrop hideOnEscape>
  <h2>Dialog Title</h2>
  <p>Content here</p>
</HxDialog>

// Open it
overlay.show('profile-dialog', form);

// Thin wrappers
<HxDrawer id="side-drawer" position="right" width="xs">...</HxDrawer>
<HxToast id="saved-toast" message="Saved" />
```

## Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `id` | `string` | — | **必填。** `show()` 使用的模板 id |
| `role` | `HxOverlayRole` | — | 浮层类型（见下文） |
| `width` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | 内容宽度 |
| `maxHeight` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | 内容最大高度 |
| `zIndex` | `number` | `1000` | CSS z-index。默认值（以及通过 `configHxOverlay` 设置的值）会被限制为至少 `10`；逐个实例的 `zIndex` prop 会按原样使用 |
| `hideOnClickBackdrop` | `boolean` | config (`false`) | 点击背景时关闭浮层 |
| `hideOnEscape` | `boolean` | config (`false`) | 按下 Escape 键时关闭浮层 |
| `autoGrabFocus` | `boolean` | `true` | 打开时聚焦 `[data-hx-first-element]`（或第一个可聚焦元素）；若没有可聚焦元素则回退到内容容器 |
| `tabTrap` | `boolean` | `true` | 将 `Tab` / `Shift+Tab` 循环限制在浮层内部 |

## 编程式显示与隐藏

```tsx
const overlay = useHxOverlay();
overlay.show('confirm', model, handle => {
  // Called once after the instance is mounted; capture the handle here
});
```

- show 回调**只执行一次**，在实例挂载且其 portal 已存在于 DOM 之后、但在打开动画完成之前执行。
- 浮层出现在屏幕上之后，`hide(handle, callback)` 才会被接受。回调接收 `accepted: boolean`——仅当该隐藏操作真正开始退出时为 `true`；在挂载帧期间发起的隐藏（例如从 show 回调内部发起）会被拒绝并打印控制台警告，`accepted` 为 `false`。请**在**调用 `show()` **之前**校验数据，而不是打开后立即关闭。
- 在浮层内容内部，`useHxOverlayInstance().hide(callback)` 遵循相同规则；从任意 hx 上下文也可通过 `findClosestHxOverlayInstance(useHxContext())?.hide(callback)` 访问。不需要结果时传入 `AnyUtils.noop`（由包导出）。

## 焦点与键盘

打开的浮层接管键盘：

- 内容容器与背景可通过编程聚焦（`tabindex="-1"`），因此点击空白区域会让焦点保持在浮层内部。
- 无论焦点位于内容、背景还是内部任意控件上，`Escape` 都会关闭浮层（当 `hideOnEscape` 开启时）。
- **portal 根**实现 `Tab` / `Shift+Tab` 捕获（而非内容容器）。从背景出发时，向前会从 `[data-hx-first-element]`（或第一个可聚焦元素）进入，向后则从最后一个可聚焦元素进入。
- 关闭时，焦点会返回到浮层打开时处于焦点的元素，前提是它仍在文档中。`HxToast` 不执行此类恢复。
- `HxToast` 两者均不启用（`autoGrabFocus={false} tabTrap={false}`）。

## Role 取值

| Role | 行为 |
|------|----------|
| `'alert'` | 带背景的居中模态框 |
| `'dialog'` | 带背景的居中模态框 |
| `'drawer-left'` | 从左侧滑入 |
| `'drawer-right'` | 从右侧滑入 |
| `'drawer-top'` | 从顶部滑入 |
| `'drawer-bottom'` | 从底部滑入 |
| `'toast-tl'` | 固定于左上角 |
| `'toast-tr'` | 固定于右上角 |
| `'toast-bl'` | 固定于左下角 |
| `'toast-br'` | 固定于右下角 |

## 包装组件

| 组件 | 写入的 Role | 额外 prop |
|-----------|--------------|------------|
| `HxDialog` | `role="dialog"` | — |
| `HxDrawer` | 由 `position` 映射 | `position: 'top' \| 'right' \| 'bottom' \| 'left'`（默认 `'right'`，或来自配置的 `drawerPosition`） |

`HxDialog` / `HxDrawer` 的 props 省略了 `role`。

## 子组件

| 组件 | Role |
|-----------|------|
| `HxOverlayBackdrop` | 带过渡动画的背景；负责 body 滚动锁定（toast 角色会跳过） |
| `HxOverlayContent` | 内容容器；执行自动聚焦与焦点恢复 |
| `HxOverlayPortal` | 将一个浮层实例渲染到 `document.body` |
| `HxOverlayPortalRoot` | 每个实例的 portal 目标；同时负责 Tab 捕获 |
| `HxOverlayInternalContextProvider` | 实例级上下文：`hide`、`hideComplete`、`onHide` / `offHide` |

可观察的生命周期状态会写入背景上的 `data-hx-overlay-state`：`hidden → prepare → active → hide`。没有 `HxOverlayInternalProvider` 导出，也没有 `entering → entered → exiting → exited` 状态机。

## 原生 DOM 事件

背景与内容组件仅接受 data 属性 props，不接受标准事件处理器。浮层行为通过 props 控制；`HxToast` 还额外接受 `onDismissed`。

## 全局配置

```ts
import { configHxOverlay } from '@hxbl/components';
configHxOverlay({
  zIndex: 1000,               // min 10
  hideOnClickBackdrop: false,
  hideOnEscape: false,
  toastDismissDelay: 5000,    // min 2000
  toastPosition: 'top-right',
  drawerPosition: 'right'
});
```

## 自定义内容

#### Demo: advanced

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxFlex, HxInput, HxLabel, HxPanel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({name: ''});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	const close = () => handle.current && overlay.hide(handle.current, () => void 0);
	return <>
		<HxButton text="Open form dialog" onClick={() => {
			overlay.show('demo-dialog-form', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog-form" width="sm">
			<HxPanel title="Rename" bodyGapY="sm">
				<HxLabel text="New name" gCols={12}/>
				<HxInput $model={model} $field="name" gCols={12}/>
				<HxFlex justifyContent="end" gapX="sm" gCols={12}>
					<HxButton text="Cancel" variant="outline" onClick={close}/>
					<HxButton text="Save" onClick={close}/>
				</HxFlex>
			</HxPanel>
		</HxDialog>
	</>;
};
```


#### Demo: basic

```tsx
import {useRef} from 'react';
import {ERO} from '@hxbl/data';
import {HxButton, HxDialog, HxLabel, useHxOverlay} from '@hxbl/components';

const model = ERO.reactive({});

export default () => {
	const overlay = useHxOverlay();
	const handle = useRef<Parameters<ReturnType<typeof useHxOverlay>['hide']>[0] | null>(null);
	return <>
		<HxButton text="Open dialog" onClick={() => {
			overlay.show('demo-dialog', model, instance => {
				handle.current = instance;
			});
		}}/>
		<HxDialog id="demo-dialog" width="sm" hideOnClickBackdrop hideOnEscape>
			<div style={{display: 'flex', flexDirection: 'column', gap: 12, padding: 20}}>
				<HxLabel text="Dialog content"/>
				<HxButton text="Close" onClick={() => {
					handle.current && overlay.hide(handle.current, () => void 0);
				}}/>
			</div>
		</HxDialog>
	</>;
};
```

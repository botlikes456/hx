# 浮幕

## 初用

浮幕之基本组件——基于 portal 之模态/抽屉/轻提示之系。内容由 portal 之根渲染入 `document.body`。通常经更高层之组件（`HxAlert`、`HxToast`、`HxDialog`、`HxDrawer`）而用。

浮幕需 `HxOverlayProvider` 在树中；`HxRoot` 已含之。每浮幕皆为**模板**：`id` 必填，未呼 `useHxOverlay().show(id, $model)` 之前，组件不渲染任何物；同一 id 可屡显，以生并时之实例。定位与滑入之动效皆用逻辑属性，故 RTL 方向之下，抽屉与轻提示镜像于相对之缘。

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

## 属性

| 属性 | 类型 | 默认 | 释义 |
|------|------|---------|-------------|
| `id` | `string` | — | **必填。** `show()` 所用之模板 id |
| `role` | `HxOverlayRole` | — | 浮幕之类型（见下） |
| `width` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | 内容之宽 |
| `maxHeight` | `HxSize` (`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`) | — | 内容之最大高 |
| `zIndex` | `number` | `1000` | CSS z-index。默认（及经 `configHxOverlay` 所设者）至少限为 `10`；逐实例之 `zIndex` prop 则如其值而用 |
| `hideOnClickBackdrop` | `boolean` | 配置（`false`） | 点击背景时关闭浮幕 |
| `hideOnEscape` | `boolean` | 配置（`false`） | 按 Escape 时关闭浮幕 |
| `autoGrabFocus` | `boolean` | `true` | 开启时，聚焦 `[data-hx-first-element]`（或首个可聚焦之元素）；无可聚焦者，则退于内容容器 |
| `tabTrap` | `boolean` | `true` | 使 `Tab` / `Shift+Tab` 循环于浮幕之内 |

## 程序化显示与隐藏

```tsx
const overlay = useHxOverlay();
overlay.show('confirm', model, handle => {
  // Called once after the instance is mounted; capture the handle here
});
```

- 显示之回调**一次**而行，在实例挂载、其 portal 已存于 DOM 之后，然于开启动效毕前。
- 浮幕既现于屏，乃受 `hide(handle, callback)`。回调得 `accepted: boolean`——唯真正启退出者隐为 `true`；于挂载之帧内所发之隐藏（例如自显示回调之内），则见拒，且控制台示警，`accepted` 为 `false`。宜于呼 `show()` **之前**校验其数据，而非既开而即闭。
- 浮幕内容之内，`useHxOverlayInstance().hide(callback)` 亦循此规；自任何 hx 上下文，亦可由 `findClosestHxOverlayInstance(useHxContext())?.hide(callback)` 及之。不需其果时，可传 `AnyUtils.noop`（自包中导出）。

## 焦点与键盘

既开之浮幕，主其键盘：

- 内容容器与背景皆可程序化聚焦（`tabindex="-1"`），故点击空处，焦点仍留于浮幕之内。
- `Escape` 关闭浮幕（当 `hideOnEscape` 启时），无论焦点在内容、背景，或其中任何控件。
- **portal 之根**行 `Tab` / `Shift+Tab` 之困（非内容容器）。自背景而前，则入于 `[data-hx-first-element]`（或首个可聚焦之元素）；向后，则入于末个可聚焦之元素。
- 关闭之时，焦点归于浮幕开启时所聚焦之元素，惟其尚在文档中。`HxToast` 不行此复。
- `HxToast` 二者皆不取（`autoGrabFocus={false} tabTrap={false}`）。

## 角色之值

| 角色 | 行止 |
|------|----------|
| `'alert'` | 居中模态，有背景 |
| `'dialog'` | 居中模态，有背景 |
| `'drawer-left'` | 自左滑入 |
| `'drawer-right'` | 自右滑入 |
| `'drawer-top'` | 自上滑入 |
| `'drawer-bottom'` | 自下滑入 |
| `'toast-tl'` | 固定于左上角 |
| `'toast-tr'` | 固定于右上角 |
| `'toast-bl'` | 固定于左下角 |
| `'toast-br'` | 固定于右下角 |

## 裹装之组件

| 组件 | 所写之角色 | 余外之 prop |
|-----------|--------------|------------|
| `HxDialog` | `role="dialog"` | — |
| `HxDrawer` | 由 `position` 映射 | `position: 'top' \| 'right' \| 'bottom' \| 'left'`（默认 `'right'`，或来自配置之 `drawerPosition`） |

`HxDialog` / `HxDrawer` 之 props 略 `role`。

## 子组件

| 组件 | 角色 |
|-----------|------|
| `HxOverlayBackdrop` | 有动效过渡之背景；主页面滚动之锁（轻提示之角色则略） |
| `HxOverlayContent` | 内容容器；行自动聚焦与焦点复 |
| `HxOverlayPortal` | 渲染一浮幕实例于 `document.body` |
| `HxOverlayPortalRoot` | 逐实例之 portal 归宿；亦主 tab 之困 |
| `HxOverlayInternalContextProvider` | 实例级之上下文：`hide`、`hideComplete`、`onHide` / `offHide` |

可观察之生灭状态，书于背景之 `data-hx-overlay-state`：`hidden → prepare → active → hide`。无 `HxOverlayInternalProvider` 之导出，亦无 `entering → entered → exiting → exited` 之状态机。

## 原生 DOM 事件

背景与内容之组件，唯受 data 属性之 props，不受标准事件处理器。浮幕之行止由 props 制之；`HxToast` 另受 `onDismissed`。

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

## 自定内容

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

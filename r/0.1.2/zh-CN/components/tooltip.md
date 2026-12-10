# Tooltip

## 基本用法

一个附属能力——并非独立组件——任何接受通用 props 的组件都可以通过共享的 `tooltip` prop 附加它。支持 12 种放置位置、视口感知翻转和 RTL 镜像。由 `HxTooltipProvider` 渲染到 portal 中，`HxRoot` 已内置该 provider。

## 用法

任何接受通用 props 的组件都可以附加 `tooltip` prop；`usePropsToDomExpose` 会自动接好 `onMouseEnter` / `onMouseLeave`。没有基于焦点的提示绑定。

```tsx
// Plain string content, default position 'top'
<HxButton text="Hover" tooltip="A short hint" />

// Any ReactNode as the content
<HxButton text="Hover" tooltip={<em>A short hint</em>} />

// Explicit options as an object
<HxButton text="Hover" tooltip={{ content: 'Below the button', position: 'bottom' }} />
```

`tooltip` 接受字符串、任意 `ReactNode` 或选项对象。对象字段：`content`（必填）、`position`、`zIndex`、`showDelay`、`hideDelay`。延迟是逐个实例的覆盖值；`showDelay` 会被限制为至少 100 ms。已显示的提示会在 `hideDelay`（默认 5 s）后自动隐藏，并在任意祖先滚动或调整大小时隐藏。

## 位置

`HxTooltipPosition`——12 种放置位置：

| 系列 | 位置 |
|--------|-----------|
| 上 | `top` `top-left` `top-right` |
| 下 | `bottom` `bottom-left` `bottom-right` |
| 左 | `left` `left-top` `left-bottom` |
| 右 | `right` `right-top` `right-bottom` |

如果请求的位置没有足够空间，提示会向相反方向翻转一次（`top`↔`bottom`、`left`↔`right`）；两者都放不下时则停留在请求的位置。上 / 下变体只检查垂直空间，左 / 右变体只检查水平空间。

## 上下文 API

需要完全控制的组件可以使用 tooltip 上下文（由 `HxTooltipProvider` 提供，或嵌套在 `HxRoot` 内）。

```tsx
const TooltipDemo = () => {
	const tooltip = useHxTooltip();
	const handleRef = useRef<HxTooltipInstanceHandle | undefined>(void 0);

	const show = (ev: MouseEvent<HTMLElement>) => {
		tooltip.show(
			{targetEl: ev.currentTarget, props: {content: 'Hello', position: 'top'}},
			handle => { handleRef.current = handle; }
		);
	};
	const hide = () => {
		if (handleRef.current != null) {
			tooltip.hide(handleRef.current);
			handleRef.current = (void 0);
		}
	};

	return <div onMouseEnter={show} onMouseLeave={hide}>Hover me</div>;
};
```

上下文还暴露通用的 `emit(type, ...args)` / `on(type, listener)` / `off(type, listener)`，以及用于观察 tooltip 生命周期的 `onShow` / `offShow` 和 `onHide` / `offHide`。

## 配置

`configHxTooltip` 调整全局默认值：

| 设置 | 默认值 | 说明 |
|---------|---------|-------|
| `zIndex` | `1500` | 最小值 15 |
| `showDelay` | `300` | ms，最小值 100 |
| `hideDelay` | `5000` | ms，最小值 1000 |
| `paddingX` / `paddingY` | `'sm'` / `'xs'` | 设计系统内边距 token |
| `arrowSize` | `8` | px，最小值 0 |
| `minTriggerSize` | `40` | px，最小值 0；引导肩部对齐的箭头 |
| `animationGapSize` | `16` | px，最小值 0；ready/located 动画中的间隙 |
| `gapToEdge` | `0` | px，最小值 0；与视口边缘的最小距离 |

## 放置位置

#### Demo: advanced

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton text="Top" tooltip={{content: 'Top side', position: 'top'}}/>
		<HxButton text="Right" tooltip={{content: 'Right side', position: 'right'}}/>
		<HxButton text="Bottom" tooltip={{content: 'Bottom side', position: 'bottom'}}/>
		<HxButton text="Left" tooltip={{content: 'Left side', position: 'left'}}/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton text="Top" tooltip="A short hint"/>
		<HxButton text="Bottom" tooltip={{content: 'Below the button', position: 'bottom'}}/>
	</HxFlex>
);
```

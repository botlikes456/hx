# 提示

## 初用

此乃附属之能，非独立之组件也。凡受通有 props 之组件，皆可藉共享之 `tooltip` prop 而附之。支持十二种放置之位、视口感知之翻转，及 RTL 之镜像。由 `HxTooltipProvider` 渲染于 portal 之中，`HxRoot` 已内置之。

## 用法

凡受通有 props 之组件，皆可附 `tooltip` prop；`usePropsToDomExpose` 自接 `onMouseEnter` / `onMouseLeave`。无基于焦点之提示接法。

```tsx
// Plain string content, default position 'top'
<HxButton text="Hover" tooltip="A short hint" />

// Any ReactNode as the content
<HxButton text="Hover" tooltip={<em>A short hint</em>} />

// Explicit options as an object
<HxButton text="Hover" tooltip={{ content: 'Below the button', position: 'bottom' }} />
```

`tooltip` 受字符串、任意 `ReactNode`，或选项之对象。对象之字段：`content`（必填）、`position`、`zIndex`、`showDelay`、`hideDelay`。延迟乃逐实例之覆盖；`showDelay` 至少限为 100 ms。既显之提示，于 `hideDelay`（默认 5 s）后自隐，亦于任何祖先滚动或尺寸变更时隐。

## 位置

`HxTooltipPosition`——十二种放置之位：

| 系列 | 位置 |
|--------|-----------|
| 上 | `top` `top-left` `top-right` |
| 下 | `bottom` `bottom-left` `bottom-right` |
| 左 | `left` `left-top` `left-bottom` |
| 右 | `right` `right-top` `right-bottom` |

若所求之位无余地，提示则翻转一次，向其反（`top`↔`bottom`、`left`↔`right`）；二者皆不容，则止于所求之位。上下之属，唯察垂直之余地；左右之属，唯察水平之余地。

## 上下文 API

需全权制之组件，可用提示之上下文（由 `HxTooltipProvider` 所供，或嵌套于 `HxRoot` 之内）。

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

上下文亦出通用之 `emit(type, ...args)` / `on(type, listener)` / `off(type, listener)`，及 `onShow` / `offShow` 与 `onHide` / `offHide`，以观提示之生灭。

## 配置

`configHxTooltip` 调其全局之默认：

| 设置 | 默认 | 注 |
|---------|---------|-------|
| `zIndex` | `1500` | 最小 15 |
| `showDelay` | `300` | ms，最小 100 |
| `hideDelay` | `5000` | ms，最小 1000 |
| `paddingX` / `paddingY` | `'sm'` / `'xs'` | 设计系统之内距令牌 |
| `arrowSize` | `8` | px，最小 0 |
| `minTriggerSize` | `40` | px，最小 0；制肩对齐之箭头 |
| `animationGapSize` | `16` | px，最小 0；就绪/定位动效之间隙 |
| `gapToEdge` | `0` | px，最小 0；至视口缘之最小距 |

## 放置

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

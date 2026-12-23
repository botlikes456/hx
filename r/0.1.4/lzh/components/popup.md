# 弹出

## 基本用法

锚定之弹层，依触发器之元而定位。其公开之入口为 `HxPopupProvider`：以 `trigger` 之 prop 受触发器，以 `children` 受弹窗之体。`HxPopup` 自身不出于包之 barrel，故勿直渲之。

自检视口之界——先下，不则上。传 `position`／`alignTo` 以强定其位。RTL 下行内之对齐自镜。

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

## Props（HxPopupProvider）

| Prop | 类型 | 默认 | 说明 |
|------|------|---------|-------------|
| `trigger` | `ReactNode` | — | **必填。** 触发器之元 |
| `children` | `ReactNode` | — | **必填。** 弹窗之内容 |
| `sameWidthAtMinimum` | `boolean` | — | **必填。** 弹窗之最小宽随触发器之宽；为 `false` 时，渲染项 `minWidth` 见略 |
| `zIndex` | `number` | `2000` | CSS z-index，至少截为 `20` |
| `gapToEdge` | `number` | `5` | 弹窗与**视口**边缘之最小隙（px），至少截为 `2` |
| `steady` | `ReactNode` | — | 恒在之子，虽弹窗闭时亦存（如数据载入者） |

数据属性（除 `data-hx-popup`／`data-hx-popup-state`）皆通于弹窗之根。

## 渲染项（HxPopupRenderOptions）

传于 `show()`／`relayout()`。扩 `HxRectRange`。

| 项 | 类型 | 默认 | 说明 |
|--------|------|---------|-------------|
| `position` | `'top' \| 'bottom'` | 自动 | 强令弹窗居触发器之上／下 |
| `alignTo` | `'left' \| 'right'` | 自动 | 强令与触发器横向对齐。逻辑向：`left` 为行内起，故 RTL 下自镜 |
| `minWidth`／`maxWidth`／`minHeight`／`maxHeight` | `number` | — | 尺寸之限。`minWidth` 唯于提供者之 `sameWidthAtMinimum` 为 `true` 时施 |

## 延迟之 Portal 渲染

弹窗之 portal 唯弹窗示时乃渲于 DOM。隐时则无 portal 之 DOM 节点。凡须不论显隐而恒挂之组件（如 `HxSelectOptionsHolder`），宜用 `steady`。

## 生命周期之状态机

```
hidden → prepare → prepared → active → hide → hidden
```

`hide → hidden` 之步，由闭之过渡驱之。依时之补恒成其步，故过渡终不发之弹窗永不滞于 `hide`。

## 钩子

`useHxPopup()` ——可于弹窗内容之内取之：

```ts
const {hide, show, relayout, isVisible, checkFocusElement, on, off, emit} = useHxPopup();
```

`hide()` 闭弹窗；`relayout(triggerEl, options)` 重算其位；`show(triggerEl, options)` 须触发器之元。`isVisible(callback)` 依 portal 之生命周期状态同步而答。

## 触发器之行为在 `usePopupVisibleRef`

弹窗**不**自设外点／焦点之检，亦不设祖辈滚动／改尺寸之重排。自定义之触发器须用 `usePopupVisibleRef` 以行此诸事；不然弹窗恒开。

嵌套之弹窗视为在内：渲于此弹窗内容中之 `HxPopupProvider`，以其弹窗之元注册于最近之祖，故于内容中点 `HxSelect`（或他含弹窗之控）之选项，不闭其外之弹窗。兄弟之弹窗仍各自独立，而仍互闭。

```ts
const {context, visibleRef} = usePopupVisibleRef({elementRef: triggerRef});
visibleRef.current.show(disabled, {position: 'bottom'});
visibleRef.current.hide();
```

见 [Hooks](/components/hooks#usepopupvisibleref)。

## 原生 DOM 事件

`HxPopup` 唯受数据属性之 props（加之上述尺寸之 props），不受标准 DOM 事件之处理器。宜附处理器于触发器或弹窗内容内之元。

## 全局配置

| 项 | 类型 | 默认 | 说明 |
|---------|------|---------|-------------|
| `zIndex` | `number` | `2000` | 弹层之基 z-index，最小 `20` |
| `gapToEdge` | `number` | `5` | 弹窗与视口边缘之最小隙（px），最小 `2` |
| `showAnimationTime` | `number` | `200` | 示时补待之毫秒。唯无过渡或动画声明时用之 |
| `closeAnimationTime` | `number` | `50` | 闭时补待之毫秒 |

```ts
import { configHxWithPopup } from '@hxbl/components';
configHxWithPopup({zIndex: 2000, gapToEdge: 5, showAnimationTime: 200, closeAnimationTime: 50});
```

## 自定义之触发器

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

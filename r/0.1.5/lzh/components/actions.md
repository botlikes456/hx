# 操作菜单

## 基本用法

下拉之操作菜单——合触发器之钮与含操作项之弹窗。

`tailing` 唯受 `HxButton` 之元，或平列，或嵌套于数组。平列之数组为一群；嵌套之数组则群以分隔相间。他元皆记而弃之。`leading` 则兼受 `HxLabel`（渲为触发器之标）或一组之钮（`HxButton` 之数组，非 fragment），若是则附一「更多」（省略号）图标之钮，以开弹窗。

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

弹窗之钮强为 `variant="ghost"`；`color` 唯于项未自设时注入。点项则弹窗自阖。

## Props

| Prop | 类型 | 默认 | 说明 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 可选之响应式模型 |
| `$visible` | `VisiblePropValue<T>` | `true` | 与 `$disabled` 同之三形 |
| `$disabled` | `DisabledPropValue<T>` | — | 禁触发器，而去之于 tab 序 |
| `$change` | `ChangePropValue<T>` | — | 所监路径变时以 `(event, model, context)` 呼之听者 |
| `color` | `HxColor` | `'primary'` | 触发器钮之色 |
| `variant` | `Exclude<HxButtonVariant, 'link'>` | `'solid'` | 触发器钮之式 |
| `leading` | `HxActionsLeading` | — | 触发器之内容（点击切换弹窗）；若略，则默为「更多」（省略号）之钮 |
| `tailing` | `HxActionsTailing` | **必填** | 弹窗下拉之内容 |
| `zIndex` | `number` | `2000` | 弹窗之 z-index；`configHxActions({zIndex})` 覆共用弹窗之默认 |
| `gapToEdge` | `number` | `5` | 弹窗与视口边缘之最小隙（px），非触发器；共用弹窗之默认，`configHxActions({gapToEdge})` 覆之 |
| `popupPosition` | `'top' \| 'bottom'` | — | 强令弹窗居触发器之下／上，而不自检 |
| `popupAlignTo` | `'left' \| 'right'` | — | 强令与触发器横向对齐；逻辑向，故 RTL 下自镜 |

另加 `HxFlex` 容器之 props（padding／margin／border、`alignItems`、`alignContent`、`justifyContent`、`gapY` 及 flex／grid 之格 props；触发器上 `direction` 与 `wrap` 定为 `dir-x`／no-wrap）。

## 子组件

内部之 `HxActionsLeadingContent`／`HxActionsTailingContent` **不**出于包之 barrel。其职：leading 主显／隐、外点之检与键盘之事；tailing 渲弹窗，而以 `data-hx-hover` 理悬停。

键盘导航周而复始，而略禁用之项。弹窗之宽至少如触发器（`sameWidthAtMinimum`）。

## 键盘导航

- **Escape**——闭弹窗
- **Enter／Space**——弹窗既开，择当前所悬之项
- **上／下方向键**——弹窗闭则开之；既开，则移悬停于前／后之项

## 原生 DOM 事件

触发器钮与弹窗内容之诸事件皆转致。实用之中，交互由 `leading`／`tailing` 内容自有之事（菜单项之 `onClick`），而键盘导航则内理。

## 全局配置

```ts
import { configHxActions } from '@hxbl/components';
configHxActions({ color: 'primary', variant: 'solid' });
```

## 群组之操作

`leading` 受一组之钮；附一「更多」（省略号）之触发器以开弹窗。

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

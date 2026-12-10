# 主题

hx 组件之诸色，皆陈于 `div[data-hx-root]` 与 `div[data-hx-portal-root]` 之 CSS 自定义属性。主题者，不过此诸属性之一组值耳，由根元素之 `data-hx-theme` 属性而启。不用 CSS-in-JS，亦无运行时之样式运算——易一主题，唯书一属性，而万物从之。

> **所附之主题，乃示例，非设计之宣言也。** `dark` 与 `fresh` 之调色，所以证令牌之系自端至端可行。令牌乃其货；凡所出之色，皆视为权设，而自饰以从所好——一全之自定义调色，一 CSS 文件足矣。

---

## 内置之主题

| 码 | 调色 | 注 |
|------|---------|-------|
| `light` | 本 | 默认；不需主题文件，令牌居 `styles/variables/` |
| `dark` | 「石墨」 | 石墨之面，四百之重之饰，饰面以墨 |
| `fresh` | 「薄荷」 | 青为主，绿灰之中性，面近白 |
| `system` | — | 随 `prefers-color-scheme`，解为 `light` 或 `dark` |

### 切换

```ts
import { HxThemeContext } from '@hxbl/components';

HxThemeContext.switchTo('dark');   // explicit code, stops system monitor
HxThemeContext.dark();             // shorthand for switchTo('dark')
HxThemeContext.light();
HxThemeContext.system();           // follow the OS setting
HxThemeContext.clear();            // back to the configured default
HxThemeContext.current();          // 'light' | 'dark' | 'system' | custom code
```

`switchTo` 受任意字符串，故自定之主题码亦同法而行。切换则更新文档中**每一** `div[data-hx-root]` 与 `div[data-hx-portal-root]` 之 `data-hx-theme` 属性——portal 亦在其中——而不重渲染一物。所选者存于 `localStorage`（键 `HX-THEME`），且同于浏览器之诸标签间。

默认可全局而设：

```ts
import { configHxRoot } from '@hxbl/components';

configHxRoot({ themeCode: 'dark' });
```

React 之树之内，`useHxTheme()` 出同诸法。

---

## 自定之主题

主题文件，乃素朴之 CSS 文件，由属性所启闭。取 `styles/variables/theme-dark.css` 为骨，而易其值：

```css
/* my-theme.css */
div[data-hx-root][data-hx-theme="my-brand"],
div[data-hx-portal-root][data-hx-theme="my-brand"] {
    --hx-color-primary: #7c5cff;
    --hx-color-hover-primary: #9b7dff;
    --hx-color-focus-primary: #6a48e8;
    --hx-color-contrast-primary: #ffffff;
    --hx-bg-color: #ffffff;
    /* override as many or as few tokens as you like */
}
```

于组件之文饰之后，随处引入而切换：`HxThemeContext.switchTo('my-brand')`。

唯覆所欲改之叶令牌——派生之令牌自随之。例如 `--hx-border-color-hover` 出于 `--hx-border-color-hover-primary`，而禁用/只读之边框色，于运行时由 `--hx-border-color` 加 `--hx-text-color-disabled` 相和。

若其面为暗，则升 `--hx-opacity-muted`（亮之默认 `0.5`；暗则出 `0.75`）。不透明度乃向其后之面相混，故静而暗之示能（选择/日期时间之选中之清除图标），于暗面不升则难辨。

### 子树之覆盖

令牌乃承袭之自定义属性，故可不设主题而重饰一区：

```css
aside.cool-region {
    --hx-bg-color: #f6f8fc;
    --hx-text-color: #4a5560;
}
```

`aside.cool-region` 之内，凡 hx 元素皆取之。注意 `--hx-bg-color` 亦绘根之画布，故于根覆之，则尽染全其面。

---

## 令牌之参

| 类 | 令牌 |
|-------|--------|
| 主题之色 ×6（`primary` `success` `danger` `warn` `info` `waive`） | `--hx-color-{role}`、`--hx-color-hover-{role}`、`--hx-color-focus-{role}`、`--hx-color-contrast-{role}`、`--hx-border-color-{role}`、`--hx-border-color-hover-{role}`、`--hx-border-color-focus-{role}` |
| 表面 | `--hx-bg-color`、`-hover`、`-active`、`-disabled`、`-readonly`、`-empty-table-cell`、`-shade`、`--hx-bg-color-toast-dismiss-bar-from` / `-to` |
| 文字 | `--hx-text-color-strong`、`--hx-text-color`、`-placeholder`、`-assistant`、`-disabled`、`-readonly`、`-weekend` |
| 边框 | `--hx-border-color`、`-light`、`-fix`（`-atomic` / `-container` / `-disabled` / `-readonly` 派生） |
| 不透明度 | `--hx-opacity-muted` |
| 背景 | `--hx-bg-color-backdrop`、`--hx-color-backdrop-contrast` |
| 影 | `--hx-color-box-shadow`（`--hx-box-shadow` 派生） |

对比之令牌，逐色之角色而异，非一全局之值——如 warn 出以墨，以白于琥珀之上不称。每角色之对比，宜就其自有之饰而择。

---

## 数据属性

| 属性 | 所设之处 | 值 |
|-----------|--------|-------|
| `data-hx-theme` | `[data-hx-root]`、`[data-hx-portal-root]` | 所解之主题码（`"light"`、`"dark"`，或自定之码） |

以之为自主题所启闭之 CSS：

```css
div[data-hx-root][data-hx-theme="my-brand"] div[data-hx-button] {
    /* your styles */
}
```

## 实例

此页所行之真 hx 组件，皆全由当用之主题而重饰。于内置之主题间切换，观诸色之从——此即上述之 `HxThemeContext.switchTo()` API，由演示自驱之。

#### Demo: theme-toggle

```tsx
import {HxButton, HxThemeContext} from '@hxbl/components';
import {useEffect} from 'react';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;

export default () => {
	// The docs site itself is rendered by hx components, so switching the theme restyles
	// this whole page. Restore the site default when the demo unmounts.
	useEffect(() => () => HxThemeContext.clear(), []);

	return (
		<div style={{display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', alignItems: 'center'}}>
			{colors.map(color => (
				<HxButton key={color} color={color} text={color}/>
			))}
			<HxButton
				variant="outline"
				text="Mint theme"
				onClick={() => HxThemeContext.switchTo('fresh')}
			/>
			<HxButton
				variant="outline"
				text="Default theme"
				onClick={() => HxThemeContext.clear()}
			/>
		</div>
	);
};
```

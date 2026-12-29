# 主题

hx 组件中的所有颜色都是声明在 `div[data-hx-root]` 与 `div[data-hx-portal-root]` 上的 CSS 自定义属性。主题只是这些属性的一组值，由根元素上的 `data-hx-theme` 属性激活。没有 CSS-in-JS，也没有运行时样式计算——切换主题只写入一个属性，一切随之改变。

> **内置主题只是示例，并非设计宣言。** `dark` 与 `fresh` 调色板的存在是为了证明 token 系统端到端可用。token 才是产品；请将每个随附颜色视为占位符，并按自己的品味重新样式化——一套完整的自定义调色板只需一个 CSS 文件。

---

## 内置主题

| 代码 | 调色板 | 说明 |
|------|---------|-------|
| `light` | Base | 默认；无需主题文件，token 位于 `styles/variables/` |
| `dark` | "Graphite" | 石墨色表面、400 字重强调色、强调填充上使用深色文字 |
| `fresh` | "Mint" | 青绿色主色、绿灰色中性色、近白色表面 |
| `system` | — | 跟随 `prefers-color-scheme`，解析为 `light` 或 `dark` |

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

`switchTo` 接受任意字符串，因此自定义主题代码的工作方式相同。切换会更新文档中**每一个** `div[data-hx-root]` 与 `div[data-hx-portal-root]` 上的 `data-hx-theme` 属性——包括 portal——而不会重新渲染任何内容。该选择会持久化到 `localStorage`（键为 `HX-THEME`），并在浏览器标签页之间同步。

默认值可以全局设置：

```ts
import { configHxRoot } from '@hxbl/components';

configHxRoot({ themeCode: 'dark' });
```

在 React 树内部，`useHxTheme()` 暴露相同的方法。

---

## 自定义主题

主题文件是一个由该属性控制启用的普通 CSS 文件。复制 `styles/variables/theme-dark.css` 作为骨架并替换值：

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

在组件样式之后的任意位置导入它并切换：`HxThemeContext.switchTo('my-brand')`。

只覆盖你希望更改的叶子 token——派生 token 会自动跟随。例如 `--hx-border-color-hover` 派生自 `--hx-border-color-hover-primary`，而禁用/只读边框颜色会在运行时从 `--hx-border-color` + `--hx-text-color-disabled` 混合得到。

如果你的表面是深色的，请提高 `--hx-opacity-muted`（浅色默认值为 `0.5`；深色随附 `0.75`）。不透明度会向背后的任意表面混合，因此静止时变暗的可用元素（选择器 / 日期时间选择器中的清除图标）在深色表面上会变得难以辨认，除非将其提高。

### 子树覆盖

Token 是继承的自定义属性，因此你可以在不创建主题的情况下为一个区域换肤：

```css
aside.cool-region {
    --hx-bg-color: #f6f8fc;
    --hx-text-color: #4a5560;
}
```

`aside.cool-region` 内的每个 hx 元素都会采用这些值。注意 `--hx-bg-color` 还会绘制根画布本身，因此在根上覆盖它会为整个表面重新着色。

---

## Token 参考

| 分组 | Token |
|-------|--------|
| 主题色 ×6（`primary` `success` `danger` `warn` `info` `waive`） | `--hx-color-{role}`, `--hx-color-hover-{role}`, `--hx-color-focus-{role}`, `--hx-color-contrast-{role}`, `--hx-border-color-{role}`, `--hx-border-color-hover-{role}`, `--hx-border-color-focus-{role}` |
| 表面 | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade`, `--hx-bg-color-toast-dismiss-bar-from` / `-to` |
| 文本 | `--hx-text-color-strong`, `--hx-text-color`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| 边框 | `--hx-border-color`, `-light`, `-fix`（派生 `-atomic` / `-container` / `-disabled` / `-readonly`） |
| 不透明度 | `--hx-opacity-muted` |
| 背景 | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast` |
| 阴影 | `--hx-color-box-shadow`（派生 `--hx-box-shadow`） |

对比色 token 按颜色角色划分，而非一个全局值——例如 warn 随附深色文字，因为白色在琥珀色上不合格。每个角色的对比色应针对其自身的填充色选择。

---

## Data 属性

| 属性 | 设置于 | 值 |
|-----------|--------|-------|
| `data-hx-theme` | `[data-hx-root]`, `[data-hx-portal-root]` | 解析后的主题代码（`"light"`、`"dark"` 或自定义代码） |

将其用于你自己的主题控制 CSS：

```css
div[data-hx-root][data-hx-theme="my-brand"] div[data-hx-button] {
    /* your styles */
}
```

## 实时示例

真实 hx 组件运行在本页上，完全由活动主题重新样式化。在内置主题之间切换，观察每种颜色随之变化——这正是上文描述的 `HxThemeContext.switchTo()` API，由 demo 本身驱动。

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

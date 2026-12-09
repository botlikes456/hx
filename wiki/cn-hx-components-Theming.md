# 主题(Theming)

hx 组件的所有颜色都是声明在 `div[data-hx-root]` 和 `div[data-hx-portal-root]` 上的 CSS 自定义属性。所谓主题,就是给这批属性赋的一组值,通过根元素上的 `data-hx-theme` 属性激活。没有 CSS-in-JS,没有运行时样式计算——切主题只是写一个属性,其余全部自动跟随。

> **内置主题只是示意,不是设计定论。** `dark` 和 `fresh` 这两套配色的存在是为了证明 token 体系端到端可用。token 体系本身才是产品——请把随包发布的每个颜色值都当成占位符,按自己的审美重新配色。完整的自定义主题就是一份 CSS 文件。

---

## 内置主题

| 代码 | 配色 | 说明 |
|------|------|------|
| `light` | 基础版 | 默认主题,无需主题文件,token 在 `styles/variables/` 里 |
| `dark` | "Graphite" | 石墨色表面、400 档亮色、强调色上配深色文字 |
| `fresh` | "Mint" | teal 主色、绿灰中性色、近白表面 |
| `system` | — | 跟随 `prefers-color-scheme`,解析为 `light` 或 `dark` |

### 切换主题

```ts
import { HxThemeContext } from '@hxbl/components';

HxThemeContext.switchTo('dark');   // 显式代码,停止系统主题监听
HxThemeContext.dark();             // switchTo('dark') 的简写
HxThemeContext.light();
HxThemeContext.system();           // 跟随系统设置
HxThemeContext.clear();            // 回到配置的默认主题
HxThemeContext.current();          // 'light' | 'dark' | 'system' | 自定义代码
```

`switchTo` 接受任意字符串,自定义主题码用法相同。切换会更新文档里**每一个** `div[data-hx-root]` 和 `div[data-hx-portal-root]` 的 `data-hx-theme` 属性——弹层包含在内,且不触发任何重渲染。选择会持久化到 `localStorage`(key `HX-THEME`),并在多个浏览器 tab 间同步。

默认主题可以全局配置:

```ts
import { configHxRoot } from '@hxbl/components';

configHxRoot({ themeCode: 'dark' });
```

在 React 树内,`useHxTheme()` 暴露同样的方法。

---

## 自定义主题

主题文件就是一个被属性选择器门控的普通 CSS 文件。复制 `styles/variables/theme-dark.css` 作为骨架,替换值:

```css
/* my-theme.css */
div[data-hx-root][data-hx-theme="my-brand"],
div[data-hx-portal-root][data-hx-theme="my-brand"] {
    --hx-color-primary: #7c5cff;
    --hx-color-hover-primary: #9b7dff;
    --hx-color-focus-primary: #6a48e8;
    --hx-color-contrast-primary: #ffffff;
    --hx-bg-color: #ffffff;
    /* 想覆盖多少个 token 都行,也可以只覆盖一两个 */
}
```

在组件样式之后任意位置 import,然后 `HxThemeContext.switchTo('my-brand')` 即可。

只需要覆盖想改的叶子 token——派生 token 自动跟随。例如 `--hx-border-color-hover` 派生自 `--hx-border-color-hover-primary`;disabled/readonly 边框色在运行时由 `--hx-border-color` 和 `--hx-text-color-disabled` 混合而成。

如果表面是深色的,记得抬高 `--hx-opacity-muted`(light 默认 `0.5`,dark 用 `0.75`)。opacity 是往身后表面混色,深色表面上,静默态压暗的交互元素(select / datetime-picker 的 clear 图标)不抬高就看不清。

### 局部覆盖

token 是可继承的自定义属性,所以不用主题也能给某个区域换肤:

```css
aside.cool-region {
    --hx-bg-color: #f6f8fc;
    --hx-text-color: #4a5560;
}
```

`aside.cool-region` 内的所有 hx 元素都会生效。注意 `--hx-bg-color` 同时是根画布的底色,在根上覆盖它会改变整个表面。

---

## Token 参考

| 分组 | Token |
|------|-------|
| 主题色 ×6(`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-{role}`,`--hx-color-hover-{role}`,`--hx-color-focus-{role}`,`--hx-color-contrast-{role}`,`--hx-border-color-{role}`,`--hx-border-color-hover-{role}`,`--hx-border-color-focus-{role}` |
| 表面 | `--hx-bg-color`,`-hover`,`-active`,`-disabled`,`-readonly`,`-empty-table-cell`,`-shade`,`--hx-bg-color-toast-dismiss-bar-from` / `-to` |
| 文字 | `--hx-text-color-strong`,`--hx-text-color`,`-placeholder`,`-assistant`,`-disabled`,`-readonly`,`-weekend` |
| 边框 | `--hx-border-color`,`-light`,`-fix`(`-atomic` / `-container` / `-disabled` / `-readonly` 为派生) |
| 透明度 | `--hx-opacity-muted` |
| 遮罩 | `--hx-bg-color-backdrop`,`--hx-color-backdrop-contrast` |
| 阴影 | `--hx-color-box-shadow`(`--hx-box-shadow` 为派生) |

contrast token 是**每个颜色角色独立**的,不是全局一个值——比如 warn 用深色文字,因为白色压琥珀底不达标。每个角色的 contrast 按自己的底色来选。

---

## Data Attributes

| 属性 | 设置在 | 值 |
|------|--------|-----|
| `data-hx-theme` | `[data-hx-root]`,`[data-hx-portal-root]` | 解析后的主题码(`"light"`、`"dark"` 或自定义码) |

可以用它写自己的主题门控样式:

```css
div[data-hx-root][data-hx-theme="my-brand"] div[data-hx-button] {
    /* 你的样式 */
}
```

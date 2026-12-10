# PenetrableBasic 组件

## 基本用法

由工厂生成的组件，包装原生 HTML 元素并支持 `$model` 自动传播。所有额外的属性都会展开到其底层的 DOM 元素上。

```tsx
<HxMain $model={form}>
  <HxHeader>
    <HxH1>Dashboard</HxH1>
  </HxHeader>
  <HxSection style={{paddingInline: 16}}>
    <HxP>Welcome back.</HxP>
  </HxSection>
</HxMain>
```

## 通用 Props

| Prop | 类型 | 默认值 | 描述 |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | 响应式模型（自动向子级传播） |

其余所有 props 都会转发到底层 HTML 元素，包括该元素类型的原生 DOM 事件。`ref` 同样会转发到底层元素，因此这些组件可作为聚焦、测量或滚动目标使用。

诸如 `paddingX` 这类设计系统 props 在这里**不会**被解析——仅消费 `$model`，其余全部成为原始 DOM 属性。布局请使用 `style` 或 `className`。

工厂以 `PenetrableBasic(tag)` 的形式导出，返回一个具有相同 `$model` 传播与 ref 转发能力的组件。下方列出的具名组件是它的预定义实例。

## 语义元素

| 组件 | 标签 | 组件 | 标签 |
|-----------|-----|-----------|-----|
| `HxMain` | `<main>` | `HxNav` | `<nav>` |
| `HxHeader` | `<header>` | `HxAside` | `<aside>` |
| `HxFooter` | `<footer>` | `HxSection` | `<section>` |
| `HxArticle` | `<article>` | `HxBlockquote` | `<blockquote>` |

## 通用元素

| 组件 | 标签 | 组件 | 标签 |
|-----------|-----|-----------|-----|
| `HxDiv` | `<div>` | `HxSpan` | `<span>` |

## 标题元素

| 组件 | 标签 | 组件 | 标签 |
|-----------|-----|-----------|-----|
| `HxH1` | `<h1>` | `HxH4` | `<h4>` |
| `HxH2` | `<h2>` | `HxH5` | `<h5>` |
| `HxH3` | `<h3>` | `HxH6` | `<h6>` |

## 文本元素

| 组件 | 标签 | 组件 | 标签 |
|-----------|-----|-----------|-----|
| `HxP` | `<p>` | `HxPre` | `<pre>` |
| `HxCode` | `<code>` | | |

## 列表元素

| 组件 | 标签 | 组件 | 标签 |
|-----------|-----|-----------|-----|
| `HxUl` | `<ul>` | `HxLi` | `<li>` |
| `HxOl` | `<ol>` | `HxDl` | `<dl>` |
| `HxDd` | `<dd>` | `HxDt` | `<dt>` |

## HxFragment

向子级传播 `$model` 而不添加 DOM 包装元素。这里的 `$model` 是**必填**的，且传播仅到达 hx 组件——原生元素不会收到任何内容：

```tsx
<HxFragment $model={form}>
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxFragment>
```

## 页面骨架

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxH1, HxHeader, HxMain, HxP, HxSection} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxMain $model={model} style={{width: 360}}>
		<HxHeader>
			<HxH1>Dashboard</HxH1>
		</HxHeader>
		<HxSection style={{paddingInline: 16, display: 'flex', flexDirection: 'column', gap: 8}}>
			<HxP>Everything below the header flows in normal document order.</HxP>
			<HxButton text="Get started"/>
		</HxSection>
	</HxMain>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxH1, HxHeader, HxMain, HxP, HxSection} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxMain $model={model} style={{width: 360}}>
		<HxHeader>
			<HxH1>Dashboard</HxH1>
		</HxHeader>
		<HxSection style={{paddingInline: 16}}>
			<HxP>Welcome back.</HxP>
		</HxSection>
	</HxMain>
);
```

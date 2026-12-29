# Thành phần PenetrableBasic

## Cách dùng cơ bản

Các thành phần được sinh bởi factory, bọc các phần tử HTML native với cơ chế tự động truyền `$model`. Tất cả thuộc tính bổ sung được trải lên phần tử DOM bên dưới.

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

## Props chung

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reactive (tự động truyền xuống các con) |

Mọi prop khác được chuyển tiếp tới phần tử HTML bên dưới, bao gồm cả sự kiện DOM native của loại phần tử đó. `ref` cũng được chuyển tiếp tới phần tử bên dưới, nên các thành phần này có thể dùng làm mục tiêu focus, đo lường hoặc cuộn.

Các prop của hệ thống thiết kế như `paddingX` **không** được diễn giải ở đây — chỉ `$model` được xử lý; mọi thứ khác trở thành thuộc tính DOM thô. Dùng `style` hoặc `className` để bố cục.

Factory được xuất khẩu với tên `PenetrableBasic(tag)`, trả về một thành phần có cùng cơ chế truyền `$model` và chuyển tiếp ref. Các thành phần có tên dưới đây là những instance dựng sẵn của nó.

## Phần tử ngữ nghĩa

| Component | Tag | Component | Tag |
|-----------|-----|-----------|-----|
| `HxMain` | `<main>` | `HxNav` | `<nav>` |
| `HxHeader` | `<header>` | `HxAside` | `<aside>` |
| `HxFooter` | `<footer>` | `HxSection` | `<section>` |
| `HxArticle` | `<article>` | `HxBlockquote` | `<blockquote>` |

## Phần tử chung

| Component | Tag | Component | Tag |
|-----------|-----|-----------|-----|
| `HxDiv` | `<div>` | `HxSpan` | `<span>` |

## Phần tử tiêu đề

| Component | Tag | Component | Tag |
|-----------|-----|-----------|-----|
| `HxH1` | `<h1>` | `HxH4` | `<h4>` |
| `HxH2` | `<h2>` | `HxH5` | `<h5>` |
| `HxH3` | `<h3>` | `HxH6` | `<h6>` |

## Phần tử văn bản

| Component | Tag | Component | Tag |
|-----------|-----|-----------|-----|
| `HxP` | `<p>` | `HxPre` | `<pre>` |
| `HxCode` | `<code>` | | |

## Phần tử danh sách

| Component | Tag | Component | Tag |
|-----------|-----|-----------|-----|
| `HxUl` | `<ul>` | `HxLi` | `<li>` |
| `HxOl` | `<ol>` | `HxDl` | `<dl>` |
| `HxDd` | `<dd>` | `HxDt` | `<dt>` |

## HxFragment

Truyền `$model` xuống các con mà không thêm wrapper DOM. `$model` là **bắt buộc** ở đây, và cơ chế truyền chỉ tới các thành phần hx — phần tử native không nhận gì:

```tsx
<HxFragment $model={form}>
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxFragment>
```

## Khung trang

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

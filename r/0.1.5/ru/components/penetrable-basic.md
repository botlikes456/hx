# Компоненты PenetrableBasic

## Базовое использование

Компоненты, генерируемые фабрикой, оборачивают нативные HTML-элементы с автоматическим распространением `$model`. Все дополнительные атрибуты пробрасываются на нижележащий DOM-элемент.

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

## Общие пропсы

| Проп | Тип | По умолчанию | Описание |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Реактивная модель (автоматически передаётся дочерним элементам) |

Все остальные пропсы передаются нижележащему HTML-элементу, включая нативные DOM-события для этого типа элемента. `ref` также передаётся нижележащему элементу, поэтому эти компоненты можно использовать как цель фокуса, измерения или прокрутки.

Пропсы дизайн-системы, такие как `paddingX`, здесь **не** интерпретируются — используется только `$model`; всё остальное становится обычным DOM-атрибутом. Для разметки используйте `style` или `className`.

Фабрика экспортируется как `PenetrableBasic(tag)`, которая возвращает компонент с тем же распространением `$model` и передачей ref. Именованные компоненты ниже — её предопределённые экземпляры.

## Семантические элементы

| Компонент | Тег | Компонент | Тег |
|-----------|-----|-----------|-----|
| `HxMain` | `<main>` | `HxNav` | `<nav>` |
| `HxHeader` | `<header>` | `HxAside` | `<aside>` |
| `HxFooter` | `<footer>` | `HxSection` | `<section>` |
| `HxArticle` | `<article>` | `HxBlockquote` | `<blockquote>` |

## Универсальные элементы

| Компонент | Тег | Компонент | Тег |
|-----------|-----|-----------|-----|
| `HxDiv` | `<div>` | `HxSpan` | `<span>` |

## Элементы заголовков

| Компонент | Тег | Компонент | Тег |
|-----------|-----|-----------|-----|
| `HxH1` | `<h1>` | `HxH4` | `<h4>` |
| `HxH2` | `<h2>` | `HxH5` | `<h5>` |
| `HxH3` | `<h3>` | `HxH6` | `<h6>` |

## Текстовые элементы

| Компонент | Тег | Компонент | Тег |
|-----------|-----|-----------|-----|
| `HxP` | `<p>` | `HxPre` | `<pre>` |
| `HxCode` | `<code>` | | |

## Элементы списков

| Компонент | Тег | Компонент | Тег |
|-----------|-----|-----------|-----|
| `HxUl` | `<ul>` | `HxLi` | `<li>` |
| `HxOl` | `<ol>` | `HxDl` | `<dl>` |
| `HxDd` | `<dd>` | `HxDt` | `<dt>` |

## HxFragment

Передаёт `$model` дочерним элементам без добавления DOM-обёртки. Здесь `$model` **обязателен**, и передача доходит только до компонентов hx — нативные элементы ничего не получают:

```tsx
<HxFragment $model={form}>
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxFragment>
```

## Скелет страницы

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

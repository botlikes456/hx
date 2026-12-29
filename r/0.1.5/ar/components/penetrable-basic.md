# مكونات PenetrableBasic

## الاستخدام الأساسي

مكوّنات مولَّدة عبر المصنع تغلّف عناصر HTML الأصلية مع نشر تلقائي لـ `$model`. تُبَثّ جميع السمات الإضافية على عنصر DOM الأساسي.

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

## الخصائص الشائعة

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | النموذج التفاعلي (يُنشر تلقائياً إلى العناصر الفرعية) |

تُمرَّر جميع الخصائص الأخرى إلى عنصر HTML الأساسي، بما في ذلك أحداث DOM الأصلية لنوع ذلك العنصر. كما يُمرَّر `ref` إلى العنصر الأساسي، لذا يمكن استخدام هذه المكوّنات مع التركيز أو القياس أو كهدف للتمرير.

خصائص نظام التصميم مثل `paddingX` **لا** تُفسَّر هنا — يُستهلك `$model` فقط، وكل ما عداه يصبح سمة DOM خاماً. استخدم `style` أو `className` للتخطيط.

يُصدَّر المصنع باسم `PenetrableBasic(tag)`، ويعيد مكوّناً بنفس نشر `$model` وتمرير ref. والمكوّنات المسمّاة أدناه هي نسخه المعرّفة مسبقاً.

## العناصر الدلالية

| المكوّن | الوسم | المكوّن | الوسم |
|-----------|-----|-----------|-----|
| `HxMain` | `<main>` | `HxNav` | `<nav>` |
| `HxHeader` | `<header>` | `HxAside` | `<aside>` |
| `HxFooter` | `<footer>` | `HxSection` | `<section>` |
| `HxArticle` | `<article>` | `HxBlockquote` | `<blockquote>` |

## العناصر العامة

| المكوّن | الوسم | المكوّن | الوسم |
|-----------|-----|-----------|-----|
| `HxDiv` | `<div>` | `HxSpan` | `<span>` |

## عناصر العناوين

| المكوّن | الوسم | المكوّن | الوسم |
|-----------|-----|-----------|-----|
| `HxH1` | `<h1>` | `HxH4` | `<h4>` |
| `HxH2` | `<h2>` | `HxH5` | `<h5>` |
| `HxH3` | `<h3>` | `HxH6` | `<h6>` |

## عناصر النص

| المكوّن | الوسم | المكوّن | الوسم |
|-----------|-----|-----------|-----|
| `HxP` | `<p>` | `HxPre` | `<pre>` |
| `HxCode` | `<code>` | | |

## عناصر القوائم

| المكوّن | الوسم | المكوّن | الوسم |
|-----------|-----|-----------|-----|
| `HxUl` | `<ul>` | `HxLi` | `<li>` |
| `HxOl` | `<ol>` | `HxDl` | `<dl>` |
| `HxDd` | `<dd>` | `HxDt` | `<dt>` |

## HxFragment

ينشر `$model` إلى العناصر الفرعية دون إضافة غلاف DOM. `$model` **مطلوب** هنا، والنشر يصل إلى مكوّنات hx فقط — أما العناصر الأصلية فلا تتلقى شيئاً:

```tsx
<HxFragment $model={form}>
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxFragment>
```

## هيكل الصفحة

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

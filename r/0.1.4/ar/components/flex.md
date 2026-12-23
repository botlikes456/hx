# Flex

## الاستخدام الأساسي

حاوية Flexbox مع عناصر تحكم في الاتجاه والمحاذاة والفراغ والحشو. تُعرض عنصر `<div>`.

```tsx
// Horizontal row, centered items
<HxFlex direction="dir-x" justifyContent="center" alignItems="center" gapX="md">
  <HxButton text="Cancel" />
  <HxButton text="Save" />
</HxFlex>

// Vertical stack with gap
<HxFlex direction="dir-y" gapY="sm" paddingX="lg">
  <HxInput $model={form} $field="name" />
  <HxInput $model={form} $field="email" />
</HxFlex>

// No-wrap, space-between
<HxFlex wrap={false} justifyContent="space-between" paddingX="md">
  <HxLabel text="Title" />
  <HxButton text="Edit" variant="ghost" />
</HxFlex>

// Alignment examples
<HxFlex alignItems="start">Top-aligned items</HxFlex>
<HxFlex alignItems="stretch">Full-height items</HxFlex>
<HxFlex alignItems="baseline">Baseline-aligned text</HxFlex>
```

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | اتجاه Flex (صف / عمود) |
| `wrap` | `boolean` | `true` | تفعيل `flex-wrap` |
| `justifyContent` | `'start' \| 'end' \| 'center' \| 'space-between' \| 'space-around' \| 'space-evenly' \| 'normal'` | `'normal'` | المحاذاة على المحور الرئيسي |
| `alignItems` | `'start' \| 'end' \| 'center' \| 'baseline' \| 'stretch' \| 'normal'` | `'normal'` | المحاذاة على المحور المتمم |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around'` | `'normal'` | محاذاة المحور المتمم متعدد الأسطر |
| `border` | `boolean` | `false` | إظهار الحد |
| `borderRadius` | `HxBorderRadius` | — | نصف قطر الحدود |
| `gapX` | `HxGap` | — | الفراغ الأفقي (`column-gap`) |
| `gapY` | `HxGap` | — | الفراغ العمودي (`row-gap`) |
| `paddingX` | `HxPadding` | — | الحشو الأفقي |
| `paddingY` | `HxPadding` | — | الحشو العمودي |
| `paddingT` | `HxPadding` | — | الحشو العلوي |
| `paddingB` | `HxPadding` | — | الحشو السفلي |

| `$model` | `HxObject<T>` | — | نموذج تفاعلي (يُمرَّر تلقائيًا إلى العناصر الفرعية) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | مسار حقل النموذج |

تُقبل أيضًا جميع `HxCommonProps`: قيود العرض/الارتفاع، والهوامش، والحدود، وخصائص خلية flex/grid (`fGrow`، و`fAlignSelf`، و`gRow`، و`gRows`، و`gCol`، و`gCols`، و`gJustifySelf`، و`gAlignSelf`)، و`color`، وتمرير `data-hx-*`.

## أحداث DOM الأصلية

تُمرَّر جميع أحداث `<div>` القياسية. بصفتها حاوية تخطيط، نادرًا ما تحتاج مستمعي أحداث DOM عمليًا.

## التكوين العام

```ts
import { configHxFlex } from '@hxbl/components';
configHxFlex({ direction: 'dir-x', wrap: true, alignItems: 'center' });
```

## تكديس عمودي

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxInput} from '@hxbl/components';

const model = ERO.reactive({name: '', email: ''});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" style={{width: 240}}>
		<HxInput $model={model} $field="name" placeholder="Name"/>
		<HxInput $model={model} $field="email" placeholder="Email"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton, HxFlex} from '@hxbl/components';

export default () => (
	<HxFlex direction="dir-x" gapX="sm" alignItems="center">
		<HxButton text="Cancel" variant="outline"/>
		<HxButton text="Save"/>
	</HxFlex>
);
```

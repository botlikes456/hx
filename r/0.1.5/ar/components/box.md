# Box

## الاستخدام الأساسي

أبسط حاوية تخطيط — عنصر `<div>` بحدود وحشو ونصف قطر زوايا قابلة للتكوين.

```tsx
<HxBox border borderRadius="md" paddingX="lg" paddingT="md" paddingB="md">
  <p>Boxed content</p>
</HxBox>

<HxBox paddingX="sm">
  <HxLabel text="Padded content" />
</HxBox>
```

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | نموذج تفاعلي (يُمرَّر تلقائيًا إلى العناصر الفرعية) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | مسار حقل النموذج |
| `border` | `boolean` | `false` | إظهار حد |
| `borderRadius` | `HxBorderRadius` | — | رمز حجم نصف قطر الحدود |
| `paddingX` | `HxPadding` | — | الحشو الأفقي |
| `paddingY` | `HxPadding` | — | الحشو العمودي |
| `paddingT` | `HxPadding` | — | الحشو العلوي |
| `paddingB` | `HxPadding` | — | الحشو السفلي |

يعلن Box قيمه الافتراضية الخاصة للحشو العلوي/السفلي، لذا يحجبها `paddingY` — استخدم `paddingT` و`paddingB` معًا بدلًا من ذلك.

تُقبل أيضًا جميع `HxCommonProps`: قيود العرض/الارتفاع، والهوامش، وخصائص خلية flex/grid، و`color`، وتمرير `data-hx-*`.

## أحداث DOM الأصلية

تُمرَّر جميع أحداث `<div>` القياسية: `onClick`، و`onScroll`، و`onMouseDown`، و`onMouseUp`، و`onMouseEnter`، و`onMouseLeave`، و`onMouseMove`، و`onMouseOver`، و`onMouseOut`، و`onKeyDown`، و`onKeyUp`، و`onFocus`، و`onBlur`، و`onTouchStart`، و`onTouchEnd`، و`onTouchMove`، و`onPointerDown`، و`onPointerUp`، و`onPointerEnter`، و`onPointerLeave`.

عمليًا، نادرًا ما تحتاج حاويات التخطيط إلى مستمعي أحداث DOM.

## التكوين العام

```ts
import { configHxBox } from '@hxbl/components';
configHxBox({ border: false });
```

## تخطيط البطاقة

#### Demo: advanced

```tsx
import {HxBox, HxButton, HxFlex, HxLabel} from '@hxbl/components';

export default () => (
	<HxBox border borderRadius="md" paddingX="md" paddingT="md" paddingB="md" style={{width: 260}}>
		<HxFlex direction="dir-y" gapY="sm" alignItems="start">
			<HxLabel text="Project settings"/>
			<HxLabel text="Manage members and permissions."/>
			<HxButton text="Open"/>
		</HxFlex>
	</HxBox>
);
```


#### Demo: basic

```tsx
import {HxBox, HxLabel} from '@hxbl/components';

export default () => (
	<HxBox border borderRadius="md" paddingX="md" paddingT="md" paddingB="md" style={{width: 240}}>
		<HxLabel text="Boxed content"/>
	</HxBox>
);
```

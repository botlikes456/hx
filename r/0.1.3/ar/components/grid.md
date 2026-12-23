# Grid

## الاستخدام الأساسي

حاوية CSS Grid. تُعرض عنصر `<div>`. يضبط العناصر الفرعية مواضع خلاياها باستخدام `gCols` (الامتداد)، و`gCol` (البداية)، و`gRow`، و`gRows`، و`gJustifySelf`، و`gAlignSelf`؛ كما تعمل السمات المكافئة `data-hx-grid-cell-*`.

```tsx
// Standard 12-column layout
<HxGrid columns={12} gapX="md" gapY="md">
  <HxDiv gCols={4}>Sidebar</HxDiv>
  <HxDiv gCols={8}>Main Content</HxDiv>
</HxGrid>

// 15-column with center alignment
<HxGrid columns={15} gapX="sm" justifyContent="center">
  <HxDiv gCols={5}>Column A</HxDiv>
  <HxDiv gCols={10}>Column B</HxDiv>
</HxGrid>

// With border, centered items
<HxGrid columns={12} border borderRadius="md" gapX="md" gapY="md">
  <HxDiv gCols={6}>Left</HxDiv>
  <HxDiv gCols={6}>Right</HxDiv>
</HxGrid>
```

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `columns` | `12 \| 15 \| 16` | `12` | عدد أعمدة الشبكة |
| `justifyItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch'` | `'normal'` | محاذاة العنصر على المحور المضمّن داخل خليته |
| `justifyContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | توزيع مسارات الشبكة على المحور المضمّن |
| `alignItems` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'baseline'` | `'normal'` | محاذاة العنصر على المحور الكتلي داخل صفّه |
| `alignContent` | `'normal' \| 'start' \| 'end' \| 'center' \| 'stretch' \| 'space-between' \| 'space-around' \| 'space-evenly'` | `'normal'` | توزيع الصفوف على المحور الكتلي |
| `border` | `boolean` | `false` | إظهار الحد |
| `borderRadius` | `HxBorderRadius` | — | نصف قطر الحدود |
| `gapX` | `HxGap` | `'md'` | الفراغ الأفقي |
| `gapY` | `HxGap` | — | الفراغ العمودي |
| `paddingX` / `paddingY` | `HxPadding` | — | الحشو الأفقي / العمودي |
| `paddingT` | `HxPadding` | — | الحشو العلوي |
| `paddingB` | `HxPadding` | — | الحشو السفلي |
| `$model` | `HxObject<T>` | — | نموذج تفاعلي (يُمرَّر تلقائيًا إلى العناصر الفرعية) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | مسار حقل النموذج |

## أحداث DOM الأصلية

تُمرَّر جميع أحداث `<div>` القياسية. بصفتها حاوية تخطيط، نادرًا ما تحتاج مستمعي أحداث DOM عمليًا.

## التكوين العام

```ts
import { configHxGrid } from '@hxbl/components';
configHxGrid({ columns: 12, gapX: 'md', borderRadius: 'md' });
```

## أعمدة موسّطة

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxGrid} from '@hxbl/components';

const model = ERO.reactive({});
const cell = {background: 'var(--hx-bg-color-hover)', padding: '8px 12px', borderRadius: 4};

export default () => (
	<HxGrid $model={model} columns={15} gapX="sm" justifyContent="center" style={{width: 420}}>
		<div data-hx-grid-cell-cols="5" style={cell}>5 / 15</div>
		<div data-hx-grid-cell-cols="10" style={cell}>10 / 15</div>
	</HxGrid>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxGrid} from '@hxbl/components';

const model = ERO.reactive({});
const cell = {
	background: 'var(--hx-bg-color-hover)',
	padding: '8px 12px',
	borderRadius: 4
};

export default () => (
	<HxGrid $model={model} columns={12} gapX="sm" gapY="sm" style={{width: 420}}>
		<div data-hx-grid-cell-cols="4" style={cell}>4 / 12</div>
		<div data-hx-grid-cell-cols="8" style={cell}>8 / 12</div>
		<div data-hx-grid-cell-cols="6" style={cell}>6 / 12</div>
		<div data-hx-grid-cell-cols="6" style={cell}>6 / 12</div>
	</HxGrid>
);
```

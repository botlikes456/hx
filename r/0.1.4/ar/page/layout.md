# التخطيط

تعكس عقد التخطيط مكوّنات التخطيط في HX. تقبل خصائص الحجم والتباعد والحدود وموضع الخلية المشتركة الموصوفة في [المفاهيم](/page/concepts)، بالإضافة إلى الخيارات الخاصة بالحاوية أدناه. تنشر حاويات flex وgrid وbox وpanel وbasic نموذجها (بعد حله عبر `$field` الخاص بها أولًا عند تعيينه) إلى عناصرها الفرعية.

## جذور الصفحة

جذر الصفحة هو عقدة `$hx-flex` أو `$hx-grid` الخارجية. ابنِه باستخدام مساحة الاسم `page` حتى يحصل الجذر على علامة `data-hx-page`:

```ts
page.flex({gapY: 'md'}, [...]);            // bare flex root; HxFlex defaults direction to dir-x
page.flex.horizontal({gapX: 'md'}, [...]); // dir-x
page.flex.vertical({gapY: 'md'}, [...]);   // dir-y
page.grid({gapX: 'md'}, [...]);            // columns default to 12
page.grid.c12([...]);
page.grid.c15([...]);
page.grid.c16([...]);
```

## `flex`

المُنشئات: `flex` و`flex.horizontal` و`flex.vertical`. استدعِ `flex(options?, children?)` أو `flex(children)`.

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | يُضبط بواسطة `flex.horizontal` (`dir-x`) و`flex.vertical` (`dir-y`)؛ لا تكتبه يدويًا أبدًا. |
| `wrap` | `boolean` | `true` | السماح للعناصر الفرعية بالالتفاف إلى أسطر متعددة. |
| `justifyContent` | flex justify value | `'normal'` | التوزيع على المحور الرئيسي (`start`، `end`، `center`، `normal`، `space-between`، `space-around`، `space-evenly`). |
| `alignItems` | flex align value | `'normal'` | المحاذاة على المحور المتقاطع (`start`، `end`، `center`، `baseline`، `stretch`، `normal`). |
| `alignContent` | flex align-content value | `'normal'` | التوزيع على المحور المتقاطع للأسطر الملتفة (`start`، `end`، `center`، `stretch`، `normal`، `space-between`، `space-around`). |
| `gapX`, `gapY` | `HxGap` | — | رموز الفجوة الأفقية/العمودية (`xs`، `sm`، `md`، `lg`، `xl`، `none`). |

يترك المُنشئ `flex` المجرد `direction` لـ `HxFlex`. تظهر خيارات التخطيط أيضًا كسمات `data-hx-*` على العنصر المعروض. يمكن للعناصر الفرعية استخدام `flexGrow` و`flexAlignSelf` لموضع كل خلية.

## `grid`

المُنشئات: `grid` و`grid.c12` و`grid.c15` و`grid.c16`. استدعِ `grid(options?, children?)` أو `grid(children)`.

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `columns` | `12 \| 15 \| 16` | `12` | يُكتب بواسطة `grid.c12`/`c15`/`c16`؛ ويتركه المُنشئ المجرد لـ `HxGrid`. |
| `justifyItems` | grid justify-items value | `'normal'` | محاذاة العناصر على المحور المضمّن (`start`، `end`، `center`، `stretch`، `normal`). |
| `justifyContent` | grid justify-content value | `'normal'` | توزيع الأعمدة (`start`، `end`، `center`، `stretch`، `normal`، `space-between`، `space-around`، `space-evenly`). |
| `alignItems` | `HxGridAlignItems` | `'normal'` | محاذاة العناصر على المحور الكتلي. |
| `alignContent` | `HxGridAlignContent` | `'normal'` | توزيع الصفوف. |
| `gapX`, `gapY` | `HxGap` | `gapX: 'md'` | فجوات الأعمدة والصفوف. |

تضع العناصر الفرعية نفسها باستخدام `gridColumn` و`gridColumnSpan` و`gridRow` و`gridRowSpan` و`gridJustifySelf` و`gridAlignSelf`:

```ts
grid.c12({gapX: 'md', gapY: 'sm'}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'}),
	button('Save', {gridColumnSpan: 12})
]);
```

## `box`

المُنشئ: `box(options?, children?)` أو `box(children)`.

حاوية تجميع `HxBox` مع خصائص الحجم والتباعد والحدود والخلية المشتركة. تنشر نموذجها المحلول إلى عناصرها الفرعية المباشرة، لذا يمكن للمدخلات المتداخلة حذف `$model`.

```ts
box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
	label('Profile'),
	input({$field: 'name', $label: 'Name'})
]);
```

## `panel`

المُنشئ: `panel(options?, children?)` و`panel(options)` و`panel(children)`.

لوحة قابلة للطي مع صف رأس وجسم grid. تُعرض العناصر الفرعية داخل `HxGrid` الخاص بالجسم وترث نموذج اللوحة.

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `title` | page content | — | عنوان اللوحة؛ يقبل عقدة صفحة متداخلة. |
| `collapsible` | `boolean` | `false` | ما إذا كانت اللوحة قابلة للطي. |
| `defaultCollapsed` | `boolean` | `false` | حالة الطي الأولية. |
| `restoreScroll` | `boolean` | `true` | استعادة موضع التمرير عند التبديل. |
| `headerJustifyContent` | flex justify value | `'space-between'` | محاذاة الرأس على المحور الرئيسي. |
| `headerAlignItems`, `headerAlignContent` | flex align values | `'start'` | محاذاة الرأس على المحور المتقاطع. |
| `headerGapX`, `headerGapY` | `HxGap` | — | فجوات الرأس. |
| `headerPaddingX`, `headerPaddingT`, `headerPaddingB` | `HxPadding` | — | رموز حشو الرأس. |
| `$header` | DOM groups object | — | `$attrs` و`$style` و`$events` لـ div الخاص بالرأس. |
| `bodyColumns` | `12 \| 15 \| 16` | `12` | عدد أعمدة grid للجسم. |
| `bodyJustifyItems`, `bodyJustifyContent`, `bodyAlignItems`, `bodyAlignContent` | grid alignment values | `'normal'` | محاذاة grid للجسم. |
| `bodyGapX`, `bodyGapY` | `HxGap` | — | فجوات الجسم. |
| `bodyPaddingX`, `bodyPaddingT`, `bodyPaddingB` | `HxPadding` | — | رموز حشو الجسم. |
| `$body` | DOM groups object | — | `$attrs` و`$style` و`$events` لـ grid الخاص بالجسم. |

```ts
panel({
	title: label('Customer details'),
	collapsible: true,
	bodyColumns: 12,
	bodyGapX: 'md',
	$field: 'customer'
}, [
	input({$field: 'name', gridColumnSpan: 6, $label: 'Name'}),
	input({$field: 'email', gridColumnSpan: 6, $label: 'Email'})
]);
```

## `separator`

المُنشئ: `separator(options?)`. عقدة طرفية بلا عناصر فرعية.

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | فاصل أفقي أو عمودي. |
| `color` | `HxColor` | — | رمز لون الفاصل. |
| `size` | `HxSize` | — | طول الخط (أفقي) أو الارتفاع العمودي. |

يُستخدم `marginX` / `marginY` للتباعد.

## `basic`

المُنشئ: `basic(tag, options?, children?)`.

يعرض عنصرًا أساسيًا دلاليًا من HX. `tag` أحد قيم `main` و`header` و`footer` و`nav` و`aside` و`section` و`article` و`blockquote` و`div` و`span` و`h1`-`h6` و`p` و`pre` و`code` و`ul` و`ol` و`li` و`dl` و`dd` و`dt` أو `fragment`.

لا تدعم العناصر الأساسية رموز الحجم/التباعد الخاصة بـ HxCommonProps ولا `$visible` ولا `$disabled`؛ إنها تقبل فقط `$model` ومجموعات `$attrs` / `$style` / `$events`. لا تزال معالجات `$events` تستخدم التوقيع `(event, model, context)`. تعرض الوسم `fragment` المكوّن `HxFragment` وتتطلب نموذجًا (خاصًا بها أو موروثًا).

```ts
basic('article', [
	basic('h1', ['Order details']),
	basic('p', ['Customer: ', label({$field: 'customer.name'})]),
	basic('ul', [basic('li', ['First item']), basic('li', ['Second item'])])
]);
```

## `icon`

المُنشئ: `icon(name, options?)`. `name` أحد 62 إعداد أيقونة مدمجًا (`ICON_NAMES` المُصدَّر من `@hxbl/page`). الأيقونات محتوى، ويُفضّل استخدامها داخل الأزرار والتسميات ولافتات التنبيه.

تقبل الأيقونات فقط `marginT`/`marginR`/`marginB`/`marginL` و`$style` و`$attrs` من نوع `data-hx-*` (كائن أو مصفوفة من أسماء `data-hx-*`). وهي لا تدعم الخصائص المشتركة الأخرى ولا التلميحات ولا معالجات الأحداث. راجع صفحة [الأيقونات](/components/icons) للقائمة الكاملة للإعدادات المسبقة.

```ts
flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
	icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
	label('Home')
]);
```

#### Demo: layout

```tsx
import {ERO} from '@hxbl/data';
import {basic, box, flex, grid, icon, input, label, page, panel, renderPage, separator} from '@hxbl/page';

const model = ERO.reactive({customer: {name: 'Ada Lovelace', email: 'ada@example.com'}});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		basic('header', [
			flex.horizontal({gapX: 'xs', alignItems: 'center'}, [
				icon('house', {marginR: 4, $style: {color: '#0088ff'}}),
				basic('h1', ['Customer card'])
			])
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			grid.c12({gapX: 'md', gapY: 'sm'}, [
				label('Profile', {gridColumnSpan: 12, color: 'primary', opaque: true, paddingX: 'sm', borderRadius: 'sm'}),
				input({$field: 'customer.name', gridColumnSpan: 6, $label: 'Name'}),
				input({$field: 'customer.email', gridColumnSpan: 6, $label: 'Email'})
			])
		]),
		separator({marginY: 'sm'}),
		panel({title: label('Preferences'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			label('Collapsible panel body in a 12-column grid', {gridColumnSpan: 12})
		])
	])
);
```

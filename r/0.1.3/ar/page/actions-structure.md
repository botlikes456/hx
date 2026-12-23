# الإجراءات والبنية

توثّق هذه الصفحة عناصر تحكم الإجراءات والعقد البنيوية التي تنظّم البيانات: الأزرار وقوائم القوائم المنسدلة وأشرطة الأزرار والتبويبات والجداول والترقيم.

## `button`

المُنشئ: `button(text, options?)`. `text` مطلوب ويمكن أن يكون سلسلة أو عقدة صفحة أو عقدة React.

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `color` | `HxColor` | `'primary'` | نظام الألوان. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | النمط المرئي. |
| `uppercase` | `boolean` | `true` | تحويل النص إلى أحرف كبيرة. يُتجاهل عند تحديد `$field` ما لم يتم تعيين `valueUseI18N`. |
| `valueUseI18N` | `boolean` | `false` | ترجمة النص المرتبط بالنموذج عند تعيين `$field`. |
| `$model`، `$field` | ربط النموذج | — | عند تعيين `$field`، يُقرأ نص الزر من حقل النموذج وتُتجاهل `text`. |

تدعم الأزرار `$visible` و`$disabled` و`$change`، وخصائص الحجم/المسافة/الحدود/الخلية المشتركة، ومجموعات DOM، و`$tooltip`. توضع النقرات في `$events.onClick`؛ ويتلقى المعالج `(event, model, context)` ويحميه حارس الحدث المتكرر (AEMT) للمكوّن.

```ts
button('Save', {
	color: 'primary',
	$events: {onClick: (_event, model) => save(model)}
});
button('Export', {$tooltip: 'Download the current page'});
```

انظر [Button](/components/button).

## `actions`

المُنشئ: `actions({tailing, leading?, ...options})`. `tailing` مطلوب.

قائمة إجراءات منسدلة بمشغّل قابل للتكوين وأزرار إجراءات مجمّعة في نافذة منبثقة.

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `tailing` | محتوى صفحة / مجموعات إجراءات | مطلوب | إجراءات النافذة المنبثقة: زر (أزرار)، أو مجموعة، أو مجموعات متشعبة؛ تشكّل المصفوفات المتشعبة مجموعات تفصل بينها فواصل. |
| `leading` | محتوى صفحة / مجموعات إجراءات | مشغّل قائمة أيقونات فقط | محتوى المشغّل: سلسلة، أو عقدة صفحة/عقدة React (`HxLabel`/`HxButton`)، أو مجموعة (مجموعات) إجراءات. |
| `color` | `HxColor` | `'primary'` | نظام ألوان المشغّل. |
| `variant` | `'solid' \| 'outline' \| 'ghost'` | `'solid'` | متغير المشغّل؛ `link` غير مدعوم. |
| `popupPosition` | `'top' \| 'bottom'` | — | موضع النافذة المنبثقة. |
| `popupAlignTo` | `'left' \| 'right'` | — | محاذاة النافذة المنبثقة نسبةً إلى المشغّل. |
| `zIndex`، `gapToEdge` | `number` | — | طبقة النافذة المنبثقة والفراغ عند حافة نافذة العرض. |
| `justifyContent`، `alignItems`، `alignContent` | قيم محاذاة flex | — | محاذاة حاوية الإجراءات المرنة. |
| `gapX`، `gapY` | `HxGap` | — | فراغات حاوية الإجراءات المرنة. |

تدعم `actions` الخاصية `$visible` و`$change` و`$disabled` وانتشار `$model`، وخصائص الحجم/المسافة/الحدود/الخلية المشتركة، ومجموعات DOM، و`$tooltip`. ليس لها `$field`.

```ts
actions({
	leading: 'Row actions',
	tailing: [
		button('Edit', {$events: {onClick: edit}}),
		button('Delete', {color: 'danger', $events: {onClick: remove}})
	],
	color: 'primary',
	variant: 'outline'
});
```

انظر [Actions](/components/actions).

## `buttonBar`

المُنشئات: `buttonBar(options?)` و`buttonBar.compact(options?)`.

شريط أزرار مرن بمجموعتَي بادئة وتذييل ومحاذاة تلقائية. تقبل `leading` و`tailing` محتوى صفحة أو مصفوفات من محتوى الصفحة.

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `leading`، `tailing` | محتوى صفحة أو مصفوفة | — | مجموعتا الأزرار البادئة والتذييلية. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-x'` | اتجاه تخطيط الشريط. |
| `wrap` | `boolean` | `true` | لف مجموعات الأزرار على عدة أسطر. |
| `alignItems`، `alignContent` | قيم محاذاة flex | — | محاذاة محتوى الشريط على المحور المتعامد. |
| `gapX`، `gapY` | `HxGap` | `'xs'` | الفراغات بين الأزرار. |
| `compact` | `boolean` | — | يُكتب بواسطة `buttonBar.compact`؛ يعرض `HxCompactButtonBar` بحشوة داخلية صفرية. |

المحاذاة تلقائية: `space-between` عند وجود المجموعتين، و`start` للبادئة فقط، و`end` للتذييل فقط. يقبل الشريط `$visible` و`$change` وخصائص التخطيط المشتركة ومجموعات DOM و`$tooltip`؛ وليس له `$disabled` أو `$field`.

```ts
buttonBar({
	leading: [button('Back', {variant: 'ghost'})],
	tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
});
buttonBar.compact({leading: button('Reset'), tailing: button('Publish', {color: 'success'})});
```

انظر [ButtonBar](/components/button-bar).

## `tabs`

المُنشئ: `tabs({content, ...options})`. `content` مصفوفة غير فارغة من واصفات التبويبات.

كل واصف تبويب هو `{mark?, header?, body?, defaultActive?, $visible?, $disabled?}`. تقبل `header` و`body` محتوى صفحة، لذا يمكن تضمين عقد الصفحات داخل التبويبات. تقبل `$visible`/`$disabled` لكل تبويب أشكال القيمة المنطقية والدالة والمراقب. تنشر عقدة tabs نموذجها إلى محتوى التبويب.

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `content` | `PageTab[]` | مطلوب | مصفوفة غير فارغة من `{mark, header, body, defaultActive, $visible, $disabled}`. |
| `contentContainerType` | `'grid' \| 'flex' \| 'block'` | `'grid'` | الحاوية المستخدمة لجسم التبويب. |
| `contentPaddingX`، `contentPaddingT`، `contentPaddingB` | رموز حشوة التبويب | — | الحشوة داخل منطقة محتوى التبويب. |
| `restoreScroll` | `boolean` | `true` | استعادة موضع التمرير عند تبديل التبويبات. |

تقبل `tabs` أيضًا خصائص الحدود والحجم/المسافة وموضع الخلية المشتركة، و`$visible` و`$change` و`$model` ومجموعات DOM و`$tooltip`؛ وليس لها `$disabled` أو `$field`.

```ts
tabs({
	content: [
		{mark: 'profile', header: 'Profile', body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [input({$field: 'name', gridColumnSpan: 6})]), defaultActive: true},
		{mark: 'notes', header: 'Notes', body: textarea({$field: 'notes'})},
		{mark: 'disabled', header: 'Disabled', body: label('Unavailable'), $disabled: true}
	]
});
```

القيمة الافتراضية `contentContainerType: 'grid'` تغلّف جسم كل تبويب في شبكة من 12 عمودًا، لذا يحتاج جسم الشبكة بعرض كامل إلى `gridColumnSpan: 12` (أو عيّن `contentContainerType: 'block'`).

انظر [Tabs](/components/tabs).

## `table`

المُنشئ: `table({headers, columns, $field, ...options})`. `headers` و`columns` و`$field` مطلوبة؛ ويمكن توريث `$model`.

قيمة النموذج عند `$field` هي مصفوفة الصفوف. تتلقى عقد الصفحات في محتوى الخلايا كل صف كـ `$model` الخاص بها، لذا تربط الخلايا حقول الصف بـ `$field` نسبةً إلى الصف. تقبل الرؤوس والخلايا والخيارات ومفاتيح i18n محتوى صفحة.

- `headers` — مصفوفة خلايا رأس؛ تقبل `title` محتوى صفحة، بالإضافة إلى خيارات رأس HxTable (`width`، ...).
- `columns` — مصفوفة إدخالات أعمدة `{content}` أو دالة `(tableModel, rows, row, rowIndex) => column entries`. يمكن أن تكون الأعمدة خلايا عادية أو متشعبة أو خلايا مجموعة تملأ السطر.

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `headers` | خلايا الرأس | مطلوب | تعريفات صف الرأس. |
| `columns` | إدخالات أعمدة أو دالة | مطلوب | عارضات الخلايا؛ يتلقى محتوى الصفحة كل صف كـ `$model`. |
| `$field` | سلسلة | مطلوب | مسار النموذج لمصفوفة الصفوف. |
| `columnGridLines`، `rowGridLines` | `boolean` | `false` | رؤية خطوط الشبكة. |
| `stripeRow` | `boolean` | `true` | خلفية صفوف متناوبة. |
| `scrollHeight` | `number` | — | ارتفاع حاوية التمرير. |
| `fixedStartColumns`، `fixedEndColumns` | `number` | — | تثبيت الأعمدة البادئة/التذييلية. |
| `rowIndex` | `boolean` | `false` | عرض عمود فهرس الصفوف. |
| `rowIndexMinWidth`، `rowIndexMaxWidth` | `number` | `40`، `48` | تحجيم عمود فهرس الصفوف. |
| `nestedRow`، `nestedRowOperatorWidth`، `nestedRowHover`، `nestedRowIndependentHover` | خيارات صفوف متشعبة | `32`، `false`، `true` | تخطيط الصفوف المتشعبة وسلوك التحويم. |
| `pagination` | تكوين ترقيم الجدول | — | تكوين متشعب لـ `HxPagination` بمفاتيح محتوى صفحة و`$field`/`$model` خاصين به. |
| `buttons` | تكوين أزرار الجدول | — | أزرار التذييل (`addInlineRow`، `removeSelectedRows`، `removeRenderedRows`، `removeAllRows`، `custom`). |
| `acrossPagesRemoveQueue` | `boolean` | `true` | الاحتفاظ بقائمة الإزالة عبر الصفحات. |
| `footerLayout` | `'page-start' \| 'page-end'` | `'page-end'` | تخطيط أزرار التذييل. |
| `sortColumns` | إدخالات أعمدة الفرز | — | يفعّل الفرز؛ الإدخالات تحمل `key`، و`text` محتوى صفحة، و`defaultMethod` (`asc`/`desc`). |
| `filterColumns` | إدخالات أعمدة التصفية | — | يفعّل التصفية؛ الإدخالات تحمل `key`، و`text` محتوى صفحة، و`type` (`words`، `select`، `m-select`، `range`)، و`defaultMethod` (`match`، `not-match`، `between`، `not-between`)، و`options` صفحة. |
| `fuzzyFilter` | `'none' \| 'change' \| 'enter' \| 'enter+blur'` | `'none'` | وضع تشغيل البحث الضبابي. |
| `onCriteriaChanged` | دالة | — | جلب من الخادم عند تغيّر معايير الفرز/التصفية/البحث الضبابي/الترقيم. |
| `renderPrepare` | دالة | — | تجهيز الصفوف من جهة العميل للفرز والتصفية والبحث الضبابي والترقيم. |
| `renderAsForm`، `ignoreHeaders` | `boolean` | — | أوضاع عرض النموذج / حذف الرأس. |
| `sortPopupZIndex`، `sortPopupGapToEdge`، `filterPopupZIndex`، `filterPopupGapToEdge` | `number` | — | إعدادات طبقة النوافذ المنبثقة للوحات الفرز/التصفية. |
| `noDataKey`، `fuzzyPlaceholderKey`، `sortPopupConfirmKey`، ... | محتوى صفحة | افتراضيات i18n | تقبل كل مفاتيح نص الجدول محتوى صفحة؛ والافتراضيات هي مفاتيح `~HxCommon.Table*` / `~HxCommon.*Button`. |
| حقول `$check` | حقول with-check | — | غلاف التحقق؛ يُركّب عبر `HxWithCheckWithSupplyOn` لأنه لا يوجد غلاف جدول مبني مسبقًا. |
| حقول `$label` | حقول with-label | — | صف التسمية. |

يجمع العرض من جهة العميل `renderPrepare` مع كائن `pagination` المتشعب؛ ويبدّل العرض من جهة الخادم الصفوف عبر `onCriteriaChanged`. ليس للجدول `$disabled`. انظر [Table](/components/table) لأشكال المعايير الكاملة وعقد التجهيز.

```ts
table({
	$field: 'orders',
	rowIndex: true,
	headers: [{title: 'Order', width: 120}, {title: 'Customer'}, {title: 'Actions'}],
	columns: [
		{content: label({$field: 'id'})},
		{content: label({$field: 'customer'})},
		{content: actions({tailing: button('Edit', {$events: {onClick: edit}}), leading: 'Manage'})}
	],
	sortColumns: [{key: 'customer', text: 'Customer'}],
	fuzzyFilter: 'change'
});
```

## `pagination`

المُنشئ: `pagination({$model?, $field?, ...options})`. `$model` مطلوب ما لم يُورث؛ و`$field` اختياري.

يحمل النموذج (أو الكائن الفرعي عند `$field`) حقول `HxPaginationData`: `pageNumber` و`pageSize` و`totalPages` و`totalItems`.

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `allowedPageSizes` | `[number, ...number[]]` | — | القيم المعروضة في منتقي حجم الصفحة. |
| `showPageSize` | `boolean` | `false` | عرض منتقي حجم الصفحة. |
| `read` / `write` | دالة | — | تخصيص تخزين الترقيم. |
| `onPageNumberChange` | دالة رد اتصال غير متزامنة | — | دالة رد اتصال تغيير رقم الصفحة؛ يمكنها الرفض للتراجع. |
| `onPageSizeChange` | دالة رد اتصال غير متزامنة | — | دالة رد اتصال تغيير حجم الصفحة؛ يمكنها الرفض للتراجع. |
| `onPageChanged` | دالة رد اتصال غير متزامنة | — | دالة رد اتصال تغيير الصفحة المدمجة. |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | موضع مؤشر التحميل. |
| `ofTotalPagesKey`، `perPageKey`، `totalItemsKey1`، `totalItemsKey2`، `totalCommaKey` | محتوى صفحة | افتراضيات i18n | مفاتيح نص الإجمالي/الصفحة. |
| `alignContent` | قيمة align-content لـ flex | — | تخطيط محتوى الترقيم. |
| `gapX`، `gapY` | `HxGap` | `gapX: 'xs'` | الفراغات بين عناصر تحكم الترقيم. |

تدعم عقدة الترقيم `$visible` و`$change` و`$model`/`$field` وخصائص flex/التخطيط المشتركة ومجموعات DOM و`$tooltip`. ولا تدعم `$disabled`. انظر [Pagination](/components/pagination).

```ts
pagination({
	$field: 'paging',
	allowedPageSizes: [10, 20, 50],
	showPageSize: true,
	onPageChanged: async () => (void 0)
});
```

#### Demo: structure

```tsx
import {ERO} from '@hxbl/data';
import {
	actions,
	badge,
	box,
	button,
	buttonBar,
	flex,
	grid,
	input,
	label,
	page,
	pagination,
	panel,
	renderPage,
	table,
	tabs
} from '@hxbl/page';

const model = ERO.reactive({
	selected: 'None',
	profile: {name: 'Ada Lovelace', email: 'ada@example.com'},
	orders: [
		{id: 'SO-1001', customer: 'Ada Lovelace', status: 'Open'},
		{id: 'SO-1002', customer: 'Grace Hopper', status: 'Shipped'},
		{id: 'SO-1003', customer: 'Alan Turing', status: 'Open'}
	],
	paging: {pageNumber: 1, pageSize: 10, totalPages: 4, totalItems: 36}
});

const mark = (name: string) => (_event: unknown, boundModel: unknown) => {
	if (boundModel != null) {
		const target = boundModel as {selected?: string};
		target.selected = name;
	}
};

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		flex.horizontal({gapX: 'sm', wrap: true, alignItems: 'center'}, [
			actions({
				leading: 'Row actions',
				tailing: [
					button('Edit', {$events: {onClick: mark('edit')}}),
					button('Delete', {color: 'danger', $events: {onClick: mark('delete')}})
				]
			}),
			label('Last action:'),
			label({$field: 'selected', color: 'success', opaque: true, paddingX: 'sm', borderRadius: 'sm'})
		]),
		buttonBar({
			leading: [button('Back', {variant: 'ghost'})],
			tailing: [button('Cancel', {variant: 'outline'}), button('Save', {color: 'primary'})]
		}),
		panel({title: label('Customer'), collapsible: true, bodyColumns: 12, bodyGapX: 'md'}, [
			tabs({
				gridColumnSpan: 12,
				content: [
					{
						mark: 'profile',
						header: 'Profile',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							input({$field: 'profile.name', gridColumnSpan: 6, $label: 'Name'}),
							input({$field: 'profile.email', gridColumnSpan: 6, $label: 'Email'})
						]),
						defaultActive: true
					},
					{
						mark: 'orders',
						header: 'Orders',
						body: grid.c12({gridColumnSpan: 12, gapX: 'md'}, [
							table({
								$field: 'orders',
								gridColumnSpan: 12,
								rowIndex: true,
								headers: [{title: 'Order', width: 110}, {title: 'Customer'}, {title: 'Status'}],
								columns: [
									{content: label({$field: 'id'})},
									{content: label({$field: 'customer'})},
									{content: badge({$field: 'status', color: 'info', variant: 'outline'})}
								]
							})
						])
					}
				]
			})
		]),
		box({border: true, borderRadius: 'md', paddingX: 'md', paddingY: 'sm'}, [
			pagination({
				$field: 'paging',
				allowedPageSizes: [10, 20, 50],
				showPageSize: true
			})
		])
	])
);
```

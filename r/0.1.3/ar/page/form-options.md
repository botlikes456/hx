# خيارات النماذج والمنتقيات

تغطي هذه الصفحة عناصر التحكم القائمة على الخيارات، ومنتقيات التاريخ/الوقت، والرفع. مثل حقول النماذج، ترتبط بنموذج تفاعلي عبر `$field` (مع قابلية توريث `$model`)، وتدعم حقول with-check وwith-label المذكورة أدناه، وتقبل مجموعات DOM و`$tooltip` حيثما يسمح مكوّنها بذلك.

## مصادر الخيارات المشتركة

تشترك `mCheckbox` و`mRadio` و`select` و`mSelect` و`optionsLabel` في نموذج خيارات واحد.

الخيار هو `{value, label, selectedLabel?, $visible?, $disabled?}`. تقبل `label` و`selectedLabel` محتوى صفحة (سلاسل، وعقد صفحات، وعقد React).

`options` مطلوب ويقبل:

- مصفوفة ثابتة من الخيارات؛ أو
- دالة مزوّد متزامنة/غير متزامنة `(model, context) => options | Promise<options>`.

يتلقى المزوّد النموذج وسياق HX، لذا يمكنه قراءة النموذج المرتبط. استخدم `optionsDependsOn` (مسار أو مصفوفة مسارات) لإعادة تحميل الخيارات الديناميكية عند تغيّر مسارات النموذج. يتحكم `onOptionsChange` في ما يحدث عند تغيّر الخيارات: `'none'` أو `'clear'` (الافتراضي) أو دالة تعيين `(options) => option | undefined`.

تقبل حقول نص التحميل/الفراغ محتوى صفحة وافتراضيًا مفاتيح i18n الخاصة بـ HX: `optionsOnLoadKey` (`~HxCommon.SelectOptionsOnLoad`) و`noOptionsKey` (`~HxCommon.SelectNoOptions`).

## `mCheckbox`

المُنشئ: `mCheckbox(options)`. `options` و`$field` مطلوبان.

مجموعة مربعات اختيار متعددة الخيارات. قيمة النموذج المرتبطة هي مصفوفة من القيم المحددة.

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `options` | مصدر الخيارات | مطلوب | مصفوفة ثابتة أو دالة مزوّد. |
| `$field` | سلسلة | مطلوب | مسار النموذج المرتبط بمصفوفة القيم المحددة. |
| `optionsDependsOn` | سلسلة \| سلسلة[] | — | المسارات التي تعيد تحميل الخيارات الديناميكية. |
| `onOptionsChange` | `'none' \| 'clear' \| fn` | `'clear'` | السلوك عند تغيّر الخيارات. |
| `toModel` / `fromModel` | دالة | — | التحويل بين مصفوفة قيمة عنصر التحكم وقيمة النموذج المخزنة. |
| `maxChecked` | `number` | — | الحد الأقصى لعدد الخيارات التي يمكن تحديدها. |
| `direction` | `'dir-x' \| 'dir-y'` | `'dir-y'` | اتجاه تخطيط المجموعة. |
| `lanes` | `number` | — | عدد المسارات في التخطيط. |
| `gapX`، `gapY` | `HxGap` | — | الفراغات بين الخيارات. |
| `enterToSwitchValue` | `boolean` | — | ما إذا كان Enter يبدّل خيارًا. |
| `spaceToSwitchValue` | `boolean` | — | ما إذا كانت المسافة تبدّل خيارًا. |
| `optionsOnLoadKey`، `noOptionsKey` | محتوى صفحة | افتراضيات i18n | نص التحميل/الفراغ. |
| حقول `$check` | حقول with-check | — | غلاف التحقق والرسالة. |
| حقول `$label` | حقول with-label | — | صف التسمية. |

```ts
mCheckbox({
	$field: 'tags',
	options: [
		{value: 'a', label: label('Alpha')},
		{value: 'b', label: 'Beta'},
		{value: 'c', label: 'Gamma'}
	],
	direction: 'dir-x',
	maxChecked: 2,
	$label: 'Tags'
});
```

انظر [MCheckbox](/components/mcheckbox).

## `mRadio`

المُنشئ: `mRadio(options)`. `options` و`$field` مطلوبان.

مجموعة أزرار راديو متعددة الخيارات. قيمة النموذج المرتبطة هي قيمة الخيار المحدد.

تقبل حقول مصدر الخيارات نفسها التي يقبلها `mCheckbox` (`options` و`optionsDependsOn` و`onOptionsChange` و`direction` الافتراضي `'dir-y'` و`lanes` و`gapX` و`gapY` و`enterToSwitchValue` و`spaceToSwitchValue` و`optionsOnLoadKey` و`noOptionsKey` وحقول `$check` وحقول `$label`). لا تقبل `mRadio` الخاصيتين `toModel`/`fromModel` ولا `maxChecked`.

```ts
mRadio({
	$field: 'tier',
	options: [
		{value: 'basic', label: 'Basic'},
		{value: 'pro', label: 'Pro'}
	],
	direction: 'dir-x',
	lanes: 2,
	$label: 'Tier'
});
```

انظر [MRadio](/components/mradio).

## `select`

المُنشئ: `select(options)`. `options` و`$field` مطلوبان.

قائمة منسدلة أحادية الاختيار بخيارات ثابتة أو متزامنة أو غير متزامنة، وتصفية، وفرز، وموضع للنافذة المنبثقة، ودعم للوحة المفاتيح، وأغلفة اختيارية للتحقق/التسمية.

الخيارات الشائعة: `options`، `optionsDependsOn`، `onOptionsChange` (الافتراضي `'clear'`)، `clearable`، `filter`، `sort`، `selectedLabel`، `downIcon`، `placeholder` (الافتراضي `true`)، `placeholderKey` (`~HxCommon.SelectPlaceholder`)، `filterPlaceholderKey` (`~HxCommon.SelectFilterPlaceholder`)، `optionsOnLoadKey`، `noOptionsKey`، `showSelectedOnPopupOpen` (الافتراضي `true`)، `filterWhenOptionExceed` (الافتراضي `8`)، `minPopupWidth`، `maxPopupHeight` (الافتراضي `258`)، `zIndex`، `gapToEdge`، `sameWidthAtMinimum` (الافتراضي `true`)، `enterToOpenPopup` (الافتراضي `false`)، `spaceToOpenPopup` (الافتراضي `true`)، `popupPosition` (`top`/`bottom`)، `popupAlignTo` (`left`/`right`)، وحقول `$check` وحقول `$label`.

```ts
select({
	$field: 'selected',
	options: loadOptions,
	optionsDependsOn: ['category'],
	clearable: true,
	filter: true,
	sort: true,
	$label: 'Fruit',
	$check: {handle: (_event, model) => (model.selected ? undefined : 'Required')}
});
```

انظر [Select](/components/select).

## `mSelect`

المُنشئ: `mSelect(options)`. `options` و`$field` مطلوبان.

قائمة منسدلة متعددة الاختيار. قيمة النموذج مصفوفة (أو تُحوَّل عبر `toModel`/`fromModel`). تشارك خيارات `select` وتضيف:

- `compact` — عرض مدمج للقيم المحددة.
- `toModel` / `fromModel` — التحويل بين مصفوفة القيم وقيمة النموذج المخزنة.
- `selectedLabel` — عارض مخصص للتسمية المحددة.
- `clearable` افتراضيًا `true` (بينما `select` افتراضيًا `false`).

```ts
mSelect({
	$field: 'multiple',
	options: fruitOptions,
	clearable: true,
	filter: true,
	sort: true,
	$label: 'Fruits'
});
```

انظر [MSelect](/components/mselect).

## منتقيات التاريخ والوقت

المُنشئات: `datetime(options)` و`date(options)` و`time(options)`. `$field` مطلوب؛ ويمكن توريث `$model`.

تعرض الثلاثة `HxDateTimePicker` (أو تركيب with-check / with-label) مع حقل إدخال منسق ونافذة منبثقة للتقويم/الوقت. تنسيقات العرض الافتراضية حسب النوع:

| العقدة | `displayFormat` الافتراضي |
| --- | --- |
| `datetime` | `@d/ymd :hns` |
| `date` | `@d/ymd` |
| `time` | `@d:hns` |

إذا لم يغطِّ `displayFormat`/`availableParts` تاريخًا كاملًا أو تسلسل وقت صالحًا، يتدهور المنتقي إلى `HxFormatInput`. يتبع تنسيق قيمة النموذج افتراضيات جذر datetime/date/time المكوّنة ما لم يتم تعيين `valueFormat`.

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `displayFormat` | سلسلة أو دالة تنسيق | افتراضي النوع | نمط عرض Hx (`@d...`)، أو سلسلة تنسيق dayjs، أو دالة تُرجع ReactNode. |
| `availableParts` | `HxDateTimeRelatedFormat` | — | أجزاء التاريخ/الوقت المتاحة عندما يكون `displayFormat` سلسلة أو دالة تنسيق. |
| `defaultValue` | أجزاء افتراضية | — | تُستخدم عندما تكون قيمة النموذج مفقودة ولإكمال القيم الجزئية. |
| `valueFormat` | `HxDateTimeRelatedFormat` | الافتراضي المكوّن | تنسيق قيمة النموذج. |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | أول يوم في الأسبوع. |
| `weekendDays` | قائمة أيام نهاية الأسبوع | `'default'` | الأيام المميزة كنهاية أسبوع. |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | لغة التقويم؛ `'gregory'` يفرض التقويم الميلادي. |
| `enterToOpenPopup` | `boolean` | `false` | ما إذا كان Enter يفتح النافذة المنبثقة. |
| `spaceToOpenPopup` | `boolean` | `true` | ما إذا كانت المسافة تفتح النافذة المنبثقة. |
| `popupPosition` | `'top' \| 'bottom'` | — | موضع النافذة المنبثقة. |
| `popupAlignTo` | `'left' \| 'right'` | — | محاذاة النافذة المنبثقة. |
| `clearable` | `boolean` | `false` | ما إذا كان يمكن مسح القيمة. |
| `placeholder` | `boolean` | `true` | عرض نص العنصر النائب عند الفراغ. |
| `placeholderKey` | محتوى صفحة | `~HxCommon.DtpPlaceholder` | محتوى العنصر النائب. |
| `calendarIcon` | محتوى صفحة | — | أيقونة تقويم مخصصة. |
| `zIndex`، `gapToEdge` | `number` | — | طبقات النافذة المنبثقة والفراغ عند الحافة. |
| `startOfDayKey`، `noonOfDayKey`، `endOfDayKey`، `todayKey`، `clearKey`، `confirmKey` | محتوى صفحة | افتراضيات i18n | محتويات أزرار إجراءات النافذة المنبثقة. |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | ما إذا كانت تغييرات القيمة تتزامن مع النموذج فورًا أو عند التأكيد. |
| حقول `$check` | حقول with-check | — | غلاف التحقق والرسالة. |
| حقول `$label` | حقول with-label | — | صف التسمية. |

```ts
datetime({$field: 'createdAt', $label: 'Created at', clearable: true});
date({$field: 'dueDate', $label: 'Due date', firstDayOfWeek: 'mon'});
time({$field: 'reminder', $label: 'Reminder', valueSyncMode: 'immediate'});
```

انظر [DateTimePicker](/components/date-time-picker).

## `upload`

المُنشئ: `upload(options)`. `upload` و`download` و`$field` مطلوبة.

يخزن النموذج مصفوفة من قيم `HxUploadFile`. تحوّل `read`/`write` تخزين النموذج؛ وتنفّذ `upload`/`download`/`preview`/`thumbnail` الإدخال/الإخراج.

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `upload` | دالة | مطلوب | رفع الملفات وإرجاع إدخالات ملفات الرفع. |
| `download` | دالة | مطلوب | تنزيل ملف مخزن. |
| `$field` | سلسلة | مطلوب | مسار النموذج المرتبط بمصفوفة الملفات. |
| `color` | `HxUploadColor` | `'primary'` | نظام الألوان. |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link' \| 'dnd' \| 'gallery'` | `'solid'` | عرض الزر أو السحب والإفلات أو المعرض. |
| `maxFileCount` | `number` | — | الحد الأقصى لعدد الملفات. |
| `maxFileSize` | `number` | — | الحد الأقصى لحجم الملف. |
| `accept` | `string \| string[]` | — | أنواع MIME/الامتدادات المقبولة. |
| `capture` | `boolean \| 'environment' \| 'user'` | — | تلميح الالتقاط الأصلي. |
| `read` / `write` | دالة | — | تحويل تخزين النموذج. |
| `preview` / `thumbnail` | دالة | — | مزوّدو معاينة الملف / الصورة المصغرة. |
| `buttonUploadKey`، `galleryUploadKey`، `dndUploadKey`، `dndDescKey` | محتوى صفحة | افتراضيات i18n | نص زر/منطقة الرفع. |
| `$check`، `alwaysKeepMessageDOM`، `$checkMsg` | حقول with-check | — | التحقق؛ يدعم الرفع `$check` و`$checkMsg` ولكن **ليس** `$checkBox`. |
| `$label`، `$labelTooltip`، `$labelBox` | حقول with-label | — | صف التسمية. |

```ts
upload({
	$field: 'documents',
	upload: uploadFiles,
	download: downloadFile,
	variant: 'dnd',
	$label: 'Documents'
});
```

انظر [Upload](/components/upload).

#### Demo: options

```tsx
import {ERO} from '@hxbl/data';
import {
	date,
	datetime,
	flex,
	grid,
	label,
	mCheckbox,
	mRadio,
	mSelect,
	optionsLabel,
	page,
	renderPage,
	select,
	time,
	upload
} from '@hxbl/page';

const model = ERO.reactive({
	tags: ['a'],
	tier: 'pro',
	selected: 'a',
	multiple: ['a'],
	createdAt: '2026-01-15T10:30:00',
	dueDate: '2026-02-03',
	reminder: '09:00:00',
	documents: [] as Array<{name: string}>
});

const options = () => [
	{value: 'a', label: label('Alpha'), selectedLabel: label('Alpha (selected)')},
	{value: 'b', label: 'Beta'},
	{value: 'c', label: 'Gamma'}
];

const uploadFiles = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size, mimeType: file.type},
	upload: async () => ({name: file.name, size: file.size, mimeType: file.type})
}));
const downloadFile = async () => (void 0);

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			mCheckbox({
				$field: 'tags',
				options: options(),
				direction: 'dir-x',
				lanes: 3,
				maxChecked: 2,
				gridColumnSpan: 6,
				$label: 'Tags'
			}),
			mRadio({
				$field: 'tier',
				options: [
					{value: 'basic', label: 'Basic'},
					{value: 'pro', label: 'Pro'},
					{value: 'enterprise', label: 'Enterprise'}
				],
				direction: 'dir-x',
				gridColumnSpan: 6,
				$label: 'Tier'
			}),
			select({
				$field: 'selected',
				options: options(),
				clearable: true,
				filter: true,
				sort: true,
				gridColumnSpan: 6,
				$label: 'Select'
			}),
			mSelect({
				$field: 'multiple',
				options: options(),
				compact: false,
				clearable: true,
				gridColumnSpan: 6,
				$label: 'Multi-select'
			}),
			datetime({$field: 'createdAt', gridColumnSpan: 4, $label: 'Datetime'}),
			date({$field: 'dueDate', gridColumnSpan: 4, $label: 'Date'}),
			time({$field: 'reminder', gridColumnSpan: 4, $label: 'Time'})
		]),
		flex.horizontal({gapX: 'md', wrap: true, alignItems: 'center'}, [
			optionsLabel({$field: 'selected', options: options(), $label: 'Selected option'}),
			label('Tags:'),
			label({$field: 'tags'})
		]),
		upload({
			$field: 'documents',
			upload: uploadFiles,
			download: downloadFile,
			variant: 'dnd',
			$label: 'Documents'
		})
	])
);
```

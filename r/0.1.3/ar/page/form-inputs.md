# حقول النماذج

ترتبط عقد عناصر تحكم النماذج مباشرةً بنموذج تفاعلي: `$field` مطلوب ويسمّي مسار القراءة/الكتابة، بينما يمكن حذف `$model` عند توريثه من حاوية سابقة (`flex` أو `grid` أو `box` أو `panel` أو `tabs` أو `basic`). تدعم جميعها `$visible` و`$disabled` و`$change` وحقول with-label وحقول with-check الموصوفة في [المفاهيم](/page/concepts)، ما لم يُذكر خلاف ذلك.

## `input`

المُنشئات: `input(options)` و`input.text(options)` و`input.pwd(options)`.

- تترك `input` الخاصية `type` لـ `HxInput`؛ وتكتب `input.text` القيمة `text`؛ وتكتب `input.pwd` القيمة `password`.
- `input.number(pattern, options)` و`input.integer(pattern, options)` و`input.datetime(pattern, options)` هي مصانع حقول تنسيق موصوفة أدناه؛ وهي متاحة أيضًا على كائن مساحة الأسماء `input` نفسه.

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `$model` | `HxObject` | — | نموذج تفاعلي؛ يمكن توريثه. |
| `$field` | سلسلة | مطلوب | مسار الحقل للربط. |
| `placeholder` | محتوى صفحة | — | العنصر النائب المعروض عند الفراغ؛ تحافظ السلاسل على دلالات i18n لـ `~key`. |
| `prefix`، `suffix` | مصفوفات محتوى صفحة | — | المحتوى المعروض قبل/بعد حقل الإدخال داخل غلاف HxInputBox. |
| `selectAll` | `boolean` | `true` | تحديد كل النص عند التركيز. |
| `emitChangeOnBlur` | `boolean` | `false` | تحديث النموذج فقط عند فقد التركيز أو الضغط على Enter؛ وإلا طبّق `emitChangeDelay`. |
| `emitChangeDelay` | `number` | `150` | مهلة التثبيت بالمللي ثانية قبل الالتزام؛ تُقيّد القيم السالبة عند `0`. |
| `toModel` | `(value, context) => any` | — | تحويل قيمة العرض إلى قيمة النموذج المخزنة. |
| `fromModel` | `(value, context) => string` | — | تحويل قيمة النموذج إلى قيمة العرض. |
| `$box` | كائن مجموعات DOM | — | `$attrs` / `$style` / `$events` لعنصر div الغلاف HxInputBox. |
| `$check`، `alwaysKeepMessageDOM`، `$checkBox`، `$checkMsg` | حقول with-check | — | غلاف with-check ورسالة التحقق. |
| `$label`، `$labelTooltip`، `$labelBox` | حقول with-label | — | صف التسمية فوق حقل الإدخال. |

يختار العرض تلقائيًا مكوّن HX الصحيح: `HxInput` العادي، أو `HxWithCheckInput`، أو تركيب `HxWithLabel` / `HxWithLabel(HxWithCheckInput)` المقابل.

### تسميات البادئة واللاحقة المدمجة

للزخارف المدمجة، غلّف المحتوى في `label(...)` ومرّر خطافات النمط الاختيارية عبر `$attrs`:

```ts
input.number('@ngd8f2x', {
	$field: 'price',
	$label: 'Price',
	prefix: [
		label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
		label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
	],
	suffix: [
		label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})
	]
});
```

- `data-hx-label-input-embed` — كل `HxLabel` مدمج داخل بادئة/لاحقة.
- `data-hx-label-input-prefix` / `data-hx-label-input-suffix` — تسميات النص فقط في ذلك الجانب (أبدًا تسميات الأيقونات). تحذف تسميات النص المتجاورة في الجانب نفسه الحشوة المكررة تلقائيًا.
- `data-hx-label-svg-icon` — تسميات أيقونات فقط مدمجة؛ ادمجها مع `data-hx-label-input-embed` فقط.
- إذا احتاجت أي سمة إلى قيمة، استخدم الشكل الكائني مع `emptyValued` للأعلام.

تعمل السمات نفسها على `input` وعقد حقول التنسيق لأن جميعها تُعرض عبر `HxInputBox`. انظر [مكوّن Input](/components/input) و[Format Input](/components/format-input).

## مدخلات التنسيق

المُنشئات:

```ts
input.number(pattern, options);    // @n... number pattern or parsed number pattern
input.integer(pattern, options);   // @i... integer pattern or parsed integer pattern
input.datetime(pattern, options);  // @d... datetime pattern or parsed datetime pattern
```

النمط هو الوسيط الأول؛ و`$field` مطلوب في `options`. تقبل خيارات الإدخال الشائعة نفسها التي يقبلها `input` (`placeholder`، `prefix`، `suffix`، `selectAll`، `emitChangeOnBlur`، `emitChangeDelay`، `toModel`، `fromModel`، `$box`، حقول `$check`، حقول `$label`) وتضيف:

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `pattern` | سلسلة نمط أو نمط محلل | مطلوب | نمط `@n...` أو `@i...` أو `@d...`. |
| `valueFormat` | `HxDateTimeRelatedFormat` | — | تنسيق قيمة نموذج نمط التاريخ والوقت؛ صالح لأنماط التاريخ والوقت فقط. |
| `defaultValue` | افتراضي زمني | — | الأجزاء الافتراضية لنمط التاريخ والوقت؛ صالحة لأنماط التاريخ والوقت فقط. |
| `charPlaceholderOnEmpty` | `boolean` | — | عرض عناصر نائبة بخط سفلي عندما يكون حقل نمط التاريخ والوقت فارغًا؛ صالح لأنماط التاريخ والوقت فقط. |

يتحقق التحقق أيضًا من الخيارات الخاصة بالنمط: تُرفض `valueFormat` و`defaultValue` و`charPlaceholderOnEmpty` على أنماط الأرقام والأعداد الصحيحة. تعرض العقدة `HxFormatInput`، أو تركيبات with-check / with-label حسب الحاجة.

```ts
input.number('@ngd8f2x', {$field: 'price', $label: 'Unit price'});
input.integer({type: 'integer', min: 0, max: 999, padZero: true}, {$field: 'quantity', $label: 'Quantity'});
input.datetime('@d/ymd :hns', {
	$field: 'createdAt',
	valueFormat: 'y-m-dTh:n:s',
	defaultValue: 'y2026m1d1h0n0s0',
	charPlaceholderOnEmpty: true
});
```

لصيغة النمط، انظر وثائق [Format Input](/components/format-input).

## `textarea`

المُنشئ: `textarea(options)`. `$field` مطلوب؛ ويمكن توريث `$model`.

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `rows` | `number` | `5` | الصفوف المرئية الأولية. |
| `autoRows` | `boolean \| number` | — | سلوك النمو التلقائي؛ الرقم يحدد سقف الصفوف. |
| `resize` | `'none' \| 'both' \| 'dir-x' \| 'dir-y'` | `'none'` | سلوك تغيير الحجم في CSS. |
| `charLimit` | `number` | — | الحد الأقصى لعدد الأحرف. |
| `placeholder` | محتوى صفحة | — | نص العنصر النائب. |
| `selectAll` | `boolean` | `true` | تحديد كل النص عند التركيز. |
| `emitChangeOnBlur` | `boolean` | `false` | الالتزام عند فقد التركيز/Enter فقط. |
| `emitChangeDelay` | `number` | `150` | مهلة التثبيت بالمللي ثانية. |
| `$box` | كائن مجموعات DOM | — | مجموعات DOM لعنصر div الغلاف؛ مع التحقق، تُدمج `$checkBox` فيه. |
| `$check`، `alwaysKeepMessageDOM`، `$checkBox`، `$checkMsg` | حقول with-check | — | غلاف التحقق والرسالة. |
| `$label`، `$labelTooltip`، `$labelBox` | حقول with-label | — | صف التسمية. |

يعرض `HxTextarea` أو `HxWithCheckTextarea` أو تركيب with-label. انظر [Textarea](/components/textarea).

## `checkbox`

المُنشئ: `checkbox(text?, options?)` أو `checkbox(options)`. `$field` مطلوب؛ ويمكن توريث `$model`.

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `text` | محتوى صفحة | — | نص التسمية أو عقدة صفحة أو عقدة React؛ وسيط أول اختياري للمُنشئ. |
| `values` | `HxCheckboxValuePair` | `[true, false]` | زوج قيمة المحدد/غير المحدد. والعنصر الثالث هو محمول يحدد ما إذا كانت قيمة النموذج محددة. |
| `enterToSwitchValue` | `boolean` | `false` | ما إذا كان Enter يبدّل القيمة. |
| `spaceToSwitchValue` | `boolean` | `true` | ما إذا كانت المسافة تبدّل القيمة. |
| حقول `$check` | حقول with-check | — | غلاف التحقق والرسالة. |
| حقول `$label` | حقول with-label | — | صف التسمية. |

```ts
checkbox('Accept terms', {
	$field: 'accepted',
	$check: {handle: (_event, model) => (model.accepted ? undefined : 'Required')}
});
checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']});
```

يعرض `HxCheckbox` أو `HxWithCheckCheckbox` مع تغليف with-label اختياري. انظر [Checkbox](/components/checkbox).

## `radio`

المُنشئ: `radio(text?, options?)` أو `radio(options)`. `$field` مطلوب؛ ويمكن توريث `$model`.

| الخيار | النوع | الافتراضي | الوصف |
| --- | --- | --- | --- |
| `text` | محتوى صفحة | — | نص التسمية أو عقدة صفحة أو عقدة React؛ وسيط أول اختياري للمُنشئ. |
| `values` | `HxRadioValuePair` | `[true, false]` | زوج قيمة المحدد/غير المحدد، مع محمول اختياري. |
| `allowUnchecked` | `boolean` | `false` | السماح بمسح زر راديو محدد بالفعل. |
| `enterToSwitchValue` | `boolean` | `false` | ما إذا كان Enter يحدد زر الراديو. |
| `spaceToSwitchValue` | `boolean` | `true` | ما إذا كانت المسافة تحدد زر الراديو. |
| حقول `$check` | حقول with-check | — | غلاف التحقق والرسالة. |
| حقول `$label` | حقول with-label | — | صف التسمية. |

```ts
radio('Standard', {$field: 'tier', values: ['standard', 'gold']});
radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true});
```

يعرض `HxRadio` أو `HxWithCheckRadio` مع تغليف with-label اختياري. انظر [Radio](/components/radio).

#### Demo: inputs

```tsx
import {ERO} from '@hxbl/data';
import {checkbox, flex, grid, icon, input, label, page, radio, renderPage, textarea} from '@hxbl/page';

const model = ERO.reactive({
	name: 'Ada Lovelace',
	password: 'hunter2',
	price: 1234.5,
	quantity: 12,
	createdAt: '2026-01-15T10:30:00',
	notes: '',
	accepted: true,
	newsletter: 'Y',
	tier: 'gold'
});

export default () => renderPage(
	page.flex.vertical({gapY: 'md', paddingX: 'md', paddingY: 'md', $model: model}, [
		grid.c12({gapX: 'md', gapY: 'md'}, [
			input({$field: 'name', gridColumnSpan: 6, $label: 'Name', placeholder: 'Your name'}),
			input.pwd({$field: 'password', gridColumnSpan: 6, $label: 'Password', placeholder: 'Password'}),
			input.number('@ngd8f2x', {
				$field: 'price',
				gridColumnSpan: 6,
				$label: 'Price',
				$labelTooltip: {content: 'Formatted amount', icon: 'info'},
				prefix: [
					label(icon('house'), {$attrs: ['data-hx-label-input-embed', 'data-hx-label-svg-icon']}),
					label('$', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-prefix']})
				],
				suffix: [label('USD', {$attrs: ['data-hx-label-input-embed', 'data-hx-label-input-suffix']})]
			}),
			input.integer({type: 'integer', min: 0, max: 999}, {
				$field: 'quantity',
				gridColumnSpan: 6,
				$label: 'Quantity'
			}),
			input.datetime('@d/ymd :hns', {
				$field: 'createdAt',
				gridColumnSpan: 6,
				valueFormat: 'y-m-dTh:n:s',
				charPlaceholderOnEmpty: true,
				$label: 'Created at'
			}),
			textarea({
				$field: 'notes',
				gridColumnSpan: 6,
				rows: 3,
				autoRows: 6,
				resize: 'dir-y',
				placeholder: 'Add notes',
				$label: 'Notes'
			})
		]),
		flex.horizontal({gapX: 'lg', wrap: true, alignItems: 'center'}, [
			checkbox('Accept terms', {
				$field: 'accepted',
				$check: {handle: (_event, m) => ((m as {accepted?: boolean}).accepted ? (void 0) : 'Required')},
				alwaysKeepMessageDOM: true
			}),
			checkbox('Newsletter', {$field: 'newsletter', values: ['Y', 'N']}),
			radio('Standard', {$field: 'tier', values: ['standard', 'gold']}),
			radio('Gold', {$field: 'tier', values: ['gold', 'standard'], allowUnchecked: true})
		])
	])
);
```

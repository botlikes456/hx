# Pagination

## الاستخدام الأساسي

عنصر تحكم للتنقل بين الصفحات مع محدد اختياري لحجم الصفحة.

```tsx
// With page size selector
<HxPagination
  $model={form}
  $field="pagination"
  allowedPageSizes={[10, 20, 50]}
  showPageSize
  onPageNumberChange={async () => await fetchData()}
  onPageSizeChange={async (_, data) => { data.pageNumber = 1; await fetchData(); }}
/>

// Minimal — just page navigation
<HxPagination
  $model={form}
  $field="pagination"
  onPageNumberChange={async () => await loadPage()}
/>
```

## الخصائص

| الخاصية | النوع | الافتراضي | الوصف |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | **مطلوب.** النموذج التفاعلي؛ تقود نسخة داخلية مُطبَّعة عملية العرض وتُكتب التغييرات إليه (أو عبر `write`) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | مسار الحقل في النموذج الخاص بـ `HxPaginationData` |
| `allowedPageSizes` | `[number, ...Array<number>]` | `[20]` | خيارات حجم الصفحة المتاحة. تُدمج قيمة `pageSize` الحالية وتُفرز القائمة |
| `showPageSize` | `boolean` | `false` | لا يُؤثر إلا مع حجم واحد: يعرض الحجم كنص للقراءة فقط. وعند وجود أكثر من حجم يُعرض المحدد دائماً |
| `gapX` | `HxGap` | `'xs'` | الفراغ الأفقي بين عناصر التحكم |
| `read` | `($model, value, context) => Partial<HxPaginationData>` | — | يُربط بنية نموذج غير قياسية ببيانات الترقيم |
| `write` | `($model, data, context) => void` | — | كتابة راجعة مخصصة (تستبدل الكتابة الافتراضية في النموذج) |
| `ofTotalPagesKey` | `ReactNode` | `'~HxCommon.OfTotalPages'` | نص أو مفتاح i18n بعد رقم الصفحة، مثل `/` في `1 / 5` |
| `perPageKey` | `ReactNode` | `'~HxCommon.PerPage'` | نص أو مفتاح i18n بعد رقم حجم الصفحة، مثل `/ Page` |
| `totalItemsKey1` | `ReactNode` | `'~HxCommon.TotalItems1'` | نص أو مفتاح i18n قبل إجمالي عدد العناصر، مثل `Total` |
| `totalItemsKey2` | `ReactNode` | `'~HxCommon.TotalItems2'` | نص أو مفتاح i18n بعد إجمالي عدد العناصر، مثل `Items` |
| `totalCommaKey` | `ReactNode` | `'~HxCommon.TotalComma'` | نص أو مفتاح i18n بين الإجمالي وحجم الصفحة، مثل `,` |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | يعرض مؤشر دوران فوق عنصر التحكم أثناء تنفيذ دالة رد الاتصال للتغيير (`start` / `end` موضع المؤشر) |
| `onPageNumberChange` | `($model, data, context) => Promise<void>` | — | دالة رد اتصال غير متزامنة عند تغيير الصفحة؛ ويُلغى التغيير إذا فشلت |
| `onPageSizeChange` | `($model, data, context) => Promise<void>` | — | دالة رد اتصال غير متزامنة عند تغيير حجم الصفحة؛ ويُلغى التغيير إذا فشلت |
| `onPageChanged` | `($model, data, context) => Promise<void>` | — | تُستدعى مرة واحدة بعد تطبيق تغيير رقم الصفحة/الحجم وكتابته رجوعاً؛ تُسجَّل الأخطاء ولا تلغي التغيير |

## ملاحظات العرض

يُعطَّل زر الصفحة السابقة في الصفحة 1؛ ولا يُعرض زر الصفحة التالية في الصفحة الأخيرة. تُعرض العناصر الإجمالية بتنسيق فاصل الآلاف `nf0`.

## دوال رد الاتصال للتغيير

تتلقى `onPageNumberChange` / `onPageSizeChange` **لقطة عادية** من بيانات الترقيم الداخلية باسم `data`. تعديل `totalPages` / `totalItems` على اللقطة داخل دالة رد الاتصال هو الطريقة المعتمدة لعكس نتائج الخادم — إذ تُكتب الحقول المتغيرة تلقائياً إلى `$model` ويعيد عنصر التحكم الرسم. كما يمكن أن تعيد دالة رد الاتصال الخاصة بحجم الصفحة ضبط `pageNumber` (مثلاً الانتقال إلى الصفحة 1 بعد تغيير الحجم)؛ أما تعديل الحقل الذي أطلق التغيير نفسه فليس له أي أثر. وعند رفض الـ promise المُعادة، يُرجَع الحقل المُسبب إلى قيمته السابقة في النموذج الداخلي و`$model` معاً.

أثناء تنفيذ دالة رد الاتصال يحجب عنصر التحكم أي تفاعلات أخرى بتراكب يملأ العنصر (يشمل نقرات الفأرة). تتحكم الخاصية `loading` فقط في ظهور مؤشر الدوران خلال تلك المدة — تطبيق الحجب يجري في جميع الأوضاع. لا يغطي التراكب إدخال لوحة المفاتيح على نافذة منبثقة مفتوحة مسبقاً.

تُستدعى `onPageChanged` بعد أن تحل `onPageNumberChange` / `onPageSizeChange` وتُكتب اللقطة (المعدّلة ربما) رجوعاً إلى `$model`، مرة واحدة لكل تفاعل ناجح. وخلافاً لدالتي رد الاتصال الأخريين، لا يؤدي رفضها إلى التراجع عن أي شيء — يبقى التغيير مطبقاً ويُسجَّل الخطأ في console. استخدمها لأعمال لاحقة لا ينبغي أن تمنع التغيير، مثل تحديث جسم جدول مربوط بنموذج الترقيم نفسه (`HxTable` يربط تحديث جسمه عبر دالة رد الاتصال هذه).

## العرض الشرطي

- تُعرض أزرار السابق/التالي وقائمة رقم الصفحة المنسدلة فقط عندما تكون `totalPages > 1`.
- يُعرض محدد حجم الصفحة عندما تحتوي قائمة الأحجام المدمجة على أكثر من عنصر. وعند وجود عنصر واحد فقط، تعرض `showPageSize` نص حجم للقراءة فقط بدلاً من ذلك.
- تُعرض تسمية الفاصلة الإجمالية فقط عندما يكون هناك عنصر لحجم الصفحة.

## النموذج الداخلي (`HxPaginationData`)

| الحقل | النوع | الوصف |
|-------|------|-------------|
| `pageSize` | `number` | عدد العناصر في الصفحة |
| `pageNumber` | `number` | الصفحة الحالية (تبدأ من 1) |
| `totalPages` | `number` | إجمالي عدد الصفحات |
| `totalItems` | `number` | إجمالي عدد العناصر |

> **لا تُرفق مستمعات `ERO.on` بحقول بيانات الترقيم.** يزامن المكوّن حالته الداخلية للصفحة والنموذج على عدة خطوات عند كل تغيير، لذا ستتلقى مستمعات الحقول عدة أحداث لكل تفاعل وترى قيماً وسيطة. تفاعل مع تغييرات الترقيم عبر `onPageNumberChange` / `onPageSizeChange` عوضاً عن ذلك — فهي تُستدعى مرة واحدة لكل تفاعل بعد كتابة النموذج، ورفضها يسبب التراجع إلى القيمة السابقة.

## الأدوات المساعدة

```ts
import { readPaginationData } from '@hxbl/components';

// Reads $model.$field (with the optional `read` mapper) and normalizes it
readPaginationData({ $model, $field: 'pagination', allowedPageSizes: [20] }, context);
// => { pageSize: 20, pageNumber: 1, totalPages: 1, totalItems: ... }
```

## التكوين العام

```ts
import { configHxPagination } from '@hxbl/components';
configHxPagination({ allowedPageSizes: [20], showPageSize: false, gapX: 'xs' });
```

## محدد حجم الصفحة

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 20, totalItems: 200});

export default () => (
	<HxPagination
		$model={model}
		allowedPageSizes={[10, 20, 50]}
		showPageSize
		onPageNumberChange={async () => void 0}
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 8, totalItems: 80});

export default () => (
	<HxPagination $model={model} onPageNumberChange={async () => void 0}/>
);
```

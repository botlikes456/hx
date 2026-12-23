# الأدوات

دوال مساعدة ومزوّدات سياق تُصدَّر من `@hxbl/components`.

---

## بناء المحتوى

يبني محتوى قائمة الإجراءات من تعريفات الإجراءات/المجموعات.

```ts
import { buildContent } from '@hxbl/components';

const menu = buildContent([
  { label: 'Edit', onClick: handleEdit },
  { type: 'separator' },
  { label: 'Delete', onClick: handleDelete, disabled: true },
]);
```

---

## أدوات البيانات / السمات

| التصدير | الغرض |
|--------|---------|
| `HxDataUtils.resolveChildModel($model, $field)` | يُحلِّل `$model` فرعيًا، ويُنشئ `{}` بصمت عندما تكون الخانة `null` / `undefined` (خانات الكائنات فقط) |
| `HxDataPropToAttrValueComputer` | سجل لكل مكوّن يربط الخصائص بسمات `data-hx-*` |
| `HxCommonDataPropToAttrValueComputerKey` | مفتاح السجل (`'HxCommon'`) للحاسبة المشتركة |
| `HxDataAttributesUtils` | دوال مساعدة لحساب/تطبيع سمات البيانات |
| `HxConsole` / `HxConsoleDelegate` | غلاف لوحة الطرفية (Console) تستخدمه المكتبة؛ يدعم المفوّضين المخصّصين |

## أدوات الإدخال

دوال مصنع لمعالجات أحداث الإدخال.

```ts
import {
  createHxInputFocusHandler,
  createHxInputKeyDownHandler,
  createHxInputCompositionStartHandler,
  createHxInputCompositionEndHandler,
  createHxInputBlurHandler,
} from '@hxbl/components';
```

---

## حارس الأحداث المتكررة

يُسقط `DOMUtils` الأحداث المتكررة على أزواج الوسم/الحدث المُهيَّأة بينما لا يزال معالج سابق قيد التنفيذ. التهيئة الافتراضية تحرس `click` على `button`، ما يغطي أنماطًا مثل إرسال النموذج مرتين.

```ts
import { DOMUtils } from '@hxbl/components';

DOMUtils.getAvoidEventsMultipleTrigger(); // { button: ['click'] }
DOMUtils.setAvoidEventsMultipleTrigger({ button: ['click'], form: ['submit'] });
```

كيف يُعالَج الحدث المحروس:

- قبل تشغيل المعالج، تُكتب سمة مؤقتة `data-hx-aemt-<event>` على العنصر. إذا كانت هذه السمة موجودة بالفعل، يُتجاهل الحدث المتكرر ولا يُستدعى المعالج.
- المعالج المتزامن يُحرِّر الحارس فور عودته؛ أما المعالج الذي يُعيد Promise فيُبقي الحارس حتى يستقر الـ Promise. لا يُتتبَّع سوى Promise المعالج نفسه — فالعمل غير المتزامن الذي يبدأ في مكان آخر (مثلًا داخل مستمع النموذج) غير مشمول.
- الـ Promise التي لم تستقر بعد 10 ثوانٍ تُسجِّل خطأ عبر `HxConsole`. أضف `data-hx-aemt-suppress-error-report=""` إلى العنصر للاستبعاد من ذلك التقرير؛ يبقى الحارس مع ذلك مفعّلًا حتى يستقر الـ Promise.
- الرميات المتزامنة تحتفظ بدلالاتها المعتادة، والأحداث غير المُهيَّأة تُمرَّر دون تغيير.

يوفّر `DOMUtils.testAvoidEventsMultipleTrigger(event, mark?)` الفحص نفسه للمعالجات المخصّصة. استدعِه بشكل متزامن داخل المستمع، وأزل سمة الحارس المُعادة عند انتهاء المعالج.

---

## أداة ترقيم الصفحات

يقرأ ويُطبِّع بيانات ترقيم الصفحات من النموذج (أو من جذر `$model` عند حذف `$field`). `writePaginationData` هو النظير الخاص بالكتابة العكسية الذي تستخدمه `HxTable`. أما `computePaginationData` الأدنى مستوى فهو خاص بالوحدة.

```ts
import { readPaginationData } from '@hxbl/components';

const data = readPaginationData(
  {$model: form, $field: 'pagination', allowedPageSizes: [20]},
  context
);
// => { pageNumber: 1, pageSize: 20, totalPages: 1, totalItems }
```

`read` هو المُخطِّط الاختياري على مستوى الخاصية `($model, value, context) => Partial<HxPaginationData>`. تُحوَّل جميع الحقول الرقمية باستخدام `Number`؛ `pageNumber` افتراضه `1`، و`pageSize` افتراضه `allowedPageSizes[0]`، و`totalPages` افتراضه `1`.

---

## أدوات الرفع

```ts
import {
  parseFileName,   // (file: HxUploadFile) => [baseName: string, extName: string | undefined]
  mapError,        // (hasUploadError: boolean, message?: string) => string | undefined
  isImage,         // (bytes?: Uint8Array | null) => 'JPEG' | 'PNG' | 'GIF' | 'WEBP' | 'BMP' | 'APNG' | 'AVIF' | false
  toImageSrc,      // (bytes: Uint8Array, type: Lowercase<HxUploadImageType>) => data URL
  releaseImage,    // (url: string) => void — releases the object/data URL
} from '@hxbl/components';
```

يكتشف `isImage` الصيغة من بايتات السحر (magic bytes). تقبل رفعات المعرض JPEG وPNG وGIF وWEBP وBMP وAPNG وAVIF.

---

## فحص القبول

يُطبِّع سلسلة accept أو مصفوفتها إلى قيمة سمة `accept` مفصولة بفواصل. يُعيد `undefined` للنتيجة الفارغة — وهو ليس دالة تحقق.

```ts
import { computeAccept } from '@hxbl/components';

computeAccept(['.pdf', 'image/*']); // '.pdf,image/*'
computeAccept('  ');                // undefined
```

يُجري مكوّن الرفع التحقق من نوع الملف نفسه مقابل قيمة `accept` في المتصفح وبايتات السحر؛ أي أن `useAcceptCheck` يحذّر فقط من سوء تهيئة وضع المعرض.

---

## الإعدادات الافتراضية لأيقونات SVG

```ts
import { computeSvgIconDefaults } from '@hxbl/components';
// Fixed defaults — not settings-driven:
// width/height 15, viewBox "0 0 15 15", fill "none"
// maps marginT/R/B/L to data-hx-margin-t/r/b/l
```

---

## النصوص / الأرقام / الملفات / التنسيق / البيئة

| التصدير | الغرض |
|--------|---------|
| `StringUtils` | دوال مساعدة للنصوص (حالة الأحرف، الاقتصاص، فحوصات الفراغ، …) |
| `StringChange` | مجموعة مساعدات لفرق الأحرف تستخدمها عملية تحرير format-input |
| `NumberUtils` | دوال مساعدة لتنسيق/تحليل الأرقام واعية بالإعداد المحلي |
| `FileUtils.sizeToStr(size)` | `[value, unit]` من عدد البايتات |
| `HxFmt` / `HxFormatSettings` | منسِّق مشترك تستخدمه التسميات وعرض التاريخ/القيمة |
| `AnyUtils` | دوال مساعدة عامة صغيرة |
| `DeviceCheck` | فحوصات قدرات المتصفح/الجهاز |
| `BodyScrollLock` | مبني على `body-scroll-lock`؛ تستخدمه التراكبات |

## مزوّدات السياق

مزوّدات داخلية تستخدم `EventEmitter` للتواصل بين المكوّنات:

| المزوّد | واجهة برمجة السياق |
|----------|-------------|
| `HxPanelProvider` | `checkCollapsed`، `collapse`، `expand` + مستمعو `on…` / `off…` |
| `HxTabHeaderProvider` | تسجيل المستمعين: `checkActive`، `active` + مستمعو `on…` / `off…` |
| `HxTabBodyProvider` | `checkActive`، `checkActiveable`، `active({markOrIndex, activeCheck?, activeableCheck?})` |
| `HxTabsProvider` | `getActiveMarkAndIndex`، `checkActive`، `checkActiveable`، `active`، `doActive`، `activeChanged` + مستمعو `on…` / `off…` |
| `HxUploadProvider` | `fileUploaded`، `fileDeleted`، `clearError`، `raiseError` + مستمعو `on…` / `off…` |
| `HxSelectOptionsProvider` | `askOptions`، `optionsLoad`، `optionsChange`، `valueChange` + مستمعو `on…` / `off…` |
| `HxOverlayInternalContextProvider` | `hide`، `hideComplete` + `onHide` / `offHide` |

هذه المزوّدات قائمة على الأحداث وليست حاويات حالة. تُعاد وحدات مزوّدات `select-options` و`tabs` و`panel` و`overlay` تصديرها من حزمة التصدير الرئيسية؛ أما مزوّدا الرفع والتراكب الداخلي فيبقيان داخليين. لا وجود لـ `HxOverlayInternalProvider`؛ والمكوّن الفعلي هو `HxOverlayInternalContextProvider`.

---

## مجموعات الأنماط (FormatInput)

تنفيذات مجموعات الأنماط المدمجة والسجل الذي يستخدمه `HxFormatInput`:

```ts
import {
  HxFormatInputNumberPatternKit,
  HxFormatInputIntegerPatternKit,
  HxFormatInputDateTimePatternKit,
  HxFormatInputPatternKitsInner,  // registry: @n → number, @i → integer, @d → datetime
} from '@hxbl/components';
```

الفئة الأساسية المجردة (`AbstractHxFormatInputPatternKit`) **ليست** مُصدَّرة من حزمة التصدير الرئيسية، لذا لا يمكن حاليًا تأليف مجموعات خارجية بالوراثة منها. سجِّل عبر `HxFormatInputPatternKitsInner.register(builder)`؛ النمط غير المعروف يتراجع بصمت إلى `HxInput` عادي ويسجّل خطأ في لوحة الطرفية.

---

## توطين التاريخ

يوفّر `DateLocaleFormatUtils` تنسيقًا واعيًا بالإعداد المحلي لأجزاء التاريخ/الوقت الفردية باستخدام `Intl.DateTimeFormat.formatToParts()`. جميع التنسيقات **مبنية على UTC** — تُمرَّر التواريخ كـ `UTCDate` (غلاف بلا مناطق زمنية حول `Date` في JS)، لذا لا تؤثر المنطقة الزمنية للمضيف أبدًا في الناتج.

```ts
import { DateLocaleFormatUtils, UTCDate } from '@hxbl/components';

const date = UTCDate.of(2025, 6, 6); // 2025-07-06

// Locale-aware part formatting
DateLocaleFormatUtils.formatYear(date, 'ja-JP', false);  // "7年" (era is a separate part)
DateLocaleFormatUtils.formatYear(date, 'ja-JP', true);   // "2025" (forced Gregorian, digits only)
DateLocaleFormatUtils.formatMonth(date, 'zh-CN', false); // "7月"
DateLocaleFormatUtils.formatDay(date, 'en-US', true);    // "6"
DateLocaleFormatUtils.formatWeekday(date, 'zh-CN', true); // "日" (weekday prefix omitted)
DateLocaleFormatUtils.formatEra(date, 'ja-JP', false);   // "令和"
```

### بنية الإضافة

تُدار التقاويم غير الغريغورية (الياباني، والمينغوو، والبُوذي، والكوري، والقبطي، والإثيوبي، والعبراني، والإسلامي ×3، والفارسي، والهندي، والصيني) عبر نظام إضافات يُنفِّذ الواجهة `DateLocaleNotGregorianProvider`. تعلن كل إضافة عن طرقها الخاصة `accept()` و`calendar()` و`supportedLanguages()` والطرق الاختيارية `eraAs()` / `yearAs()` / `yearHeaderLabel()` / `monthHeaderLabel()` / `eraOfDays()` / `monthsOfYear()` / `yearsAround()`. يحتاج تنقّل التقويم إضافةً إلى ذلك إلى مزوّد نقل يُنفِّذ `DateMoveNotGregorianProvider` (`moveYear` / `moveMonth` / خطافات الحدود)، يُسجَّل عبر `DateMoveUtils.enableNotGregorianMoveProvider()`.

تمكين دعم التقويم الخاص بالإعداد المحلي:

```ts
import {
  DateBuddhistUtils, DateChineseUtils, DateCopticUtils, DateEthiopicUtils,
  DateHebrewUtils, DateIndianUtils, DateIslamicUtils, DateIslamicCivilUtils,
  DateIslamicUmalquraUtils, DateJapaneseUtils, DateKoreanUtils, DateMinguoUtils,
  DatePersianUtils
} from '@hxbl/components';

DateCopticUtils.enable();           // ar-EG → coptic (Anno Martyrum)
DateEthiopicUtils.enable();         // am-ET / ti-ET → ethiopic (Incarnation Era)
DateJapaneseUtils.enable();         // ja / ja-JP → japanese
DateMinguoUtils.enable();           // zh-TW / zh-Hant-TW → roc (Minguo)
DateKoreanUtils.enable();           // ko / ko-KR / ko-KP → Gregorian (no special calendar)
DateBuddhistUtils.enable();         // th / th-TH → buddhist
DateHebrewUtils.enable();           // he / he-IL → hebrew
DateIslamicUtils.enable();          // ar-DZ / ar-MA / ar-TN → islamic
DateIslamicCivilUtils.enable();     // ar-AE / ar-IQ / ar-SY / ... → islamic-civil
DateIslamicUmalquraUtils.enable();  // ar-SA / ar-OM / ar-YE / ... → islamic-umalqura
DateIndianUtils.enable();           // hi / hi-IN / en-IN → indian
DatePersianUtils.enable();          // fa / fa-IR / ckb-IR / ... → persian
DateChineseUtils.enable();          // zh-CN → chinese

DateCopticUtils.disable();          // Remove the Coptic plugin (each plugin also exposes disable())
```

يمتد التقويم القبطي على عصرين: **Anno Martyrum** (AM، غريغوري 284+) و**Before Diocletian**. تُعيد تواريخ ما قبل دقلديانوس تسمية العصر `"ق.د"` من `eraAs()`؛ ويُنسَّق العام نفسه دون بادئة إضافية.

يمتد التقويم الإثيوبي على عصرين: **Anno Incarnationis** (A.I.، غريغوري 8+) و**Before Incarnation**. تُعيد `eraAs()` القيمة `"ዓ.ዓ."` للأمهرية و`"A.A."` لتواريخ ما قبل التجسد في التيغرينيا (و`''` فيما عدا ذلك). يستخدم عصر B.I. أرقام الأعوام 5493–5500 (غريغوري 1–8 م).

تتبع قاعدة السنوات الكبيسة في التقويم الفارسي ICU (persncal.cpp): دورة أساسية من 33 عامًا فيها 8 سنوات كبيسة (الأعوام التي يكون باقيها في `{1, 5, 9, 13, 17, 22, 26, 30}`)، مع تجاوزها للأعوام الفارسية 1502–2987 عبر جدول إزاحة ليوم كبيس — كل مدخل X يجعل العام X عاديًا والعام X+1 كبيسًا، ناقلًا اليوم الكبيس سنةً واحدة إلى الأمام. الأعوام ≥ 2988 ترجع إلى قاعدة mod-33 البسيطة. ينفّذ مزوّد النقل القاعدة نفسها حتى يتفق التنقّل والتنسيق دائمًا مع Intl في زمن التشغيل.

**حلّ التقويم** — يجب تمكين الإضافات عبر `enable()` قبل أن تتوفر تقاويم الإعدادات المحلية؛ الإعداد المحلي غير المسجَّل يتراجع بصمت إلى الغريغوري. عندما تكون `gregorian` بقيمة `false`، يُحلِّل `DateLocaleFormatUtils` التقويم من الإعداد المحلي عبر `CALENDAR_MAP`، الذي تُملؤه `supportedLanguages()` لكل إضافة مُمكَّنة:

- `ar-AE` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY` → `islamic-civil`
- `ar-DZ` / `ar-MA` / `ar-TN` → `islamic`
- `ar-OM` / `ar-SA` / `ar-SD` / `ar-YE` → `islamic-umalqura`
- `fa-AF` / `fa-IR` / `ckb-IR` / `lrc` / `lrc-IR` / `mzn` / `mzn-IR` / `ps-AF` → `persian`
- `uz-Arab` / `uz-Arab-AF` → `persian`

لا تقبل إضافة الفارسية `fa` و`ps` المجرّدتين.
- `hi-IN` / `en-IN` / `hi` → `indian`
- `he-IL` / `he` → `hebrew`
- المُدارة بالإضافات: `am-ET` / `ti-ET` → `ethiopic`، `ar-EG` → `coptic`، `ja` / `ja-JP` → `japanese`، `zh-TW` / `zh-Hant-TW` → `roc`، `th` / `th-TH` → `buddhist`، `zh` / `zh-Hans` (ليس `zh-TW`) → `chinese`، `ko` / `ko-KR` → غريغوري (إضافة الكورية تقبل الإعداد المحلي لكنها تستخدم التقويم الغريغوري)

يدعم `HxDateTimeFormatCalendar` جميع قيم التقويم الـ18 في ECMA-402:

```ts
type HxDateTimeFormatCalendar =
  | 'gregory' | 'buddhist' | 'chinese' | 'coptic' | 'dangi'
  | 'ethioaa' | 'ethiopic' | 'hebrew' | 'indian'
  | 'islamic' | 'islamic-civil' | 'islamic-umalqura'
  | 'islamic-tbla' | 'islamic-rgsa'
  | 'iso8601' | 'japanese' | 'persian' | 'roc'
  | string; // extensible for plugin-defined calendars
```

### إضافات تقويم مخصّصة

نفِّذ الواجهة `DateLocaleNotGregorianProvider` لإضافة دعم تقويم مخصّص:

```ts
import type { DateLocaleNotGregorianProvider } from '@hxbl/components';
import { DateLocaleFormatUtils } from '@hxbl/components';

const myPlugin: DateLocaleNotGregorianProvider = {
  accept(lang) { return lang === 'my-LOCALE'; },
  calendar() { return 'dangi'; },
  supportedLanguages() { return ['my-LOCALE']; },
  eraAs(date, partsOf, lang) { /* custom era formatting */ },
  yearAs(date, partsOf, lang) { /* custom year formatting */ },
  yearHeaderLabel(value, era, year, lang) { /* custom year label */ },
  monthHeaderLabel(value, era, year, month, lang) { /* custom month label */ },
  eraOfDays(days, lang) { /* era markers per day */ },
};

DateLocaleFormatUtils.enableNotGregorianLocaleProvider(myPlugin);
DateLocaleFormatUtils.disableNotGregorianLocaleProvider(myPlugin);
```

لتنقّل التقويم، سجِّل إضافةً إلى ذلك مزوّد نقل يُنفِّذ `DateMoveNotGregorianProvider`:

```ts
import { DateMoveUtils, type DateMoveNotGregorianProvider } from '@hxbl/components';

const myMovePlugin: DateMoveNotGregorianProvider = {
  accept(lang) { return lang === 'my-LOCALE'; },
  moveYear(date, yearOffset, lang) { /* ... */ },
  moveMonth(date, monthOffset, lang) { /* ... */ },
  isPreviousYearAllowed(lang, firstDayOfCurrentMonthOfGregory) { /* ... */ },
  // isNextYearAllowed / isPreviousMonthAllowed / isNextMonthAllowed ...
};

DateMoveUtils.enableNotGregorianMoveProvider(myMovePlugin);
```

يقرأ `DateLocaleFormatUtils.getWeekInfo()` يومَي نهاية الأسبوع وأول يوم في الأسبوع واعيين بالإعداد المحلي من بيانات CLDR:

```ts
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('ar-SA');
// weekends: ['fri', 'sat'], firstDayOfWeek: 'sat'
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('en-US');
// weekends: ['sat', 'sun'], firstDayOfWeek: 'sun'
```

عندما تكون `gregorian` بقيمة `true`، يستخدم كل التنسيق التقويم الغريغوري. وعندما تكون `gregorian` بقيمة `false`، يُستخدم التقويم الخاص بالإعداد المحلي من `CALENDAR_MAP`، مع التراجع إلى الغريغوري إن لم يوجد تعيين.

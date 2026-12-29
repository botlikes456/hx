# DateTimePicker

## الاستخدام الأساسي

منتقي تاريخ ووقت بنافذة منبثقة قائمة على التقويم. يدعم أنظمة تقويم متعددة (الغريغوري، الياباني، مينغو، البوذي، إلخ)، وi18n، والتنقل بلوحة المفاتيح.

تضيف `HxWithCheckDateTimePicker` التحقق (انظر [WithCheck](/components/with-check)).

```tsx
// Date-only picker
<HxDateTimePicker
  $model={form} $field="date"
  displayFormat="@d/ymd"
/>

// Date-time picker
<HxDateTimePicker
  $model={form} $field="datetime"
  displayFormat="@d/ymd :hns"
/>

// Japanese calendar with era display — the provider must be enabled first
DateJapaneseUtils.enable();

<HxDateTimePicker
  $model={form} $field="jpDate"
  calendarLocale="ja-JP"
  displayFormat={(date) => DateLocaleFormatUtils.formatYear(date, 'ja-JP', false) + '年'}
/>

// With validation
<HxWithCheckDateTimePicker
  $model={form} $field="requiredDate"
  displayFormat="@d/ymd"
  check
/>
```

لا يدخل `calendarLocale` حيز التنفيذ إلا عند تفعيل الموفّر المطابق (`DateJapaneseUtils.enable()` يسجل أيضًا موفّر النقل). بدون موفّر، يرجع المنتقي بصمت إلى التقويم الغريغوري.

## الخصائص

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | النموذج التفاعلي |
| `$field` | `ModelPath<T> \| HxDataPath` | — | مسار حقل النموذج |
| `displayFormat` | `HxDateTimePickerDisplayFormat` | — | سلسلة أو نمط أو دالة تنسيق العرض (تتلقى الدالة `UTCDate`) |
| `availableParts` | `HxDateTimeRelatedFormat` | يُكتشف تلقائيًا | أجزاء التاريخ/الوقت المتاحة (تاريخ، أو وقت، أو كليهما). يقرأ الاكتشاف سلسلة التنسيق؛ وعند كون `displayFormat` دالة يرجع إلى `datetimeValueFormat` العام، لذا مرّر `availableParts` صراحةً لتنسيقات الدوال المتقدمة |
| `defaultValue` | `HxDateTimeDefaultValuesInStr \| HxDateTimeValue` | — | القيمة الافتراضية عندما يكون النموذج فارغًا |
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | تنسيق القيمة لربط النموذج (يرجع إلى `datetimeValueFormat` العام) |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | أول يوم في الأسبوع |
| `weekendDays` | `HxDateWeekendDays \| 'default'` | `'default'` | تكوين أيام نهاية الأسبوع |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | فرض لغة أو تقويم غريغوري محدد |
| `enterToOpenPopup` | `boolean` | `false` | فتح النافذة المنبثقة بمفتاح Enter |
| `spaceToOpenPopup` | `boolean` | `true` | فتح النافذة المنبثقة بمفتاح المسافة |
| `popupPosition` | `'top' \| 'bottom'` | — | فرض ظهور النافذة المنبثقة أسفل / أعلى المشغّل بدلًا من الاكتشاف التلقائي |
| `popupAlignTo` | `'left' \| 'right'` | — | فرض المحاذاة الأفقية مع المشغّل؛ منطقية، لذا تنعكس في RTL |
| `clearable` | `boolean` | `false` | إظهار زر المسح |
| `placeholder` | `boolean` | `true` | إظهار النص الإرشادي عندما يكون فارغًا |
| `placeholderKey` | `ReactNode` | `'~HxCommon.DtpPlaceholder'` | نص النص الإرشادي |
| `calendarIcon` | `ReactNode` | — | أيقونة تقويم مخصصة |
| `todayKey` | `ReactNode` | `'~HxCommon.DtpTodayButton'` | تسمية زر "Today" في التذييل؛ يحدد اليوم الحالي في بداية اليوم |
| `clearKey` | `ReactNode` | `'~HxCommon.ClearButton'` | تسمية زر "Clear" |
| `confirmKey` | `ReactNode` | `'~HxCommon.OkButton'` | تسمية زر "Confirm" (يظهر عندما تقول `valueSyncMode !== 'immediate'`) |
| `startOfDayKey` | `ReactNode` | `'~HxCommon.DtpStartOfDayButton'` | تسمية اختصار الوقت "Start" |
| `noonOfDayKey` | `ReactNode` | `'~HxCommon.DtpNoonOfDayButton'` | تسمية اختصار الوقت "Noon" |
| `endOfDayKey` | `ReactNode` | `'~HxCommon.DtpEndOfDayButton'` | تسمية اختصار الوقت "End" |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | `'default'` يحتفظ بتعديلات النافذة المنبثقة كمسودة، تُعتمد بالنقر على يوم أو OK؛ `'immediate'` يزامن كل تعديل إلى النموذج فورًا |
| `zIndex` | `number` | — | z-index للنافذة المنبثقة |
| `gapToEdge` | `number` | — | الحد الأدنى للفجوة بين النافذة المنبثقة وحافة منفذ العرض |

يمكن أن تكون قيمة النموذج أيضًا نسخة `Date`؛ وتُقرأ عبر دوالها الخاصة بالتوقيت المحلي. والقيمة التي يتعذر تحليلها وفق `valueFormat` تعرض النص الإرشادي، لا السلسلة الخام.

## نطاق التاريخ المدعوم

يعمل منتقي التاريخ والوقت ضمن نطاق غريغوري ثابت من **0001/01/01** حتى **9999/12/31**. ينطبق هذا الحد عبر جميع أنظمة التقويم.

### الحدود العامة

| Boundary | Gregorian Date | Behavior |
|----------|---------------|----------|
| الحد الأدنى | 0001/01/01 | عصر ما بعد الميلاد. السنة 1 ليس لها سنة سابقة. يناير من السنة 1 ليس له شهر سابق. لا توجد سنة 0 (1 قبل الميلاد → 1 بعد الميلاد). |
| الحد الأعلى | 9999/12/31 | أقصى تاريخ يمكن تمثيله. السنة 9999 ليس لها سنة تالية. ديسمبر من السنة 9999 ليس له شهر تالٍ. |

عند بلوغ أي من الحدين، تُعطَّل **أزرار التنقل إلى السنة/الشهر السابق/التالي** المقابلة في رأس النافذة المنبثقة.

### التقويمات غير الغريغورية

تربط التقويمات غير الغريغورية حدود التنقل لديها بنفس حقبة ما بعد الميلاد الغريغورية (0001/01/01) والحد الأعلى (9999/12/31)، معبرةً عنها بمصطلحات تقويمها الخاص. ينفذ كل تقويم حدودًا دقيقة على مستوى اليوم تراعي نوافذ الأشهر الجزئية عند الحدود:

| Calendar | Lower Bound (calendar date) | Upper Bound (calendar date) |
|----------|---------------------------|---------------------------|
| Gregorian | 0001/01/01 | 9999/12/31 |
| Japanese | 1/01/03 | 9999/12/31 |
| Minguo | −1911/01/03 | 8088/12/31 |
| Buddhist | 544/01/03 | 10542/12/31 |
| Hebrew | 3761/04/18 | 13760/02/28 |
| Islamic (tabular) | −640/05/20 | 9666/03/30 |
| Islamic (civil) | −640/05/18 | 9666/04/02 |
| Islamic (Umalqura) | −640/05/18 | 9666/04/02 |
| Persian | −621/10/11 | 9378/10/10 |
| Coptic | −284/05/08 | 9716/02/21 |
| Ethiopic | 5493/05/08 | 9992/02/21 |
| Indian (Saka) | −78/10/11 | 9921/10/10 |

> **لماذا تبدأ هذه الثلاثة عند 01/03:** استخدمت التقويمات الياباني ومينغو والبوذي التقويم اليولياني قبل الإصلاح الغريغوري في 1582. راكمت السنوات الكبيسة الإضافية في التقويم اليولياني انحرافًا بمقدار +12 يومًا، وأزال إصلاح 1582 عشرة أيام، فتبقى إزاحة صافية +2 يوم عند الحقبة. لذا يقابل التقويم 01/01–02 الغريغوري 12/30–31 قبل الميلاد (مقيّدًا بحقبة ما بعد الميلاد)، و**01/03** هو أول يوم يقابل الغريغوري 0001/01/01.

> **ملاحظة:** تُنفذ متغيرات التقويم الإسلامي (tabular وcivil وUmalqura) **عمليات نقل** السنة/الشهر (`moveYear`/`moveMonth`) عبر الصنف الأب المشترك `DateMoveAnyMonthsProvider` (نفس آلية الـ 12 شهرًا المستخدمة في الهندي والفارسي)، وكذلك لوحتي الأشهر والسنوات عبر الهيكل المشترك للوحات.

### سلوك تحليل وإدخال التنسيق

تعامل مكوّنات تحليل التاريخ وإدخال التنسيق حدود النطاق بشكل مختلف عن المنتقي:

| Layer | Range Validation |
|-------|-----------------|
| `DateParseUtils.parseValue` | لا تحقق دلالي. يقبل أي قيم رقمية (مثلًا الشهر `"61"` مقبول). يتحقق فقط من بنية السلسلة (تطابق الفواصل، الأحرف الزائدة). |
| `DateParseUtils.fromParsed` / `toParsed` | يقيّد السنة إلى `[0, 9999]`، والأجزاء الأخرى إلى `[0, 99]`. لا يتحقق من الشهر ≤ 12 أو اليوم ≤ 31. |
| `HxFormatInput` (datetime) | تحقق بنيوي فقط: عدد الأرقام لكل حقل (السنة=4، وغيرها=2) ومواضع الفواصل. **لا يوجد تحقق من النطاق** — `2024/13/40` مقبول ويُكتب كما هو. |
| Negative numbers | غير مدعومة. تُعامل `-` كفاصل تاريخ، لا كإشارة. |

### الرجوع إلى FormatInput

عندما لا يتضمن تنسيق العرض تاريخًا كاملًا (`y`/`m`/`d` كلها موجودة —
مثل تنسيق الوقت فقط أو السنة-الشهر)، لا يمكن عرض أي نافذة تقويم منبثقة. فبدلًا
من إلقاء خطأ، يتدهور المنتقي إلى `HxFormatInput` عادي. هذا مؤشر خفيف على
سوء التكوين لا وضع وظيفي للوقت فقط.

يعتمد نمط الرجوع على صيغة `displayFormat`:

- تُستخدم السلسلة التي تبدأ بـ `@d` كنمط الإدخال كما هي.
- تُعاد بناء سلسلة dayjs أو الدالة من أجزائها المكتشفة، محصورةً في `availableParts` عند توفيرها؛ وإلا يُستخدم الافتراضي العام (`y/m/dTh:n:s`).

يُفعَّل الرجوع أيضًا لأجزاء وقت غير متسقة (`hasSecond && !hasMinute && !hasHour`، أو `hasMinute && !hasHour`). استخدم تنسيق عرض تاريخ كاملًا (أو اضبط `availableParts` صراحةً لصيغتي dayjs/الدالة) للحصول على نافذة التقويم المنبثقة.

## أنظمة التقويم

يدعم منتقي التاريخ والوقت أنظمة تقويم متعددة عبر الخاصية `calendarLocale`. فعّل الموفّر أولًا (`Date*Utils.enable()`)؛ وتعطيله يزيل الربط.

- **الغريغوري** (الافتراضي) — `calendarLocale="gregory"` أو حذفه
- **الإمبراطوري الياباني** — `calendarLocale="ja-JP"` (قائم على الحقب: Reiwa وHeisei وShowa وإلخ). يعرض صندوق الإدخال `y/m/d` الغريغوري الرقمي لنمط `@d`؛ ويظهر نص الحقبة في رأس النافذة المنبثقة وفي ناتج `formatted()`. استخدم دالة تنسيق العرض إذا كان يجب أن يعرض الإدخال الحقبة.
- **مينغو (ROC)** — `calendarLocale="zh-TW"` (تايوان)
- **البوذي (B.E.)** — `calendarLocale="th"` (تايلاند)
- **الصيني** — `calendarLocale="zh-CN"` / `zh` / `zh-Hans` (وليس `zh-TW`)
- **الكوري** — `calendarLocale="ko-KR"` / `ko` (يقبل الموفّر اللغة لكنه يستخدم التقويم الغريغوري)
- **القبطي** — `calendarLocale="ar-EG"` (مصر، تقويم الشهداء)
- **الإثيوبي** — `calendarLocale="am-ET"` أو `"ti-ET"` (إثيوبيا/إريتريا، حقبة التجسد)
- **العبري** — `calendarLocale="he-IL"` (إسرائيل)
- **الإسلامي (tabular)** — `calendarLocale="ar-DZ"` / `ar-MA` / `ar-TN`
- **الإسلامي (civil)** — `calendarLocale="ar-AE"` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY`
- **الإسلامي (Umalqura)** — `calendarLocale="ar-OM"` / `ar-SA` / `ar-SD` / `ar-YE`
- **الفارسي** — `calendarLocale="fa-IR"` (إيران؛ تعرض لوحتانا الأشهر والسنوات أشهرًا فارسية مع علامات حدود BC/10k)
- **الهندي (Saka)** — `calendarLocale="hi-IN"` (الهند؛ تعرض لوحتانا الأشهر والسنوات أشهر Saka مع علامات حدود BC/10k)

انظر [أدوات توطين التاريخ](/components/utilities#date-localization) لخريطة التقويم الكاملة.

### عادات اللغات الغريغورية

اللغات التي تُحل إلى التقويم الغريغوري تتبع مع ذلك عاداتها اللغوية الخاصة في رأس أسبوع النافذة المنبثقة وأسماء أيام الأسبوع وترتيب التاريخ. يتبع بدء الأسبوع بيانات ICU الأسبوعية (`Intl.Locale.getWeekInfo`):

| Locale | Script | Week Start | Notes |
|--------|--------|-----------|-------|
| `vi-VN` (Vietnamese) | Latin | الاثنين (Thứ 2) | تستخدم رؤوس أيام الأسبوع تسميات مختصرة |
| `ms-MY` (Malay) | Latin | الاثنين (Isnin) | |
| `id-ID` (Indonesian) | Latin | الأحد (Minggu) | |
| `lo-LA` (Lao) | Lao | الأحد | تستخدم لاوس رسميًا التقويم البوذي (ພ.ສ.)، لكن الموفّر البوذي يغطي `th-*` فقط، لذا تُحل `lo-LA` إلى الغريغوري |
| `my-MM` (Burmese) | Myanmar | الأحد (တနင်္ဂနွေ) | تستخدم ميانمار رسميًا التقويم البورميزي، لكن لا موفّر يغطيه، لذا تُحل `my-MM` إلى الغريغوري |
| `mn-MN` (Mongolian) | Cyrillic | الاثنين (Даваа) | |
| `de-DE` (German) | Latin | الاثنين (Montag) | أيام ترتيبية بنقطة (10. Juni) |
| `nl-NL` (Dutch) | Latin | الاثنين (maandag) | أسماء أشهر بأحرف صغيرة |
| `fr-FR` (French) | Latin | الاثنين (lundi) | تسميات مختصرة لأيام الأسبوع (L, M, M, J, V, S, D) |
| `ru-RU` (Russian) | Cyrillic | الاثنين (понедельник) | أشهر مضاف إليها؛ السنة موسومة بـ "г." |
| `es-ES` (Spanish) | Latin | الاثنين (lunes) | أداة ربط "de" (10 de junio de 2025) |
| `pt-BR` (Brazilian Portuguese) | Latin | الأحد (domingo) | أسماء أشهر بأحرف صغيرة |
| `it-IT` (Italian) | Latin | الاثنين (lunedì) | أسماء أشهر بأحرف صغيرة |
| `tr-TR` (Turkish) | Latin | الاثنين (Pazartesi) | ترتيب التاريخ أولًا مع يوم الأسبوع في النهاية (10 Haziran 2025 Salı) |
| `pl-PL` (Polish) | Latin | الاثنين (poniedziałek) | أشهر مضاف إليها؛ تسميات مختصرة لأيام الأسبوع (p, w, ś, c, p, s, n) |
| `uk-UA` (Ukrainian) | Cyrillic | الاثنين (понеділок) | أشهر مضاف إليها؛ السنة موسومة بـ "р." |
| `en-US` (English, US) | Latin | الأحد | ترتيب الشهر أولًا (June 10, 2025) |
| `en-GB` (English, GB) | Latin | الاثنين | ترتيب اليوم أولًا (10 June 2025) |

### لوحات التقويم

تُبنى لوحتا الأشهر والسنوات في النافذة المنبثقة على هيكل مشترك
للمشي وإعادة التثبيت (`DateLocaleNotGregorianHelper`)؛ وتضيف تقويمات
الغريغوري واليولياني (الياباني ومينغو والبوذي) معالجة الشهر القصير 1582/10 عبر
`DateLocaleGregorianAndJulianHelper`.

- **الياباني** — لوحتا سنوات وأشهر كاملتان؛ الأشهر قائمة على الحقب، لذا يعرض
  الشهر حقبة يومه الأول عندما تختلف عن حقبة الشهر السابق (يناير يعرض دائمًا حقبة
  السنة) إضافة إلى أسماء الحقب الإضافية الظاهرة داخل الشهر — مثل 1989/01
  (Shōwa→Heisei في السابع) و1926/12 (Taishō→Shōwa في الخامس والعشرين). تعمل لوحة
  السنوات على السنة المتتابعة (= السنة الغريغورية، مع تصحيحات حدود ما قبل الإصلاح)
  وتنشر الحقبة إلى الأمام عبر السنوات؛ والسنوات الوحيدة ذات ثلاث حقب هي 1387
  (元中/至徳/嘉慶) و749 (天平/天平感宝/天平勝宝)، وكلتاهما تداخل حقب Nanboku-chō
  ومعالجتان صراحةً. والشهر الوحيد ذو ثلاث حقب هو 1387/8؛ والشهر القصير 1582/10
  (21 يومًا، الأيام 5-14 متخطاة) يُعالَج عبر المساعد المشترك
  للغريغوري واليولياني.
- **مينغو / البوذي** — لوحتا سنوات وأشهر كاملتان، بما في ذلك حد الحقبة
  (مينغو −1 ↔ 1)، وعبور إصلاح 1582، وتقييدات التقويم.
- **الهندي (Saka)** — لوحتا سنوات وأشهر كاملتان؛ حدود تقويم Saka
  ‏[−78, 9921] تترك سنوات جزئية عند الطرفين، لذا تُوسم الأشهر 1-9 من −78 بـ
  `bc` وتُوسم الأشهر 11-12 من 9921 بـ `y10k`.
- **الفارسي** — لوحتا سنوات وأشهر كاملتان؛ حدود التقويم الفارسي [−621, 9378]
  تترك سنوات جزئية عند الطرفين، لذا تُوسم الأشهر 1-9 من −621 بـ `bc` وتُوسم
  الأشهر 11-12 من 9378 بـ `y10k`.
- **الإسلامي (tabular / civil / Umalqura)** — لوحتا سنوات وأشهر كاملتان؛
  حدود التقويم الإسلامي [−640, 9666] تترك سنوات جزئية عند الطرفين، لذا تُوسم الأشهر
  1-4 من −640 بـ `bc` وتُوسم الأشهر 5-12 من 9666 بـ `y10k`. تمشي لوحة
  السنوات 353 يومًا لكل سنة تقويمية (السنوات الإسلامية 354/355
  يومًا) وتتراجع إلى محرم 1 عبر شهر الهبوط؛ وعند التقييد السفلي
  ترتكز خليتها الأولى على −640/1/1 (الغريغوري 1 قبل الميلاد 8/17)، قبل
  أول أيام التقويم القابلة للتمثيل — متوقع، مثل ارتكاز الفارسي −621/1/1.
- **القبطي / الإثيوبي** — لوحتا سنوات وأشهر كاملتان؛ تعرض لوحة الأشهر
  **13 خلية شهر** (12 شهرًا × 30 يومًا زائد الشهر الكبيزي 5/6 أيام).
  حدود القبطي [−284, 9716] تترك سنوات جزئية عند الطرفين، لذا تُوسم الأشهر
  1-4 من −284 بـ `bc` وتُوسم الأشهر 3-13 من 9716 بـ `y10k`؛ وحدود
  الإثيوبي (B.I. 5493–5500، A.I. 1–9992) تسم بالمثل الأشهر 1-4 من
  5493 بـ `bc` والأشهر 3-13 من 9992 بـ `y10k`.

- **العبري** — لوحتا سنوات وأشهر كاملتان؛ حدود العبري [3761, 13760]
  تترك سنوات جزئية عند الطرفين، لذا تُوسم الأشهر 1-3 من 3761 بـ `bc`
  وتُوسم الأشهر 3-12 من 13760 بـ `y10k`. تُرقم الأشهر في
  التسلسل المدني بدءًا من تشري؛ وفي السنة الكبيسة يُقسَّم آدار إلى
  آدار الأول / آدار الثاني وتضيف الشبكة شهرًا 13 (إيلول). تمشي لوحة
  السنوات 353 يومًا لكل سنة تقويمية وتصحح السنة تكراريًا
  (السنوات العبرية 353/354/355 يومًا، والسنوات الكبيسة 383/384/385)، وتتقدم
  355 يومًا سنويًا مع تخطي الشهر الكبيس.

تحتفظ كل خلية في لوحة السنوات بـ**أول يوم من سنتها التقويمية** وفق
دلالات ICU؛ وعند أطراف التقويم قد يقع تاريخ الخلية خارج النطاق الغريغوري
‏[0001, 9999] (مثل ارتكاز مينغو −1911/1/1 وSaka −78/1/1 في 1 قبل الميلاد) —
وهذا متوقع. النقر على خلية يطبق إزاحة سنة الخلية على تاريخ الحالة
ولا يستخدم تاريخ الخلية مباشرةً أبدًا.

### عرض الحقبة واكتشاف الأشهر متعددة الحقب

عند استخدام **التقويم الياباني** (`ja-JP`)، قد يمتد شهر تقويمي واحد على حقبتين. يحدث هذا عندما يقع انتقال حقبة يابانية داخل شهر غريغوري، مثل 1912/07 (Meiji→Taishō في الثلاثين)، أو 1989/01 (Shōwa→Heisei في الثامن)، أو 2019/05 (Heisei→Reiwa في الأول)، أو انتقال `至徳`/`嘉慶` في أغسطس 1387.

تفوّض الطرق `yearHeaderLabel` و`monthHeaderLabel` و`eraOfDays` على `HxDateTimePickerStateRef` إلى `DateLocaleUtils`، الذي يوجّه الاستدعاءات غير الغريغورية إلى إضافة `DateLocaleNotGregorianProvider` المقابلة (مثل `DateJapaneseUtils` للياباني). تنفيذ الإضافة لـ `eraOfDays`:

1. يفحص ما إذا كان اليوم الأول والأخير من الشهر المعروض ينتميان إلى حقبتين مختلفتين باستخدام `DateLocaleFormatUtils.formatDateInNumeric()`.
2. إذا اختلفا، يجري **بحثًا ثنائيًا** على أيام الشهر لإيجاد اليوم الحدّي الدقيق الذي تنتقل فيه الحقبة.
3. يعمل البحث الثنائي بفحص حقبة يوم المنتصف مرارًا:
   - إذا كان المنتصف لا يزال في الحقبة الأولى، فابحث في النصف الأيمن.
   - إذا كان المنتصف في الحقبة الجديدة، فسجّله كحدّ مرشح وابحث في النصف الأيسر.
4. بمجرد إيجاده، يُوسم اليوم الحدّي بتسمية الحقبة الجديدة في `Map<Date, string>`.

توجد حالة خاصة مبرمجة يدويًا لانتقال `至徳`/`嘉慶` في أغسطس 1387، حيث ينتج اكتشاف الحقبة في Intl API نتائج غامضة.

## الحدود والتصديرات

- لا توجد خصائص `min` / `max` للتاريخ ولا خصائص `step` للوقت. الحدود الوحيدة هي النطاق الغريغوري الثابت 0001–9999؛ وتقبل حقول الوقت أي عدد صحيح يسمح به `@iu23z` / `@iu59z` / `@iu59z`.
- تعرض لوحة السنوات 25 سنة لكل صفحة.
- عرض النافذة المنبثقة **لا** يُجبَر على مساواة المشغّل (`sameWidthAtMinimum: false`).
- المساعدات المصدَّرة: `redressFirstDayOfWeek`، و`redressWeekendDays`، و`HxDateTimeUtils`، وأنواع خصائص النافذة المنبثقة. (أنواع حالة النافذة المنبثقة داخلية ولا تُعاد تصديرها من برميل الحزمة.)

## مرجع الحالة الداخلي

`useHxDateTimePickerPopupStateRef` هو خطاف إدارة الحالة الأساسي لنافذة منتقي التاريخ والوقت المنبثقة. يكشف ما يلي:

| Method | Description |
|--------|-------------|
| `modelValue()` | الحصول على القيمة من النموذج (أو `null`/`undefined` عندما تكون فارغة) |
| `stateValue()` | الحصول على قيمة الحالة الداخلية (مُستوفاة؛ قد تختلف عن النموذج بعد التنقل) |
| `formatted()` | الحصول على تسميات منسقة (الحقبة، السنة، الشهر، اليوم، أيام الأسبوع) |
| `yearHeaderLabel(era, year)` | الحصول على تسمية السنة للرأس |
| `monthHeaderLabel(era, year, month)` | الحصول على تسمية الشهر للرأس |
| `eraOfDays(days)` | الحصول على تسميات الحقب لكل يوم (لعرض الشهر متعدد الحقب) |
| `isPreviousYearAllowed(firstDayOfCurrentMonthOfGregory)` / `isNextYearAllowed(…)` / `isPreviousMonthAllowed(…)` / `isNextMonthAllowed(…)` | فحص حدود تنقل التقويم مقابل الشهر المعروض |
| `currentDatePanel()` | الحصول على اللوحة الحالية (`'days'` / `'months'` / `'years'`) |
| `switchDatePanel(panel, notifyEvent)` | تبديل لوحة التاريخ |
| `gregorian()` | التحقق مما إذا كان وضع الغريغوري نشطًا |
| `language()` | الحصول على رمز اللغة الحالي |
| `weekdays()` | حساب تسميات أيام الأسبوع للشبكة |
| `days(weekdays)` | حساب خلايا الأيام لشبكة التقويم |
| `months()` | حساب خلايا الأشهر للوحة الأشهر |
| `years()` | حساب خلايا السنوات للوحة السنوات |
| `changeYear(yearOffset, applyToModel)` | التنقل بإزاحة سنة |
| `changeMonth(monthOffset, applyToModel)` | التنقل بإزاحة شهر |
| `changeDayTo(year, month, day, applyToModel, force)` | تحديد يوم محدد؛ `force` يعتمد حتى في وضع المزامنة `'default'` |
| `changeTimeTo(hour, minute, second, applyToModel)` | ضبط حقول الوقت |
| `syncValueImmediate()` | ما إذا كانت `valueSyncMode` هي `'immediate'` |
| `syncToModel()` | اعتماد الحالة الحالية على النموذج |
| `clearModelValue()` | مسح قيمة النموذج |
| `clearState()` | مسح كل الحالة المخزنة؛ والوصول التالي يعيد القراءة من النموذج |

## نظام الأحداث الداخلي

يستخدم المنتقي `EventEmitter` للتواصل بين المشغّل والنافذة المنبثقة:

| Event | Description |
|-------|-------------|
| `EvtHxDateTimePicker_ValueChange` | تم تحديد قيمة في اللوحة |
| `EvtHxDateTimePicker_ValueClear` | تم مسح القيمة |
| `EvtHxDateTimePicker_ClosePopup` | طُلب إغلاق النافذة المنبثقة |
| `EvtHxDateTimePicker_GetPicker` | الحصول على عقدة DOM للمنتقي |
| `EvtHxDateTimePicker_SwitchDatePanel` | التبديل بين لوحات الأيام / الأشهر / السنوات |
| `EvtHxDateTimePicker_DaySelected` | تم تحديد خلية يوم |
| `EvtHxDateTimePicker_MonthSelected` | تم تحديد خلية شهر |
| `EvtHxDateTimePicker_MonthMoved` | طُلب التنقل بين الأشهر |
| `EvtHxDateTimePicker_YearSelected` | تم تحديد خلية سنة |
| `EvtHxDateTimePicker_YearMoved` | طُلب التنقل بين السنوات |
| `EvtHxDateTimePicker_ArrowKey` | تم ضغط مفتاح سهم |
| `EvtHxDateTimePicker_SelectHovered` | تحديد الخلية المحوَّم عليها حاليًا |
| `EvtHxDateTimePicker_HoverChange` | انتقل تمييز التحويم |

## صف إدخال الوقت

عندما يحتوي النمط على جزء وقت، تعرض النافذة المنبثقة صف إدخال وقت بين لوحة الأيام والتذييل: حقول إدخال عددية لحقول الوقت المضمنة في تنسيق العرض (`h` ساعة، `n` دقيقة، `s` ثانية — مثل `:h` أو `:hn` أو `:hns`؛ وتستخدم الساعة/الدقيقة/الثانية ‏`@iu23z` / `@iu59z` / `@iu59z`)، تجمعها نقطتان ثابتتان وتُنَسَّق كعنصر تحكم واحد، إضافة إلى ثلاثة اختصارات وقت: **Start** (`00:00:00`) و**Noon** (`12:00:00`) و**End** (`23:59:59`).

- كتابة الرقم الثاني من الحقل تنقل التركيز تلقائيًا إلى الحقل التالي
- الأرقام خارج النطاق (مثل `66` للدقيقة) ترفضها مجموعة الأعداد الصحيحة ولا تنقل التركيز أبدًا
- الحقل المُفرَغ يعرض `00` عند فقدان التركيز
- أزرار الاختصار تملأ فقط الحقول الموجودة في تنسيق العرض؛ والحقول الغائبة تحتفظ بقيمة نموذجها

## مزامنة القيمة

افتراضيًا (`valueSyncMode: 'default'`) تكون تعديلات النافذة المنبثقة **مسودة**: اختيار يوم، أو التنقل بين السنوات/الأشهر، وزر اليوم الحالي، وتعديلات الوقت تحدّث حالة اللوحة فقط.

- مع جزء وقت، فقط زر **OK** يعتمد قيمة اللوحة كاملة ويغلق النافذة المنبثقة؛ والنقر على يوم يحدّث المسودة.
- بدون جزء وقت، النقر على يوم يعتمد فورًا ويغلق النافذة المنبثقة.
- مع `valueSyncMode: 'immediate'`، كل تعديل يزامن إلى النموذج فورًا، ولا يُعرض زر OK.

زر **Clear** يفرغ النموذج ويغلق النافذة المنبثقة — فالمسح إجراء نهائي، لذا لا يمكن اعتماد المسودة بعد ذلك.

## التنقل بلوحة المفاتيح

النافذة المنبثقة قابلة للتشغيل بالكامل بلوحة المفاتيح. بينما هي مفتوحة، ينتقل التركيز الحقيقي إلى حاوية النافذة المنبثقة وتكون الخلية الحالية في الشبكة تمييزًا مرئيًا (نفس نمط خيارات القائمة المنسدلة)؛ تحرّك الأسهم التمييز، وEnter/مسافة يحددان الخلية المميزة. ويقود تحويم الفأرة التمييز نفسه، فيبقى العنصر تحت الفأرة وهدف لوحة المفاتيح متزامنين دائمًا.

- **Enter** — فتح النافذة المنبثقة (عند ضبط `enterToOpenPopup`)؛ وبينما هي مفتوحة، تحديد خلية الشبكة المميزة
- **Space** — فتح النافذة المنبثقة (عند ضبط `spaceToOpenPopup`، الافتراضي)؛ وبينما هي مفتوحة، تحديد خلية الشبكة المميزة
- **Arrow Up / Down** على المشغّل — فتح النافذة المنبثقة مباشرةً
- **Delete / Backspace (Mac)** على المشغّل — مسح القيمة عندما تكون `clearable`
- **تبديل اللوحة** — تسميات رأس الشهر/السنة تبدّل لوحة الشبكة؛ وتحديد شهر (Enter/مسافة/نقر) يعود إلى لوحة الأيام، وتحديد سنة إلى لوحة الأشهر، مع إعادة توجيه التمييز إلى خلية حالة اللوحة الجديدة
- **Escape** — إغلاق النافذة المنبثقة، ويعود التركيز إلى حقل الإدخال
- **مفاتيح الأسهم** — تحريك التمييز في شبكة الأيام/الأشهر/السنوات (يسار/يمين ±1 خلية، أعلى/أسفل ±1 صف؛ العمود الأول لليسار يلتف إلى الصف السابق، والعمود الأخير لليمين إلى الصف التالي؛ تُتخطى خلايا BC/y10k؛ والشهر 12 للأسفل ينتقل إلى الشهر 13)
- **أعلى الصف الأول** — مغادرة الشبكة إلى تسمية الشهر/السنة في الرأس؛ **أسفل الصف الأخير** — إلى أول حقل إدخال للوقت (عند وجود جزء وقت) أو زر Today
- **Tab / Shift+Tab** — التنقل عبر كتل اللوحة (الرأس → الشبكة → صف الوقت → التذييل) وداخلها؛ وTab في نهاية التذييل يخرج من النافذة المنبثقة طبيعيًا (مثل مرشح select)، وShift+Tab في بداية الرأس يعود إلى حقل الإدخال
- **حقول إدخال الوقت** — كتابة الأرقام (تقدم تلقائي عبر حقلي الدقيقة/الثانية عندما يتضمن التنسيق ذلك، وإلا إلى زر البدء السريع لبداية اليوم)؛ عند مؤشر 0 ينتقل اليسار إلى الحقل السابق، وعند النهاية ينتقل اليمين إلى الحقل التالي أو الزر السريع

## التكوين العام

```ts
import { configHxDateTimePicker } from '@hxbl/components';
configHxDateTimePicker({
  clearable: true,
  firstDayOfWeek: 'mon',
  todayKey: '~MyApp.Now',
});
```

خيارات التكوين المتاحة:

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | تنسيق القيمة الافتراضي |
| `clearable` | `boolean` | `false` | إظهار زر المسح |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | أول يوم في الأسبوع |
| `weekendDays` | `HxDateWeekendDays` | `'default'` | أيام نهاية الأسبوع |
| `forceGregorian` | `boolean` | `true` | عند `true`، حذف `calendarLocale` يفرض التقويم الغريغوري ويتجاهل لغة التطبيق. اضبطه على `false` لتتبع تقويم لغة السياق |
| `enterToOpenPopup` | `boolean` | `false` | فتح النافذة المنبثقة بمفتاح Enter |
| `spaceToOpenPopup` | `boolean` | `true` | فتح النافذة المنبثقة بمفتاح المسافة |
| `zIndex` | `number` | — | الأساس لـ z-index للنافذة المنبثقة |
| `gapToEdge` | `number` | — | فجوة النافذة المنبثقة إلى حافة منفذ العرض |
| `placeholderKey` | `string` | `'~HxCommon.DtpPlaceholder'` | مفتاح i18n للنص الإرشادي |
| `placeholder` | `boolean` | `true` | إظهار النص الإرشادي |
| `todayKey` | `string` | `'~HxCommon.DtpTodayButton'` | مفتاح i18n لزر "Today" |
| `clearKey` | `string` | `'~HxCommon.ClearButton'` | مفتاح i18n لزر "Clear" |
| `confirmKey` | `string` | `'~HxCommon.OkButton'` | مفتاح i18n لزر "Confirm" |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | ما إذا كانت التعديلات تزامن إلى النموذج فورًا |
| `startOfDayKey` / `noonOfDayKey` / `endOfDayKey` | `string` | `'~HxCommon.DtpStartOfDayButton'` / `'~HxCommon.DtpNoonOfDayButton'` / `'~HxCommon.DtpEndOfDayButton'` | تسميات اختصارات الوقت |

## التقويم الياباني متعدد الحقب: تفاصيل البحث الثنائي

قد يحتوي التقويم الياباني على انتقالات حقب في منتصف الشهر. عند عرض عرض شهري في نافذة التقويم المنبثقة بـ `calendarLocale="ja-JP"`، تفوّض طريقة `eraOfDays` في مرجع الحالة إلى `DateLocaleUtils.eraOfDays()`، الذي يوجّه إلى `DateJapaneseUtils.eraOfDays()` — تنفيذ إضافة `DateLocaleNotGregorianProvider` اليابانية — لاكتشاف الأشهر متعددة الحقب وتحديد يوم الانتقال بدقة.

تعمل الخوارزمية كما يلي:

```
Input:  daysOfThisMonth — all days belonging to the current month
Output: Map<Date, string> — day → era label (empty map for single-era months)

1.  Take the first day and last day of the month.
2.  Format both in numeric form to get their era names:
      eraOfFirstDay, eraOfLastDay
3.  If eraOfFirstDay === eraOfLastDay → return empty map (single era).
4.  Otherwise, perform binary search over [0, daysOfThisMonth.length - 1]:
      a. Compute midpoint index.
      b. Format the midpoint day in numeric form to get its era.
      c. If midpoint era === eraOfFirstDay → search right half.
      d. If midpoint era !== eraOfFirstDay → record it as foundDay
         and search left half.
5.  Bind foundDay → eraOfLastDay in the result map.
6.  Return the map with era labels for days in the new era.
```

يعالج تجاوز مبرمج يدويًا انتقال `至徳`/`嘉慶` في أغسطس 1387 (التقويم اليولياني) حيث قد ينتج Intl.DateTimeFormat تسميات حقب غير متسقة.

## أحداث DOM الأصلية

يمرّر حقل الإدخال المشغّل والنافذة المنبثقة معظم أحداث DOM القياسية. الشائعة الاستخدام: `onFocus` و`onBlur`. تُعالج تغييرات القيمة تلقائيًا عبر ربط `$model`/`$field`.

## الحالة المعطلة

## مع التحقق

يعمل التحقق عند التغيير. اختر تاريخًا، ثم امسحه بزر ×.

## أنظمة تقويم متعددة

تتبع النافذة المنبثقة `calendarLocale`؛ ويجب تفعيل موفّر كل تقويم غير غريغوري أولًا (`Date*Utils.enable()`). افتح أي منتقي لرؤية رأس التقويم وأسماء الأشهر ومعالجة الأحقاب الخاصة به. يحتفظ حقل الإدخال الرقمي بصيغة `y/m/d` الغريغورية ما لم تكن `displayFormat` دالة.

## التاريخ والوقت

تُكتشف أجزاء الوقت من `displayFormat`. تضيف النوافذ المنبثقة أدناه أعمدة الساعة / الدقيقة / الثانية واختصارات Start / Noon / End؛ والمنتقي الثاني يتوقف عند الدقائق.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxDateTimePicker} from '@hxbl/components';

const model = ERO.reactive({date: '2026-12-09'});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 240}}>
		<HxDateTimePicker $model={model} $field="date" displayFormat="@d/ymd" valueFormat="y/m/d" $disabled/>
		<HxDateTimePicker $model={model} $field="date" displayFormat="@d/ymd" valueFormat="y/m/d"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxDateTimePicker} from '@hxbl/components';

const model = ERO.reactive({date: '2026-12-09', datetime: '2026-12-09 10:30:00'});

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 12}}>
		<HxDateTimePicker $model={model} $field="date" displayFormat="@d/ymd" valueFormat="y/m/d"/>
		<HxDateTimePicker $model={model} $field="datetime" displayFormat="@d/ymd :hns" valueFormat="y/m/dTh:n:s"/>
	</div>
);
```


#### Demo: calendars

```tsx
import {ERO} from '@hxbl/data';
import {Fragment} from 'react';
import {
	DateBuddhistUtils,
	DateChineseUtils,
	DateHebrewUtils,
	DateIslamicUmalquraUtils,
	DateJapaneseUtils,
	DateMinguoUtils,
	DatePersianUtils,
	HxDateTimePicker,
	HxLabel
} from '@hxbl/components';

DateJapaneseUtils.enable();
DateMinguoUtils.enable();
DateBuddhistUtils.enable();
DateChineseUtils.enable();
DateHebrewUtils.enable();
DateIslamicUmalquraUtils.enable();
DatePersianUtils.enable();

const model = ERO.reactive({
	ja: '2026-12-09',
	tw: '2026-12-09',
	th: '2026-12-09',
	zh: '2026-12-09',
	he: '2026-12-09',
	sa: '2026-12-09',
	fa: '2026-12-09'
});

const rows = [
	{label: 'Japanese', locale: 'ja-JP', field: 'ja'},
	{label: 'Minguo', locale: 'zh-TW', field: 'tw'},
	{label: 'Buddhist', locale: 'th', field: 'th'},
	{label: 'Chinese', locale: 'zh-CN', field: 'zh'},
	{label: 'Hebrew', locale: 'he-IL', field: 'he'},
	{label: 'Islamic (Umalqura)', locale: 'ar-SA', field: 'sa'},
	{label: 'Persian', locale: 'fa-IR', field: 'fa'}
];

export default () => (
	<div style={{display: 'grid', gridTemplateColumns: '130px 220px', rowGap: 10, alignItems: 'center'}}>
		{rows.map(row => { return <Fragment key={row.field}>
			<HxLabel text={row.label}/>
			<HxDateTimePicker
				$model={model}
				$field={row.field}
				calendarLocale={row.locale}
				displayFormat="@d/ymd"
				valueFormat="y/m/d"
			/>
		</Fragment>; })}
	</div>
);
```


#### Demo: time

```tsx
import {ERO} from '@hxbl/data';
import {HxDateTimePicker, HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({
	withSeconds: '2026-12-09 10:30:45',
	minutesOnly: '2026-12-09 10:30'
});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 280}}>
		<HxLabel text="Hour / minute / second"/>
		<HxDateTimePicker $model={model} $field="withSeconds" displayFormat="@d/ymd :hns" valueFormat="y/m/dTh:n:s"/>
		<HxLabel text="Hour / minute"/>
		<HxDateTimePicker $model={model} $field="minutesOnly" displayFormat="@d/ymd :hn" valueFormat="y/m/dTh:n"/>
	</HxFlex>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckDateTimePicker} from '@hxbl/components';

const model = ERO.reactive({date: '2026-12-09'});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckDateTimePicker
			$model={model}
			$field="date"
			displayFormat="@d/ymd" valueFormat="y/m/d" clearable
			$check={{handle: (_event, m) => (m as {date?: string}).date ? void 0 : 'Date is required'}}
		/>
	</div>
);
```

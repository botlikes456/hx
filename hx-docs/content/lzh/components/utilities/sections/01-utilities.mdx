# 器用

`@hxbl/components` 所出之器用函数与上下文供者。

---

## 构建内容

以动作／群之定义，构动作菜单之内容。

```ts
import { buildContent } from '@hxbl/components';

const menu = buildContent([
  { label: 'Edit', onClick: handleEdit },
  { type: 'separator' },
  { label: 'Delete', onClick: handleDelete, disabled: true },
]);
```

---

## 数据／属性之器

| 导出 | 用途 |
|--------|---------|
| `HxDataUtils.resolveChildModel($model, $field)` | 解析子 `$model`，槽为 `null` / `undefined` 时默然化出 `{}`（唯对象之槽） |
| `HxDataPropToAttrValueComputer` | 各组组件之登记，映 props 于 `data-hx-*` 属性 |
| `HxCommonDataPropToAttrValueComputerKey` | 共用计算器之登记键（`'HxCommon'`） |
| `HxDataAttributesUtils` | 计算／归一数据属性之助 |
| `HxConsole` / `HxConsoleDelegate` | 库所用之控制台裹层；可自定义其委 |

## 输入之器

输入事件处理器之造函数。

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

<a id="repeated-event-guard"></a>

## 重复事件之护

`DOMUtils` 于所配之标签／事件对上，前之处理器尚行时，弃其重复之事。默认之配护 `button` 上之 `click`，足覆重复提交表单之类。

```ts
import { DOMUtils } from '@hxbl/components';

DOMUtils.getAvoidEventsMultipleTrigger(); // { button: ['click'] }
DOMUtils.setAvoidEventsMultipleTrigger({ button: ['click'], form: ['submit'] });
```

受护之事，其处如次：

- 处理器未行，先书暂态之 `data-hx-aemt-<event>` 属性于元素。若其属性已存，则略重复之事，不呼处理器。
- 同步之处理器一返即释其护；返 Promise 者则持之至其定。唯察处理器自之 Promise —— 起于他所之异步（如模型监听之内）不与焉。
- Promise 逾十秒未定者，经 `HxConsole` 记一误。元素加 `data-hx-aemt-suppress-error-report=""` 则免此报；然护仍持至其定。
- 同步之掷仍循其常义；未配之事则原样而过。

`DOMUtils.testAvoidEventsMultipleTrigger(event, mark?)` 以此同察示于自定义处理器。当于监听之内的同步呼之，处理器既竟则去其所返之护属性。

---

## 分页之器

自模型（或无 `$field` 时自 `$model` 之根）读分页之数据而为之归一。`writePaginationData` 乃回书之对，为 `HxTable` 所用。其下层之 `computePaginationData` 则限于模块之内。

```ts
import { readPaginationData } from '@hxbl/components';

const data = readPaginationData(
  {$model: form, $field: 'pagination', allowedPageSizes: [20]},
  context
);
// => { pageNumber: 1, pageSize: 20, totalPages: 1, totalItems }
```

`read` 乃可选之 prop 级映射 `($model, value, context) => Partial<HxPaginationData>`。诸数字之字段皆以 `Number` 强转；`pageNumber` 默 `1`，`pageSize` 默 `allowedPageSizes[0]`，`totalPages` 默 `1`。

---

## 上传之器

```ts
import {
  parseFileName,   // (file: HxUploadFile) => [baseName: string, extName: string | undefined]
  mapError,        // (hasUploadError: boolean, message?: string) => string | undefined
  isImage,         // (bytes?: Uint8Array | null) => 'JPEG' | 'PNG' | 'GIF' | 'WEBP' | 'BMP' | 'APNG' | 'AVIF' | false
  toImageSrc,      // (bytes: Uint8Array, type: Lowercase<HxUploadImageType>) => data URL
  releaseImage,    // (url: string) => void — releases the object/data URL
} from '@hxbl/components';
```

`isImage` 以魔数辨其格式。画廊之上传受 JPEG、PNG、GIF、WEBP、BMP、APNG、AVIF。

---

## accept 之察

将 accept 之字符串或列归一为以逗号相连之 `accept` 属性值。果空则返 `undefined` —— 非校验之函数也。

```ts
import { computeAccept } from '@hxbl/components';

computeAccept(['.pdf', 'image/*']); // '.pdf,image/*'
computeAccept('  ');                // undefined
```

文件类型之校验，实由上传组件依浏览器之 `accept` 值与魔数为之；`useAcceptCheck` 唯警画廊模式之误配。

---

## SVG 图标之默认

```ts
import { computeSvgIconDefaults } from '@hxbl/components';
// Fixed defaults — not settings-driven:
// width/height 15, viewBox "0 0 15 15", fill "none"
// maps marginT/R/B/L to data-hx-margin-t/r/b/l
```

---

## 字符串／数／文件／格式／环境

| 导出 | 用途 |
|--------|---------|
| `StringUtils` | 字符串之助（大小写、裁剪、空察等） |
| `StringChange` | 字符之差的助集，为格式输入之编辑所用 |
| `NumberUtils` | 随语区之数字格式／解析之助 |
| `FileUtils.sizeToStr(size)` | 由字节数得 `[value, unit]` |
| `HxFmt` / `HxFormatSettings` | 标签与日期／值之示所用之共用格式器 |
| `AnyUtils` | 微小通用之助 |
| `DeviceCheck` | 浏览器／设备能力之察 |
| `BodyScrollLock` | 本于 `body-scroll-lock`；为浮层所用 |

## 上下文供者

以内之供者，用 `EventEmitter` 以通组件之间：

| 供者 | 上下文 API |
|----------|-------------|
| `HxPanelProvider` | `checkCollapsed`、`collapse`、`expand` ＋ `on…` / `off…` 之监听 |
| `HxTabHeaderProvider` | 监听之注册：`checkActive`、`active` ＋ `on…` / `off…` 之监听 |
| `HxTabBodyProvider` | `checkActive`、`checkActiveable`、`active({markOrIndex, activeCheck?, activeableCheck?})` |
| `HxTabsProvider` | `getActiveMarkAndIndex`、`checkActive`、`checkActiveable`、`active`、`doActive`、`activeChanged` ＋ `on…` / `off…` 之监听 |
| `HxUploadProvider` | `fileUploaded`、`fileDeleted`、`clearError`、`raiseError` ＋ `on…` / `off…` 之监听 |
| `HxSelectOptionsProvider` | `askOptions`、`optionsLoad`、`optionsChange`、`valueChange` ＋ `on…` / `off…` 之监听 |
| `HxOverlayInternalContextProvider` | `hide`、`hideComplete` ＋ `onHide` / `offHide` |

此诸供者皆事件驱动，非状态之器。`select-options`、`tabs`、`panel`、`overlay` 之供者模块自包之总出转出；上传与浮层内部之供者则留于内。`HxOverlayInternalProvider` 实无；其真者为 `HxOverlayInternalContextProvider`。

---

## 模式工具箱（FormatInput）

内建之模式工具箱与其登记，为 `HxFormatInput` 所用：

```ts
import {
  HxFormatInputNumberPatternKit,
  HxFormatInputIntegerPatternKit,
  HxFormatInputDateTimePatternKit,
  HxFormatInputPatternKitsInner,  // registry: @n → number, @i → integer, @d → datetime
} from '@hxbl/components';
```

其抽象基类（`AbstractHxFormatInputPatternKit`）**不**自包之总出导出，故外之工具箱今不得由继之而作。当经 `HxFormatInputPatternKitsInner.register(builder)` 登记；不识之模式则默然降为寻常之 `HxInput`，且记一误于控制台。

---

## 日期之本地化

`DateLocaleFormatUtils` 借 `Intl.DateTimeFormat.formatToParts()`，为日／时之分段供随语区之格式。诸格式皆**本于 UTC** —— 日期以 `UTCDate`（裹 JS `Date` 而无时区者）传之，故宿主之时区终不影响其出。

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

### 插件之制

非公历之历（日本、民国、佛历、韩、科普特、埃塞俄比亚、希伯来、伊斯兰三种、波斯、印度、中华）皆由插件之制掌之，其制行 `DateLocaleNotGregorianProvider` 接口。各插件自声明其 `accept()`、`calendar()`、`supportedLanguages()` 及可选之 `eraAs()` / `yearAs()` / `yearHeaderLabel()` / `monthHeaderLabel()` / `eraOfDays()` / `monthsOfYear()` / `yearsAround()` 诸法。历之推行，复需一移供者行 `DateMoveNotGregorianProvider`（`moveYear` / `moveMonth` / 界钩），经 `DateMoveUtils.enableNotGregorianMoveProvider()` 注册。

启随语区之历：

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

科普特之历跨两纪：**Anno Martyrum**（AM，公历二八四年后）与 **Before Diocletian**。戴克里先前之日期，`eraAs()` 返纪名 `"ق.د"`；其年则不加他前缀而径格式之。

埃塞俄比亚之历跨两纪：**Anno Incarnationis**（A.I.，公历八年之后）与 **Before Incarnation**。降生前之日期，阿姆哈拉语之 `eraAs()` 返 `"ዓ.ዓ."`，提格里尼亚语返 `"A.A."`（他则 `''`）。降生前之纪，其年数用五四九三至五五〇〇（公元一至八年）。

波斯历之闰法循 ICU（persncal.cpp）：以三十三年为一周，内含八闰（其年之余数在 `{1, 5, 9, 13, 17, 22, 26, 30}` 者），波斯历一五〇二至二九八七年则以闰日移表易之 —— 表之每条 X，使 X 年为平、X+1 年为闰，闰日遂进一年。年 ≥ 2988 者，复归单纯之模三十三法。移供者行同一之法，故推行与格式常合于运行时之 Intl。

**历之解析** —— 插件必先 `enable()`，随语区之历方得而用；未注册之语区默然归公历。`gregorian` 为 `false` 时，`DateLocaleFormatUtils` 以 `CALENDAR_MAP` 自语区解历，其图由各已启插件之 `supportedLanguages()` 所实：

- `ar-AE` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY` → `islamic-civil`
- `ar-DZ` / `ar-MA` / `ar-TN` → `islamic`
- `ar-OM` / `ar-SA` / `ar-SD` / `ar-YE` → `islamic-umalqura`
- `fa-AF` / `fa-IR` / `ckb-IR` / `lrc` / `lrc-IR` / `mzn` / `mzn-IR` / `ps-AF` → `persian`
- `uz-Arab` / `uz-Arab-AF` → `persian`

孤用之 `fa` 与孤用之 `ps`，波斯插件不纳。
- `hi-IN` / `en-IN` / `hi` → `indian`
- `he-IL` / `he` → `hebrew`
- 插件所掌：`am-ET` / `ti-ET` → `ethiopic`，`ar-EG` → `coptic`，`ja` / `ja-JP` → `japanese`，`zh-TW` / `zh-Hant-TW` → `roc`，`th` / `th-TH` → `buddhist`，`zh` / `zh-Hans`（非 `zh-TW`）→ `chinese`，`ko` / `ko-KR` → 公历（韩插件纳其语区而用公历）

`HxDateTimeFormatCalendar` 尽纳 ECMA-402 之十八历值：

```ts
type HxDateTimeFormatCalendar =
  | 'gregory' | 'buddhist' | 'chinese' | 'coptic' | 'dangi'
  | 'ethioaa' | 'ethiopic' | 'hebrew' | 'indian'
  | 'islamic' | 'islamic-civil' | 'islamic-umalqura'
  | 'islamic-tbla' | 'islamic-rgsa'
  | 'iso8601' | 'japanese' | 'persian' | 'roc'
  | string; // extensible for plugin-defined calendars
```

### 自定义历插件

行 `DateLocaleNotGregorianProvider` 接口，以增自定义之历：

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

历之推行，复须注册一移供者，行 `DateMoveNotGregorianProvider`：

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

`DateLocaleFormatUtils.getWeekInfo()` 自 CLDR 之数据读随语区之周末与周首日：

```ts
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('ar-SA');
// weekends: ['fri', 'sat'], firstDayOfWeek: 'sat'
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('en-US');
// weekends: ['sat', 'sun'], firstDayOfWeek: 'sun'
```

`gregorian` 为 `true` 时，诸格式皆用公历。`gregorian` 为 `false` 时，用 `CALENDAR_MAP` 中随语区之历，无其映射则归公历。

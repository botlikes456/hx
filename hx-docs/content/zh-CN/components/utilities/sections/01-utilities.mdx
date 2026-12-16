# 工具

由 `@hxbl/components` 导出的工具函数和上下文 Provider。

---

## 构建内容

从操作 / 分组定义构建操作菜单内容。

```ts
import { buildContent } from '@hxbl/components';

const menu = buildContent([
  { label: 'Edit', onClick: handleEdit },
  { type: 'separator' },
  { label: 'Delete', onClick: handleDelete, disabled: true },
]);
```

---

## 数据 / 属性工具

| 导出 | 用途 |
|--------|---------|
| `HxDataUtils.resolveChildModel($model, $field)` | 解析子 `$model`，当槽位为 `null` / `undefined` 时静默物化为 `{}`（仅限对象槽位） |
| `HxDataPropToAttrValueComputer` | 按组件注册表，将 props 映射到 `data-hx-*` 属性 |
| `HxCommonDataPropToAttrValueComputerKey` | 共享计算器的注册键（`'HxCommon'`） |
| `HxDataAttributesUtils` | 用于计算 / 规范化数据属性的辅助函数 |
| `HxConsole` / `HxConsoleDelegate` | 库使用的控制台包装器；支持自定义委托 |

## 输入框工具

输入框事件处理器的工厂函数。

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

## 重复事件防护

当先前的处理器仍在运行时，`DOMUtils` 会丢弃已配置的标签 / 事件对上的重复事件。默认配置防护 `button` 上的 `click`，这覆盖了例如重复提交表单之类的场景。

```ts
import { DOMUtils } from '@hxbl/components';

DOMUtils.getAvoidEventsMultipleTrigger(); // { button: ['click'] }
DOMUtils.setAvoidEventsMultipleTrigger({ button: ['click'], form: ['submit'] });
```

受防护事件的处理方式：

- 处理器运行前，会向元素写入一个临时的 `data-hx-aemt-<event>` 属性。如果该属性已存在，则忽略重复事件，不调用处理器。
- 同步处理器在返回后立即释放防护；返回 Promise 的处理器会保持防护，直到 Promise 落定。仅跟踪处理器自身的 Promise — 在其他地方启动的异步工作（例如在模型监听器内）不受覆盖。
- 如果 Promise 在 10 秒后仍未落定，会通过 `HxConsole` 记录错误。向元素添加 `data-hx-aemt-suppress-error-report=""` 可退出该上报；防护仍会保持到 Promise 落定。
- 同步抛出的异常保持其正常语义，未配置的事件会原样传递。

`DOMUtils.testAvoidEventsMultipleTrigger(event, mark?)` 为自定义处理器暴露相同的检查。请在监听器内同步调用它，并在处理器完成时移除返回的防护属性。

---

## 分页工具

从模型（省略 `$field` 时从 `$model` 根）读取并规范化分页数据。`writePaginationData` 是 `HxTable` 使用的写回对应物。更低层的 `computePaginationData` 是模块私有的。

```ts
import { readPaginationData } from '@hxbl/components';

const data = readPaginationData(
  {$model: form, $field: 'pagination', allowedPageSizes: [20]},
  context
);
// => { pageNumber: 1, pageSize: 20, totalPages: 1, totalItems }
```

`read` 是可选的 prop 级映射器 `($model, value, context) => Partial<HxPaginationData>`。所有数值字段都会用 `Number` 强制转换；`pageNumber` 默认为 `1`，`pageSize` 默认为 `allowedPageSizes[0]`，`totalPages` 默认为 `1`。

---

## 上传工具

```ts
import {
  parseFileName,   // (file: HxUploadFile) => [baseName: string, extName: string | undefined]
  mapError,        // (hasUploadError: boolean, message?: string) => string | undefined
  isImage,         // (bytes?: Uint8Array | null) => 'JPEG' | 'PNG' | 'GIF' | 'WEBP' | 'BMP' | 'APNG' | 'AVIF' | false
  toImageSrc,      // (bytes: Uint8Array, type: Lowercase<HxUploadImageType>) => data URL
  releaseImage,    // (url: string) => void — releases the object/data URL
} from '@hxbl/components';
```

`isImage` 根据 magic bytes 检测格式。画廊上传接受 JPEG、PNG、GIF、WEBP、BMP、APNG 和 AVIF。

---

## Accept 检查

将 accept 字符串或数组规范化为逗号连接的 `accept` 属性值。结果为空时返回 `undefined` — 它不是校验函数。

```ts
import { computeAccept } from '@hxbl/components';

computeAccept(['.pdf', 'image/*']); // '.pdf,image/*'
computeAccept('  ');                // undefined
```

文件类型校验本身由上传组件根据浏览器的 `accept` 值和 magic bytes 完成；`useAcceptCheck` 只对画廊模式配置错误发出警告。

---

## SVG 图标默认值

```ts
import { computeSvgIconDefaults } from '@hxbl/components';
// Fixed defaults — not settings-driven:
// width/height 15, viewBox "0 0 15 15", fill "none"
// maps marginT/R/B/L to data-hx-margin-t/r/b/l
```

---

## 字符串 / 数字 / 文件 / 格式化 / 环境

| 导出 | 用途 |
|--------|---------|
| `StringUtils` | 字符串辅助函数（大小写、修剪、空值检查等） |
| `StringChange` | 格式化输入框编辑使用的字符差异辅助函数集 |
| `NumberUtils` | 区域感知的数字格式化 / 解析辅助函数 |
| `FileUtils.sizeToStr(size)` | 根据字节数返回 `[value, unit]` |
| `HxFmt` / `HxFormatSettings` | 标签和日期 / 值显示使用的共享格式化器 |
| `AnyUtils` | 小型通用辅助函数 |
| `DeviceCheck` | 浏览器 / 设备能力检查 |
| `BodyScrollLock` | 基于 `body-scroll-lock`；供浮层使用 |

## 上下文 Provider

使用 `EventEmitter` 进行跨组件通信的内部 Provider：

| Provider | 上下文 API |
|----------|-------------|
| `HxPanelProvider` | `checkCollapsed`、`collapse`、`expand` + `on…` / `off…` 监听器 |
| `HxTabHeaderProvider` | 监听器注册：`checkActive`、`active` + `on…` / `off…` 监听器 |
| `HxTabBodyProvider` | `checkActive`、`checkActiveable`、`active({markOrIndex, activeCheck?, activeableCheck?})` |
| `HxTabsProvider` | `getActiveMarkAndIndex`、`checkActive`、`checkActiveable`、`active`、`doActive`、`activeChanged` + `on…` / `off…` 监听器 |
| `HxUploadProvider` | `fileUploaded`、`fileDeleted`、`clearError`、`raiseError` + `on…` / `off…` 监听器 |
| `HxSelectOptionsProvider` | `askOptions`、`optionsLoad`、`optionsChange`、`valueChange` + `on…` / `off…` 监听器 |
| `HxOverlayInternalContextProvider` | `hide`、`hideComplete` + `onHide` / `offHide` |

这些 Provider 是事件驱动的，而不是状态容器。`select-options`、`tabs`、`panel` 和 `overlay` 的 Provider 模块会从包的 barrel 重新导出；上传和浮层内部 Provider 保持内部。`HxOverlayInternalProvider` 不存在；实际组件是 `HxOverlayInternalContextProvider`。

---

## 模式套件（FormatInput）

`HxFormatInput` 使用的内置模式套件实现和注册表：

```ts
import {
  HxFormatInputNumberPatternKit,
  HxFormatInputIntegerPatternKit,
  HxFormatInputDateTimePatternKit,
  HxFormatInputPatternKitsInner,  // registry: @n → number, @i → integer, @d → datetime
} from '@hxbl/components';
```

抽象基类（`AbstractHxFormatInputPatternKit`）**不会**从包的 barrel 导出，因此目前无法通过继承它来编写外部套件。请通过 `HxFormatInputPatternKitsInner.register(builder)` 注册；无法识别的模式会静默降级为普通 `HxInput` 并记录控制台错误。

---

## 日期本地化

`DateLocaleFormatUtils` 使用 `Intl.DateTimeFormat.formatToParts()` 为各个日期 / 时间部分提供区域感知的格式化。所有格式化都**基于 UTC** — 日期以 `UTCDate`（对 JS `Date` 的无时区包装）传入，因此宿主时区永远不会影响输出。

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

### 插件架构

非公历日历（日本、民国、佛历、韩国、科普特、埃塞俄比亚、希伯来、伊斯兰 ×3、波斯、印度、中国）通过实现 `DateLocaleNotGregorianProvider` 接口的插件系统管理。每个插件声明自己的 `accept()`、`calendar()`、`supportedLanguages()`，以及可选的 `eraAs()` / `yearAs()` / `yearHeaderLabel()` / `monthHeaderLabel()` / `eraOfDays()` / `monthsOfYear()` / `yearsAround()` 方法。日历导航还需要一个实现 `DateMoveNotGregorianProvider` 的移动 Provider（`moveYear` / `moveMonth` / 边界 hooks），通过 `DateMoveUtils.enableNotGregorianMoveProvider()` 注册。

启用特定语言区域的日历支持：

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

科普特日历跨越两个纪元：**Anno Martyrum**（AM，公历 284 年及以后）和 **Before Diocletian**。Before Diocletian 日期从 `eraAs()` 返回纪元标签 `"ق.د"`；年份本身格式化时不带额外前缀。

埃塞俄比亚日历跨越两个纪元：**Anno Incarnationis**（A.I.，公历 8 年及以后）和 **Before Incarnation**。对于阿姆哈拉语，`eraAs()` 返回 `"ዓ.ዓ."`；对于提格里尼亚语的 Before Incarnation 日期，返回 `"A.A."`（其他情况返回 `''`）。B.I. 纪元使用年份编号 5493–5500（公历 1–8 年）。

波斯日历的闰年规则遵循 ICU（persncal.cpp）：基础 33 年周期包含 8 个闰年（余数在 `{1, 5, 9, 13, 17, 22, 26, 30}` 中的年份），但对于波斯年份 1502–2987，会由闰日偏移表覆盖 — 每个条目 X 使年份 X 变为平年、年份 X+1 变为闰年，将闰日向前移动一年。年份 ≥ 2988 回退到普通的 mod-33 规则。移动 Provider 实现相同的规则，因此导航和格式化始终与运行时 Intl 一致。

**日历解析** — 必须先 `enable()` 插件，才能使用区域日历；未注册的区域会静默回退到公历。当 `gregorian` 为 `false` 时，`DateLocaleFormatUtils` 会通过 `CALENDAR_MAP` 从区域解析日历，该映射由每个已启用插件的 `supportedLanguages()` 填充：

- `ar-AE` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY` → `islamic-civil`
- `ar-DZ` / `ar-MA` / `ar-TN` → `islamic`
- `ar-OM` / `ar-SA` / `ar-SD` / `ar-YE` → `islamic-umalqura`
- `fa-AF` / `fa-IR` / `ckb-IR` / `lrc` / `lrc-IR` / `mzn` / `mzn-IR` / `ps-AF` → `persian`
- `uz-Arab` / `uz-Arab-AF` → `persian`

裸 `fa` 和裸 `ps` 不被波斯插件接受。
- `hi-IN` / `en-IN` / `hi` → `indian`
- `he-IL` / `he` → `hebrew`
- 插件管理：`am-ET` / `ti-ET` → `ethiopic`，`ar-EG` → `coptic`，`ja` / `ja-JP` → `japanese`，`zh-TW` / `zh-Hant-TW` → `roc`，`th` / `th-TH` → `buddhist`，`zh` / `zh-Hans`（不含 `zh-TW`）→ `chinese`，`ko` / `ko-KR` → 公历（韩国插件接受该区域，但使用公历）

`HxDateTimeFormatCalendar` 支持全部 18 个 ECMA-402 日历值：

```ts
type HxDateTimeFormatCalendar =
  | 'gregory' | 'buddhist' | 'chinese' | 'coptic' | 'dangi'
  | 'ethioaa' | 'ethiopic' | 'hebrew' | 'indian'
  | 'islamic' | 'islamic-civil' | 'islamic-umalqura'
  | 'islamic-tbla' | 'islamic-rgsa'
  | 'iso8601' | 'japanese' | 'persian' | 'roc'
  | string; // extensible for plugin-defined calendars
```

### 自定义日历插件

实现 `DateLocaleNotGregorianProvider` 接口以添加自定义日历支持：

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

对于日历导航，还需要注册一个实现 `DateMoveNotGregorianProvider` 的移动 Provider：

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

`DateLocaleFormatUtils.getWeekInfo()` 从 CLDR 数据读取区域感知的周末和每周第一天：

```ts
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('ar-SA');
// weekends: ['fri', 'sat'], firstDayOfWeek: 'sat'
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('en-US');
// weekends: ['sat', 'sun'], firstDayOfWeek: 'sun'
```

当 `gregorian` 为 `true` 时，所有格式化都使用公历。当 `gregorian` 为 `false` 时，使用 `CALENDAR_MAP` 中特定语言区域的日历；如果不存在映射，则回退到公历。

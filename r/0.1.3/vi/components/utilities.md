# Tiện ích

Các hàm tiện ích và provider context được xuất khẩu bởi `@hxbl/components`.

---

## Xây dựng nội dung

Xây dựng nội dung menu hành động từ các định nghĩa hành động/nhóm.

```ts
import { buildContent } from '@hxbl/components';

const menu = buildContent([
  { label: 'Edit', onClick: handleEdit },
  { type: 'separator' },
  { label: 'Delete', onClick: handleDelete, disabled: true },
]);
```

---

## Tiện ích dữ liệu / thuộc tính

| Xuất khẩu | Mục đích |
|--------|---------|
| `HxDataUtils.resolveChildModel($model, $field)` | Phân giải `$model` con, âm thầm khởi tạo `{}` khi slot là `null` / `undefined` (chỉ slot đối tượng) |
| `HxDataPropToAttrValueComputer` | Registry theo thành phần ánh xạ props sang thuộc tính `data-hx-*` |
| `HxCommonDataPropToAttrValueComputerKey` | Khóa registry (`'HxCommon'`) cho máy tính dùng chung |
| `HxDataAttributesUtils` | Các trợ giúp tính toán/chuẩn hóa thuộc tính data |
| `HxConsole` / `HxConsoleDelegate` | Wrapper console được thư viện dùng; hỗ trợ delegate tùy chỉnh |

## Tiện ích đầu vào

Các hàm factory cho trình xử lý sự kiện đầu vào.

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

## Chốt chặn sự kiện lặp

`DOMUtils` bỏ các sự kiện lặp trên các cặp tag/sự kiện đã cấu hình trong khi một trình xử lý trước đó vẫn đang chạy. Cấu hình mặc định chặn `click` trên `button`, bao quát các mẫu như submit form hai lần.

```ts
import { DOMUtils } from '@hxbl/components';

DOMUtils.getAvoidEventsMultipleTrigger(); // { button: ['click'] }
DOMUtils.setAvoidEventsMultipleTrigger({ button: ['click'], form: ['submit'] });
```

Cách một sự kiện được chặn được xử lý:

- Trước khi trình xử lý chạy, một thuộc tính tạm thời `data-hx-aemt-<event>` được
  ghi lên phần tử. Nếu thuộc tính đó đã tồn tại, sự kiện lặp bị bỏ qua và trình xử lý không được gọi.
- Trình xử lý đồng bộ nhả chốt ngay khi trả về; trình xử lý trả về một Promise giữ chốt cho đến khi promise hoàn tất. Chỉ Promise của chính trình xử lý được theo dõi — công việc bất đồng bộ bắt đầu ở nơi khác (ví dụ bên trong một trình lắng nghe model) không được bao phủ.
- Một promise chưa hoàn tất sau 10 giây sẽ ghi lỗi qua `HxConsole`. Thêm `data-hx-aemt-suppress-error-report=""` vào phần tử để chọn không báo lỗi đó; chốt vẫn được giữ cho đến khi promise hoàn tất.
- Lỗi ném đồng bộ giữ ngữ nghĩa thông thường, và các sự kiện không được cấu hình được chuyển nguyên trạng.

`DOMUtils.testAvoidEventsMultipleTrigger(event, mark?)` phơi bày cùng phép kiểm tra cho trình xử lý tùy chỉnh. Gọi nó đồng bộ bên trong trình lắng nghe, và gỡ thuộc tính chốt được trả về khi trình xử lý kết thúc.

---

## Tiện ích phân trang

Đọc và chuẩn hóa dữ liệu phân trang từ model (hoặc từ gốc `$model` khi bỏ qua `$field`). `writePaginationData` là đối tác ghi ngược được `HxTable` dùng. `computePaginationData` cấp thấp hơn là riêng tư trong module.

```ts
import { readPaginationData } from '@hxbl/components';

const data = readPaginationData(
  {$model: form, $field: 'pagination', allowedPageSizes: [20]},
  context
);
// => { pageNumber: 1, pageSize: 20, totalPages: 1, totalItems }
```

`read` là mapper cấp prop tùy chọn `($model, value, context) => Partial<HxPaginationData>`. Mọi trường số được ép kiểu bằng `Number`; `pageNumber` mặc định là `1`, `pageSize` là `allowedPageSizes[0]`, `totalPages` là `1`.

---

## Tiện ích upload

```ts
import {
  parseFileName,   // (file: HxUploadFile) => [baseName: string, extName: string | undefined]
  mapError,        // (hasUploadError: boolean, message?: string) => string | undefined
  isImage,         // (bytes?: Uint8Array | null) => 'JPEG' | 'PNG' | 'GIF' | 'WEBP' | 'BMP' | 'APNG' | 'AVIF' | false
  toImageSrc,      // (bytes: Uint8Array, type: Lowercase<HxUploadImageType>) => data URL
  releaseImage,    // (url: string) => void — releases the object/data URL
} from '@hxbl/components';
```

`isImage` phát hiện định dạng từ magic bytes. Upload gallery chấp nhận JPEG, PNG, GIF, WEBP, BMP, APNG và AVIF.

---

## Kiểm tra accept

Chuẩn hóa một chuỗi hoặc mảng accept thành giá trị thuộc tính `accept` nối bằng dấu phẩy. Nó trả về `undefined` cho kết quả rỗng — đây không phải hàm kiểm tra hợp lệ.

```ts
import { computeAccept } from '@hxbl/components';

computeAccept(['.pdf', 'image/*']); // '.pdf,image/*'
computeAccept('  ');                // undefined
```

Việc kiểm tra hợp lệ loại tệp được chính thành phần upload thực hiện dựa trên giá trị `accept` của trình duyệt và magic bytes; `useAcceptCheck` chỉ cảnh báo về cấu hình sai ở chế độ gallery.

---

## Mặc định biểu tượng SVG

```ts
import { computeSvgIconDefaults } from '@hxbl/components';
// Fixed defaults — not settings-driven:
// width/height 15, viewBox "0 0 15 15", fill "none"
// maps marginT/R/B/L to data-hx-margin-t/r/b/l
```

---

## Chuỗi / Số / Tệp / Định dạng / Môi trường

| Xuất khẩu | Mục đích |
|--------|---------|
| `StringUtils` | Trợ giúp chuỗi (hoa/thường, cắt khoảng trắng, kiểm tra rỗng, …) |
| `StringChange` | Bộ trợ giúp khác biệt ký tự dùng cho chỉnh sửa format-input |
| `NumberUtils` | Trợ giúp định dạng/phân tích số theo locale |
| `FileUtils.sizeToStr(size)` | `[value, unit]` từ số byte |
| `HxFmt` / `HxFormatSettings` | Bộ định dạng dùng chung cho nhãn và hiển thị ngày/giá trị |
| `AnyUtils` | Các trợ giúp chung nhỏ |
| `DeviceCheck` | Kiểm tra khả năng trình duyệt/thiết bị |
| `BodyScrollLock` | Dựa trên `body-scroll-lock`; được dùng bởi overlay |

## Context Provider

Các provider nội bộ dùng `EventEmitter` để giao tiếp giữa các thành phần:

| Provider | API context |
|----------|-------------|
| `HxPanelProvider` | `checkCollapsed`, `collapse`, `expand` + trình lắng nghe `on…` / `off…` |
| `HxTabHeaderProvider` | Đăng ký trình lắng nghe: `checkActive`, `active` + trình lắng nghe `on…` / `off…` |
| `HxTabBodyProvider` | `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` |
| `HxTabsProvider` | `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged` + trình lắng nghe `on…` / `off…` |
| `HxUploadProvider` | `fileUploaded`, `fileDeleted`, `clearError`, `raiseError` + trình lắng nghe `on…` / `off…` |
| `HxSelectOptionsProvider` | `askOptions`, `optionsLoad`, `optionsChange`, `valueChange` + trình lắng nghe `on…` / `off…` |
| `HxOverlayInternalContextProvider` | `hide`, `hideComplete` + `onHide` / `offHide` |

Các provider này hướng sự kiện, không phải nơi chứa trạng thái. Các module provider `select-options`, `tabs`, `panel` và `overlay` được tái xuất khẩu từ barrel của gói; các provider upload và overlay-internal vẫn nội bộ. `HxOverlayInternalProvider` không tồn tại; thành phần thực tế là `HxOverlayInternalContextProvider`.

---

## Bộ mẫu (FormatInput)

Các cài đặt pattern-kit tích hợp sẵn và registry được `HxFormatInput` dùng:

```ts
import {
  HxFormatInputNumberPatternKit,
  HxFormatInputIntegerPatternKit,
  HxFormatInputDateTimePatternKit,
  HxFormatInputPatternKitsInner,  // registry: @n → number, @i → integer, @d → datetime
} from '@hxbl/components';
```

Lớp cơ sở trừu tượng (`AbstractHxFormatInputPatternKit`) **không** được xuất khẩu từ barrel của gói, nên hiện tại không thể viết kit bên ngoài bằng cách kế thừa nó. Đăng ký qua `HxFormatInputPatternKitsInner.register(builder)`; mẫu không được nhận diện sẽ âm thầm hạ cấp thành `HxInput` thường và ghi lỗi ra console.

---

## Bản địa hóa ngày

`DateLocaleFormatUtils` cung cấp định dạng theo locale cho từng phần ngày/giờ bằng `Intl.DateTimeFormat.formatToParts()`. Tất cả định dạng đều **dựa trên UTC** — ngày được truyền dưới dạng `UTCDate` (một wrapper không múi giờ trên `Date` của JS), nên múi giờ của máy chủ không bao giờ ảnh hưởng tới kết quả.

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

### Kiến trúc plugin

Các lịch phi Gregory (Nhật, Minguo, Phật giáo, Hàn, Coptic, Ethiopic, Do Thái, Hồi giáo ×3, Ba Tư, Ấn Độ, Trung Quốc) được quản lý qua hệ thống plugin cài đặt giao diện `DateLocaleNotGregorianProvider`. Mỗi plugin khai báo riêng các phương thức `accept()`, `calendar()`, `supportedLanguages()`, và tùy chọn `eraAs()` / `yearAs()` / `yearHeaderLabel()` / `monthHeaderLabel()` / `eraOfDays()` / `monthsOfYear()` / `yearsAround()`. Điều hướng lịch còn cần một move provider cài đặt `DateMoveNotGregorianProvider` (`moveYear` / `moveMonth` / các hook biên giới), được đăng ký qua `DateMoveUtils.enableNotGregorianMoveProvider()`.

Bật hỗ trợ lịch theo locale:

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

Lịch Coptic trải qua hai kỷ nguyên: **Anno Martyrum** (AM, Gregory 284+) và **Before Diocletian**. Các ngày Before-Diocletian trả về nhãn kỷ nguyên `"ق.د"` từ `eraAs()`; chính năm đó được định dạng không có tiền tố bổ sung.

Lịch Ethiopic trải qua hai kỷ nguyên: **Anno Incarnationis** (A.I., Gregory 8+) và **Before Incarnation**. `eraAs()` trả về `"ዓ.ዓ."` cho tiếng Amharic và `"A.A."` cho tiếng Tigrinya ở các ngày Before-Incarnation (và `''` trong trường hợp khác). Kỷ nguyên B.I. dùng số năm 5493–5500 (Gregory 1–8 SCN).

Quy tắc nhuận của lịch Ba Tư theo ICU (persncal.cpp): một chu kỳ cơ sở 33 năm gồm 8 năm nhuận (các năm có số dư nằm trong `{1, 5, 9, 13, 17, 22, 26, 30}`),
bị ghi đè cho các năm Ba Tư 1502–2987 bởi một bảng dịch chuyển ngày nhuận — mỗi mục X
biến năm X thành năm thường và năm X+1 thành năm nhuận, dịch ngày nhuận về trước một năm.
Các năm ≥ 2988 quay lại quy tắc mod-33 đơn giản. Move provider cài đặt cùng quy tắc nên điều hướng và định dạng luôn khớp với Intl của runtime.

**Phân giải lịch** — các plugin phải được `enable()` trước khi lịch theo locale khả dụng; một locale chưa đăng ký sẽ âm thầm quay lại Gregory. Khi `gregorian` là `false`, `DateLocaleFormatUtils` phân giải lịch từ locale qua `CALENDAR_MAP`, được điền từ `supportedLanguages()` của mọi plugin đã bật:

- `ar-AE` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY` → `islamic-civil`
- `ar-DZ` / `ar-MA` / `ar-TN` → `islamic`
- `ar-OM` / `ar-SA` / `ar-SD` / `ar-YE` → `islamic-umalqura`
- `fa-AF` / `fa-IR` / `ckb-IR` / `lrc` / `lrc-IR` / `mzn` / `mzn-IR` / `ps-AF` → `persian`
- `uz-Arab` / `uz-Arab-AF` → `persian`

`fa` và `ps` trần không được plugin Ba Tư chấp nhận.
- `hi-IN` / `en-IN` / `hi` → `indian`
- `he-IL` / `he` → `hebrew`
- Do plugin quản lý: `am-ET` / `ti-ET` → `ethiopic`, `ar-EG` → `coptic`, `ja` / `ja-JP` → `japanese`, `zh-TW` / `zh-Hant-TW` → `roc`, `th` / `th-TH` → `buddhist`, `zh` / `zh-Hans` (không phải `zh-TW`) → `chinese`, `ko` / `ko-KR` → Gregory (plugin Hàn chấp nhận locale nhưng dùng lịch Gregory)

`HxDateTimeFormatCalendar` hỗ trợ all 18 giá trị lịch ECMA-402:

```ts
type HxDateTimeFormatCalendar =
  | 'gregory' | 'buddhist' | 'chinese' | 'coptic' | 'dangi'
  | 'ethioaa' | 'ethiopic' | 'hebrew' | 'indian'
  | 'islamic' | 'islamic-civil' | 'islamic-umalqura'
  | 'islamic-tbla' | 'islamic-rgsa'
  | 'iso8601' | 'japanese' | 'persian' | 'roc'
  | string; // extensible for plugin-defined calendars
```

### Plugin lịch tùy chỉnh

Cài đặt giao diện `DateLocaleNotGregorianProvider` để thêm hỗ trợ lịch tùy chỉnh:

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

Để điều hướng lịch, hãy đăng ký thêm một move provider cài đặt `DateMoveNotGregorianProvider`:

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

`DateLocaleFormatUtils.getWeekInfo()` đọc cuối tuần và ngày đầu tuần theo locale từ dữ liệu CLDR:

```ts
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('ar-SA');
// weekends: ['fri', 'sat'], firstDayOfWeek: 'sat'
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('en-US');
// weekends: ['sat', 'sun'], firstDayOfWeek: 'sun'
```

Khi `gregorian` là `true`, mọi định dạng dùng lịch Gregory. Khi `gregorian` là `false`, lịch theo locale từ `CALENDAR_MAP` được dùng, quay lại Gregory nếu không có ánh xạ.

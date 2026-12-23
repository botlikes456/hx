# ยูทิลิตี้

ฟังก์ชันยูทิลิตีและ provider ของคอนเท็กซ์ที่ส่งออกโดย `@hxbl/components`

---

## สร้างเนื้อหา

สร้างเนื้อหาเมนูการดำเนินการจากการกำหนดการดำเนินการ/กลุ่ม

```ts
import { buildContent } from '@hxbl/components';

const menu = buildContent([
  { label: 'Edit', onClick: handleEdit },
  { type: 'separator' },
  { label: 'Delete', onClick: handleDelete, disabled: true },
]);
```

---

## ยูทิลิตีข้อมูล / แอตทริบิวต์

| การส่งออก | วัตถุประสงค์ |
|--------|---------|
| `HxDataUtils.resolveChildModel($model, $field)` | แปลง `$model` ของลูก โดยสร้าง `{}` อย่างเงียบ ๆ เมื่อ slot เป็น `null` / `undefined` (เฉพาะ slot อ็อบเจกต์) |
| `HxDataPropToAttrValueComputer` | registry ต่อคอมโพเนนต์ที่แมปพร็อพไปยังแอตทริบิวต์ `data-hx-*` |
| `HxCommonDataPropToAttrValueComputerKey` | คีย์ registry (`'HxCommon'`) สำหรับ computer ร่วม |
| `HxDataAttributesUtils` | helper สำหรับคำนวณ/ปรับรูปแบบ data attributes |
| `HxConsole` / `HxConsoleDelegate` | wrapper คอนโซลที่ไลบรารีใช้; รองรับ delegate ที่กำหนดเอง |

## ยูทิลิตีอินพุต

ฟังก์ชันโรงงานสำหรับตัวจัดการเหตุการณ์อินพุต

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

## ตัวป้องกันเหตุการณ์ซ้ำ

`DOMUtils` ทิ้งเหตุการณ์ซ้ำบนคู่แท็ก/เหตุการณ์ที่กำหนดไว้ ขณะตัวจัดการเหตุการณ์ก่อนหน้ายังทำงานอยู่ การกำหนดค่าเริ่มต้นป้องกัน `click` บน `button` ซึ่งครอบคลุมรูปแบบเช่นการส่งฟอร์มสองครั้ง

```ts
import { DOMUtils } from '@hxbl/components';

DOMUtils.getAvoidEventsMultipleTrigger(); // { button: ['click'] }
DOMUtils.setAvoidEventsMultipleTrigger({ button: ['click'], form: ['submit'] });
```

วิธีจัดการเหตุการณ์ที่ถูกป้องกัน:

- ก่อนตัวจัดการเหตุการณ์ทำงาน แอตทริบิวต์ชั่วคราว `data-hx-aemt-<event>` ถูกเขียนลงบนอิลิเมนต์ หากแอตทริบิวต์นั้นมีอยู่แล้ว เหตุการณ์ซ้ำจะถูกเพิกเฉยและตัวจัดการเหตุการณ์ไม่ถูกเรียก
- ตัวจัดการเหตุการณ์แบบซิงโครนัสปล่อยตัวป้องกันทันทีเมื่อส่งค่ากลับ; ตัวจัดการเหตุการณ์ที่คืน Promise ถือไว้จนกว่า promise จะเสร็จสิ้น มีเพียง Promise ของตัวจัดการเหตุการณ์เองที่ถูกติดตาม — งานอะซิงโครนัสที่เริ่มที่อื่น (เช่นภายในตัวรับฟังโมเดล) ไม่ครอบคลุม
- promise ที่ยังไม่เสร็จสิ้นหลัง 10 วินาทีจะบันทึกข้อผิดพลาดผ่าน `HxConsole` เพิ่ม `data-hx-aemt-suppress-error-report=""` บนอิลิเมนต์เพื่อเลือกไม่รายงานนั้น; ตัวป้องกันยังคงถือไว้จนกว่า promise จะเสร็จสิ้น
- การ throw แบบซิงโครนัสยังคงความหมายปกติ และเหตุการณ์ที่ไม่ได้กำหนดค่าจะผ่านไปตามเดิม

`DOMUtils.testAvoidEventsMultipleTrigger(event, mark?)` เปิดเผยการตรวจเดียวกันสำหรับตัวจัดการเหตุการณ์ที่กำหนดเอง เรียกแบบซิงโครนัสภายในตัวรับฟัง และลบแอตทริบิวต์ตัวป้องกันที่คืนออกมาเมื่อตัวจัดการเหตุการณ์เสร็จสิ้น

---

## ยูทิลิตีการแบ่งหน้า

อ่านและปรับรูปแบบข้อมูลการแบ่งหน้าจากโมเดล (หรือจากราก `$model` เมื่อไม่ระบุ `$field`) `writePaginationData` เป็นคู่เขียนกลับที่ `HxTable` ใช้ `computePaginationData` ระดับล่างเป็นส่วนตัวในโมดูล

```ts
import { readPaginationData } from '@hxbl/components';

const data = readPaginationData(
  {$model: form, $field: 'pagination', allowedPageSizes: [20]},
  context
);
// => { pageNumber: 1, pageSize: 20, totalPages: 1, totalItems }
```

`read` เป็น mapper ระดับพร็อพแบบเลือกได้ `($model, value, context) => Partial<HxPaginationData>` ฟิลด์ตัวเลขทั้งหมดถูกบังคับด้วย `Number`; `pageNumber` มีค่าเริ่มต้น `1`, `pageSize` เป็น `allowedPageSizes[0]`, `totalPages` เป็น `1`

---

## ยูทิลิตีการอัปโหลด

```ts
import {
  parseFileName,   // (file: HxUploadFile) => [baseName: string, extName: string | undefined]
  mapError,        // (hasUploadError: boolean, message?: string) => string | undefined
  isImage,         // (bytes?: Uint8Array | null) => 'JPEG' | 'PNG' | 'GIF' | 'WEBP' | 'BMP' | 'APNG' | 'AVIF' | false
  toImageSrc,      // (bytes: Uint8Array, type: Lowercase<HxUploadImageType>) => data URL
  releaseImage,    // (url: string) => void — releases the object/data URL
} from '@hxbl/components';
```

`isImage` ตรวจรูปแบบจาก magic bytes การอัปโหลดแบบแกลเลอรีรองรับ JPEG, PNG, GIF, WEBP, BMP, APNG และ AVIF

---

## การตรวจ accept

ปรับรูปแบบสตริงหรืออาร์เรย์ accept เป็นค่าแอตทริบิวต์ `accept` ที่เชื่อมด้วยเครื่องหมายจุลภาค คืน `undefined` สำหรับผลลัพธ์ว่าง — ไม่ใช่ฟังก์ชันตรวจสอบ

```ts
import { computeAccept } from '@hxbl/components';

computeAccept(['.pdf', 'image/*']); // '.pdf,image/*'
computeAccept('  ');                // undefined
```

การตรวจชนิดไฟล์เองทำโดยคอมโพเนนต์ upload เทียบค่า `accept` ของเบราว์เซอร์และ magic bytes; `useAcceptCheck` เพียงเตือนเกี่ยวกับการตั้งค่าโหมดแกลเลอรีผิดพลาด

---

## ค่าเริ่มต้นไอคอน SVG

```ts
import { computeSvgIconDefaults } from '@hxbl/components';
// Fixed defaults — not settings-driven:
// width/height 15, viewBox "0 0 15 15", fill "none"
// maps marginT/R/B/L to data-hx-margin-t/r/b/l
```

---

## สตริง / ตัวเลข / ไฟล์ / รูปแบบ / สภาพแวดล้อม

| การส่งออก | วัตถุประสงค์ |
|--------|---------|
| `StringUtils` | helper สตริง (ตัวพิมพ์ การตัดช่องว่าง การตรวจว่าง, …) |
| `StringChange` | ชุด helper การเปรียบต่างอักขระที่ใช้โดยการแก้ไข format-input |
| `NumberUtils` | helper การจัดรูปแบบ/แยกวิเคราะห์ตัวเลขที่รับรู้ locale |
| `FileUtils.sizeToStr(size)` | `[value, unit]` จากจำนวนไบต์ |
| `HxFmt` / `HxFormatSettings` | ตัวจัดรูปแบบร่วมที่ใช้โดยเลเบิลและการแสดงวันที่/ค่า |
| `AnyUtils` | helper ทั่วไปขนาดเล็ก |
| `DeviceCheck` | การตรวจความสามารถของเบราว์เซอร์/อุปกรณ์ |
| `BodyScrollLock` | อิง `body-scroll-lock`; ใช้โดย overlay |

## Provider ของคอนเท็กซ์

provider ภายในที่ใช้ `EventEmitter` สำหรับการสื่อสารข้ามคอมโพเนนต์:

| Provider | Context API |
|----------|-------------|
| `HxPanelProvider` | `checkCollapsed`, `collapse`, `expand` + ตัวรับฟัง `on…` / `off…` |
| `HxTabHeaderProvider` | การลงทะเบียนตัวรับฟัง: `checkActive`, `active` + ตัวรับฟัง `on…` / `off…` |
| `HxTabBodyProvider` | `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` |
| `HxTabsProvider` | `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged` + ตัวรับฟัง `on…` / `off…` |
| `HxUploadProvider` | `fileUploaded`, `fileDeleted`, `clearError`, `raiseError` + ตัวรับฟัง `on…` / `off…` |
| `HxSelectOptionsProvider` | `askOptions`, `optionsLoad`, `optionsChange`, `valueChange` + ตัวรับฟัง `on…` / `off…` |
| `HxOverlayInternalContextProvider` | `hide`, `hideComplete` + `onHide` / `offHide` |

providers เหล่านี้ขับด้วยเหตุการณ์ ไม่ใช่คอนเทนเนอร์สถานะ โมดูล provider ของ `select-options`, `tabs`, `panel` และ `overlay` ถูกส่งออกใหม่จาก barrel ของแพ็กเกจ; provider ของ upload และ overlay-internal ยังคงภายใน `HxOverlayInternalProvider` ไม่มีอยู่; คอมโพเนนต์จริงคือ `HxOverlayInternalContextProvider`

---

## ชุดแพตเทิร์น (FormatInput)

การใช้งาน pattern-kit ในตัวและ registry ที่ `HxFormatInput` ใช้:

```ts
import {
  HxFormatInputNumberPatternKit,
  HxFormatInputIntegerPatternKit,
  HxFormatInputDateTimePatternKit,
  HxFormatInputPatternKitsInner,  // registry: @n → number, @i → integer, @d → datetime
} from '@hxbl/components';
```

คลาสฐานแบบ abstract (`AbstractHxFormatInputPatternKit`) **ไม่** ถูกส่งออกจาก barrel ของแพ็กเกจ ดังนั้น kit ภายนอกจึงยังไม่สามารถสร้างโดยการขยายมันได้ ลงทะเบียนผ่าน `HxFormatInputPatternKitsInner.register(builder)`; แพตเทิร์นที่ไม่รู้จักจะลดระดับเป็น `HxInput` ธรรมดาอย่างเงียบ ๆ และบันทึกข้อผิดพลาดในคอนโซล

---

## การแปลวันที่ตาม locale

`DateLocaleFormatUtils` ให้การจัดรูปแบบส่วนวันที่/เวลาที่รับรู้ locale โดยใช้ `Intl.DateTimeFormat.formatToParts()` การจัดรูปแบบทั้งหมด **อิง UTC** — วันที่ถูกส่งเป็น `UTCDate` (wrapper ที่ไม่มีความต่างโซนเวลาบน `Date` ของ JS) เขตเวลาโฮสต์จึงไม่ส่งผลต่อผลลัพธ์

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

### สถาปัตยกรรมปลั๊กอิน

ปฏิทินที่ไม่ใช่เกรกอเรียน (ญี่ปุ่น มินกั๋ว พุทธ เกาหลี คอปติก เอธิโอเปีย ฮีบรู อิสลาม ×3 เปอร์เซีย อินเดีย จีน) จัดการผ่านระบบปลั๊กอินที่ใช้@interface `DateLocaleNotGregorianProvider` แต่ละปลั๊กอินประกาศ `accept()`, `calendar()`, `supportedLanguages()` ของตัวเอง และเมธอดแบบเลือกได้ `eraAs()` / `yearAs()` / `yearHeaderLabel()` / `monthHeaderLabel()` / `eraOfDays()` / `monthsOfYear()` / `yearsAround()` การนำทางปฏิทินยังต้องการ move provider ที่ใช้ `DateMoveNotGregorianProvider` (`moveYear` / `moveMonth` / boundary hooks) ลงทะเบียนผ่าน `DateMoveUtils.enableNotGregorianMoveProvider()`

เปิดใช้การรองรับปฏิทินเฉพาะ locale:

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

ปฏิทินคอปติกครอบคลุมสองยุค: **Anno Martyrum** (AM, เกรกอเรียน 284+) และ **Before Diocletian** วันที่ก่อน Diocletian คืนเลเบิลยุค `"ق.د"` จาก `eraAs()`; ปีเองถูกจัดรูปแบบโดยไม่มีคำนำหน้าเพิ่มเติม

ปฏิทินเอธิโอเปียครอบคลุมสองยุค: **Anno Incarnationis** (A.I., เกรกอเรียน 8+) และ **Before Incarnation** `eraAs()` คืน `"ዓ.ዓ."` สำหรับอามาริก และ `"A.A."` สำหรับทิกรินยาในวันที่ Before-Incarnation (และ `''` มิฉะนั้น) ยุค B.I. ใช้เลขปี 5493–5500 (เกรกอเรียน 1–8 CE)

กฎปีอธิกสุรทินของปฏิทินเปอร์เซียตาม ICU (persncal.cpp): วัฏจักรฐาน 33 ปีที่มีปีอธิกสุรทิน 8 ปี (ปีที่เศษอยู่ใน `{1, 5, 9, 13, 17, 22, 26, 30}`) ถูกแทนที่สำหรับปีเปอร์เซีย 1502–2987 ด้วยตารางเลื่อนวันอธิกสุรทิน — แต่ละรายการ X ทำให้ปี X เป็นปีปกติและปี X+1 เป็นอธิกสุรทิน เลื่อนวันอธิกสุรทินไปหนึ่งปีข้างหน้า ปี ≥ 2988 ถอยกลับไปใช้กฎ mod-33 ธรรมดา move provider ใช้กฎเดียวกันเพื่อการนำทางและการจัดรูปแบบตรงกับ Intl ตอนรันไทม์เสมอ

**การแปลงปฏิทิน** — ปลั๊กอินต้องถูก `enable()` ก่อนที่ปฏิทิน locale จะใช้ได้; locale ที่ไม่ได้ลงทะเบียนจะถอยกลับเป็นเกรกอเรียนอย่างเงียบ ๆ เมื่อ `gregorian` เป็น `false`, `DateLocaleFormatUtils` แปลงปฏิทินจาก locale ผ่าน `CALENDAR_MAP` ซึ่งเติมจาก `supportedLanguages()` ของทุกปลั๊กอินที่เปิดอยู่:

- `ar-AE` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY` → `islamic-civil`
- `ar-DZ` / `ar-MA` / `ar-TN` → `islamic`
- `ar-OM` / `ar-SA` / `ar-SD` / `ar-YE` → `islamic-umalqura`
- `fa-AF` / `fa-IR` / `ckb-IR` / `lrc` / `lrc-IR` / `mzn` / `mzn-IR` / `ps-AF` → `persian`
- `uz-Arab` / `uz-Arab-AF` → `persian`

`fa` เดี่ยวๆ และ `ps` เดี่ยวๆ ไม่ถูกยอมรับโดยปลั๊กอินเปอร์เซีย
- `hi-IN` / `en-IN` / `hi` → `indian`
- `he-IL` / `he` → `hebrew`
- จัดการโดยปลั๊กอิน: `am-ET` / `ti-ET` → `ethiopic`, `ar-EG` → `coptic`, `ja` / `ja-JP` → `japanese`, `zh-TW` / `zh-Hant-TW` → `roc`, `th` / `th-TH` → `buddhist`, `zh` / `zh-Hans` (ไม่ใช่ `zh-TW`) → `chinese`, `ko` / `ko-KR` → เกรกอเรียน (ปลั๊กอินเกาหลียอมรับ locale แต่ใช้ปฏิทินเกรกอเรียน)

`HxDateTimeFormatCalendar` รองรับค่าปฏิทิน ECMA-402 ทั้ง 18 ค่า:

```ts
type HxDateTimeFormatCalendar =
  | 'gregory' | 'buddhist' | 'chinese' | 'coptic' | 'dangi'
  | 'ethioaa' | 'ethiopic' | 'hebrew' | 'indian'
  | 'islamic' | 'islamic-civil' | 'islamic-umalqura'
  | 'islamic-tbla' | 'islamic-rgsa'
  | 'iso8601' | 'japanese' | 'persian' | 'roc'
  | string; // extensible for plugin-defined calendars
```

### ปลั๊กอินปฏิทินกำหนดเอง

ใช้@interface `DateLocaleNotGregorianProvider` เพื่อเพิ่มการรองรับปฏิทินกำหนดเอง:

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

สำหรับการนำทางปฏิทิน ให้ลงทะเบียน move provider ที่ใช้ `DateMoveNotGregorianProvider` เพิ่มเติม:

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

`DateLocaleFormatUtils.getWeekInfo()` อ่านวันหยุดสุดสัปดาห์และวันแรกของสัปดาห์ที่รับรู้ locale จากข้อมูล CLDR:

```ts
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('ar-SA');
// weekends: ['fri', 'sat'], firstDayOfWeek: 'sat'
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('en-US');
// weekends: ['sat', 'sun'], firstDayOfWeek: 'sun'
```

เมื่อ `gregorian` เป็น `true` การจัดรูปแบบทั้งหมดใช้ปฏิทินเกรกอเรียน เมื่อ `gregorian` เป็น `false` ใช้ปฏิทินเฉพาะ locale จาก `CALENDAR_MAP` ถอยกลับเป็นเกรกอเรียนหากไม่มีการแมป

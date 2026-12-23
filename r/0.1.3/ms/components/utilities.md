# Utiliti

Fungsi utiliti dan Provider konteks yang dieksport oleh `@hxbl/components`.

---

## Membina Kandungan

Membina kandungan menu tindakan daripada definisi tindakan/kumpulan.

```ts
import { buildContent } from '@hxbl/components';

const menu = buildContent([
  { label: 'Edit', onClick: handleEdit },
  { type: 'separator' },
  { label: 'Delete', onClick: handleDelete, disabled: true },
]);
```

---

## Utiliti Data / Atribut

| Eksport | Tujuan |
|---------|--------|
| `HxDataUtils.resolveChildModel($model, $field)` | Menyelesaikan `$model` anak, secara senyap mematerialkan `{}` apabila slot ialah `null` / `undefined` (slot objek sahaja) |
| `HxDataPropToAttrValueComputer` | Registri bagi setiap komponen yang memetakan prop kepada atribut `data-hx-*` |
| `HxCommonDataPropToAttrValueComputerKey` | Kunci registri (`'HxCommon'`) untuk komputer yang dikongsi |
| `HxDataAttributesUtils` | Pembantu untuk mengira/menormalkan atribut data |
| `HxConsole` / `HxConsoleDelegate` | Pembungkus konsol yang digunakan oleh pustaka; menyokong delegasi tersuai |

## Utiliti Input

Fungsi kilang untuk pengendali peristiwa input.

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

## Pengawal Peristiwa Berulang

`DOMUtils` menggugurkan peristiwa berulang pada pasangan tag/peristiwa yang dikonfigurasi semasa pengendali terdahulu masih berjalan. Konfigurasi lalai mengawal `click` pada `button`, yang merangkumi corak seperti menghantar borang dua kali.

```ts
import { DOMUtils } from '@hxbl/components';

DOMUtils.getAvoidEventsMultipleTrigger(); // { button: ['click'] }
DOMUtils.setAvoidEventsMultipleTrigger({ button: ['click'], form: ['submit'] });
```

Bagaimana peristiwa terkawal dikendalikan:

- Sebelum pengendali dijalankan, atribut sementara `data-hx-aemt-<event>` ditulis
  pada elemen. Jika atribut itu sudah ada, peristiwa berulang diabaikan dan
  pengendali tidak dipanggil.
- Pengendali segerak melepaskan pengawal sebaik sahaja ia kembali; pengendali yang
  memulangkan Promise mengekalkannya sehingga promise selesai. Hanya Promise
  pengendali itu sendiri yang dijejaki — kerja tak segerak yang dimulakan di tempat
  lain (contohnya di dalam pendengar model) tidak diliputi.
- Promise yang belum selesai selepas 10 saat mencatat ralat melalui
  `HxConsole`. Tambah `data-hx-aemt-suppress-error-report=""` pada elemen untuk
  menarik diri daripada laporan itu; pengawal tetap dipegang sehingga promise
  selesai.
- Lemparan segerak mengekalkan semantik biasanya, dan peristiwa tidak dikonfigurasi
  dilalukan tanpa perubahan.

`DOMUtils.testAvoidEventsMultipleTrigger(event, mark?)` mendedahkan semakan yang sama
untuk pengendali tersuai. Panggil secara segerak di dalam pendengar, dan buang
atribut pengawal yang dikembalikan apabila pengendali selesai.

---

## Utiliti Penomboran Halaman

Membaca dan menormalkan data penomboran halaman daripada model (atau daripada akar `$model` apabila `$field` ditinggalkan). `writePaginationData` ialah pasangan tulis balik yang digunakan oleh `HxTable`. `computePaginationData` peringkat lebih rendah adalah persendirian modul.

```ts
import { readPaginationData } from '@hxbl/components';

const data = readPaginationData(
  {$model: form, $field: 'pagination', allowedPageSizes: [20]},
  context
);
// => { pageNumber: 1, pageSize: 20, totalPages: 1, totalItems }
```

`read` ialah pemeta peringkat prop pilihan `($model, value, context) => Partial<HxPaginationData>`. Semua medan numerik dipaksa dengan `Number`; `pageNumber` lalai kepada `1`, `pageSize` kepada `allowedPageSizes[0]`, `totalPages` kepada `1`.

---

## Utiliti Muat Naik

```ts
import {
  parseFileName,   // (file: HxUploadFile) => [baseName: string, extName: string | undefined]
  mapError,        // (hasUploadError: boolean, message?: string) => string | undefined
  isImage,         // (bytes?: Uint8Array | null) => 'JPEG' | 'PNG' | 'GIF' | 'WEBP' | 'BMP' | 'APNG' | 'AVIF' | false
  toImageSrc,      // (bytes: Uint8Array, type: Lowercase<HxUploadImageType>) => data URL
  releaseImage,    // (url: string) => void — releases the object/data URL
} from '@hxbl/components';
```

`isImage` mengesan format daripada bait ajaib. Muat naik galeri menerima JPEG, PNG, GIF, WEBP, BMP, APNG, dan AVIF.

---

## Semakan Accept

Menormalkan rentetan atau tatasusunan accept kepada nilai atribut `accept` yang disambung koma. Ia memulangkan `undefined` untuk hasil kosong — ia bukan fungsi pengesahan.

```ts
import { computeAccept } from '@hxbl/components';

computeAccept(['.pdf', 'image/*']); // '.pdf,image/*'
computeAccept('  ');                // undefined
```

Pengesahan jenis fail itu sendiri dilakukan oleh komponen muat naik terhadap nilai `accept` pelayar dan bait ajaib; `useAcceptCheck` hanya memberi amaran tentang salah konfigurasi mod galeri.

---

## Lalai Ikon SVG

```ts
import { computeSvgIconDefaults } from '@hxbl/components';
// Fixed defaults — not settings-driven:
// width/height 15, viewBox "0 0 15 15", fill "none"
// maps marginT/R/B/L to data-hx-margin-t/r/b/l
```

---

## Rentetan / Nombor / Fail / Format / Persekitaran

| Eksport | Tujuan |
|---------|--------|
| `StringUtils` | Pembantu rentetan (huruf besar/kecil, pemangkasan, semakan kosong, …) |
| `StringChange` | Set pembantu perbezaan aksara yang digunakan oleh penyuntingan input format |
| `NumberUtils` | Pembantu pemformatan/penghuraian nombor sedar lokasi |
| `FileUtils.sizeToStr(size)` | `[value, unit]` daripada kiraan bait |
| `HxFmt` / `HxFormatSettings` | Pemformat kongsi yang digunakan oleh label dan paparan tarikh/nilai |
| `AnyUtils` | Pembantu generik kecil |
| `DeviceCheck` | Semakan keupayaan pelayar/peranti |
| `BodyScrollLock` | Berdasarkan `body-scroll-lock`; digunakan oleh overlay |

## Provider Konteks

Provider dalaman yang menggunakan `EventEmitter` untuk komunikasi antara komponen:

| Provider | API Konteks |
|----------|-------------|
| `HxPanelProvider` | `checkCollapsed`, `collapse`, `expand` + pendengar `on…` / `off…` |
| `HxTabHeaderProvider` | pendaftaran pendengar: `checkActive`, `active` + pendengar `on…` / `off…` |
| `HxTabBodyProvider` | `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` |
| `HxTabsProvider` | `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged` + pendengar `on…` / `off…` |
| `HxUploadProvider` | `fileUploaded`, `fileDeleted`, `clearError`, `raiseError` + pendengar `on…` / `off…` |
| `HxSelectOptionsProvider` | `askOptions`, `optionsLoad`, `optionsChange`, `valueChange` + pendengar `on…` / `off…` |
| `HxOverlayInternalContextProvider` | `hide`, `hideComplete` + `onHide` / `offHide` |

Provider ini dipacu peristiwa, bukan bekas state. Modul provider `select-options`, `tabs`, `panel` dan `overlay` dieksport semula daripada barrel pakej; provider upload dan overlay-internal kekal dalaman. `HxOverlayInternalProvider` tidak wujud; komponen sebenarnya ialah `HxOverlayInternalContextProvider`.

---

## Kit Corak (FormatInput)

Pelaksanaan kit corak terbina dalam dan registri yang digunakan oleh `HxFormatInput`:

```ts
import {
  HxFormatInputNumberPatternKit,
  HxFormatInputIntegerPatternKit,
  HxFormatInputDateTimePatternKit,
  HxFormatInputPatternKitsInner,  // registry: @n → number, @i → integer, @d → datetime
} from '@hxbl/components';
```

Kelas asas abstrak (`AbstractHxFormatInputPatternKit`) **tidak** dieksport daripada barrel pakej, jadi kit luaran tidak boleh kini dihasilkan dengan mewarisinya. Daftar melalui `HxFormatInputPatternKitsInner.register(builder)`; corak yang tidak dikenali secara senyap diturunkan kepada `HxInput` biasa dan mencatat ralat konsol.

---

## Penyetempatan Tarikh

`DateLocaleFormatUtils` menyediakan pemformatan sedar lokasi untuk bahagian tarikh/masa individu menggunakan `Intl.DateTimeFormat.formatToParts()`. Semua pemformatan adalah **berasaskan UTC** — tarikh dihantar sebagai `UTCDate` (pembungkus tanpa zon waktu atas `Date` JS), jadi zon waktu hos tidak pernah mempengaruhi output.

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

### Seni Bina Plugin

Kalendar bukan Gregory (Jepun, Minguo, Buddha, Korea, Coptic, Ethiopic, Ibrani, Islam ×3, Parsi, India, Cina) diurus melalui sistem plugin yang melaksanakan antaramuka `DateLocaleNotGregorianProvider`. Setiap plugin mengisytiharkan kaedah `accept()`, `calendar()`, `supportedLanguages()`, dan kaedah pilihan `eraAs()` / `yearAs()` / `yearHeaderLabel()` / `monthHeaderLabel()` / `eraOfDays()` / `monthsOfYear()` / `yearsAround()` sendiri. Navigasi kalendar juga memerlukan provider gerakan yang melaksanakan `DateMoveNotGregorianProvider` (`moveYear` / `moveMonth` / hook sempadan), didaftarkan melalui `DateMoveUtils.enableNotGregorianMoveProvider()`.

Dayakan sokongan kalendar khusus lokasi:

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

Kalendar Coptic merangkumi dua era: **Anno Martyrum** (AM, Gregory 284+) dan **Before Diocletian**. Tarikh Before-Diocletian memulangkan label era `"ق.د"` daripada `eraAs()`; tahun itu sendiri diformat tanpa awalan tambahan.

Kalendar Ethiopic merangkumi dua era: **Anno Incarnationis** (A.I., Gregory 8+) dan **Before Incarnation**. `eraAs()` memulangkan `"ዓ.ዓ."` untuk Amharic dan `"A.A."` untuk tarikh Before-Incarnation Tigrinya (dan `''` sebaliknya). Era B.I. menggunakan nombor tahun 5493–5500 (Gregory 1–8 CE).

Peraturan lompat kalendar Parsi mengikut ICU (persncal.cpp): kitaran asas 33 tahun dengan 8 tahun lompat (tahun yang bakinya dalam `{1, 5, 9, 13, 17, 22, 26, 30}`), yang diatasi untuk tahun Parsi 1502–2987 oleh jadual anjakan hari lompat — setiap entri X menjadikan tahun X biasa dan tahun X+1 lompat, mengalihkan hari lompat satu tahun ke hadapan. Tahun ≥ 2988 kembali kepada peraturan mod-33 biasa. Provider gerakan melaksanakan peraturan yang sama supaya navigasi dan pemformatan sentiasa sependapat dengan Intl masa jalan.

**Penyelesaian kalendar** — plugin mesti `enable()` sebelum kalendar lokasi tersedia; lokasi tidak berdaftar secara senyap kembali kepada Gregory. Apabila `gregorian` ialah `false`, `DateLocaleFormatUtils` menyelesaikan kalendar daripada lokasi melalui `CALENDAR_MAP`, yang diisi daripada `supportedLanguages()` setiap plugin yang didayakan:

- `ar-AE` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY` → `islamic-civil`
- `ar-DZ` / `ar-MA` / `ar-TN` → `islamic`
- `ar-OM` / `ar-SA` / `ar-SD` / `ar-YE` → `islamic-umalqura`
- `fa-AF` / `fa-IR` / `ckb-IR` / `lrc` / `lrc-IR` / `mzn` / `mzn-IR` / `ps-AF` → `persian`
- `uz-Arab` / `uz-Arab-AF` → `persian`

`fa` kosong dan `ps` kosong tidak diterima oleh plugin Parsi.
- `hi-IN` / `en-IN` / `hi` → `indian`
- `he-IL` / `he` → `hebrew`
- Dikendalikan plugin: `am-ET` / `ti-ET` → `ethiopic`, `ar-EG` → `coptic`, `ja` / `ja-JP` → `japanese`, `zh-TW` / `zh-Hant-TW` → `roc`, `th` / `th-TH` → `buddhist`, `zh` / `zh-Hans` (bukan `zh-TW`) → `chinese`, `ko` / `ko-KR` → Gregory (plugin Korea menerima lokasi tetapi menggunakan kalendar Gregory)

`HxDateTimeFormatCalendar` menyokong kesemua 18 nilai kalendar ECMA-402:

```ts
type HxDateTimeFormatCalendar =
  | 'gregory' | 'buddhist' | 'chinese' | 'coptic' | 'dangi'
  | 'ethioaa' | 'ethiopic' | 'hebrew' | 'indian'
  | 'islamic' | 'islamic-civil' | 'islamic-umalqura'
  | 'islamic-tbla' | 'islamic-rgsa'
  | 'iso8601' | 'japanese' | 'persian' | 'roc'
  | string; // extensible for plugin-defined calendars
```

### Plugin Kalendar Tersuai

Laksanakan antaramuka `DateLocaleNotGregorianProvider` untuk menambah sokongan kalendar tersuai:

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

Untuk navigasi kalendar, daftar juga provider gerakan yang melaksanakan `DateMoveNotGregorianProvider`:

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

`DateLocaleFormatUtils.getWeekInfo()` membaca hujung minggu dan hari pertama minggu yang sedar lokasi daripada data CLDR:

```ts
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('ar-SA');
// weekends: ['fri', 'sat'], firstDayOfWeek: 'sat'
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('en-US');
// weekends: ['sat', 'sun'], firstDayOfWeek: 'sun'
```

Apabila `gregorian` ialah `true`, semua pemformatan menggunakan kalendar Gregory. Apabila `gregorian` ialah `false`, kalendar khusus lokasi daripada `CALENDAR_MAP` digunakan, kembali kepada Gregory jika tiada pemetaan wujud.

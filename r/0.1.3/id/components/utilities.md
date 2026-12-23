# Utilitas

Fungsi utilitas dan penyedia context yang diekspor oleh `@hxbl/components`.

---

## Membangun konten

Membangun konten menu aksi dari definisi aksi/grup.

```ts
import { buildContent } from '@hxbl/components';

const menu = buildContent([
  { label: 'Edit', onClick: handleEdit },
  { type: 'separator' },
  { label: 'Delete', onClick: handleDelete, disabled: true },
]);
```

---

## Utilitas Data / Atribut

| Ekspor | Tujuan |
|--------|---------|
| `HxDataUtils.resolveChildModel($model, $field)` | Me-resolve `$model` anak, mematerialisasi `{}` secara senyap saat slot `null` / `undefined` (hanya slot objek) |
| `HxDataPropToAttrValueComputer` | Registry per komponen yang memetakan prop ke atribut `data-hx-*` |
| `HxCommonDataPropToAttrValueComputerKey` | Kunci registry (`'HxCommon'`) untuk computer bersama |
| `HxDataAttributesUtils` | Helper untuk menghitung/menormalkan data attribute |
| `HxConsole` / `HxConsoleDelegate` | Pembungkus konsol yang digunakan pustaka; mendukung delegate kustom |

## Utilitas Input

Fungsi pabrik untuk handler event input.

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

## Penjaga Repeated Event

`DOMUtils` menghapus event berulang pada pasangan tag/event yang dikonfigurasi selama
handler sebelumnya masih berjalan. Konfigurasi default menjaga `click` pada `button`,
yang mencakup pola seperti mengirim formulir dua kali.

```ts
import { DOMUtils } from '@hxbl/components';

DOMUtils.getAvoidEventsMultipleTrigger(); // { button: ['click'] }
DOMUtils.setAvoidEventsMultipleTrigger({ button: ['click'], form: ['submit'] });
```

Cara event yang dijaga ditangani:

- Sebelum handler berjalan, atribut sementara `data-hx-aemt-<event>` ditulis
  ke elemen. Jika atribut itu sudah ada, event berulang
  diabaikan dan handler tidak dipanggil.
- Handler sinkron melepas penjaga segera setelah kembali; handler yang
  mengembalikan Promise menahannya hingga promise selesai. Hanya Promise milik handler sendiri
  yang dilacak — pekerjaan async yang dimulai di tempat lain (misalnya di dalam
  listener model) tidak tercakup.
- Promise yang belum selesai setelah 10 detik mencatat error melalui
  `HxConsole`. Tambahkan `data-hx-aemt-suppress-error-report=""` pada elemen untuk memilih
  keluar dari laporan itu; penjaga tetap ditahan hingga promise selesai.
- Throw sinkron mempertahankan semantik normalnya, dan event yang tidak dikonfigurasi
  diteruskan tanpa perubahan.

`DOMUtils.testAvoidEventsMultipleTrigger(event, mark?)` mengekspos pemeriksaan yang sama
untuk handler kustom. Panggil secara sinkron di dalam listener, dan hapus
atribut penjaga yang dikembalikan saat handler selesai.

---

## Utilitas Paginasi

Membaca dan menormalkan data paginasi dari model (atau dari root `$model` saat `$field` dihilangkan). `writePaginationData` adalah padanan penulisan kembali yang digunakan oleh `HxTable`. `computePaginationData` tingkat lebih rendah bersifat module-private.

```ts
import { readPaginationData } from '@hxbl/components';

const data = readPaginationData(
  {$model: form, $field: 'pagination', allowedPageSizes: [20]},
  context
);
// => { pageNumber: 1, pageSize: 20, totalPages: 1, totalItems }
```

`read` adalah mapper opsional tingkat prop `($model, value, context) => Partial<HxPaginationData>`. Semua field numerik dikonversi dengan `Number`; `pageNumber` default-nya `1`, `pageSize` ke `allowedPageSizes[0]`, `totalPages` ke `1`.

---

## Utilitas Upload

```ts
import {
  parseFileName,   // (file: HxUploadFile) => [baseName: string, extName: string | undefined]
  mapError,        // (hasUploadError: boolean, message?: string) => string | undefined
  isImage,         // (bytes?: Uint8Array | null) => 'JPEG' | 'PNG' | 'GIF' | 'WEBP' | 'BMP' | 'APNG' | 'AVIF' | false
  toImageSrc,      // (bytes: Uint8Array, type: Lowercase<HxUploadImageType>) => data URL
  releaseImage,    // (url: string) => void — releases the object/data URL
} from '@hxbl/components';
```

`isImage` mendeteksi format dari magic byte. Upload galeri menerima JPEG, PNG, GIF, WEBP, BMP, APNG, dan AVIF.

---

## Pemeriksaan accept

Menormalkan string atau array accept menjadi nilai atribut `accept` yang digabung dengan koma. Mengembalikan `undefined` untuk hasil kosong — ini bukan fungsi validasi.

```ts
import { computeAccept } from '@hxbl/components';

computeAccept(['.pdf', 'image/*']); // '.pdf,image/*'
computeAccept('  ');                // undefined
```

Validasi tipe file itu sendiri dilakukan oleh komponen upload terhadap nilai `accept` browser dan magic byte; `useAcceptCheck` hanya memperingatkan salah konfigurasi mode galeri.

---

## Default Ikon SVG

```ts
import { computeSvgIconDefaults } from '@hxbl/components';
// Fixed defaults — not settings-driven:
// width/height 15, viewBox "0 0 15 15", fill "none"
// maps marginT/R/B/L to data-hx-margin-t/r/b/l
```

---

## String / Angka / File / Format / Lingkungan

| Ekspor | Tujuan |
|--------|---------|
| `StringUtils` | Helper string (huruf besar, trim, pemeriksaan kosong, …) |
| `StringChange` | Kumpulan helper diff karakter yang digunakan pengeditan format-input |
| `NumberUtils` | Helper pemformatan/penguraian angka yang sadar lokal |
| `FileUtils.sizeToStr(size)` | `[value, unit]` dari jumlah byte |
| `HxFmt` / `HxFormatSettings` | Pemformat bersama yang digunakan label dan tampilan tanggal/nilai |
| `AnyUtils` | Helper generik kecil |
| `DeviceCheck` | Pemeriksaan kemampuan browser/perangkat |
| `BodyScrollLock` | Berbasis `body-scroll-lock`; digunakan oleh overlay |

## Penyedia Context

Provider internal yang menggunakan `EventEmitter` untuk komunikasi antar komponen:

| Provider | API Context |
|----------|-------------|
| `HxPanelProvider` | `checkCollapsed`, `collapse`, `expand` + listener `on…` / `off…` |
| `HxTabHeaderProvider` | pendaftaran listener: `checkActive`, `active` + listener `on…` / `off…` |
| `HxTabBodyProvider` | `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` |
| `HxTabsProvider` | `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged` + listener `on…` / `off…` |
| `HxUploadProvider` | `fileUploaded`, `fileDeleted`, `clearError`, `raiseError` + listener `on…` / `off…` |
| `HxSelectOptionsProvider` | `askOptions`, `optionsLoad`, `optionsChange`, `valueChange` + listener `on…` / `off…` |
| `HxOverlayInternalContextProvider` | `hide`, `hideComplete` + `onHide` / `offHide` |

Provider ini berbasis event, bukan kontainer state. Modul provider `select-options`, `tabs`, `panel`, dan `overlay` diekspor ulang dari barrel paket; provider upload dan overlay-internal tetap internal. `HxOverlayInternalProvider` tidak ada; komponen sebenarnya adalah `HxOverlayInternalContextProvider`.

---

## Kit Pola (FormatInput)

Implementasi kit pola bawaan dan registry yang digunakan `HxFormatInput`:

```ts
import {
  HxFormatInputNumberPatternKit,
  HxFormatInputIntegerPatternKit,
  HxFormatInputDateTimePatternKit,
  HxFormatInputPatternKitsInner,  // registry: @n → number, @i → integer, @d → datetime
} from '@hxbl/components';
```

Kelas dasar abstrak (`AbstractHxFormatInputPatternKit`) **tidak** diekspor dari barrel paket, sehingga kit eksternal saat ini tidak dapat ditulis dengan memperluasnya. Daftarkan melalui `HxFormatInputPatternKitsInner.register(builder)`; pola yang tidak dikenali secara senyap diturunkan menjadi `HxInput` biasa dan mencatat error konsol.

---

## Lokalisasi Tanggal

`DateLocaleFormatUtils` menyediakan pemformatan sadar lokal untuk bagian tanggal/waktu individual menggunakan `Intl.DateTimeFormat.formatToParts()`. Semua pemformatan **berbasis UTC** — tanggal diberikan sebagai `UTCDate` (pembungkus tanpa zona waktu atas `Date` JS), sehingga zona waktu host tidak pernah memengaruhi output.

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

### Arsitektur Plugin

Kalender non-Gregorian (Jepang, Minguo, Buddha, Korea, Koptik, Etiopia, Ibrani, Islam ×3, Persia, India, Tionghoa) dikelola melalui sistem plugin yang mengimplementasikan antarmuka `DateLocaleNotGregorianProvider`. Setiap plugin mendeklarasikan `accept()`, `calendar()`, `supportedLanguages()`, dan metode opsional `eraAs()` / `yearAs()` / `yearHeaderLabel()` / `monthHeaderLabel()` / `eraOfDays()` / `monthsOfYear()` / `yearsAround()` miliknya sendiri. Navigasi kalender tambahan memerlukan provider pemindah yang mengimplementasikan `DateMoveNotGregorianProvider` (`moveYear` / `moveMonth` / hook batas), terdaftar melalui `DateMoveUtils.enableNotGregorianMoveProvider()`.

Aktifkan dukungan kalender khusus lokal:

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

Kalender Koptik mencakup dua era: **Anno Martyrum** (AM, Gregorian 284+) dan **Before Diocletian**. Tanggal Before-Diocletian mengembalikan label era `"ق.د"` dari `eraAs()`; tahunnya sendiri diformat tanpa awalan tambahan.

Kalender Etiopia mencakup dua era: **Anno Incarnationis** (A.I., Gregorian 8+) dan **Before Incarnation**. `eraAs()` mengembalikan `"ዓ.ዓ."` untuk Amharic dan `"A.A."` untuk tanggal Tigrinya Before-Incarnation (dan `''` lainnya). Era B.I. menggunakan nomor tahun 5493–5500 (Gregorian 1–8 CE).

Aturan kabisat kalender Persia mengikuti ICU (persncal.cpp): siklus dasar 33 tahun
dengan 8 tahun kabisat (tahun yang sisanya ada di `{1, 5, 9, 13, 17, 22, 26, 30}`),
ditimpa untuk tahun Persia 1502–2987 oleh tabel pergeseran hari kabisat — setiap entri X
membuat tahun X biasa dan tahun X+1 kabisat, memindahkan hari kabisat satu tahun ke depan.
Tahun ≥ 2988 kembali ke aturan mod-33 biasa. Provider pemindah mengimplementasikan
aturan yang sama sehingga navigasi dan pemformatan selalu sepakat dengan Intl saat runtime.

**Resolusi kalender** — plugin harus di-`enable()` sebelum kalender lokal tersedia; lokal yang tidak terdaftar secara senyap kembali ke Gregorian. Saat `gregorian` bernilai `false`, `DateLocaleFormatUtils` me-resolve kalender dari lokal melalui `CALENDAR_MAP`, yang diisi dari `supportedLanguages()` setiap plugin yang aktif:

- `ar-AE` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY` → `islamic-civil`
- `ar-DZ` / `ar-MA` / `ar-TN` → `islamic`
- `ar-OM` / `ar-SA` / `ar-SD` / `ar-YE` → `islamic-umalqura`
- `fa-AF` / `fa-IR` / `ckb-IR` / `lrc` / `lrc-IR` / `mzn` / `mzn-IR` / `ps-AF` → `persian`
- `uz-Arab` / `uz-Arab-AF` → `persian`

`fa` dan `ps` tanpa region tidak diterima oleh plugin Persia.
- `hi-IN` / `en-IN` / `hi` → `indian`
- `he-IL` / `he` → `hebrew`
- Dikelola plugin: `am-ET` / `ti-ET` → `ethiopic`, `ar-EG` → `coptic`, `ja` / `ja-JP` → `japanese`, `zh-TW` / `zh-Hant-TW` → `roc`, `th` / `th-TH` → `buddhist`, `zh` / `zh-Hans` (bukan `zh-TW`) → `chinese`, `ko` / `ko-KR` → Gregorian (plugin Korea menerima lokal tetapi menggunakan kalender Gregorian)

`HxDateTimeFormatCalendar` mendukung semua 18 nilai kalender ECMA-402:

```ts
type HxDateTimeFormatCalendar =
  | 'gregory' | 'buddhist' | 'chinese' | 'coptic' | 'dangi'
  | 'ethioaa' | 'ethiopic' | 'hebrew' | 'indian'
  | 'islamic' | 'islamic-civil' | 'islamic-umalqura'
  | 'islamic-tbla' | 'islamic-rgsa'
  | 'iso8601' | 'japanese' | 'persian' | 'roc'
  | string; // extensible for plugin-defined calendars
```

### Plugin Kalender Kustom

Implementasikan antarmuka `DateLocaleNotGregorianProvider` untuk menambahkan dukungan kalender kustom:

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

Untuk navigasi kalender, daftarkan juga provider pemindah yang mengimplementasikan `DateMoveNotGregorianProvider`:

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

`DateLocaleFormatUtils.getWeekInfo()` membaca akhir pekan dan hari pertama dalam seminggu yang sadar lokal dari data CLDR:

```ts
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('ar-SA');
// weekends: ['fri', 'sat'], firstDayOfWeek: 'sat'
const { weekends, firstDayOfWeek } = DateLocaleFormatUtils.getWeekInfo('en-US');
// weekends: ['sat', 'sun'], firstDayOfWeek: 'sun'
```

Saat `gregorian` bernilai `true`, semua pemformatan menggunakan kalender Gregorian. Saat `gregorian` bernilai `false`, kalender khusus lokal dari `CALENDAR_MAP` digunakan, dengan cadangan Gregorian bila tidak ada pemetaan.

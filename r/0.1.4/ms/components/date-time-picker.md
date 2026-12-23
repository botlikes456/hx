# DateTimePicker

## Penggunaan Asas

Pemilih tarikh dan masa dengan popup berasaskan kalendar. Menyokong pelbagai sistem kalendar (Gregorian, Jepun, Minguo, Buddha, dan lain-lain), i18n dan navigasi papan kekunci.

`HxWithCheckDateTimePicker` menambah pengesahan (lihat [WithCheck](/components/with-check)).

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

`calendarLocale` hanya berkesan apabila provider yang sepadan didayakan (`DateJapaneseUtils.enable()` turut mendaftarkan provider move). Tanpa provider, pemilih akan jatuh balik secara senyap kepada Gregorian.

## Props

| Prop | Jenis | Lalai | Penerangan |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Laluan medan model |
| `displayFormat` | `HxDateTimePickerDisplayFormat` | — | Rentetan format paparan, corak atau fungsi (fungsi menerima `UTCDate`) |
| `availableParts` | `HxDateTimeRelatedFormat` | dikesan automatik | Bahagian tarikh/masa yang tersedia (tarikh, masa atau kedua-duanya). Pengesanan membaca rentetan format; bagi `displayFormat` berbentuk fungsi ia jatuh balik kepada `datetimeValueFormat` global, jadi nyatakan `availableParts` secara eksplisit untuk format fungsi lanjutan |
| `defaultValue` | `HxDateTimeDefaultValuesInStr \| HxDateTimeValue` | — | Nilai lalai apabila model kosong |
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | Format nilai untuk pengikatan model (jatuh balik kepada `datetimeValueFormat` global) |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Hari pertama minggu |
| `weekendDays` | `HxDateWeekendDays \| 'default'` | `'default'` | Konfigurasi hari hujung minggu |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | Paksa lokasi atau kalendar Gregorian tertentu |
| `enterToOpenPopup` | `boolean` | `false` | Buka popup dengan kekunci Enter |
| `spaceToOpenPopup` | `boolean` | `true` | Buka popup dengan kekunci Space |
| `popupPosition` | `'top' \| 'bottom'` | — | Paksa popup di bawah / di atas pencetus dan bukannya dikesan secara automatik |
| `popupAlignTo` | `'left' \| 'right'` | — | Paksa penjajaran mendatar dengan pencetus; logik, jadi ia dicerminkan dalam RTL |
| `clearable` | `boolean` | `false` | Tunjukkan butang kosongkan |
| `placeholder` | `boolean` | `true` | Tunjukkan placeholder apabila kosong |
| `placeholderKey` | `ReactNode` | `'~HxCommon.DtpPlaceholder'` | Teks placeholder |
| `calendarIcon` | `ReactNode` | — | Ikon kalendar tersuai |
| `todayKey` | `ReactNode` | `'~HxCommon.DtpTodayButton'` | Label butang pengaki "Hari Ini"; memilih hari ini pada permulaan hari |
| `clearKey` | `ReactNode` | `'~HxCommon.ClearButton'` | Label butang "Kosongkan" |
| `confirmKey` | `ReactNode` | `'~HxCommon.OkButton'` | Label butang "Sahkan" (ditunjukkan apabila `valueSyncMode !== 'immediate'`) |
| `startOfDayKey` | `ReactNode` | `'~HxCommon.DtpStartOfDayButton'` | Label pintasan masa "Mula" |
| `noonOfDayKey` | `ReactNode` | `'~HxCommon.DtpNoonOfDayButton'` | Label pintasan masa "Tengah Hari" |
| `endOfDayKey` | `ReactNode` | `'~HxCommon.DtpEndOfDayButton'` | Label pintasan masa "Tamat" |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | `'default'` menyimpan suntingan popup sebagai draf yang dihantar dengan mengklik hari atau OK; `'immediate'` menyegerakkan setiap suntingan ke model serta-merta |
| `zIndex` | `number` | — | z-index popup |
| `gapToEdge` | `number` | — | Jurang minimum antara popup dan tepi viewport |

Nilai model juga boleh berupa instans `Date`; ia dibaca melalui getter waktu tempatannya. Nilai yang tidak dapat dihuraikan mengikut `valueFormat` akan memaparkan placeholder, bukan rentetan mentah.

## Julat Tarikh yang Disokong

Pemilih tarikh/masa beroperasi dalam julat tarikh Gregorian tetap dari **0001/01/01** hingga **9999/12/31**. Had ini terpakai merentas semua sistem kalendar.

### Had Global

| Sempadan | Tarikh Gregorian | Tingkah Laku |
|----------|---------------|----------|
| Had bawah | 0001/01/01 | Epok AD. Tahun 1 tiada tahun sebelumnya. Januari tahun 1 tiada bulan sebelumnya. Tiada tahun 0 (1 SM → 1 AD). |
| Had atas | 9999/12/31 | Tarikh maksimum yang boleh diwakili. Tahun 9999 tiada tahun seterusnya. Disember tahun 9999 tiada bulan seterusnya. |

Apabila mana-mana sempadan dicapai, **butang navigasi tahun sebelumnya/seterusnya dan bulan sebelumnya/seterusnya yang sepadan akan dilumpuhkan** dalam pengepala popup.

### Kalendar Bukan Gregorian

Kalendar bukan Gregorian memetakan sempadan navigasi mereka kepada epok Gregorian yang sama (0001/01/01) dan had atas (9999/12/31), dinyatakan dalam istilah kalendar masing-masing. Setiap kalendar melaksanakan ambang peringkat hari yang tepat dengan mengambil kira tetingkap separa bulan di sempadan:

| Kalendar | Had Bawah (tarikh kalendar) | Had Atas (tarikh kalendar) |
|----------|---------------------------|---------------------------|
| Gregorian | 0001/01/01 | 9999/12/31 |
| Jepun | 1/01/03 | 9999/12/31 |
| Minguo | −1911/01/03 | 8088/12/31 |
| Buddha | 544/01/03 | 10542/12/31 |
| Ibrani | 3761/04/18 | 13760/02/28 |
| Islam (jadual) | −640/05/20 | 9666/03/30 |
| Islam (sivil) | −640/05/18 | 9666/04/02 |
| Islam (Umalqura) | −640/05/18 | 9666/04/02 |
| Parsi | −621/10/11 | 9378/10/10 |
| Qibti | −284/05/08 | 9716/02/21 |
| Etiopia | 5493/05/08 | 9992/02/21 |
| India (Saka) | −78/10/11 | 9921/10/10 |

> **Mengapa ketiga-tiga ini bermula pada 01/03:** Kalendar Jepun, Minguo dan Buddha menggunakan kalendar Julius sebelum pembaharuan Gregorian pada 1582. Tahun lompat tambahan kalendar Julius mengumpul hanyutan +12 hari, dan pembaharuan 1582 membuang 10 hari, meninggalkan pampasan bersih +2 hari pada epok. Jadi 01/01–02 kalendar memetakan kepada 12/30–31 SM Gregorian (dihadkan kepada epok AD), dan **01/03** ialah hari pertama yang memetakan kepada 0001/01/01 Gregorian.

> **Nota:** Varian kalendar Islam (jadual, sivil, Umalqura) melaksanakan **operasi move** tahun/bulan (`moveYear`/`moveMonth`) melalui superclass bersama `DateMoveAnyMonthsProvider` (mekanisme 12 bulan yang sama seperti India dan Parsi), dan kedua-dua panel bulan serta tahun melalui kerangka panel bersama.

### Tingkah Laku Input Hurai dan Format

Komponen penghuraian tarikh dan input format melayan sempadan julat secara berbeza daripada pemilih:

| Lapisan | Pengesahan Julat |
|-------|-----------------|
| `DateParseUtils.parseValue` | Tiada pengesahan semantik. Menerima sebarang nilai digit (contohnya bulan `"61"` diterima). Hanya mengesahkan struktur rentetan (padanan pemisah, aksara mengekori). |
| `DateParseUtils.fromParsed` / `toParsed` | Mengehadkan tahun kepada `[0, 9999]`, bahagian lain kepada `[0, 99]`. Tidak mengesahkan bulan ≤ 12 atau hari ≤ 31. |
| `HxFormatInput` (tarikh/masa) | Pengesahan struktur sahaja: bilangan digit setiap medan (tahun=4, lain-lain=2) dan kedudukan pemisah. **Tiada pengesahan julat** — `2024/13/40` diterima dan ditulis terus. |
| Nombor negatif | Tidak disokong. `-` dianggap sebagai pemisah tarikh, bukan tanda. |

### Jatuh Balik kepada Format-Input

Apabila format paparan tidak merangkumi tarikh penuh (`y`/`m`/`d` semuanya ada —
contohnya format masa sahaja atau tahun-bulan), tiada popup kalendar boleh
ditunjukkan. Daripada melontar ralat, pemilih merendahkan dirinya kepada
`HxFormatInput` biasa. Ini ialah petunjuk salah konfigurasi lembut dan bukannya
mod masa sahaja yang berfungsi.

Corak jatuh balik bergantung kepada bentuk `displayFormat`:

- Rentetan yang bermula dengan `@d` digunakan sebagai corak input seadanya.
- Rentetan dayjs atau fungsi dibina semula daripada bahagian yang dikesan, dihadkan kepada `availableParts` apabila dibekalkan; jika tidak, lalai biasa (`y/m/dTh:n:s`) digunakan.

Jatuh balik juga dicetuskan oleh bahagian masa yang tidak konsisten (`hasSecond && !hasMinute && !hasHour`, atau `hasMinute && !hasHour`). Gunakan format paparan tarikh penuh (atau tetapkan `availableParts` secara eksplisit untuk bentuk dayjs/fungsi) untuk mendapatkan popup kalendar.

## Sistem Kalendar

Pemilih tarikh/masa menyokong pelbagai sistem kalendar melalui prop `calendarLocale`. Dayakan provider terlebih dahulu (`Date*Utils.enable()`); menyahdayakannya membuang pemetaan.

- **Gregorian** (lalai) — `calendarLocale="gregory"` atau ditinggalkan
- **Imperial Jepun** — `calendarLocale="ja-JP"` (berasaskan era: Reiwa, Heisei, Shōwa, dll.). Kotak input memaparkan `y/m/d` Gregorian berangka untuk corak `@d`; teks era muncul dalam pengepala popup dan output `formatted()`. Gunakan fungsi format paparan jika input perlu memaparkan era.
- **Minguo (ROC)** — `calendarLocale="zh-TW"` (Taiwan)
- **Buddha (B.E.)** — `calendarLocale="th"` (Thailand)
- **Cina** — `calendarLocale="zh-CN"` / `zh` / `zh-Hans` (bukan `zh-TW`)
- **Korea** — `calendarLocale="ko-KR"` / `ko` (provider menerima lokasi tetapi menggunakan kalendar Gregorian)
- **Qibti** — `calendarLocale="ar-EG"` (Mesir, Anno Martyrum)
- **Etiopia** — `calendarLocale="am-ET"` atau `"ti-ET"` (Etiopia/Eritrea, Incarnation Era)
- **Ibrani** — `calendarLocale="he-IL"` (Israel)
- **Islam (jadual)** — `calendarLocale="ar-DZ"` / `ar-MA` / `ar-TN`
- **Islam (sivil)** — `calendarLocale="ar-AE"` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY`
- **Islam (Umalqura)** — `calendarLocale="ar-OM"` / `ar-SA` / `ar-SD` / `ar-YE`
- **Parsi** — `calendarLocale="fa-IR"` (Iran; panel bulan dan tahun menunjukkan bulan Parsi dengan penanda sempadan SM/10k)
- **India (Saka)** — `calendarLocale="hi-IN"` (India; panel bulan dan tahun menunjukkan bulan Saka dengan penanda sempadan SM/10k)

Lihat [Utiliti Penyetempatan Tarikh](/components/utilities#date-localization) untuk pemetaan kalendar yang lengkap.

### Tabiat Lokasi Gregorian

Lokasi yang diselesaikan kepada kalendar Gregorian masih mengikut tabiat bahasa masing-masing untuk pengepala minggu, nama hari dan susunan tarikh popup. Permulaan minggu mengikut data minggu ICU (`Intl.Locale.getWeekInfo`):

| Lokasi | Skrip | Permulaan Minggu | Nota |
|--------|--------|-----------|-------|
| `vi-VN` (Vietnam) | Latin | Isnin (Thứ 2) | Pengepala hari menggunakan label sempit |
| `ms-MY` (Melayu) | Latin | Isnin (Isnin) | |
| `id-ID` (Indonesia) | Latin | Ahad (Minggu) | |
| `lo-LA` (Lao) | Lao | Ahad | Laos secara rasmi menggunakan kalendar Buddha (ພ.ສ.), tetapi provider Buddha hanya meliputi `th-*`, jadi `lo-LA` diselesaikan kepada Gregorian |
| `my-MM` (Burma) | Myanmar | Ahad (တနင်္ဂနွေ) | Myanmar secara rasmi menggunakan kalendar Burma, tetapi tiada provider meliputinya, jadi `my-MM` diselesaikan kepada Gregorian |
| `mn-MN` (Mongolia) | Cyrillic | Isnin (Даваа) | |
| `de-DE` (Jerman) | Latin | Isnin (Montag) | Hari ordinal bertitik (10. Juni) |
| `nl-NL` (Belanda) | Latin | Isnin (maandag) | Nama bulan huruf kecil |
| `fr-FR` (Perancis) | Latin | Isnin (lundi) | Label hari sempit (L, M, M, J, V, S, D) |
| `ru-RU` (Rusia) | Cyrillic | Isnin (понедельник) | Bulan genitif; tahun ditanda dengan "г." |
| `es-ES` (Sepanyol) | Latin | Isnin (lunes) | Penghubung "de" (10 de junio de 2025) |
| `pt-BR` (Portugis Brazil) | Latin | Ahad (domingo) | Nama bulan huruf kecil |
| `it-IT` (Itali) | Latin | Isnin (lunedì) | Nama bulan huruf kecil |
| `tr-TR` (Turki) | Latin | Isnin (Pazartesi) | Susunan tarikh dahulu dengan hari di hujung (10 Haziran 2025 Salı) |
| `pl-PL` (Poland) | Latin | Isnin (poniedziałek) | Bulan genitif; label hari sempit (p, w, ś, c, p, s, n) |
| `uk-UA` (Ukraine) | Cyrillic | Isnin (понеділок) | Bulan genitif; tahun ditanda dengan "р." |
| `en-US` (Inggeris, AS) | Latin | Ahad | Susunan bulan dahulu (June 10, 2025) |
| `en-GB` (Inggeris, GB) | Latin | Isnin | Susunan hari dahulu (10 June 2025) |

### Panel Kalendar

Panel bulan dan tahun popup dibina atas kerangka
walk-and-re-anchor bersama (`DateLocaleNotGregorianHelper`); kalendar
Gregorian-dan-Julius (Jepun, Minguo, Buddha) menambah pengendalian bulan pendek
1582/10 melalui `DateLocaleGregorianAndJulianHelper`.

- **Jepun** — panel tahun dan bulan penuh; bulan berasaskan era, jadi satu
  bulan menunjukkan era hari pertamanya apabila berbeza daripada bulan
  sebelumnya (Januari sentiasa menunjukkan era tahun itu) serta nama era
  tambahan yang muncul dalam bulan tersebut — contohnya 1989/01 (Shōwa→Heisei pada
  hari ke-7) dan 1926/12 (Taishō→Shōwa pada hari ke-25). Panel tahun beroperasi
  pada tahun berjujukan (= tahun Gregorian, dengan pembetulan sempadan
  pra-pembaharuan) dan menyebarkan era ke hadapan merentas tahun; satu-satunya
  tahun dengan tiga era ialah 1387 (元中/至徳/嘉慶) dan 749
  (天平/天平感宝/天平勝宝), kedua-duanya pertindihan era Nanboku-chō, dikendalikan
  secara eksplisit. Satu-satunya bulan dengan tiga era ialah 1387/8; bulan pendek
  1582/10 (21 hari, hari 5-14 dilangkau) dikendalikan melalui pembantu bersama
  Gregorian-dan-Julius.
- **Minguo / Buddha** — panel tahun dan bulan penuh, termasuk sempadan era
  (Minguo −1 ↔ 1), persilangan pembaharuan 1582 dan had kalendar.
- **India (Saka)** — panel tahun dan bulan penuh; sempadan kalendar Saka
  [−78, 9921] meninggalkan tahun separa di kedua-dua hujung, jadi bulan 1-9 bagi −78 ditanda
  `bc` dan bulan 11-12 bagi 9921 ditanda `y10k`.
- **Parsi** — panel tahun dan bulan penuh; sempadan Parsi [−621, 9378]
  meninggalkan tahun separa di kedua-dua hujung, jadi bulan 1-9 bagi −621 ditanda `bc` dan
  bulan 11-12 bagi 9378 ditanda `y10k`.
- **Islam (jadual / sivil / Umalqura)** — panel tahun dan bulan penuh;
  sempadan Islam [−640, 9666] meninggalkan tahun separa di kedua-dua hujung, jadi bulan
  1-4 bagi −640 ditanda `bc` dan bulan 5-12 bagi 9666 ditanda `y10k`. Panel
  tahun melangkah 353 hari setiap tahun kalendar (tahun Islam ialah 354/355
  hari) dan berundur ke Muharram 1 melalui bulan pendaratan; pada had bawah
  sel pertamanya berlabuh di −640/1/1 (Gregorian 1 BCE 8/17), sebelum
  hari pertama yang boleh diwakili kalendar — dijangka, seperti sauh Parsi −621/1/1.
- **Qibti / Etiopia** — panel tahun dan bulan penuh; panel bulan menunjukkan
  **13 sel bulan** (12 bulan × 30 hari serta bulan interkalari 5/6 hari).
  Sempadan Qibti [−284, 9716] meninggalkan tahun separa di kedua-dua hujung, jadi bulan
  1-4 bagi −284 ditanda `bc` dan bulan 3-13 bagi 9716 ditanda `y10k`; sempadan
  Etiopia (B.I. 5493–5500, A.I. 1–9992) juga menanda bulan 1-4 bagi
  5493 `bc` dan bulan 3-13 bagi 9992 `y10k`.

- **Ibrani** — panel tahun dan bulan penuh; sempadan Ibrani [3761, 13760]
  meninggalkan tahun separa di kedua-dua hujung, jadi bulan 1-3 bagi 3761 ditanda `bc`
  dan bulan 3-12 bagi 13760 ditanda `y10k`. Bulan dinomborkan dalam
  urutan sivil bermula pada Tishrei; dalam tahun lompat Adar dipecahkan kepada
  Adar I / Adar II dan grid menambahkan bulan ke-13 (Elul). Panel tahun
  melangkah 353 hari setiap tahun kalendar dan membetulkan tahun secara berulang
  (tahun Ibrani ialah 353/354/355 hari, tahun lompat 383/384/385), melangkah
  355 hari setahun dengan langkauan bulan lompat.

Setiap sel panel tahun memegang **hari pertama tahun kalendarnya** dalam semantik ICU;
di tepi kalendar tarikh sel mungkin jatuh di luar julat Gregorian
[0001, 9999] (contohnya Minguo −1911/1/1 dan Saka −78/1/1 berlabuh pada 1 BCE) —
ini dijangka. Mengklik sel menggunakan offset tahun sel kepada tarikh state
dan tidak pernah menggunakan tarikh sel secara langsung.

### Paparan Era dan Pengesanan Bulan Berbilang Era

Apabila menggunakan **kalendar Jepun** (`ja-JP`), satu bulan kalendar mungkin merentasi dua era. Ini berlaku apabila peralihan era Jepun jatuh dalam bulan Gregorian, contohnya 1912/07 (Meiji→Taishō pada hari ke-30), 1989/01 (Shōwa→Heisei pada hari ke-8), 2019/05 (Heisei→Reiwa pada hari ke-1), atau peralihan `至徳`/`嘉慶` pada Ogos 1387.

Kaedah `yearHeaderLabel`, `monthHeaderLabel` dan `eraOfDays` pada `HxDateTimePickerStateRef` diwakilkan kepada `DateLocaleUtils`, yang menghala panggilan bukan Gregorian kepada pemalam `DateLocaleNotGregorianProvider` yang sepadan (contohnya `DateJapaneseUtils` untuk Jepun). Pelaksanaan `eraOfDays` pemalam:

1. Memeriksa sama ada hari pertama dan hari terakhir bulan yang dipaparkan tergolong dalam era berbeza menggunakan `DateLocaleFormatUtils.formatDateInNumeric()`.
2. Jika berbeza, menjalankan **carian binari** ke atas hari-hari bulan untuk mencari hari sempadan tepat di mana era beralih.
3. Carian binari berfungsi dengan berulang kali memeriksa era hari titik tengah:
   - Jika titik tengah masih dalam era pertama, cari separuh kanan.
   - Jika titik tengah dalam era baharu, rekodkannya sebagai calon sempadan dan cari separuh kiri.
4. Setelah dijumpai, hari sempadan ditanda dengan label era baharu dalam `Map<Date, string>`.

Kes hardcoded khas wujud untuk peralihan `至徳`/`嘉慶` pada Ogos 1387, di mana pengesanan era API Intl menghasilkan keputusan yang kabur.

## Had dan Eksport

- Tiada prop tarikh `min` / `max` dan tiada prop `step` masa. Satu-satunya sempadan ialah julat Gregorian tetap 0001–9999; medan masa menerima sebarang integer yang dibenarkan oleh `@iu23z` / `@iu59z` / `@iu59z`.
- Panel tahun menunjukkan 25 tahun setiap halaman.
- Lebar popup **tidak** dipaksa sama dengan pencetus (`sameWidthAtMinimum: false`).
- Pembantu yang dieksport: `redressFirstDayOfWeek`, `redressWeekendDays`, `HxDateTimeUtils` dan jenis prop popup. (Jenis state popup adalah dalaman dan tidak dieksport semula daripada barrel pakej.)

## Rujukan State Dalaman

`useHxDateTimePickerPopupStateRef` ialah hook pengurusan state teras untuk popup pemilih tarikh/masa. Ia mendedahkan yang berikut:

| Kaedah | Penerangan |
|--------|-------------|
| `modelValue()` | Dapatkan nilai daripada model (atau `null`/`undefined` apabila kosong) |
| `stateValue()` | Dapatkan nilai state dalaman (dipenuhi; mungkin berbeza daripada model selepas navigasi) |
| `formatted()` | Dapatkan label berformat (era, tahun, bulan, hari, hari minggu) |
| `yearHeaderLabel(era, year)` | Dapatkan label tahun untuk pengepala |
| `monthHeaderLabel(era, year, month)` | Dapatkan label bulan untuk pengepala |
| `eraOfDays(days)` | Dapatkan label era setiap hari (untuk paparan bulan berbilang era) |
| `isPreviousYearAllowed(firstDayOfCurrentMonthOfGregory)` / `isNextYearAllowed(…)` / `isPreviousMonthAllowed(…)` / `isNextMonthAllowed(…)` | Semak sempadan navigasi kalendar terhadap bulan yang dipaparkan |
| `currentDatePanel()` | Dapatkan panel semasa (`'days'` / `'months'` / `'years'`) |
| `switchDatePanel(panel, notifyEvent)` | Tukar panel tarikh |
| `gregorian()` | Semak sama ada mod Gregorian aktif |
| `language()` | Dapatkan kod bahasa semasa |
| `weekdays()` | Kira label hari minggu untuk grid |
| `days(weekdays)` | Kira sel hari untuk grid kalendar |
| `months()` | Kira sel bulan untuk panel bulan |
| `years()` | Kira sel tahun untuk panel tahun |
| `changeYear(yearOffset, applyToModel)` | Navigasi mengikut offset tahun |
| `changeMonth(monthOffset, applyToModel)` | Navigasi mengikut offset bulan |
| `changeDayTo(year, month, day, applyToModel, force)` | Pilih hari tertentu; `force` menghantar walaupun dalam mod sync `'default'` |
| `changeTimeTo(hour, minute, second, applyToModel)` | Tetapkan medan masa |
| `syncValueImmediate()` | Sama ada `valueSyncMode` ialah `'immediate'` |
| `syncToModel()` | Hantar state semasa ke model |
| `clearModelValue()` | Kosongkan nilai model |
| `clearState()` | Kosongkan semua state cache; akses seterusnya membaca semula daripada model |

## Sistem Peristiwa Dalaman

Pemilih menggunakan `EventEmitter` untuk komunikasi pencetus-popup:

| Peristiwa | Penerangan |
|-------|-------------|
| `EvtHxDateTimePicker_ValueChange` | Nilai dipilih dalam panel |
| `EvtHxDateTimePicker_ValueClear` | Nilai dikosongkan |
| `EvtHxDateTimePicker_ClosePopup` | Penutupan popup diminta |
| `EvtHxDateTimePicker_GetPicker` | Dapatkan nod DOM pemilih |
| `EvtHxDateTimePicker_SwitchDatePanel` | Tukar antara panel hari / bulan / tahun |
| `EvtHxDateTimePicker_DaySelected` | Sel hari dipilih |
| `EvtHxDateTimePicker_MonthSelected` | Sel bulan dipilih |
| `EvtHxDateTimePicker_MonthMoved` | Navigasi bulan diminta |
| `EvtHxDateTimePicker_YearSelected` | Sel tahun dipilih |
| `EvtHxDateTimePicker_YearMoved` | Navigasi tahun diminta |
| `EvtHxDateTimePicker_ArrowKey` | Kekunci anak panah ditekan |
| `EvtHxDateTimePicker_SelectHovered` | Pilih sel yang sedang dihover |
| `EvtHxDateTimePicker_HoverChange` | Sorotan hover dialihkan |

## Baris Input Masa

Apabila corak mempunyai bahagian masa, popup memaparkan baris input masa antara panel hari dan pengaki: input integer untuk medan masa yang disertakan dalam format paparan (`h` jam, `n` minit, `s` saat — contohnya `:h`, `:hn` atau `:hns`; jam/minit/saat menggunakan `@iu23z` / `@iu59z` / `@iu59z`), disambungkan oleh titik bertindih statik dan digayakan sebagai satu kawalan, serta tiga pintasan masa: **Mula** (`00:00:00`), **Tengah Hari** (`12:00:00`) dan **Tamat** (`23:59:59`).

- Menaip digit kedua bagi suatu medan memajukan fokus secara automatik ke medan seterusnya
- Digit di luar julat (contohnya `66` untuk minit) ditolak oleh kit integer dan tidak pernah memajukan fokus
- Medan yang dikosongkan menunjukkan `00` apabila blur
- Butang pintasan hanya mengisi medan yang ada dalam format paparan; medan yang tiada mengekalkan nilai modelnya

## Penyegerakan Nilai

Secara lalai (`valueSyncMode: 'default'`) suntingan popup ialah **draf**: memilih hari, menavigasi tahun/bulan, butang hari ini dan penyuntingan masa hanya mengemas kini state panel.

- Dengan bahagian masa, hanya butang **OK** menghantar keseluruhan nilai panel dan menutup popup; mengklik hari mengemas kini draf.
- Tanpa bahagian masa, mengklik hari menghantar serta-merta dan menutup popup.
- Dengan `valueSyncMode: 'immediate'`, setiap suntingan disegerakkan ke model serta-merta, dan butang OK tidak ditunjukkan.

Butang **Kosongkan** mengosongkan model dan menutup popup — mengosongkan ialah tindakan terminal, jadi draf tidak boleh dihantar selepasnya.

## Navigasi Papan Kekunci

Popup boleh dikendalikan sepenuhnya dengan papan kekunci. Semasa ia terbuka, fokus sebenar bergerak ke bekas popup dan sel semasa grid ialah sorotan visual (corak yang sama seperti pilihan select); anak panah menggerakkan sorotan, dan Enter/Space memilih sel yang disorot. Hover tetikus memacu sorotan yang sama, jadi elemen di bawah tetikus dan sasaran papan kekunci sentiasa kekal segerak.

- **Enter** — Buka popup (apabila `enterToOpenPopup` ditetapkan); semasa terbuka, pilih sel grid yang disorot
- **Space** — Buka popup (apabila `spaceToOpenPopup` ditetapkan, lalai); semasa terbuka, pilih sel grid yang disorot
- **Anak panah Atas / Bawah** pada pencetus — Buka popup secara langsung
- **Delete / Backspace (Mac)** pada pencetus — Kosongkan nilai apabila `clearable`
- **Penukaran panel** — Label pengepala bulan/tahun menukar panel grid; memilih bulan (Enter/Space/klik) kembali ke panel hari, memilih tahun ke panel bulan, dengan sorotan ditunjuk semula ke sel state panel baharu
- **Escape** — Tutup popup, fokus kembali ke input
- **Kekunci anak panah** — Gerakkan sorotan dalam grid hari/bulan/tahun (kiri/kanan ±1 sel, atas/bawah ±1 baris; lajur pertama ke kiri membalut ke baris sebelumnya, lajur terakhir ke kanan ke baris seterusnya; sel BC/y10k dilangkau; bulan ke-12 ke bawah pergi ke bulan ke-13)
- **Baris pertama ke atas** — Tinggalkan grid ke label bulan/tahun pengepala; **baris terakhir ke bawah** — masuk ke input pertama masa (apabila bahagian masa wujud) atau butang Hari Ini
- **Tab / Shift+Tab** — Bergerak melalui blok panel (pengepala → grid → baris masa → pengaki) dan di dalamnya; Tab hujung pengaki mengalir keluar dari popup secara semula jadi (sama seperti penapis select), Shift+Tab kepala pengepala kembali ke input
- **Input masa** — Taip digit (majukan automatik melalui medan minit/saat apabila format menyertakannya, jika tidak ke butang pantas permulaan hari); pada kursor 0, kiri bergerak ke medan sebelumnya, pada hujung, kanan bergerak ke medan seterusnya atau butang pantas

## Konfigurasi Global

```ts
import { configHxDateTimePicker } from '@hxbl/components';
configHxDateTimePicker({
  clearable: true,
  firstDayOfWeek: 'mon',
  todayKey: '~MyApp.Now',
});
```

Pilihan konfigurasi yang tersedia:

| Pilihan | Jenis | Lalai | Penerangan |
|--------|------|---------|-------------|
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | Format nilai lalai |
| `clearable` | `boolean` | `false` | Tunjukkan butang kosongkan |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Hari pertama minggu |
| `weekendDays` | `HxDateWeekendDays` | `'default'` | Hari hujung minggu |
| `forceGregorian` | `boolean` | `true` | Apabila `true`, tinggalkan `calendarLocale` untuk memaksa Gregorian dan abaikan bahasa aplikasi. Tetapkan kepada `false` untuk mengikut kalendar bahasa konteks |
| `enterToOpenPopup` | `boolean` | `false` | Buka popup dengan Enter |
| `spaceToOpenPopup` | `boolean` | `true` | Buka popup dengan Space |
| `zIndex` | `number` | — | Asas z-index popup |
| `gapToEdge` | `number` | — | Jurang popup ke tepi viewport |
| `placeholderKey` | `string` | `'~HxCommon.DtpPlaceholder'` | Kunci i18n placeholder |
| `placeholder` | `boolean` | `true` | Tunjukkan placeholder |
| `todayKey` | `string` | `'~HxCommon.DtpTodayButton'` | Kunci i18n butang "Hari Ini" |
| `clearKey` | `string` | `'~HxCommon.ClearButton'` | Kunci i18n butang "Kosongkan" |
| `confirmKey` | `string` | `'~HxCommon.OkButton'` | Kunci i18n butang "Sahkan" |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | Sama ada suntingan disegerakkan ke model serta-merta |
| `startOfDayKey` / `noonOfDayKey` / `endOfDayKey` | `string` | `'~HxCommon.DtpStartOfDayButton'` / `'~HxCommon.DtpNoonOfDayButton'` / `'~HxCommon.DtpEndOfDayButton'` | Label pintasan masa |

## Kalendar Jepun Berbilang Era: Perincian Carian Binari

Kalendar Jepun boleh mempunyai peralihan era di pertengahan bulan. Apabila memaparkan paparan bulan dalam popup kalendar dengan `calendarLocale="ja-JP"`, kaedah `eraOfDays` rujukan state diwakilkan kepada `DateLocaleUtils.eraOfDays()`, yang menghala kepada `DateJapaneseUtils.eraOfDays()` — pelaksanaan pemalam `DateLocaleNotGregorianProvider` Jepun — untuk mengesan bulan berbilang era dan menentukan hari peralihan dengan tepat.

Algoritma berfungsi seperti berikut:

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

Penggantian hardcoded mengendalikan peralihan `至徳`/`嘉慶` pada Ogos 1387 (kalendar Julius) di mana Intl.DateTimeFormat mungkin menghasilkan label era yang tidak konsisten.

## Peristiwa DOM Asli

Input pencetus dan popup meneruskan kebanyakan peristiwa DOM standard. Yang biasa digunakan: `onFocus`, `onBlur`. Perubahan nilai dikendalikan secara automatik melalui pengikatan `$model`/`$field`.

## Keadaan Dilumpuhkan

## Dengan Pengesahan

Pengesahan berjalan apabila nilai berubah. Pilih tarikh, kemudian kosongkannya dengan butang ×.

## Pelbagai Sistem Kalendar

Popup mengikut `calendarLocale`; provider setiap kalendar bukan Gregorian perlu didayakan dahulu (`Date*Utils.enable()`). Buka mana-mana pemilih untuk melihat pengepala khusus kalendar, nama bulan dan pengendalian era. Input berangka mengekalkan `y/m/d` Gregorian melainkan `displayFormat` ialah fungsi.

## Tarikh dan Masa

Bahagian masa dikesan daripada `displayFormat`. Popup di bawah menambah lajur jam / minit / saat serta pintasan Mula / Tengah Hari / Tamat; pemilih kedua berhenti pada minit.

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

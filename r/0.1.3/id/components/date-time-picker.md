# DateTimePicker

## Penggunaan Dasar

Pemilih tanggal dan waktu dengan popup berbasis kalender. Mendukung beberapa sistem kalender (Gregorian, Jepang, Minguo, Buddha, dll.), i18n, dan navigasi keyboard.

`HxWithCheckDateTimePicker` menambahkan validasi (lihat [WithCheck](/components/with-check)).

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

`calendarLocale` hanya berlaku saat penyedia yang cocok diaktifkan (`DateJapaneseUtils.enable()` juga mendaftarkan penyedia pemindah). Tanpa penyedia, pemilih secara senyap kembali ke Gregorian.

## Props

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | Model reaktif |
| `$field` | `ModelPath<T> \| HxDataPath` | — | Path field model |
| `displayFormat` | `HxDateTimePickerDisplayFormat` | — | String format, pola, atau fungsi tampilan (fungsi menerima `UTCDate`) |
| `availableParts` | `HxDateTimeRelatedFormat` | terdeteksi otomatis | Bagian datetime mana yang tersedia (tanggal, waktu, atau keduanya). Deteksi membaca string format; untuk `displayFormat` berupa fungsi, deteksinya kembali ke `datetimeValueFormat` global, jadi berikan `availableParts` secara eksplisit untuk format fungsi lanjutan |
| `defaultValue` | `HxDateTimeDefaultValuesInStr \| HxDateTimeValue` | — | Nilai default saat model kosong |
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | Format nilai untuk pengikatan model (kembali ke `datetimeValueFormat` global) |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Hari pertama dalam seminggu |
| `weekendDays` | `HxDateWeekendDays \| 'default'` | `'default'` | Konfigurasi hari akhir pekan |
| `calendarLocale` | `'gregory' \| HxLanguageCode` | — | Paksa lokal tertentu atau kalender Gregorian |
| `enterToOpenPopup` | `boolean` | `false` | Buka popup saat tombol Enter |
| `spaceToOpenPopup` | `boolean` | `true` | Buka popup saat tombol Spasi |
| `popupPosition` | `'top' \| 'bottom'` | — | Paksa popup di bawah / di atas pemicu alih-alih mendeteksi otomatis |
| `popupAlignTo` | `'left' \| 'right'` | — | Paksa perataan horizontal dengan pemicu; logis, sehingga dicerminkan pada RTL |
| `clearable` | `boolean` | `false` | Tampilkan tombol hapus |
| `placeholder` | `boolean` | `true` | Tampilkan placeholder saat kosong |
| `placeholderKey` | `ReactNode` | `'~HxCommon.DtpPlaceholder'` | Teks placeholder |
| `calendarIcon` | `ReactNode` | — | Ikon kalender kustom |
| `todayKey` | `ReactNode` | `'~HxCommon.DtpTodayButton'` | Label tombol footer "Today"; memilih hari ini di awal hari |
| `clearKey` | `ReactNode` | `'~HxCommon.ClearButton'` | Label tombol "Clear" |
| `confirmKey` | `ReactNode` | `'~HxCommon.OkButton'` | Label tombol "Confirm" (ditampilkan saat `valueSyncMode !== 'immediate'`) |
| `startOfDayKey` | `ReactNode` | `'~HxCommon.DtpStartOfDayButton'` | Label pintasan waktu "Start" |
| `noonOfDayKey` | `ReactNode` | `'~HxCommon.DtpNoonOfDayButton'` | Label pintasan waktu "Noon" |
| `endOfDayKey` | `ReactNode` | `'~HxCommon.DtpEndOfDayButton'` | Label pintasan waktu "End" |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | `'default'` menyimpan edit popup sebagai draf, di-commit dengan mengklik hari atau OK; `'immediate'` menyinkronkan setiap edit ke model segera |
| `zIndex` | `number` | — | z-index popup |
| `gapToEdge` | `number` | — | Jarak minimum antara popup dan tepi viewport |

Nilai model juga dapat berupa instance `Date`; nilainya dibaca melalui getter waktu lokalnya. Nilai yang tidak dapat diurai di bawah `valueFormat` merender placeholder, bukan string mentahnya.

## Rentang Tanggal yang Didukung

Pemilih datetime beroperasi dalam rentang tanggal Gregorian tetap dari **0001/01/01** hingga **9999/12/31**. Batas ini berlaku di semua sistem kalender.

### Batas Global

| Batas | Tanggal Gregorian | Perilaku |
|----------|---------------|----------|
| Batas bawah | 0001/01/01 | Epoch AD. Tahun 1 tidak memiliki tahun sebelumnya. Januari tahun 1 tidak memiliki bulan sebelumnya. Tidak ada tahun 0 (1 BC → 1 AD). |
| Batas atas | 9999/12/31 | Tanggal maksimum yang dapat direpresentasikan. Tahun 9999 tidak memiliki tahun berikutnya. Desember tahun 9999 tidak memiliki bulan berikutnya. |

Saat salah satu batas tercapai, **tombol navigasi tahun sebelumnya/berikutnya dan bulan sebelumnya/berikutnya yang sesuai dinonaktifkan** di header popup.

### Kalender Non-Gregorian

Kalender non-Gregorian memetakan batas navigasinya ke epoch Gregorian yang sama (0001/01/01) dan batas atas (9999/12/31), dinyatakan dalam istilah kalendernya sendiri. Setiap kalender mengimplementasikan ambang batas tingkat hari yang presisi dengan memperhitungkan jendela bulan parsial di batas:

| Kalender | Batas Bawah (tanggal kalender) | Batas Atas (tanggal kalender) |
|----------|---------------------------|---------------------------|
| Gregorian | 0001/01/01 | 9999/12/31 |
| Jepang | 1/01/03 | 9999/12/31 |
| Minguo | −1911/01/03 | 8088/12/31 |
| Buddha | 544/01/03 | 10542/12/31 |
| Ibrani | 3761/04/18 | 13760/02/28 |
| Islam (tabular) | −640/05/20 | 9666/03/30 |
| Islam (civil) | −640/05/18 | 9666/04/02 |
| Islam (Umalqura) | −640/05/18 | 9666/04/02 |
| Persia | −621/10/11 | 9378/10/10 |
| Koptik | −284/05/08 | 9716/02/21 |
| Etiopia | 5493/05/08 | 9992/02/21 |
| India (Saka) | −78/10/11 | 9921/10/10 |

> **Mengapa ketiganya mulai dari 01/03:** Kalender Jepang, Minguo, dan Buddha menggunakan kalender Julian sebelum reformasi Gregorian tahun 1582. Tahun kabisat ekstra kalender Julian terakumulasi menjadi pergeseran +12 hari, dan reformasi 1582 menghapus 10 hari, menyisakan offset bersih +2 hari pada epoch. Jadi tanggal kalender 01/01–02 memetakan ke Gregorian 12/30–31 BC (dijepit ke epoch AD), dan **01/03** adalah hari pertama yang memetakan ke Gregorian 0001/01/01.

> **Catatan:** Varian kalender Islam (tabular, civil, Umalqura) mengimplementasikan **operasi pemindahan** tahun/bulan (`moveYear`/`moveMonth`) melalui superclass bersama `DateMoveAnyMonthsProvider` (mekanisme 12 bulan yang sama dengan India dan Persia), serta panel bulan maupun tahun melalui kerangka panel bersama.

### Perilaku Input Parse dan Format

Parsing tanggal dan komponen format-input memperlakukan batas rentang secara berbeda dari pemilih:

| Lapisan | Validasi Rentang |
|-------|-----------------|
| `DateParseUtils.parseValue` | Tidak ada validasi semantik. Menerima nilai digit apa pun (misalnya bulan `"61"` diterima). Hanya memvalidasi struktur string (pencocokan pemisah, karakter di akhir). |
| `DateParseUtils.fromParsed` / `toParsed` | Menjepit tahun ke `[0, 9999]`, bagian lain ke `[0, 99]`. Tidak memvalidasi bulan ≤ 12 atau hari ≤ 31. |
| `HxFormatInput` (datetime) | Hanya validasi struktural: jumlah digit per field (tahun=4, lainnya=2) dan posisi pemisah. **Tidak ada validasi rentang** — `2024/13/40` diterima dan ditulis tembus. |
| Angka negatif | Tidak didukung. `-` diperlakukan sebagai pemisah tanggal, tidak pernah sebagai tanda. |

### Fallback ke Format-Input

Saat format tampilan tidak mencakup tanggal lengkap (`y`/`m`/`d` semuanya ada —
misalnya format khusus waktu atau tahun-bulan), tidak ada popup kalender yang dapat ditampilkan. Alih-alih
melempar error, pemilih turun ke `HxFormatInput` biasa. Ini adalah indikator
salah konfigurasi lunak, bukan mode khusus waktu yang fungsional.

Pola fallback bergantung pada bentuk `displayFormat`:

- String yang diawali `@d` digunakan sebagai pola input apa adanya.
- String dayjs atau fungsi dibangun ulang dari bagian yang terdeteksi, dibatasi ke `availableParts` bila diberikan; jika tidak, default umum (`y/m/dTh:n:s`) yang digunakan.

Fallback juga dipicu untuk bagian waktu yang tidak konsisten (`hasSecond && !hasMinute && !hasHour`, atau `hasMinute && !hasHour`). Gunakan format tampilan tanggal lengkap (atau atur `availableParts` secara eksplisit untuk bentuk dayjs/fungsi) untuk mendapatkan popup kalender.

## Sistem Kalender

Pemilih datetime mendukung beberapa sistem kalender melalui prop `calendarLocale`. Aktifkan penyedianya terlebih dahulu (`Date*Utils.enable()`); menonaktifkannya menghapus pemetaannya.

- **Gregorian** (default) — `calendarLocale="gregory"` atau dihilangkan
- **Jepang Imperial** — `calendarLocale="ja-JP"` (berbasis era: Reiwa, Heisei, Showa, dll.). Kotak input menampilkan `y/m/d` Gregorian numerik untuk pola `@d`; teks era muncul di header popup dan output `formatted()`. Gunakan fungsi format tampilan bila input harus menampilkan eranya.
- **Minguo (ROC)** — `calendarLocale="zh-TW"` (Taiwan)
- **Buddha (B.E.)** — `calendarLocale="th"` (Thailand)
- **Tionghoa** — `calendarLocale="zh-CN"` / `zh` / `zh-Hans` (bukan `zh-TW`)
- **Korea** — `calendarLocale="ko-KR"` / `ko` (penyedia menerima lokalnya tetapi menggunakan kalender Gregorian)
- **Koptik** — `calendarLocale="ar-EG"` (Mesir, Anno Martyrum)
- **Etiopia** — `calendarLocale="am-ET"` atau `"ti-ET"` (Etiopia/Eritrea, Incarnation Era)
- **Ibrani** — `calendarLocale="he-IL"` (Israel)
- **Islam (tabular)** — `calendarLocale="ar-DZ"` / `ar-MA` / `ar-TN`
- **Islam (civil)** — `calendarLocale="ar-AE"` / `ar-BH` / `ar-IQ` / `ar-KW` / `ar-LB` / `ar-QA` / `ar-SY`
- **Islam (Umalqura)** — `calendarLocale="ar-OM"` / `ar-SA` / `ar-SD` / `ar-YE`
- **Persia** — `calendarLocale="fa-IR"` (Iran; panel bulan dan tahun menampilkan bulan Persia dengan penanda batas BC/10k)
- **India (Saka)** — `calendarLocale="hi-IN"` (India; panel bulan dan tahun menampilkan bulan Saka dengan penanda batas BC/10k)

Lihat [Utilitas lokalisasi tanggal](/components/utilities#date-localization) untuk pemetaan kalender lengkap.

### Kebiasaan Lokal Gregorian

Lokal yang resolves ke kalender Gregorian tetap mengikuti kebiasaan bahasanya sendiri untuk header minggu, nama hari, dan urutan tanggal di popup. Awal minggu mengikuti data minggu ICU (`Intl.Locale.getWeekInfo`):

| Lokal | Skrip | Awal Minggu | Catatan |
|--------|--------|-----------|-------|
| `vi-VN` (Vietnam) | Latin | Senin (Thứ 2) | Header hari memakai label sempit |
| `ms-MY` (Melayu) | Latin | Senin (Isnin) | |
| `id-ID` (Indonesia) | Latin | Minggu (Minggu) | |
| `lo-LA` (Lao) | Lao | Minggu | Laos resmi memakai kalender Buddha (ພ.ສ.), tetapi penyedia Buddha hanya mencakup `th-*`, sehingga `lo-LA` resolves ke Gregorian |
| `my-MM` (Burma) | Myanmar | Minggu (တနင်္ဂနွေ) | Myanmar resmi memakai kalender Burma, tetapi tidak ada penyedia yang mencakupnya, sehingga `my-MM` resolves ke Gregorian |
| `mn-MN` (Mongolia) | Cyrillic | Senin (Даваа) | |
| `de-DE` (Jerman) | Latin | Senin (Montag) | Hari ordinal bertitik (10. Juni) |
| `nl-NL` (Belanda) | Latin | Senin (maandag) | Nama bulan huruf kecil |
| `fr-FR` (Prancis) | Latin | Senin (lundi) | Label hari sempit (L, M, M, J, V, S, D) |
| `ru-RU` (Rusia) | Cyrillic | Senin (понедельник) | Bulan genitif; tahun ditandai "г." |
| `es-ES` (Spanyol) | Latin | Senin (lunes) | Penghubung "de" (10 de junio de 2025) |
| `pt-BR` (Portugis Brasil) | Latin | Minggu (domingo) | Nama bulan huruf kecil |
| `it-IT` (Italia) | Latin | Senin (lunedì) | Nama bulan huruf kecil |
| `tr-TR` (Turki) | Latin | Senin (Pazartesi) | Urutan tanggal-dulu dengan hari di akhir (10 Haziran 2025 Salı) |
| `pl-PL` (Polandia) | Latin | Senin (poniedziałek) | Bulan genitif; label hari sempit (p, w, ś, c, p, s, n) |
| `uk-UA` (Ukraina) | Cyrillic | Senin (понеділок) | Bulan genitif; tahun ditandai "р." |
| `en-US` (Inggris, AS) | Latin | Minggu | Urutan bulan-dulu (June 10, 2025) |
| `en-GB` (Inggris, GB) | Latin | Senin | Urutan tanggal-dulu (10 June 2025) |

### Panel Kalender

Panel bulan dan tahun popup dibangun di atas kerangka
walk-and-re-anchor bersama (`DateLocaleNotGregorianHelper`); kalender Gregorian-dan-Julian
(Jepang, Minguo, Buddha) menambahkan penanganan bulan pendek 1582/10 melalui
`DateLocaleGregorianAndJulianHelper`.

- **Jepang** — panel tahun dan bulan lengkap; bulan berbasis era, sehingga satu
  bulan menampilkan era hari pertamanya saat berbeda dari
  bulan sebelumnya (Januari selalu menampilkan era tahunnya) plus nama era tambahan
  yang muncul di dalam bulan itu — misalnya 1989/01 (Shōwa→Heisei pada
  tanggal 7) dan 1926/12 (Taishō→Shōwa pada tanggal 25). Panel tahun bekerja pada
  tahun berurutan (= tahun Gregorian, dengan koreksi batas pra-reformasi)
  dan mempropagasikan era ke depan lintas tahun; satu-satunya
  tahun dengan tiga era adalah 1387 (元中/至徳/嘉慶) dan 749
  (天平/天平感宝/天平勝宝), keduanya tumpang tindih era Nanboku-chō, ditangani
  secara eksplisit. Satu-satunya bulan dengan tiga era adalah 1387/8; bulan pendek 1582/10
  (21 hari, hari 5-14 dilewati) ditangani melalui helper
  Gregorian-and-Julian bersama.
- **Minguo / Buddha** — panel tahun dan bulan lengkap, termasuk batas era
  (Minguo −1 ↔ 1), persilangan reformasi 1582, dan penjepitan kalender.
- **India (Saka)** — panel tahun dan bulan lengkap; batas kalender Saka
  [−78, 9921] menyisakan tahun parsial di kedua ujung, sehingga bulan 1-9 dari −78 ditandai
  `bc` dan bulan 11-12 dari 9921 ditandai `y10k`.
- **Persia** — panel tahun dan bulan lengkap; batas Persia [−621, 9378]
  menyisakan tahun parsial di kedua ujung, sehingga bulan 1-9 dari −621 ditandai `bc` dan
  bulan 11-12 dari 9378 ditandai `y10k`.
- **Islam (tabular / civil / Umalqura)** — panel tahun dan bulan lengkap;
  batas Islam [−640, 9666] menyisakan tahun parsial di kedua ujung, sehingga bulan
  1-4 dari −640 ditandai `bc` dan bulan 5-12 dari 9666 ditandai `y10k`. Panel
  tahun melangkah 353 hari per tahun kalender (tahun Islam adalah 354/355
  hari) dan mundur ke Muharram 1 melalui bulan pendaratan; di jepitan bawah
  sel pertamanya berjangkar di −640/1/1 (Gregorian 1 BCE 8/17), sebelum
  hari pertama kalender yang dapat direpresentasikan — sesuai harapan, seperti jangkar
  Persia −621/1/1.
- **Koptik / Etiopia** — panel tahun dan bulan lengkap; panel bulan menampilkan
  **13 sel bulan** (12 bulan × 30 hari plus bulan interkalari 5/6 hari).
  Batas Koptik [−284, 9716] menyisakan tahun parsial di kedua ujung, sehingga bulan
  1-4 dari −284 ditandai `bc` dan bulan 3-13 dari 9716 ditandai `y10k`;
  batas Etiopia (B.I. 5493–5500, A.I. 1–9992) sama-sama menandai bulan 1-4 dari
  5493 `bc` dan bulan 3-13 dari 9992 `y10k`.

- **Ibrani** — panel tahun dan bulan lengkap; batas Ibrani [3761, 13760]
  menyisakan tahun parsial di kedua ujung, sehingga bulan 1-3 dari 3761 ditandai `bc`
  dan bulan 3-12 dari 13760 ditandai `y10k`. Bulan bernomor dalam
  urutan sipil mulai Tishrei; di tahun kabisat Adar dipecah menjadi
  Adar I / Adar II dan grid menambahkan bulan ke-13 (Elul). Panel tahun
  melangkah 353 hari per tahun kalender dan mengoreksi tahun secara iteratif
  (tahun Ibrani adalah 353/354/355 hari, tahun kabisat 383/384/385), melangkah
  355 hari per tahun dengan lewatan bulan kabisat.

Setiap sel panel tahun menyimpan **hari pertama tahun kalendernya** dalam semantik ICU;
di tepi kalender tanggal sel dapat jatuh di luar rentang Gregorian
[0001, 9999] (misalnya Minguo −1911/1/1 dan Saka −78/1/1 berjangkar di 1 BCE) —
ini sesuai harapan. Mengklik sel menerapkan offset tahun sel ke tanggal state
dan tidak pernah menggunakan tanggal sel secara langsung.

### Tampilan Era dan Deteksi Bulan Multi-Era

Saat menggunakan **kalender Jepang** (`ja-JP`), satu bulan kalender dapat mencakup dua era. Ini terjadi ketika transisi era Jepang jatuh di dalam bulan Gregorian, misalnya 1912/07 (Meiji→Taishō pada tanggal 30), 1989/01 (Shōwa→Heisei pada tanggal 8), 2019/05 (Heisei→Reiwa pada tanggal 1), atau transisi `至徳`/`嘉慶` pada Agustus 1387.

Metode `yearHeaderLabel`, `monthHeaderLabel`, dan `eraOfDays` pada `HxDateTimePickerStateRef` mendelegasikan ke `DateLocaleUtils`, yang merutekan panggilan non-Gregorian ke plugin `DateLocaleNotGregorianProvider` yang sesuai (misalnya, `DateJapaneseUtils` untuk Jepang). Implementasi `eraOfDays` plugin:

1. Memeriksa apakah hari pertama dan terakhir bulan yang ditampilkan berasal dari era berbeda menggunakan `DateLocaleFormatUtils.formatDateInNumeric()`.
2. Jika berbeda, melakukan **binary search** atas hari-hari dalam bulan untuk menemukan hari batas persis tempat era bertransisi.
3. Binary search bekerja dengan berulang kali memeriksa era hari tengah:
   - Jika hari tengah masih di era pertama, cari di separuh kanan.
   - Jika hari tengah di era baru, catat sebagai kandidat batas dan cari di separuh kiri.
4. Setelah ditemukan, hari batas ditandai dengan label era baru dalam `Map<Date, string>`.

Ada kasus khusus yang di-hardcode untuk transisi `至徳`/`嘉慶` pada Agustus 1387, di mana deteksi era API Intl menghasilkan hasil ambigu.

## Batas dan Ekspor

- Tidak ada prop tanggal `min` / `max` dan tidak ada prop `step` waktu. Satu-satunya batas adalah rentang Gregorian tetap 0001–9999; field waktu menerima integer apa pun yang diizinkan `@iu23z` / `@iu59z` / `@iu59z`.
- Panel tahun menampilkan 25 tahun per halaman.
- Lebar popup **tidak** dipaksa sama dengan pemicu (`sameWidthAtMinimum: false`).
- Helper yang diekspor: `redressFirstDayOfWeek`, `redressWeekendDays`, `HxDateTimeUtils`, dan tipe prop popup. (Tipe state popup bersifat internal dan tidak diekspor ulang dari barrel paket.)

## Ref State Internal

`useHxDateTimePickerPopupStateRef` adalah hook manajemen state inti untuk popup pemilih datetime. Ini mengekspos:

| Metode | Deskripsi |
|--------|-------------|
| `modelValue()` | Mendapatkan nilai dari model (atau `null`/`undefined` saat kosong) |
| `stateValue()` | Mendapatkan nilai state internal (terpenuhi; dapat berbeda dari model setelah navigasi) |
| `formatted()` | Mendapatkan label terformat (era, tahun, bulan, hari, hari dalam minggu) |
| `yearHeaderLabel(era, year)` | Mendapatkan label tahun untuk header |
| `monthHeaderLabel(era, year, month)` | Mendapatkan label bulan untuk header |
| `eraOfDays(days)` | Mendapatkan label era per hari (untuk tampilan bulan multi-era) |
| `isPreviousYearAllowed(firstDayOfCurrentMonthOfGregory)` / `isNextYearAllowed(…)` / `isPreviousMonthAllowed(…)` / `isNextMonthAllowed(…)` | Memeriksa batas navigasi kalender terhadap bulan yang ditampilkan |
| `currentDatePanel()` | Mendapatkan panel saat ini (`'days'` / `'months'` / `'years'`) |
| `switchDatePanel(panel, notifyEvent)` | Beralih panel tanggal |
| `gregorian()` | Memeriksa apakah mode Gregorian aktif |
| `language()` | Mendapatkan kode bahasa saat ini |
| `weekdays()` | Menghitung label hari dalam minggu untuk grid |
| `days(weekdays)` | Menghitung sel hari untuk grid kalender |
| `months()` | Menghitung sel bulan untuk panel bulan |
| `years()` | Menghitung sel tahun untuk panel tahun |
| `changeYear(yearOffset, applyToModel)` | Berpindah berdasarkan offset tahun |
| `changeMonth(monthOffset, applyToModel)` | Berpindah berdasarkan offset bulan |
| `changeDayTo(year, month, day, applyToModel, force)` | Memilih hari tertentu; `force` men-commit bahkan dalam mode sinkron `'default'` |
| `changeTimeTo(hour, minute, second, applyToModel)` | Menetapkan field waktu |
| `syncValueImmediate()` | Apakah `valueSyncMode` bernilai `'immediate'` |
| `syncToModel()` | Men-commit state saat ini ke model |
| `clearModelValue()` | Menghapus nilai model |
| `clearState()` | Menghapus semua state tersimpan; akses berikutnya membaca ulang dari model |

## Sistem Event Internal

Pemilih menggunakan `EventEmitter` untuk komunikasi pemicu-popup:

| Event | Deskripsi |
|-------|-------------|
| `EvtHxDateTimePicker_ValueChange` | Nilai dipilih di panel |
| `EvtHxDateTimePicker_ValueClear` | Nilai dihapus |
| `EvtHxDateTimePicker_ClosePopup` | Penutupan popup diminta |
| `EvtHxDateTimePicker_GetPicker` | Mendapatkan node DOM pemilih |
| `EvtHxDateTimePicker_SwitchDatePanel` | Beralih antara panel hari / bulan / tahun |
| `EvtHxDateTimePicker_DaySelected` | Sel hari dipilih |
| `EvtHxDateTimePicker_MonthSelected` | Sel bulan dipilih |
| `EvtHxDateTimePicker_MonthMoved` | Navigasi bulan diminta |
| `EvtHxDateTimePicker_YearSelected` | Sel tahun dipilih |
| `EvtHxDateTimePicker_YearMoved` | Navigasi tahun diminta |
| `EvtHxDateTimePicker_ArrowKey` | Tombol panah ditekan |
| `EvtHxDateTimePicker_SelectHovered` | Pilih sel yang sedang di-hover |
| `EvtHxDateTimePicker_HoverChange` | Sorotan hover berpindah |

## Baris Input Waktu

Saat polanya memiliki bagian waktu, popup menampilkan baris input waktu antara panel hari dan footer: input integer untuk field waktu yang disertakan dalam format tampilan (`h` jam, `n` menit, `s` detik — misalnya `:h`, `:hn` atau `:hns`; jam/menit/detik menggunakan `@iu23z` / `@iu59z` / `@iu59z`), digabungkan dengan titik dua statis dan di-styling sebagai satu kontrol, plus tiga pintasan waktu: **Start** (`00:00:00`), **Noon** (`12:00:00`), dan **End** (`23:59:59`).

- Mengetik digit kedua sebuah field otomatis memajukan fokus ke field berikutnya
- Digit di luar rentang (misalnya `66` untuk menit) ditolak oleh kit integer dan tidak pernah memajukan
- Field yang dikosongkan menampilkan `00` saat blur
- Tombol pintasan hanya mengisi field yang ada di format tampilan; field yang tidak ada mempertahankan nilai modelnya

## Sinkronisasi Nilai

Secara default (`valueSyncMode: 'default'`), edit popup adalah **draf**: memilih hari, menavigasi tahun/bulan, tombol today, dan edit waktu hanya memperbarui state panel.

- Dengan bagian waktu, hanya tombol **OK** yang men-commit nilai panel penuh dan menutup popup; mengklik hari memperbarui draf.
- Tanpa bagian waktu, mengklik hari langsung men-commit dan menutup popup.
- Dengan `valueSyncMode: 'immediate'`, setiap edit tersinkron ke model segera, dan tombol OK tidak ditampilkan.

Tombol **Clear** mengosongkan model dan menutup popup — menghapus adalah aksi terminal, sehingga draf tidak dapat di-commit sesudahnya.

## Navigasi Keyboard

Popup sepenuhnya dapat dioperasikan dengan keyboard. Selama terbuka, fokus nyata pindah ke kontainer popup dan sel grid saat ini adalah sorotan visual (pola yang sama dengan opsi select); panah memindahkan sorotan, dan Enter/Spasi memilih sel yang disorot. Hover mouse menggerakkan sorotan yang sama, sehingga elemen di bawah mouse dan target keyboard selalu sinkron.

- **Enter** — Buka popup (saat `enterToOpenPopup` diatur); saat terbuka, pilih sel grid yang disorot
- **Spasi** — Buka popup (saat `spaceToOpenPopup` diatur, default); saat terbuka, pilih sel grid yang disorot
- **Panah Atas / Bawah** pada pemicu — Buka popup langsung
- **Delete / Backspace (Mac)** pada pemicu — Hapus nilai bila `clearable`
- **Berpindah panel** — Label header bulan/tahun mengganti panel grid; memilih bulan (Enter/Spasi/klik) kembali ke panel hari, memilih tahun ke panel bulan, dengan sorotan diarahkan ulang ke sel state panel baru
- **Escape** — Tutup popup, fokus kembali ke input
- **Tombol panah** — Pindahkan sorotan di grid hari/bulan/tahun (kiri/kanan ±1 sel, atas/bawah ±1 baris; kolom pertama kiri membungkus ke baris sebelumnya, kolom terakhir kanan ke baris berikutnya; sel BC/y10k dilewati; bulan ke-12 ke bawah menuju bulan ke-13)
- **Baris pertama ke atas** — Tinggalkan grid ke label bulan/tahun header; **baris terakhir ke bawah** — masuk ke input waktu pertama (saat bagian waktu ada) atau tombol Today
- **Tab / Shift+Tab** — Bergerak melalui blok panel (header → grid → baris waktu → footer) dan di dalamnya; Tab di ujung footer mengalir keluar popup secara alami (sama seperti filter select), Shift+Tab di awal header kembali ke input
- **Input waktu** — Ketik digit (maju otomatis melewati field menit/detik saat format menyertakannya, jika tidak ke tombol cepat start-of-day); pada kursor 0, kiri pindah ke field sebelumnya, di akhir, kanan pindah ke field berikutnya atau tombol cepat

## Konfigurasi Global

```ts
import { configHxDateTimePicker } from '@hxbl/components';
configHxDateTimePicker({
  clearable: true,
  firstDayOfWeek: 'mon',
  todayKey: '~MyApp.Now',
});
```

Opsi konfigurasi yang tersedia:

| Opsi | Tipe | Default | Deskripsi |
|--------|------|---------|-------------|
| `valueFormat` | `HxDateTimeRelatedFormat` | `'y/m/dTh:n:s'` | Format nilai default |
| `clearable` | `boolean` | `false` | Tampilkan tombol hapus |
| `firstDayOfWeek` | `'sun' \| 'mon' \| 'default'` | `'default'` | Hari pertama dalam seminggu |
| `weekendDays` | `HxDateWeekendDays` | `'default'` | Hari akhir pekan |
| `forceGregorian` | `boolean` | `true` | Saat `true`, menghilangkan `calendarLocale` memaksa Gregorian dan mengabaikan bahasa aplikasi. Setel `false` untuk mengikuti kalender bahasa context |
| `enterToOpenPopup` | `boolean` | `false` | Buka popup saat Enter |
| `spaceToOpenPopup` | `boolean` | `true` | Buka popup saat Spasi |
| `zIndex` | `number` | — | z-index dasar popup |
| `gapToEdge` | `number` | — | Jarak popup ke tepi viewport |
| `placeholderKey` | `string` | `'~HxCommon.DtpPlaceholder'` | Kunci i18n placeholder |
| `placeholder` | `boolean` | `true` | Tampilkan placeholder |
| `todayKey` | `string` | `'~HxCommon.DtpTodayButton'` | Kunci i18n tombol "Today" |
| `clearKey` | `string` | `'~HxCommon.ClearButton'` | Kunci i18n tombol "Clear" |
| `confirmKey` | `string` | `'~HxCommon.OkButton'` | Kunci i18n tombol "Confirm" |
| `valueSyncMode` | `'default' \| 'immediate'` | `'default'` | Apakah edit tersinkron ke model segera |
| `startOfDayKey` / `noonOfDayKey` / `endOfDayKey` | `string` | `'~HxCommon.DtpStartOfDayButton'` / `'~HxCommon.DtpNoonOfDayButton'` / `'~HxCommon.DtpEndOfDayButton'` | Label pintasan waktu |

## Kalender Jepang Multi-Era: Detail Binary Search

Kalender Jepang dapat memiliki transisi era di tengah bulan. Saat menampilkan tampilan bulan di popup kalender dengan `calendarLocale="ja-JP"`, metode `eraOfDays` milik state ref mendelegasikan ke `DateLocaleUtils.eraOfDays()`, yang merutekan ke `DateJapaneseUtils.eraOfDays()` — implementasi plugin `DateLocaleNotGregorianProvider` Jepang — untuk mendeteksi bulan multi-era dan menentukan hari transisi.

Algoritmanya bekerja sebagai berikut:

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

Override yang di-hardcode menangani transisi `至徳`/`嘉慶` pada Agustus 1387 (kalender Julian) di mana Intl.DateTimeFormat dapat menghasilkan label era yang tidak konsisten.

## Event DOM Native

Input pemicu dan popup meneruskan sebagian besar event DOM standar. Yang umum digunakan: `onFocus`, `onBlur`. Perubahan nilai ditangani otomatis melalui pengikatan `$model`/`$field`.

## State Nonaktif

## Dengan Validasi

Validasi berjalan saat nilai berubah. Pilih tanggal, lalu hapus dengan tombol ×.

## Beberapa Sistem Kalender

Popup mengikuti `calendarLocale`; penyedia setiap kalender non-Gregorian harus diaktifkan terlebih dahulu (`Date*Utils.enable()`). Buka pemilih mana pun untuk melihat header, nama bulan, dan penanganan era khusus kalender. Input numerik mempertahankan `y/m/d` Gregorian kecuali `displayFormat` berupa fungsi.

## Tanggal dan Waktu

Bagian waktu dideteksi dari `displayFormat`. Popup di bawah menambahkan kolom jam / menit / detik serta pintasan Start / Noon / End; pemilih kedua berhenti sampai menit.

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

# FormatInput

## Penggunaan Dasar

Input terformat untuk angka, integer, tanggal, waktu, dan datetime. Dibuat melalui `HxInputBox(HxFormatInputDispatcher)`. Mewarisi semua prop HOC `HxInputBox`, termasuk array `prefix` / `suffix`.

`HxWithCheckFormatInput` menambahkan validasi (lihat [WithCheck](/components/with-check)).

```tsx
// Unsigned grouped integer, max 7 digits
<HxFormatInput $model={form} $field="amount" pattern="@nugd7" />

// Signed decimal, 5 integer + 2 fraction digits
<HxFormatInput $model={form} $field="price" pattern="@nd5f2" />

// Unsigned, grouped, padded to 2 fixed fraction digits
<HxFormatInput $model={form} $field="total" pattern="@nugd7f2x" />

// Date: year/month/day order
<HxFormatInput $model={form} $field="birthDate" pattern="@d/ymd" />

// Date: month/day/year with dash separator
<HxFormatInput $model={form} $field="eventDate" pattern="@d-mdy" />

// DateTime with seconds
<HxFormatInput $model={form} $field="createdAt" pattern="@d/ymd :hns" />

// Time only
<HxFormatInput $model={form} $field="startTime" pattern="@d:hns" />

// Integer bounded by min/max, zero-padded to 2 digits
<HxFormatInput $model={form} $field="hour" pattern="@iu23z" />

// Integer in an all-negative domain
<HxFormatInput $model={form} $field="temp" pattern="@il-100u-10" />

// Show character placeholders on empty (datetime option, not a prop)
<HxFormatInput $model={form} $field="date" pattern="@d/ymd"
                options={{charPlaceholderOnEmpty: true}} />
```

## Props

| Prop | Tipe | Default | Deskripsi |
|------|------|---------|-------------|
| `pattern` | `HxFormatInputNumberPattern \| HxFormatInputIntegerPattern \| HxFormatInputDateTimePattern \| ParsedPattern` | — | String pola atau objek pola terurai |
| `options` | `HxFormatInputDateTimeOptions` | — | Hanya datetime: `{valueFormat?, defaultValue?, charPlaceholderOnEmpty?}` |
| `selectAll` | `boolean` | `true` | Pilih semua teks saat fokus |
| `emitChangeOnBlur` | `boolean` | `false` | Model ditulis secara senyap pada setiap perubahan; event perubahan dipancarkan saat blur atau Enter |
| `emitChangeDelay` | `number` | `150` | Jeda sebelum event perubahan dipancarkan saat `emitChangeOnBlur` bernilai `false`; `0` memancarkan secara sinkron |
| `toModel` | `(display, context) => model` | disediakan kit | Mengonversi teks tampilan ke nilai model; setiap kit memasang konverternya sendiri |
| `fromModel` | `(model, context) => display` | disediakan kit | Mengonversi nilai model ke teks tampilan; setiap kit memasang konverternya sendiri |

Ditambah semua prop HOC `HxInputBox`: `$model`, `$field`, `placeholder`, `prefix`, `suffix`, `$disabled`, `$readonly`, `$domInputBox`. Atribut `type` native ditetapkan ke `"text"`.

`forceUseEnFormat` dan `datetimeCharPlaceholderOnEmpty` adalah **kunci konfigurasi global**, bukan prop komponen. Padanan per-pola untuk memaksa EN adalah token `e`; flag placeholder datetime per instance berada di `options.charPlaceholderOnEmpty`.

Pola yang tidak dikenali secara senyap diturunkan menjadi `HxInput` biasa dan mencatat error konsol.

## Sintaks Pola Number

Urutan tetap: `@n[u][g][d{N}][f{N}[x]][e]`. `@n` kosong valid.

| Token | Deskripsi |
|-------|-------------|
| `u` | Tanpa tanda — tanpa minus di awal |
| `g` | Pengelompokan — pemisah ribuan |
| `d{N}` | Digit integer maksimum (`d0` berarti bagian integer harus `0`) |
| `f{N}` | Digit pecahan maksimum |
| `x` | Tampilan tetap: padding **tampilan model** minimal `N` digit pecahan. Digit pecahan model berlebih dipertahankan; input yang diketik tetap dibatasi pada `N` |
| `e` | Paksa lokal `en` untuk pemisah/pengelompokan |

Pemisah pengelompokan dan desimal mengikuti bahasa saat ini (`333` Barat atau `223` India); `e` memaksa `en`. Pemformatan angka memotong alih-alih membulatkan. Batas `d` / `f` adalah penjaga edit — nilai model di luar rentang ditampilkan tanpa dimodifikasi.

Contoh:
- `@nugd7` → integer berkelompok tanpa tanda, maks 7 digit
- `@nd5f2` → desimal bertanda, 5 integer + 2 pecahan
- `@nugd7f2x` → tanpa tanda, berkelompok, tampilan di-pad ke 2 digit pecahan

`toModel` mengembalikan `number` bila konversinya lossless, jika tidak string kanonis. Teks tidak valid diteruskan apa adanya.

## Sintaks Pola Integer

Pola: `@i[l{low}][u{upper}][z]`

Pola ringan untuk integer biasa — tanpa aturan tanda, tanpa pengelompokan, tanpa desimal. Setidaknya satu batas (`l` / `u`) wajib; `@i` kosong diturunkan.

| Token | Deskripsi |
|-------|-------------|
| `l{low}` | Nilai terendah yang diizinkan, boleh negatif. Dihilangkan = `0`, atau `-Infinity` saat `u` negatif |
| `u{upper}` | Nilai tertinggi yang diizinkan, boleh negatif; dihilangkan = tanpa batas |
| `z` | Padding nol tampilan ke lebar digit `upper`; diabaikan saat `min < 0` atau `max` tanpa batas |

Catatan perilaku:
- Input negatif diaktifkan oleh domain: saat `min < 0` (misalnya `@il-5u59`), minus di awal menjadi dapat diketik.
- `max` negatif saja (`@iu-10`) berarti tanpa batas bawah: domainnya `(-∞, -10]`.
- Batas dibandingkan sebagai string, sehingga nilai dengan besaran berapa pun tetap eksak; nilai di luar `Number.MAX_SAFE_INTEGER` tetap berupa string di model.

Contoh:
- `@iu23z` → input jam 0-23, di-pad ke 2 digit
- `@il-100u-10` → domain semuanya negatif
- `@iu-10` → apa pun di bawah -10

## Sintaks Pola DateTime

Pola: `@d[/-ymd ][:hns]`. Karakter setelah `@d` mendefinisikan urutan tampilan dan pemisah.

- `y` tahun, `m` bulan, `d` hari
- `h` jam, `n` menit, `s` detik
- pemisah `/`, `-`, `:`; spasi memisahkan tanggal dan waktu

Bentuk valid termasuk `@d/ymd`, `@d-mdy`, `@d/ymd :hns`, `@d:hns`, dan bentuk ringkas seperti `@dymd`, `@dhns`, `@d:h`, `@d:hn`, `@d:ns`. Saat mengedit, `.` diterima untuk `/`, `-`, `:`, dan `T` untuk spasi.

Aturan tata bahasa (pelanggaran mencatat error dan menurunkan pola):

- Bagian tanggal harus bersebelahan: `yd` tidak valid.
- Bagian waktu harus bersebelahan dan berurutan `h < n < s`; `s` memerlukan `n`.
- Pemisah memerlukan setidaknya dua bagian di grupnya.
- `h` dengan bagian tanggal apa pun memerlukan `d`.
- Menit/detik tanpa jam melarang bagian tanggal sepenuhnya.
- Pemisah spasi memerlukan grup tanggal dan grup waktu keduanya.

### Opsi datetime dan nilai model

```ts
interface HxFormatInputDateTimeOptions {
  valueFormat?: string;                 // dayjs-like, default 'y/m/dTh:n:s'
  defaultValue?: string | object;       // fills parts missing from the pattern
  charPlaceholderOnEmpty?: boolean;     // show '_' per character when empty
}
```

`toModel` selalu memancarkan string `valueFormat` lengkap; bagian yang hilang dari pola yang diketik berasal dari `options.defaultValue`, jika tidak `0`. Jadi pola khusus waktu seperti `@d:hns` menulis `0000/00/00T14:30:00` kecuali Anda menetapkan `valueFormat` (misalnya `'h:n:s'`).

**Tidak ada validasi rentang**: `2024/13/40` diterima dan diteruskan dengan padding. Tidak ada juga kontrol step tombol panah di kit mana pun.

## Perilaku Lain

- Copy terlebih dahulu melakukan commit nilai tampilan yang tertunda (saat `emitChangeOnBlur` aktif), lalu menulis nilai **model** (bukan teks tampilan) ke clipboard dan memanggil `preventDefault`.
- Drop diblokir kecuali Anda memberikan prop `onDrop`.
- Saat blur, tampilan diturunkan ulang dari model dan ditulis ulang bila berbeda.
- Selama komposisi IME aktif, teks lewat tanpa koreksi kit; nilai yang dikoreksi di-commit saat komposisi berakhir.
- Menghapus pemisah pengelompokan atau tanggal adalah no-op yang memindahkan caret melewatinya; Backspace dan Delete mendarat di sisi berbeda dari pemisah.
- Konstanta yang diekspor: `HxFormatDefaultDatePattern`, `HxFormatDefaultTimePattern`, `HxFormatDefaultDateTimePattern`, plus kelas kit dan parser number/integer/datetime.

## Event DOM Native

Panduan praktis yang sama dengan [HxInput](/components/input): `onChange` / `onInput` tersedia tetapi biasanya berlebihan — perubahan nilai ditangani oleh `$model` / `$field`. `onFocus` / `onBlur` / `onKeyDown` paling umum berguna.

## Race Emit Tertunda (Batasan yang Diketahui)

Dengan `emitChangeOnBlur: false` dan `emitChangeDelay` positif (default 150 ms), model diperbarui secara senyap pada setiap ketikan sementara event perubahan dipancarkan setelah jeda. Jika nilai model diubah **secara eksternal** dalam jendela itu, event tertunda dapat membawa nilai `old` / `new` yang basi.

- **Tampilan** tidak pernah terpengaruh: tampilan diturunkan dari nilai model saat render.
- Hanya payload event yang dapat basi; konsumen harus memperlakukan model sebagai sumber kebenaran.
- `emitChangeOnBlur: true` tidak memiliki race semacam itu — event dipancarkan sekali saat blur.

## Konfigurasi Global

```ts
import { configHxFormatInput } from '@hxbl/components';
configHxFormatInput({
  forceUseEnFormat: false,
  datetimeValueFormat: 'y/m/dTh:n:s',
  datetimeCharPlaceholderOnEmpty: false
});
```

`datetimeValueFormat` ditetapkan ulang tanpa syarat, sehingga panggilan konfigurasi yang menghilangkannya akan meresetnya ke nilai yang diberikan (gunakan objek lengkap).

## Kit Pola

Kit bawaan: `HxFormatInputNumberPatternKit`, `HxFormatInputIntegerPatternKit`, `HxFormatInputDateTimePatternKit`, terdaftar di `HxFormatInputPatternKitsInner`. Kelas dasar abstraknya tidak diekspor dari barrel paket, sehingga kit kustom saat ini tidak dapat ditulis dengan memperluasnya; `HxFormatInputPatternKitsInner.register(builder)` menerima builder yang mengembalikan `[kit, remainingProps]` atau `false`.

## Pecahan Tetap

## Dengan Validasi

Validasi berjalan saat nilai berubah. Ketik `0` atau kosongkan field.

## Pola Tanggal

Pola tanggal menggunakan awalan `@d` dan mengontrol urutan field serta pemisah. Saat mengedit, `.` diterima sebagai pengganti `/`, `-`, `:`, dan `T` menggantikan spasi.

Nilai model tetap dalam `options.valueFormat` (default `y/m/dTh:n:s`), terlepas dari pola tampilan — field `@d-mdy` di atas tetap membaca `2026/12/09` dari model dan merendernya sebagai `12-09-2026`.

## Kit Integer

Pola integer menggunakan awalan `@i` dan sengaja lebih ringan daripada kit number (`@n`): tanpa pengelompokan, tanpa desimal, tanpa token tanda — hanya batas bawah/atas opsional dan padding nol. Setidaknya satu batas (`l` atau `u`) wajib; `@i` kosong akan diturunkan. Batas dibandingkan sebagai string, sehingga nilai di luar `Number.MAX_SAFE_INTEGER` tetap eksak.

| Pola | Arti |
|---------|---------|
| `@iu23z` | 0–23, ditampilkan dengan nol di depan (`09`) |
| `@il-100u-10` | domain semuanya negatif, tandanya menjadi dapat diketik |
| `@iu-10` | tanpa batas bawah, hingga -10 |

Bandingkan dengan kit number di bawah: `@nugd7` mengelompokkan digit dan tidak bertanda; `@nd5f2` mengizinkan tanda dan dua desimal.

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput} from '@hxbl/components';

const model = ERO.reactive({total: 98.5, price: 123.456});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 240}}>
		<HxFormatInput $model={model} $field="total" pattern="@nugd7f2x"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
	</div>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput} from '@hxbl/components';

const model = ERO.reactive({amount: 1234567, price: 123.45, total: 98.5});

export default () => (
	<div style={{display: 'flex', flexDirection: 'column', gap: 10, width: 260}}>
		<HxFormatInput $model={model} $field="amount" pattern="@nugd7"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
		<HxFormatInput $model={model} $field="total" pattern="@nugd7f2x"/>
	</div>
);
```


#### Demo: date-patterns

```tsx
import {ERO} from '@hxbl/data';
import {HxFormatInput, HxFlex, HxLabel} from '@hxbl/components';

const model = ERO.reactive({
	ymd: '2026/12/09',
	mdy: '2026/12/09',
	datetime: '2026/12/09T10:30:45'
});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 280}}>
		<HxLabel text="@d/ymd"/>
		<HxFormatInput $model={model} $field="ymd" pattern="@d/ymd"/>
		<HxLabel text="@d-mdy"/>
		<HxFormatInput $model={model} $field="mdy" pattern="@d-mdy"/>
		<HxLabel text="@d/ymd :hns"/>
		<HxFormatInput $model={model} $field="datetime" pattern="@d/ymd :hns"/>
	</HxFlex>
);
```


#### Demo: integer-kit

```tsx
import {ERO} from '@hxbl/data';
import {HxFlex, HxFormatInput, HxLabel} from '@hxbl/components';

const model = ERO.reactive({hour: 9, offset: -20, amount: 1234567, price: 123.45});

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start" style={{width: 300}}>
		<HxLabel text="@iu23z — integer, 0-23, zero padded"/>
		<HxFormatInput $model={model} $field="hour" pattern="@iu23z"/>
		<HxLabel text="@il-100u-10 — integer, negative domain"/>
		<HxFormatInput $model={model} $field="offset" pattern="@il-100u-10"/>
		<HxLabel text="@nugd7 — number, grouped digits"/>
		<HxFormatInput $model={model} $field="amount" pattern="@nugd7"/>
		<HxLabel text="@nd5f2 — number, sign + decimals"/>
		<HxFormatInput $model={model} $field="price" pattern="@nd5f2"/>
	</HxFlex>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckFormatInput} from '@hxbl/components';

const model = ERO.reactive({amount: 10});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckFormatInput
			$model={model}
			$field="amount"
			pattern="@nugd7"
			$check={{handle: (_event, m) => ((m as {amount?: number}).amount ?? 0) > 0 ? void 0 : 'Amount must be greater than zero'}}
		/>
	</div>
);
```

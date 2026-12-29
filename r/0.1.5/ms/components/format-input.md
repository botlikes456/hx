# FormatInput

## Penggunaan Asas

Input berformat untuk nombor, integer, tarikh, masa dan tarikh masa. Dicipta melalui `HxInputBox(HxFormatInputDispatcher)`. Mewarisi semua prop HOC `HxInputBox`, termasuk array `prefix` / `suffix`.

`HxWithCheckFormatInput` menambah pengesahan (lihat [WithCheck](/components/with-check)).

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

| Prop | Jenis | Lalai | Penerangan |
|------|------|---------|-------------|
| `pattern` | `HxFormatInputNumberPattern \| HxFormatInputIntegerPattern \| HxFormatInputDateTimePattern \| ParsedPattern` | — | String corak atau objek corak yang telah dihuraikan |
| `options` | `HxFormatInputDateTimeOptions` | — | Tarikh masa sahaja: `{valueFormat?, defaultValue?, charPlaceholderOnEmpty?}` |
| `selectAll` | `boolean` | `true` | Pilih semua teks apabila fokus |
| `emitChangeOnBlur` | `boolean` | `false` | Model ditulis secara senyap pada setiap perubahan; peristiwa perubahan dicetuskan pada blur atau Enter |
| `emitChangeDelay` | `number` | `150` | Kelewatan sebelum peristiwa perubahan dicetuskan apabila `emitChangeOnBlur` ialah `false`; `0` mencetuskan secara segerak |
| `toModel` | `(display, context) => model` | disediakan oleh kit | Menukar teks paparan kepada nilai model; setiap kit memasang penukar sendiri |
| `fromModel` | `(model, context) => display` | disediakan oleh kit | Menukar nilai model kepada teks paparan; setiap kit memasang penukar sendiri |

Tambah semua prop HOC `HxInputBox`: `$model`, `$field`, `placeholder`, `prefix`, `suffix`, `$disabled`, `$readonly`, `$domInputBox`. Atribut natif `type` ditetapkan kepada `"text"`.

`forceUseEnFormat` dan `datetimeCharPlaceholderOnEmpty` ialah **kunci konfigurasi global**, bukan prop komponen. Setara per-corak untuk memaksa EN ialah token `e`; flag placeholder tarikh masa per-instans terletak dalam `options.charPlaceholderOnEmpty`.

Corak yang tidak dikenali akan diturunkan secara senyap kepada `HxInput` biasa dan mencatat ralat konsol.

## Sintaks Corak Nombor

Susunan tetap: `@n[u][g][d{N}][f{N}[x]][e]`. `@n` sahaja adalah sah.

| Token | Penerangan |
|-------|-------------|
| `u` | Tidak bertanda — tiada tanda tolak di hadapan |
| `g` | Pengelompokan — pemisah ribu |
| `d{N}` | Digit integer maksimum (`d0` bermaksud bahagian integer mesti `0`) |
| `f{N}` | Digit pecahan maksimum |
| `x` | Paparan tetap: pad **paparan model** kepada sekurang-kurangnya `N` digit pecahan. Digit pecahan model tambahan dikekalkan; input yang ditaip masih dihadkan kepada `N` |
| `e` | Paksa lokasi `en` untuk pemisah/pengelompokan |

Pemisah pengelompokan dan perpuluhan mengikut bahasa semasa (`333` Barat atau `223` India); `e` memaksa `en`. Pemformatan nombor memotong dan bukan membundarkan. Had `d` / `f` ialah pengawal suntingan — nilai model di luar julat dipaparkan tanpa diubah.

Contoh:
- `@nugd7` → integer tidak bertanda yang dikelompokkan, maksimum 7 digit
- `@nd5f2` → perpuluhan bertanda, 5 integer + 2 pecahan
- `@nugd7f2x` → tidak bertanda, dikelompokkan, paparan dipad kepada 2 digit pecahan

`toModel` mengembalikan `number` apabila penukaran tidak kehilangan data, jika tidak string kanonik. Teks tidak sah diteruskan tanpa perubahan.

## Sintaks Corak Integer

Corak: `@i[l{low}][u{upper}][z]`

Corak ringan untuk integer biasa — tiada peraturan tanda, tiada pengelompokan, tiada perpuluhan. Sekurang-kurangnya satu had (`l` / `u`) diperlukan; `@i` sahaja akan diturunkan.

| Token | Penerangan |
|-------|-------------|
| `l{low}` | Nilai terendah yang dibenarkan, boleh negatif. Dihilangkan = `0`, atau `-Infinity` apabila `u` negatif |
| `u{upper}` | Nilai tertinggi yang dibenarkan, boleh negatif; dihilangkan = tidak terhad |
| `z` | Pad paparan dengan sifar kepada lebar digit `upper`; diabaikan apabila `min < 0` atau `max` tidak terhad |

Nota tingkah laku:
- Input negatif dibolehkan oleh domain: apabila `min < 0` (contohnya `@il-5u59`) tanda tolak di hadapan boleh ditaip.
- `max` negatif sahaja (`@iu-10`) bermaksud tidak terhad di bawah: domain ialah `(-∞, -10]`.
- Had dibandingkan sebagai string, jadi nilai sebarang magnitud adalah tepat; nilai melebihi `Number.MAX_SAFE_INTEGER` kekal sebagai string dalam model.

Contoh:
- `@iu23z` → input jam 0-23, dipad kepada 2 digit
- `@il-100u-10` → domain semua-negatif
- `@iu-10` → apa-apa di bawah -10

## Sintaks Corak Tarikh Masa

Corak: `@d[/-ymd ][:hns]`. Aksara selepas `@d` menentukan susunan paparan dan pemisah.

- `y` tahun, `m` bulan, `d` hari
- `h` jam, `n` minit, `s` saat
- Pemisah `/`, `-`, `:`; ruang memisahkan tarikh dan masa

Bentuk sah termasuk `@d/ymd`, `@d-mdy`, `@d/ymd :hns`, `@d:hns`, dan bentuk padat seperti `@dymd`, `@dhns`, `@d:h`, `@d:hn`, `@d:ns`. Semasa menyunting, `.` diterima bagi menggantikan `/`, `-`, `:` dan `T` bagi ruang.

Peraturan tatabahasa (pelanggaran mencatat ralat dan menurunkan):

- Bahagian tarikh mesti bersebelahan: `yd` tidak sah.
- Bahagian masa mesti bersebelahan dan dalam susunan `h < n < s`; `s` memerlukan `n`.
- Pemisah memerlukan sekurang-kurangnya dua bahagian dalam kumpulannya.
- `h` dengan mana-mana bahagian tarikh memerlukan `d`.
- Minit/saat tanpa jam melarang bahagian tarikh sepenuhnya.
- Pemisah ruang memerlukan kumpulan tarikh dan kumpulan masa.

### Pilihan tarikh masa dan nilai model

```ts
interface HxFormatInputDateTimeOptions {
  valueFormat?: string;                 // dayjs-like, default 'y/m/dTh:n:s'
  defaultValue?: string | object;       // fills parts missing from the pattern
  charPlaceholderOnEmpty?: boolean;     // show '_' per character when empty
}
```

`toModel` sentiasa mengeluarkan string `valueFormat` penuh; bahagian yang tiada dalam corak yang ditaip datang daripada `options.defaultValue`, jika tidak `0`. Jadi corak masa sahaja seperti `@d:hns` menulis `0000/00/00T14:30:00` melainkan anda menetapkan `valueFormat` (contohnya `'h:n:s'`).

Tidak ada **pengesahan julat**: `2024/13/40` diterima dan diteruskan dengan pad. Tiada juga kawalan langkah kekunci anak panah dalam mana-mana kit.

## Tingkah Laku Lain

- Salin terlebih dahulu melengkapkan sebarang nilai paparan yang tertangguh (apabila `emitChangeOnBlur` aktif), kemudian menulis nilai **model** (bukan teks paparan) ke papan keratan dan memanggil `preventDefault`.
- Lepas (drop) disekat melainkan anda memberikan prop `onDrop`.
- Pada blur, paparan diperoleh semula daripada model dan ditulis semula apabila berbeza.
- Semasa komposisi IME aktif, teks diteruskan tanpa pembetulan kit; nilai yang dibetulkan dihapuskan pada akhir komposisi.
- Memadam pemisah pengelompokan atau tarikh ialah tindakan tiada kesan yang menggerakkan kursor melepasinya; Backspace dan Delete mendarat pada sisi berbeza pemisah.
- Pemalar yang dieksport: `HxFormatDefaultDatePattern`, `HxFormatDefaultTimePattern`, `HxFormatDefaultDateTimePattern`, serta kelas kit dan penghurai nombor/integer/tarikh masa.

## Peristiwa DOM Natif

Panduan praktikal yang sama seperti [HxInput](/components/input): `onChange` / `onInput` tersedia tetapi biasanya berlebihan — perubahan nilai dikendalikan oleh `$model` / `$field`. `onFocus` / `onBlur` / `onKeyDown` paling kerap berguna.

## Perlumbaan Pencetusan Tertangguh (Had Diketahui)

Dengan `emitChangeOnBlur: false` dan `emitChangeDelay` positif (lalai 150 ms), model dikemas kini secara senyap pada setiap tekanan kekunci manakala peristiwa perubahan dicetuskan selepas kelewatan. Jika nilai model diubah **secara luaran** dalam tetingkap tersebut, peristiwa tertangguh mungkin membawa nilai `old` / `new` yang lapuk.

- **Paparan** tidak pernah terjejas: ia diperoleh daripada nilai model semasa render.
- Hanya muatan peristiwa boleh menjadi lapuk; pengguna hendaklah menganggap model sebagai sumber kebenaran.
- `emitChangeOnBlur: true` tiada perlumbaan sedemikian — peristiwa dicetuskan sekali pada blur.

## Konfigurasi Global

```ts
import { configHxFormatInput } from '@hxbl/components';
configHxFormatInput({
  forceUseEnFormat: false,
  datetimeValueFormat: 'y/m/dTh:n:s',
  datetimeCharPlaceholderOnEmpty: false
});
```

`datetimeValueFormat` ditetapkan semula tanpa syarat, jadi panggilan konfigurasi yang menghilangkannya akan menetapkannya semula kepada nilai yang dihantar (gunakan objek penuh).

## Kit Corak

Kit terbina dalam: `HxFormatInputNumberPatternKit`, `HxFormatInputIntegerPatternKit`, `HxFormatInputDateTimePatternKit`, didaftarkan dalam `HxFormatInputPatternKitsInner`. Kelas asas abstrak tidak dieksport dari barrel pakej, jadi kit tersuai tidak dapat ditulis buat masa ini dengan mewarisinya; `HxFormatInputPatternKitsInner.register(builder)` menerima pembina yang mengembalikan `[kit, remainingProps]` atau `false`.

## Pecahan Tetap

## Dengan Pengesahan

Pengesahan berjalan pada perubahan. Taip `0` atau kosongkan medan.

## Corak Tarikh

Corak tarikh menggunakan awalan `@d` dan mengawal susunan medan serta pemisah. Semasa menyunting, `.` diterima sebagai ganti `/`, `-`, `:` dan `T` menggantikan ruang.

Nilai model kekal dalam `options.valueFormat` (lalai `y/m/dTh:n:s`), tanpa bergantung pada corak paparan — medan `@d-mdy` di atas masih membaca `2026/12/09` daripada model dan memaparkannya sebagai `12-09-2026`.

## Kit Integer

Corak integer menggunakan awalan `@i` dan sengaja lebih ringan daripada kit nombor (`@n`): tiada pengelompokan, tiada perpuluhan, tiada token tanda — hanya had bawah/atas pilihan dan pad sifar. Sekurang-kurangnya satu had (`l` atau `u`) diperlukan; `@i` sahaja akan diturunkan. Had dibandingkan sebagai string, jadi nilai melebihi `Number.MAX_SAFE_INTEGER` kekal tepat.

| Corak | Maksud |
|---------|---------|
| `@iu23z` | 0–23, dipaparkan dengan sifar di hadapan (`09`) |
| `@il-100u-10` | domain semua-negatif, tanda menjadi boleh ditaip |
| `@iu-10` | tidak terhad di bawah, sehingga -10 |

Bandingkan dengan kit nombor di bawah: `@nugd7` mengelompokkan digit dan tidak bertanda; `@nd5f2` membenarkan tanda dan dua perpuluhan.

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

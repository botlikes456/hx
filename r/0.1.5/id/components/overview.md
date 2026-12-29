# @hxbl/components

HX adalah pustaka komponen React ringan yang digerakkan sistem desain untuk aplikasi perusahaan, bersama lapisan data reaktif yang menjadi fondasinya. Area ini mendokumentasikan `@hxbl/components`; lapisan data berada di bawah [`@hxbl/data`](/data/overview).

## Paket

| Paket | Deskripsi |
|---|---|
| [`@hxbl/data`](/data/overview) | Model data reaktif berbasis proxy dengan event perubahan berbasis alamat-path dan tanpa dependensi runtime |
| [`@hxbl/components`](/components/overview) | Pustaka komponen React: kontrol formulir, tata letak, overlay, tabel, tab, upload, dan pemilih tanggal-waktu multi-kalender |
| [`@hxbl/page`](/page/overview) | DSL halaman berbentuk pohon yang mudah dibaca untuk membangun halaman HX dari data biasa |

## Mulai Cepat

```bash
pnpm add @hxbl/components
```

```tsx
// Import the stylesheet first, so application styles can override it.
import '@hxbl/components/hx-components.css';
import { HxButton, HxInput, HxFlex } from '@hxbl/components';
import { reactive } from '@hxbl/data';

const form = reactive({ username: '', password: '' });

<HxFlex direction="dir-y" gapY="md" paddingX="lg">
  <HxInput $model={form} $field="username" placeholder="Username" />
  <HxInput $model={form} $field="password" type="password" />
  <HxButton text="Login" onClick={() => login(form)} />
</HxFlex>
```

Label bawaan (tombol dialog, pesan upload, placeholder) adalah kunci i18n. Pustaka ini tidak memasang paket bahasa default: pasang satu sebelum rendering, misalnya `StdHxLanguages.install('en', HxI18NDefaults)`. Lihat [I18n](/components/i18n).

## Indeks Komponen

| Komponen | Halaman | Deskripsi |
|-----------|------|-------------|
| **Formulir** | | |
| Button | [→](/components/button) | Pemicu aksi dengan sistem warna/varian |
| Input | [→](/components/input) | Input teks/kata sandi dengan prefix/suffix |
| FormatInput | [→](/components/format-input) | Input angka/tanggal/waktu terformat |
| Textarea | [→](/components/textarea) | Teks multibaris dengan tumbuh otomatis |
| Checkbox | [→](/components/checkbox) | Checkbox tunggal dengan pasangan nilai |
| Radio | [→](/components/radio) | Radio tunggal dengan dukungan batal pilih |
| MCheckbox | [→](/components/mcheckbox) | Grup multi-checkbox |
| MRadio | [→](/components/mradio) | Grup tombol radio |
| Select | [→](/components/select) | Dropdown dengan filter/urut/hapus |
| MSelect | [→](/components/mselect) | Dropdown multi-pilih dengan badge yang dapat dihapus |
| DateTimePicker | [→](/components/date-time-picker) | Pemilih tanggal/waktu dengan popup kalender dan dukungan multi-kalender |
| Upload | [→](/components/upload) | Upload file dengan pelacakan progres |
| Table | [→](/components/table) | Grid data dengan pengurutan, penyaringan, seleksi |
| WithLabel | [→](/components/with-label) | HOC baris label untuk komponen apa pun |
| **Tata Letak** | | |
| Box | [→](/components/box) | Kontainer dengan border/padding |
| Flex | [→](/components/flex) | Flexbox dengan arah/perataan/jarak |
| Grid | [→](/components/grid) | CSS Grid dengan 12/15/16 kolom |
| Separator | [→](/components/separator) | Pemisah horizontal/vertikal |
| PenetrableBasic | [→](/components/penetrable-basic) | Pembungkus HTML semantik (HxDiv, HxH1, ...) |
| **Tampilan** | | |
| Badge | [→](/components/badge) | Pil/tag status |
| Label | [→](/components/label) | Teks bergaya dengan state hover/active |
| Options Label | [→](/components/options-label) | Resolve nilai terikat menjadi label opsi |
| Callout | [→](/components/callout) | Pesan alert inline |
| Icons | [→](/components/icons) | 62 komponen ikon SVG |
| **Overlay** | | |
| Overlay | [→](/components/overlay) | Sistem modal/laci/toast berbasis portal |
| Alert | [→](/components/alert) | Dialog alert modal |
| Toast | [→](/components/toast) | Notifikasi non-blocking |
| Popup | [→](/components/popup) | Overlay popup berjangkar |
| Actions | [→](/components/actions) | Menu aksi dropdown |
| **Struktur** | | |
| Tabs | [→](/components/tabs) | Konten bertab dengan navigasi header |
| Panel | [→](/components/panel) | Panel yang dapat dilipat dengan header |
| Pagination | [→](/components/pagination) | Navigasi halaman dengan pemilih ukuran |
| ButtonBar | [→](/components/button-bar) | Pengelompokan tombol horizontal |
| **Validasi** | | |
| WithCheck | [→](/components/with-check) | HOC validasi + varian siap pakai |
| **Bersama** | | |
| Common | [→](/components/common) | Konfigurasi global, konvensi styling, penerusan event |
| Design | [→](/components/design) | Filosofi desain kode komponen dan keunggulannya |
| Styling | [→](/components/styling) | Token, slot, dan CSS berbasis data attribute |
| Theming | [→](/components/theming) | Pergantian tema dan palet kustom |
| I18n | [→](/components/i18n) | Sistem internasionalisasi & kunci bawaan |
| Data Attributes | [→](/components/data-attributes) | Semua atribut `data-hx-*` per komponen |
| Hooks | [→](/components/hooks) | useHxPopup, usePopupVisibleRef, hook internal bersama |
| Utilities | [→](/components/utilities) | readPaginationData, parseFileName, lokalisasi tanggal, ... |
| Tooltip | [→](/components/tooltip) | Prop bersama `tooltip` dan context tooltip |

## Arsitektur

- **Pengikatan reaktif** — pola `$model` + `$field` melalui `ERO.getValue()`/`ERO.setValue()`. `$model` otomatis dipropagasikan ke anak.
- **Token desain** — Styling melalui atribut `data-*` (`data-hx-button`, `data-hx-color`). Tanpa CSS-in-JS.
- **Konfigurasi global** — Setiap grup komponen mengekspos `configHx*()` untuk default, dibaca saat render.
- **Berbasis event** — Popup, overlay, tabs, upload menggunakan `EventEmitter` internal untuk komunikasi antar komponen.

## Lisensi

Penggunaan nonkomersial dilisensikan dengan ketentuan MIT. Penggunaan komersial memerlukan registrasi dan sertifikasi gratis. Setiap proyek komersial harus didaftarkan secara terpisah. Lihat [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).

Untuk mendaftar, lakukan salah satu:

- **WeChat (lebih cepat)**: cari akun `bradwoo8621` dan tulis "request for HXBL" di permintaan pertemanan.
- **GitHub issue**: buka issue di [https://github.com/botlikes456/hx/issues](https://github.com/botlikes456/hx/issues). Issue diperiksa dari waktu ke waktu, jadi jalur WeChat biasanya lebih cepat.

Kontak lisensi komersial: [bradwoo8621](https://github.com/bradwoo8621).

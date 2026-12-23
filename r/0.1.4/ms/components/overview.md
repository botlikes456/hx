# @hxbl/components

HX ialah pustaka komponen React yang ringan dan berpandukan sistem reka bentuk untuk aplikasi perusahaan, bersama lapisan data reaktif yang menjadi asasnya. Kawasan ini mendokumenkan `@hxbl/components`; lapisan data terletak di bawah [`@hxbl/data`](/data/overview).

## Pakej

| Pakej | Penerangan |
|---|---|
| [`@hxbl/data`](/data/overview) | Model data reaktif berasaskan Proxy dengan peristiwa perubahan beralamat laluan dan tanpa kebergantungan runtime |
| [`@hxbl/components`](/components/overview) | Pustaka komponen React: kawalan borang, susun atur, overlay, jadual, tab, muat naik, dan pemilih tarikh-masa berbilang kalendar |
| [`@hxbl/page`](/page/overview) | DSL halaman berbentuk pokok yang mudah dibaca untuk membina halaman HX daripada data biasa |

## Mula Pantas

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

Label terbina dalam (butang dialog, mesej muat naik, pemegang tempat) ialah kunci i18n. Pustaka tidak memasang pek bahasa lalai: pasang satu sebelum memaparkan, contohnya `StdHxLanguages.install('en', HxI18NDefaults)`. Lihat [I18n](/components/i18n).

## Indeks Komponen

| Komponen | Halaman | Penerangan |
|-----------|------|-------------|
| **Borang** | | |
| Button | [→](/components/button) | Pencetus tindakan dengan sistem warna/varian |
| Input | [→](/components/input) | Input teks/kata laluan dengan awalan/akhiran |
| FormatInput | [→](/components/format-input) | Input nombor/tarikh/masa berformat |
| Textarea | [→](/components/textarea) | Teks berbilang baris dengan auto-besar |
| Checkbox | [→](/components/checkbox) | Checkbox tunggal dengan pasangan nilai |
| Radio | [→](/components/radio) | Radio tunggal dengan sokongan nyahpilih |
| MCheckbox | [→](/components/mcheckbox) | Kumpulan multi-checkbox |
| MRadio | [→](/components/mradio) | Kumpulan butang radio |
| Select | [→](/components/select) | Juntai bawah dengan tapis/isi semula/padam |
| MSelect | [→](/components/mselect) | Juntai bawah pilih berbilang dengan lencana boleh buang |
| DateTimePicker | [→](/components/date-time-picker) | Pemilih tarikh/masa dengan popup kalendar dan sokongan berbilang kalendar |
| Upload | [→](/components/upload) | Muat naik fail dengan penjejakan kemajuan |
| Table | [→](/components/table) | Grid data dengan pengisihan, penapisan, pemilihan |
| WithLabel | [→](/components/with-label) | HOC baris label untuk mana-mana komponen |
| **Susun Atur** | | |
| Box | [→](/components/box) | Bekas dengan sempadan/padding |
| Flex | [→](/components/flex) | Flexbox dengan arah/penjajaran/jarak |
| Grid | [→](/components/grid) | CSS Grid dengan 12/15/16 lajur |
| Separator | [→](/components/separator) | Pembahagi mendatar/menegak |
| PenetrableBasic | [→](/components/penetrable-basic) | Pembungkus HTML semantik (HxDiv, HxH1, ...) |
| **Paparan** | | |
| Badge | [→](/components/badge) | Pil/tag status |
| Label | [→](/components/label) | Teks bergaya dengan state hover/aktif |
| Options Label | [→](/components/options-label) | Menyelesaikan nilai terikat kepada label pilihan |
| Callout | [→](/components/callout) | Mesej amaran sebaris |
| Icons | [→](/components/icons) | 62 komponen ikon SVG |
| **Overlay** | | |
| Overlay | [→](/components/overlay) | Sistem modal/drawer/toast berasaskan portal |
| Alert | [→](/components/alert) | Dialog amaran modal |
| Toast | [→](/components/toast) | Pemberitahuan tidak menyekat |
| Popup | [→](/components/popup) | Overlay popup berlabuh |
| Actions | [→](/components/actions) | Menu tindakan juntai bawah |
| **Struktur** | | |
| Tabs | [→](/components/tabs) | Kandungan bertab dengan navigasi pengepala |
| Panel | [→](/components/panel) | Panel boleh lipat dengan pengepala |
| Pagination | [→](/components/pagination) | Navigasi halaman dengan pemilih saiz |
| ButtonBar | [→](/components/button-bar) | Pengelompokan butang mendatar |
| **Pengesahan** | | |
| WithCheck | [→](/components/with-check) | HOC pengesahan + varian siap bina |
| **Dikongsi** | | |
| Common | [→](/components/common) | Konfigurasi global, konvensyen penggayaan, penghantaran peristiwa |
| Design | [→](/components/design) | Falsafah reka bentuk kod komponen dan kelebihannya |
| Styling | [→](/components/styling) | Token, slot dan CSS dipacu atribut data |
| Theming | [→](/components/theming) | Penukaran tema dan palet tersuai |
| I18n | [→](/components/i18n) | Sistem pengantarabangsaan & kunci terbina dalam |
| Data Attributes | [→](/components/data-attributes) | Semua atribut `data-hx-*` bagi setiap komponen |
| Hooks | [→](/components/hooks) | useHxPopup, usePopupVisibleRef, hooks dalaman dikongsi |
| Utilities | [→](/components/utilities) | readPaginationData, parseFileName, penyetempatan tarikh, ... |
| Tooltip | [→](/components/tooltip) | Prop `tooltip` yang dikongsi dan konteks tooltip |

## Seni Bina

- **Pengikatan reaktif** — corak `$model` + `$field` melalui `ERO.getValue()`/`ERO.setValue()`. `$model` tersebar secara automatik kepada anak-anak.
- **Token reka bentuk** — Penggayaan melalui atribut `data-*` (`data-hx-button`, `data-hx-color`). Tiada CSS-in-JS.
- **Konfigurasi global** — Setiap kumpulan komponen mendedahkan `configHx*()` untuk lalai, dibaca pada masa pemaparan.
- **Berasaskan peristiwa** — Popup, overlay, tab dan muat naik menggunakan `EventEmitter` dalaman untuk komunikasi merentas komponen.

## Lesen

Penggunaan bukan komersial dilesenkan di bawah terma MIT. Penggunaan komersial memerlukan pendaftaran dan pensijilan percuma. Setiap projek komersial mesti didaftarkan secara berasingan. Lihat [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE).

Untuk mendaftar, sama ada:

- **WeChat (lebih pantas)**: cari akaun `bradwoo8621` dan letakkan "request for HXBL" dalam permintaan rakan.
- **Isu GitHub**: buka isu di [https://github.com/botlikes456/hx/issues](https://github.com/botlikes456/hx/issues). Isu disemak dari semasa ke semasa, jadi laluan WeChat biasanya lebih cepat.

Hubungan pelesenan komersial: [bradwoo8621](https://github.com/bradwoo8621).

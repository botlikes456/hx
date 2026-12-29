# Kosakata AI

**Agen AI: baca `@hxbl/page/ai/vocabulary.json` (terpasang di
`node_modules/@hxbl/page/dist/ai/{vocabulary,patterns,reference,page-examples,api}.json`) sebelum menulis, meninjau, atau memperbaiki
kode halaman, dan ikuti checklist alur kerja `AGENTS.md` paket.** Saat panduan AI
diaktifkan, runtime mencatat pesan panduan yang menunjuk kembali ke
kosakata pada setiap validasi atau render.

Kosakata halaman dikirim sebagai aset JSON biasa:

```
@hxbl/page/ai/vocabulary.json
@hxbl/page/ai/patterns.json
@hxbl/page/ai/reference.json
@hxbl/page/ai/page-examples.json
@hxbl/page/ai/api.json
```

Kosakata ini tersedia tanpa menjalankan pustaka dan tanpa mengandalkan ekspor runtime. JSON ini adalah satu-satunya artefak AI: tidak ada yang diekspor tentang kosakata saat runtime.

## Bentuk Manifest

| Field | Isi |
| --- | --- |
| `version` | Versi paket yang menghasilkan manifest. |
| `description` | Ringkasan satu paragraf tentang DSL. |
| `guide` | Cara membaca file: aturan pohon, ejaan node, grup DOM dan tooltip, penanganan elemen, pencarian tipe, penerapan prop bersama, penghilangan default, templat overlay, dan array `patterns`. |
| `example` | Ekspresi halaman lengkap yang valid. |
| `nodes` | Satu entri per tipe node, dalam urutan registrasi. |
| `wrap_nodes` | Pembungkus tingkat halaman (`page.flex`, `page.grid`) dan pabriknya. |
| `types` | Nama tipe bersama (`HxGap`, `HxColor`, `HxGridColumns`, ...) beserta nilai yang diizinkan. |
| `bases` | Per tipe elemen yang dirender: nama `attrs` yang diteruskan dan nama handler `events`. |
| `files` | Pointers, counts and `how_to_use` instructions for `patterns.json`, `reference.json`, `page-examples.json` and `api.json`. |
| `catalog` | Baris katalog node (`area`, `node`, `role`). |
| `composition` | Ekspor khusus komposisi dan perannya. |
| `shared_fields` | Shared field definitions stored once and referenced by field name from `nodes[].fields`. |
| `page-examples.json` | Empat contoh halaman `design` JSON -> `dsl` lengkap (daftar, detail/edit, formulir pembuatan, dasbor). |
| `skill_materialization` | Panduan untuk mewujudkan patterns/reference menjadi skill proyek host. |

Setiap entri di `nodes` memiliki:

- `type` — diskriminator `$nodeType` (`$hx-flex`, `$hx-button`, `hxc`, `rc`, ...).
- `description` — peran node dalam satu kalimat.
- `element` — kunci ke `bases` yang menamai atribut dan event elemen yang dirender; node yang merender komponen arbitrer (seperti `rc`) menghilangkannya dan mendokumentasikan field-nya sendiri.
- `fields` — daftar field node. Setiap field membawa tepat satu dari `required: true` atau `optional: true`, plus `type`, `values` opsional (nilai literal yang diizinkan), `default`, `defaultConfig`, dan `description`.
- `authoring` — cara node ditulis dalam kode:
  - `factories` — nama konstruktor/pabrik (`flex`, `flex.horizontal`, `callout.info`, ...).
  - `call` — konvensi pemanggilan dan argumen yang wajib.
  - `notes` — aturan varian dan nuansa komponen.
  - `wraps` — nama entri `wrap_nodes` yang berlaku untuk node ini, bila ada.
  - `examples` — node yang sama mulai dari pemanggilan minimal hingga yang lengkap, secara berurutan.

Field tanpa `type` yang tercantum menggunakan string yang dideskripsikan oleh `type`; saat `type` cocok dengan kunci di bawah `types`, entri itu mencantumkan nilai yang diizinkan. `default` adalah nilai yang digunakan saat field dihilangkan, dan `defaultConfig` menamai entri `configHx*` / `HxSettings` yang dapat menimpa default tersebut. Hilangkan field yang nilai efektifnya sama dengan default.

## Aturan Pembacaan

Aturan utama di field `guide`:

- Halaman adalah satu node root: `$hx-flex` atau `$hx-grid`. Node adalah objek dengan `$nodeType` dan field yang tercantum di bawah `nodes`; anak bersarang melalui `$children`, selalu ditulis terakhir. Kontainer adalah `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog`, dan `drawer`; `tabs` dan `table` membawa konten halaman bersarang di field-nya.
- Konstruktor menerima opsi induk lebih dulu dan anak terakhir; salah satu bagian boleh dihilangkan bila valid. Pabrik yang mendahulukan konten mempertahankan urutan field-nya (`button(text, options?)`, `basic(tag, options?, children?)`, `input.number(pattern, options)`). Node JSON biasa menggunakan `$nodeType` dan `$children`, tidak pernah `type`/`children`.
- Nilai konten di `$children` dan slot konten menerima string tidak kosong, angka, elemen React, node halaman, atau array; string kosong, `null`, boolean, dan objek biasa ditolak. Elemen React diteruskan tanpa perubahan dan tidak diterjemahkan atau diserialisasi. Node konten sel tabel menerima baris sebagai `$model`, sedangkan node judul header/urut/filter tabel tidak mewarisi model tabel.
- Ekstensi styling dan tata letak: hanya prop token (padding/margin 4/8/12/16/20px, gapX 8/16/24/32/40px, gapY 4/8/12/16/20px, kolom grid 12/15/16); `paddingY` dibayangi pada flex/grid/box (gunakan `paddingT`+`paddingB`); nilai tepat menggunakan slot `$style` (`--hx-padding-*-this`, `--hx-cell-gap-*-this`, `--hx-margin-*-this`) atau CSS tanpa layer; margin numerik -10..10px melalui `$attrs` `data-hx-margin-t/r/b/l`; penempatan grid berbasis 1..16 pada anak langsung HxGrid dengan `gridColumnSpan` eksplisit.
- Integrasi host: referensi `api.json` mencakup stack HxRoot/provider, HxSettings/configHx*, hook yang diekspor, utilitas, plugin penyedia kalender, dan komponen seleksi tabel; jangan mengandalkan dokumentasi eksternal atau source.
- Pengiriman end-to-end: ikuti `spec-or-chat-to-page-delivery-workflow` (kalibrasi audiens -> klarifikasi dengan default -> design JSON -> implementasi -> validasi -> verifikasi visual -> kirim dengan asumsi).
- Prop komponen berada di tingkat atas. `$attrs`, `$style`, `$events`, dan `$tooltip` dipisah. `$attrs` menerima objek (termasuk fungsi `data-*` reaktif dan array `emptyValued`) atau array string nama flag string kosong; nama atribut dan event yang tersedia berasal dari `bases[element]`. Komponen menghasilkan atribut `data-hx-*` miliknya sendiri; atribut tersebut dikelola secara internal dan tidak boleh ditulis melalui `$attrs`.
- Field berawalan `$` mengikat ke model reaktif: `$model` adalah objeknya, `$field` adalah path-nya; `$visible`, `$disabled`, dan `$readonly` menerima bentuk boolean, fungsi, atau monitor; `$change` menerima aturan yang mengembalikan `'repaint'`; `$check` adalah aturan validasi dengan `on`, `handle`, dan `scopes` opsional; `$label`/`$labelTooltip`/`$labelBox` dirender melalui `HxWithLabel`.
- `$model` dipropagasikan melalui kontainer `flex`, `grid`, `box`, `panel`, `tabs`, dan `basic` (me-resolve `$field` milik kontainer terlebih dahulu); node turunan dapat menghilangkan `$model`. `$model` anak eksplisit menimpa pewarisan. Konten overlay menerima model yang diteruskan ke `context.overlay.show(id, model)`.
- Prop bersama diterapkan secara selektif per node. Periksa `fields` milik node itu sendiri; jangan berasumsi prop umum ada pada setiap node.
- Node overlay adalah templat yang didaftarkan dengan `id` unik. Shorthand handle bernama menggunakan nama metode sebagai id (`dialog.edit(...)`, `alert.question.deleteConfirm(...)`, `toast.info.infoToast(...)`); pemanggilan preset langsung memerlukan `id` eksplisit. Picu dengan `context.overlay.show(id, model)`; sembunyikan dengan `context.overlay.hide(instanceHandle, callback?)` atau `findClosestHxOverlayInstance(context)?.hide(...)` di dalam konten overlay.
- Handler event dan fungsi prop `$` adalah kode, bukan JSON. Handler menerima `(event, model, context)`.
- Gaya khusus skenario adalah hook `data-hx-*` opsional yang diteruskan melalui `$attrs` (misalnya `data-hx-label-input-embed` dengan `data-hx-label-input-prefix`/`-suffix` dan `data-hx-label-svg-icon`); lihat pola `scenario-specific-style-hooks`.
- Runtime: impor `@hxbl/components/hx-components.css` sekali di entri aplikasi. `validatePage(tree)` mengembalikan collector; panggil `.result()` untuk mendapatkan `{valid, errors}`. `renderRoot` membungkus dalam `HxRoot`, `renderPage` merender tanpa itu, dan pohon tidak valid mengembalikan elemen error `<pre>`. Validasi dan pesan konsol panduan AI `[hx-page]` aktif di dev dan mati di prod serta dapat ditimpa dengan `configHxPageValidation({enabled})` / `configHxPageAiGuidance({enabled})` (`enabled: undefined` memulihkan default); lihat topik referensi `runtime`.
- Jangan mengarang field yang tidak tercantum. Dalam kode, bangun node dengan salah satu `authoring.factories` menggunakan `authoring.call`; sebagai JSON biasa, pancarkan objek node langsung dengan `$nodeType`.

## Pola yang Direkomendasikan

`patterns` mencantumkan kemampuan native HX dengan contoh konkret. Entrinya adalah:

| Pola | Kapan digunakan |
| --- | --- |
| `reactive-model-and-inherited-binding` | Membangun formulir atau halaman yang dapat diedit yang membaca dan menulis data aplikasi reaktif. |
| `native-check-validation-and-label-wrapper` | Field formulir membutuhkan label, penanda/tooltip wajib, dan pesan validasi inline. |
| `form-value-conversion-and-commit` | Nilai model yang disimpan memiliki bentuk berbeda dari nilai kontrol yang ditampilkan, atau kontrol membutuhkan waktu commit kustom. |
| `form-submit-and-check-dispatch` | Mengirim formulir, menyimpan overlay, atau menjalankan validasi berlingkup setelah mengikat field dengan $check. |
| `reactive-visibility-disabled-readonly` | Field, bagian, atau aksi bergantung pada nilai model lain tanpa me-mount ulang komponen. |
| `native-tooltip-and-label-tooltip` | Menjelaskan kontrol atau anotasi saat hover. |
| `overlay-templates-and-context` | Menampilkan dialog, laci, konfirmasi, alert, atau toast. |
| `data-table-with-criteria` | Merender daftar dengan pengurutan, penyaringan, pencarian fuzzy, paginasi, atau aksi footer. |
| `table-nested-and-group-rows` | Tabel membutuhkan baris detail yang dapat diperluas di bawah baris data, baris ringkasan/grup, atau kolom yang dipin. |
| `table-inline-add-and-bulk-removal` | Tabel membutuhkan pembuatan baris inline atau penghapusan massal bawaan dengan checkbox seleksi baris. |
| `dynamic-option-controls` | Select, multi-select, checkbox/radio berkelompok, atau options label read-only membutuhkan opsi statis, async, atau dependen. |
| `layout-containers-and-model-propagation` | Menyusun kartu, bagian halaman, grid, atau formulir bertab. |
| `native-dom-groups-and-events` | Node membutuhkan atribut HTML, CSS inline, handler event DOM, atau atribut data-* reaktif. |
| `content-slots-and-react-nodes` | Mengisi children, label, sel tabel, tab, opsi, tooltip, atau konten footer dengan teks biasa, angka, elemen React, atau node halaman bersarang. |
| `scenario-specific-style-hooks` | Input membutuhkan label/ikon prefix/suffix tertanam, atau gaya visual data-hx-* khusus skenario lainnya. |
| `upload-format-and-datetime-fields` | Mengumpulkan file, angka/integer/datetime terformat, atau nilai kalender. |
| `grid-layout-containers` | Memilih bagaimana anak ditempatkan di dalam kontainer berbasis grid (HxGrid, body panel, body tab, tabel, dan kontainer non-grid). |
| `grid-column-span-defaults` | Menempatkan anak di dalam grid, body panel, body tabs, atau root grid halaman. |
| `layout-spacing-and-extension` | Memilih nilai margin/padding/gap, menimpa spasi tepat, atau memperluas sistem token/slot preset tanpa merusak tata letak. |
| `grid-rows-columns-and-cell-placement` | Menempatkan sel pada baris/kolom grid tertentu, merentangkan baris, atau memperbaiki baris/kolom tata letak yang runtuh atau meluap. |
| `plain-text-props-not-label-nodes` | Meneruskan teks statis ke prop komponen yang menerima konten halaman, atau mengatur header panel/tabs, placeholder, pesan, dan kunci tabel/paginasinya. |
| `table-row-actions-and-row-height` | Menempatkan aksi atau tombol di dalam sel body tabel, menggunakan konten footer kustom, atau menginginkan baris tabel yang lebih tinggi. |
| `tabs-header-plain-text` | Mendefinisikan header tab, terutama dengan ikon atau label kustom. |
| `reactive-model-reads-and-repaint` | Memutasi model reaktif dari handler event, mengubah flag yang memengaruhi field lain, atau menampilkan nilai turunan dari field model. |
| `explicit-vertical-padding` | Menambahkan padding atau spasi vertikal ke kontainer flex/grid/box/panel/actions atau node HX lain. |
| `actions-popup-width` | Menggunakan dropdown actions sebagai anak mandiri kontainer blok (box, body panel blok, alur blok halaman) alih-alih di dalam baris flex. |
| `page-visual-composition` | Menyusun halaman atau showcase yang realistis agar terlihat seperti layar produk alih-alih harness pengujian komponen. |
| `layout-tokens-and-component-metrics` | Memilih ukuran default, gap, padding, tinggi baris/header, lebar popup, dan perataan untuk halaman nyata. |
| `ero-model-path-and-array-gotchas` | Mengikat dan memutasi model reaktif ERO, berlangganan perubahan, serta bekerja dengan array atau path bersarang. |
| `page-initializer-and-states` | Bootstrap halaman yang membutuhkan otorisasi, parameter halaman, atau model async sebelum render, dan menangani state loading/error di batas halaman. |
| `runtime-validation-and-render-config` | Memvalidasi pohon yang dihasilkan, me-mount halaman di aplikasi, atau mengaktifkan/menonaktifkan validasi halaman dan panduan AI di pengembangan atau produksi. |
| `host-settings-and-extension-apis` | Mengonfigurasi default HX secara global, membungkus aplikasi host dengan HxRoot, atau membangun komponen React host/node kustom dengan hook dan utilitas yang diekspor. |
| `panel-layout-and-collapse` | Membangun bagian yang dapat dilipat atau kontainer mirip kartu dengan HxPanel. |
| `tabs-layout-and-body-container` | Menyusun halaman bertab dan mengontrol ukuran serta tata letak header/body tab. |
| `table-layout-metrics-and-columns` | Menyesuaikan dimensi tabel, lebar kolom, scrolling, header, indeks baris, atau tata letak footer. |
| `form-control-sizing-and-commit` | Menata formulir dan menyesuaikan ukuran input/select/date-time/checkbox/radio, placeholder, dan waktu commit. |
| `overlay-and-popup-sizing` | Menyesuaikan ukuran dialog, laci, alert, toast, popup action/select, dan tooltip serta menangani fokus overlay. |
| `keyboard-and-focus-behavior` | Merancang formulir, menu, tab, paginasi, atau overlay dengan perilaku keyboard dan fokus yang dapat diprediksi. |
| `upload-io-and-validation` | Membangun kontrol upload file dengan validasi, progres, percobaan ulang, dan pratinjau. |
| `date-time-formats-and-calendars` | Membangun field tanggal, waktu, atau datetime dengan format, kalender lokal, atau validasi. |
| `styling-tokens-slots-and-rtl` | Menimpa tampilan komponen, menggunakan token, atau membangun halaman yang sadar RTL/tema. |
| `enterprise-page-shell-and-breadcrumbs` | Merancang halaman perusahaan internal yang membutuhkan judul halaman, navigasi breadcrumb, panel konten, dan chrome halaman yang konsisten. |
| `enterprise-layout-columns-and-panels` | Menata formulir, halaman detail, atau dasbor perusahaan dengan field 3 atau 4 kolom dan beberapa panel berkelompok. |
| `sticky-bottom-action-bar` | Formulir, halaman detail, atau halaman edit membutuhkan aksi utama dan sekunder yang dipin di bagian bawah viewport atau kontainer scroll. |
| `spec-or-chat-to-page-delivery-workflow` | Mengubah spec tertulis, user story, atau permintaan chat informal menjadi halaman HX yang selesai — playbook tingkat atas yang mengomposisikan pola alur kerja dan DSL lainnya. |
| `audience-and-background-calibration` | Di awal percakapan desain halaman atau bantuan coding apa pun, sebelum mengajukan pertanyaan persyaratan atau mengusulkan tata letak. |
| `spec-to-design-json-first` | Memulai halaman baru dari spec produk, user story, deskripsi tangkapan layar, atau kontrak API. |
| `design-discovery-qa` | Persyaratannya singkat atau ambigu; tanyakan sebelum mengunci desain halaman, struktur JSON, dan UI. |
| `loading-empty-error-no-permission-states` | Memastikan halaman menangani state loading, kosong, error, dan tanpa izin alih-alih hanya jalur bahagia. |
| `responsive-narrow-layout-without-breakpoints` | Membuat halaman perusahaan dapat digunakan di host yang sempit atau tertanam saat DSL tidak memiliki prop breakpoint. |
| `accessibility-labels-focus-keyboard` | Merancang formulir, toolbar, overlay, dan tabel yang perlu dapat digunakan dengan keyboard dan teknologi bantu. |
| `destructive-confirmation-and-feedback` | Halaman memiliki aksi hapus, nonaktifkan, reset, kirim, atau aksi berisiko lain yang membutuhkan konfirmasi dan umpan balik sukses/error yang jelas. |
| `list-page-toolbar-filters-and-bulk-actions` | Membangun halaman daftar/tabel perusahaan dengan filter, pengurutan, pencarian, paginasi, aksi baris, dan penghapusan massal yang aman. |
| `visual-verification-loop` | Setelah menghasilkan atau mengedit halaman, sebelum memberi tahu pengguna bahwa pekerjaan selesai. |
| `i18n-setup-and-language-switching` | Membangun halaman yang harus menampilkan beberapa bahasa dan memungkinkan pengguna beralih bahasa saat runtime. |
| `theme-switching-and-built-in-skins` | Mendukung skin tema terang, gelap, mengikuti sistem, atau kustom di halaman aplikasi. |
| `custom-skin-token-overrides` | Membuat tema bermerek, skin kustom, atau me-restyle sebagian halaman tanpa menulis CSS khusus komponen. |
| `realistic-showcase-story` | Membangun demo terpadu atau skenario Storybook yang menguji seluruh katalog. |
| `escape-hatch-hxc-and-rc` | Komponen HX belum memiliki konstruktor halaman semantik, atau halaman membutuhkan komponen React standar atau tag native di dalam pohon. |
| `custom-page-node-registration` | Proyek host membutuhkan tipe node halaman kustom dengan validasi dan rendering sendiri di luar hxc dan rc. |
| `page-testing-and-verification` | Menulis pengujian unit, integrasi, atau smoke story untuk halaman yang dibangun dengan @hxbl/page. |
| `debugging-invalid-page-trees` | validatePage melaporkan node tidak valid atau renderPage/renderRoot mengembalikan elemen error `<pre>` alih-alih halaman. |
| `static-page-files-and-separated-functions` | Menyusun file sumber halaman: menjaga tata letak, fungsi lokal halaman, dan panggilan jarak jauh tetap statis serta terpisah per halaman. |

`example` dari setiap pola adalah string kode ringkas yang menunjukkan kombinasi yang direkomendasikan.

## Darimana Kosakata Berasal

Direktori `ai/` adalah lapisan `@hxbl/page` yang menghadap AI. Direktori ini berada di luar `src` karena bukan runtime paket; build menulisnya ke `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (hanya `vocabulary.json` yang dipublikasikan di bawah `dist/ai/`). Root paket juga menyertakan `AGENTS.md` dan bagian README `For AI agents` yang menunjuk ke kosakata.

| Path | Tujuan |
| --- | --- |
| `ai/types.ts` | Kontrak manifest: `NodeSpec`, `NodeFieldSpec`, `NodeAuthoring`, `FieldEntry`, `NodeFields`, `ElementBase`, `TypeValues`, `UsagePattern`. |
| `ai/field.ts` | Helper untuk entri tabel field opsional dan wajib. |
| `ai/registry.ts` | Registry spec (`registerNodeSpec`, `nodeSpecs`) yang mencerminkan registry node runtime. |
| `ai/vocabulary.ts` | Builds the split JSON assets, deduplicates shared fields/type aliases and assembles guide, patterns, reference, examples and API data. |
| `ai/reference.ts` | Structured reference topics (tokens, containers, components, data-model, styling, i18n, styling-hooks, field-semantics, native-capabilities, type-shapes), node catalog, composition and skill materialization data. |
| `ai/api.ts` | Complete catalog of public runtime exports from `@hxbl/data`, `@hxbl/components` and `@hxbl/page` grouped by package and usage scenario. |
| `ai/page-examples.ts` | Empat contoh halaman design JSON -> DSL lengkap. |
| `ai/spec/base.ts` | Basis elemen dan nilai tipe bersama (`HxColor`, `HxGap`, ...). |
| `ai/spec/common.ts` | Deskripsi field bersama (`$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, prop ukuran/spasi/sel, grup DOM, tooltip, field with-check dan with-label). |
| `ai/spec/groups.ts` | Grup nama field umum bersama agar setiap node mendeklarasikan tepat blok bersama yang diterima komponennya. |
| `ai/builder/std.ts` | `composeFields` dan `markRequired` merakit daftar field node. |
| `ai/components/<name>/` | Satu direktori per node: `fields.ts` adalah tabel field yang dikelola manual; `builder.ts` mendokumentasikan dan mendaftarkan `NodeSpec`-nya; `index.ts` mengekspor ulang keduanya. |
| `ai/components/index.ts` | Satu namespace per node dalam urutan registrasi kosakata. |
| `ai/write.ts` | Writes `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (called by the build). |
| `ai/README.md` | Catatan penulisan untuk lapisan AI (tidak disalin ke `dist/`). |
| `AGENTS.md` | Panduan masuk agen AI di root paket yang dikirim bersama paket. |

Setiap node menerima tiga jenis field:

- **Prop komponen** — tabel field yang dikelola manual dan ditinjau seperti kode, dijaga tetap sinkron dengan tipe prop komponen. Saat prop komponen berubah, perbarui `fields.ts`-nya dalam perubahan yang sama.
- **Prop Hx bersama dan grup DOM** — dijelaskan sekali di `ai/spec/common.ts`; tabel field node mencantumkan nama bersama mana yang diwarisinya melalui grup.
- **Semantik penulisan** — ditulis per node di `ai/components/<name>/builder.ts`: deskripsi, referensi elemen, daftar pabrik, signature pemanggilan, catatan, dan contoh yang berurutan.

`test/ai-spec.test.ts` memastikan bahwa daftar field setiap node mencakup tepat field-nya ditambah entri bersama — tidak ada yang hilang, tidak ada yang berlebih — dan bahwa required/optional tetap saling eksklusif, setiap basis elemen ada, dan setiap pola penggunaan berbentuk baik. `test/acceptance.test.ts` memastikan bahwa setiap node memiliki fixture konstruktor/render, bahwa setiap field menolak nilai tidak valid dengan error bernama field, dan bahwa prop visual/reaktif bersama merender atribut datanya.

## Bootstrap, Split Assets and CLI

**AI agents: read `bootstrap.md` first, then load only the slice you need.**
The package ships a compact `bootstrap.md` with stable-id MUST/SHOULD rules,
both output modes (TypeScript factory DSL and plain JSON node trees), the page
workflow and CLI examples.

```
@hxbl/page/ai/bootstrap.md
@hxbl/page/ai/schema.json
@hxbl/page/ai/nodes/index.json        # -> nodes/<name>.json (resolved fields)
@hxbl/page/ai/patterns/index.json     # -> patterns/<name>.json
@hxbl/page/ai/api/index.json          # -> api/<package>.json
@hxbl/page/ai/vocabulary.json         # combined form, includes rules[]
```

`nodes/<name>.json` files are fully resolved: every field already carries
`type`, `description`, `required`/`optional`, `values`, `default`, `defaultConfig`
and authoring `factories`/`call`/`examples`, plus the element `bases` and used
`types`, so no `shared_fields` join is required. Use `patterns/index.json` to
pick a recipe by tags/when and read only its pattern file. Use `api/index.json`
to confirm an export before calling it. `schema.json` is a JSON Schema for plain
JSON page trees.

Strict validation is enabled outside production: `validatePage(tree).result()`
reports unknown top-level fields as
`Property[<field>] is not a valid field of <nodeType>` with the valid field list
and a `Did you mean "..."?` suggestion. Override with
`configHxPageValidation({enabled, strict})`.

The `hx-page-ai` CLI reads the same assets on demand:

```bash
hx-page-ai node $hx-table
hx-page-ai pattern --tag table
hx-page-ai api HxSettings
hx-page-ai rules
hx-page-ai schema
hx-page-ai validate page.json
hx-page-ai init
hx-page-ai skills
```

`init` writes `HX_PAGE_AI.md`, `hx-page-ai.schema.json` and an `AGENTS.md`
section into the current project; `skills` materializes per-pattern skill files
under `.hx-page-ai/skills/`.

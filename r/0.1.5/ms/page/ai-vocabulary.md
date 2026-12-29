# Perbendaharaan Kata AI

**Ejen AI: baca `@hxbl/page/ai/vocabulary.json` (dipasang di
`node_modules/@hxbl/page/dist/ai/{vocabulary,patterns,reference,page-examples,api}.json`) sebelum menulis, menyemak atau membetulkan
kod halaman, dan ikuti senarai semak aliran kerja `AGENTS.md` pakej.** Apabila panduan AI
didayakan, masa jalan mencatat mesej panduan yang menunjuk kembali kepada
perbendaharaan kata pada setiap pengesahan atau render.

Perbendaharaan kata halaman dihantar sebagai aset JSON biasa:

```
@hxbl/page/ai/vocabulary.json
@hxbl/page/ai/patterns.json
@hxbl/page/ai/reference.json
@hxbl/page/ai/page-examples.json
@hxbl/page/ai/api.json
```

Ia tersedia tanpa menjalankan pustaka dan tanpa bergantung pada eksport masa jalan. JSON ialah artifak AI tunggal: tiada apa-apa tentang perbendaharaan kata dieksport pada masa jalan.

## Bentuk Manifest

| Medan | Kandungan |
| --- | --- |
| `version` | Versi pakej yang menghasilkan manifest. |
| `description` | Ringkasan satu perenggan tentang DSL. |
| `guide` | Cara membaca fail: peraturan pokok, ejaan nod, kumpulan DOM dan tooltip, pengendalian elemen, carian jenis, kebolehgunaan prop berkongsi, peninggalan lalai, templat tindanan dan tatasusunan `patterns`. |
| `example` | Ungkapan halaman yang lengkap dan sah. |
| `nodes` | Satu entri bagi setiap jenis nod, dalam susunan pendaftaran. |
| `wrap_nodes` | Pembalut peringkat halaman (`page.flex`, `page.grid`) dan kilang mereka. |
| `types` | Nama jenis berkongsi (`HxGap`, `HxColor`, `HxGridColumns`, ...) dengan nilai yang dibenarkan. |
| `bases` | Bagi setiap jenis elemen yang dirender: nama `attrs` terus dan nama pengendali `events`. |
| `files` | Pointers, counts and `how_to_use` instructions for `patterns.json`, `reference.json`, `page-examples.json` and `api.json`. |
| `catalog` | Baris katalog nod (`area`, `node`, `role`). |
| `composition` | Eksport komposisi sahaja dan peranan mereka. |
| `shared_fields` | Shared field definitions stored once and referenced by field name from `nodes[].fields`. |
| `page-examples.json` | Empat contoh halaman JSON `design` -> `dsl` lengkap (senarai, butiran/sunting, borang cipta, papan pemuka). |
| `skill_materialization` | Panduan untuk mewujudkan corak/rujukan ke dalam kemahiran projek hos. |

Setiap entri dalam `nodes` mempunyai:

- `type` — diskriminator `$nodeType` (`$hx-flex`, `$hx-button`, `hxc`, `rc`, ...).
- `description` — peranan nod dalam satu ayat.
- `element` — kunci ke dalam `bases` yang menamakan atribut dan peristiwa elemen yang dirender; nod yang merender komponen sewenang-wenangnya (seperti `rc`) mengetepikannya dan mendokumenkan medan mereka sendiri.
- `fields` — senarai medan nod. Setiap medan membawa tepat satu daripada `required: true` atau `optional: true`, campur `type`, `values` pilihan (nilai literal yang dibenarkan), `default`, `defaultConfig` dan `description`.
- `authoring` — cara nod ditulis dalam kod:
  - `factories` — nama pembina/kilang (`flex`, `flex.horizontal`, `callout.info`, ...).
  - `call` — konvensyen panggilan dan argumen yang diperlukan.
  - `notes` — peraturan varian dan nuansa komponen.
  - `wraps` — nama entri `wrap_nodes` yang terpakai pada nod ini, jika ada.
  - `examples` — nod yang sama daripada panggilan minimum kepada yang penuh dimuatkan, mengikut susunan.

Medan tanpa `type` yang disenaraikan menggunakan rentetan yang diterangkan oleh `type`; apabila `type` sepadan dengan kunci di bawah `types`, entri itu menyenaraikan nilai yang dibenarkan. `default` ialah nilai yang digunakan apabila medan ditinggalkan, dan `defaultConfig` menamakan entri `configHx*` / `HxSettings` yang boleh mengatasi lalai itu. Tinggalkan medan yang nilai berkesannya sama dengan lalai.

## Peraturan Membaca

Peraturan utama dalam medan `guide`:

- Halaman ialah satu nod akar: `$hx-flex` atau `$hx-grid`. Nod ialah objek dengan `$nodeType` dan medan yang disenaraikan di bawah `nodes`; anak bersarang melalui `$children`, sentiasa ditulis terakhir. Bekas ialah `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog` dan `drawer`; `tabs` dan `table` membawa kandungan halaman bersarang dalam medan mereka sebaliknya.
- Pembina mengambil pilihan induk dahulu dan anak terakhir; mana-mana bahagian boleh ditinggalkan di mana sah. Kilang kandungan-dahulu mengekalkan susunan medan mereka (`button(text, options?)`, `basic(tag, options?, children?)`, `input.number(pattern, options)`). Nod JSON biasa menggunakan `$nodeType` dan `$children`, tidak pernah `type`/`children`.
- Nilai kandungan dalam `$children` dan slot kandungan menerima rentetan tidak kosong, nombor, elemen React, nod halaman atau tatasusunan; rentetan kosong, `null`, boolean dan objek biasa ditolak. Elemen React lulus tanpa perubahan dan tidak diterjemah atau bersiri. Nod kandungan sel jadual menerima baris sebagai `$model`, manakala nod tajuk/isihan/penapis jadual tidak mewarisi model jadual.
- Lanjutan gaya dan susun atur: prop token sahaja (padding/margin 4/8/12/16/20px, gapX 8/16/24/32/40px, gapY 4/8/12/16/20px, lajur grid 12/15/16); `paddingY` dilindungi pada flex/grid/box (gunakan `paddingT`+`paddingB`); nilai tepat menggunakan slot `$style` (`--hx-padding-*-this`, `--hx-cell-gap-*-this`, `--hx-margin-*-this`) atau CSS tanpa lapisan; margin numerik -10..10px melalui `$attrs` `data-hx-margin-t/r/b/l`; penempatan grid berasaskan 1 iaitu 1..16 pada anak HxGrid langsung dengan `gridColumnSpan` eksplisit.
- Integrasi hos: rujukan `api.json` merangkumi tindanan HxRoot/penyedia, HxSettings/configHx*, cangkuk yang dieksport, utiliti, pemalam penyedia kalendar dan komponen pemilihan jadual; jangan bergantung pada dokumen atau sumber luaran.
- Penghantaran hujung ke hujung: ikuti `spec-or-chat-to-page-delivery-workflow` (kalibrasi audiens -> jelaskan dengan lalai -> reka JSON -> laksanakan -> sahkan -> sahkan secara visual -> hantar dengan andaian).
- Prop komponen terletak pada peringkat atas. `$attrs`, `$style`, `$events` dan `$tooltip` diasingkan. `$attrs` menerima objek (termasuk fungsi `data-*` reaktif dan tatasusunan `emptyValued`) atau tatasusunan rentetan nama bendera rentetan kosong; nama atribut dan peristiwa yang tersedia datang daripada `bases[element]`. Komponen menjana atribut `data-hx-*` mereka sendiri; ia diuruskan secara dalaman dan tidak boleh ditulis melalui `$attrs`.
- Medan berawalan `$` mengikat kepada model reaktif: `$model` ialah objek, `$field` ialah laluan; `$visible`, `$disabled` dan `$readonly` menerima bentuk boolean, fungsi atau pemantau; `$change` menerima peraturan yang mengembalikan `'repaint'`; `$check` ialah peraturan pengesahan dengan `on`, `handle` dan `scopes` pilihan; `$label`/`$labelTooltip`/`$labelBox` render melalui `HxWithLabel`.
- `$model` disebarkan melalui bekas `flex`, `grid`, `box`, `panel`, `tabs` dan `basic` (menyelesaikan `$field` bekas itu sendiri dahulu); nod keturunan boleh mengetepikan `$model`. `$model` anak yang eksplisit mengatasi pewarisan. Kandungan tindanan menerima model yang dihantar kepada `context.overlay.show(id, model)`.
- Prop berkongsi digunakan secara terpilih mengikut nod. Semak `fields` nod itu sendiri; jangan andaikan prop biasa wujud pada setiap nod.
- Nod tindanan ialah templat yang didaftarkan dengan `id` unik. Singkatan pengendali bernama menggunakan nama kaedah sebagai id (`dialog.edit(...)`, `alert.question.deleteConfirm(...)`, `toast.info.infoToast(...)`); panggilan praset terus memerlukan `id` eksplisit. Cetusan dengan `context.overlay.show(id, model)`; sembunyikan dengan `context.overlay.hide(instanceHandle, callback?)` atau `findClosestHxOverlayInstance(context)?.hide(...)` dalam kandungan tindanan.
- Pengendali peristiwa dan fungsi prop `$` ialah kod, bukan JSON. Pengendali menerima `(event, model, context)`.
- Gaya khusus senario ialah cangkuk `data-hx-*` yang dipilih masuk melalui `$attrs` (contohnya `data-hx-label-input-embed` dengan `data-hx-label-input-prefix`/`-suffix` dan `data-hx-label-svg-icon`); lihat corak `scenario-specific-style-hooks`.
- Masa jalan: import `@hxbl/components/hx-components.css` sekali dalam entri aplikasi. `validatePage(tree)` mengembalikan pengumpul; panggil `.result()` untuk mendapatkan `{valid, errors}`. `renderRoot` membalut dalam `HxRoot`, `renderPage` merender tanpanya, dan pokok tidak sah mengembalikan elemen ralat `<pre>`. Pengesahan dan mesej konsol panduan AI `[hx-page]` adalah dev-on/prod-off dan boleh diatasi dengan `configHxPageValidation({enabled})` / `configHxPageAiGuidance({enabled})` (`enabled: undefined` memulihkan lalai); lihat topik rujukan `runtime`.
- Jangan reka medan yang tidak disenaraikan. Dalam kod, bina nod dengan salah satu `authoring.factories` menggunakan `authoring.call`; sebagai JSON biasa, keluarkan objek nod terus dengan `$nodeType`.

## Corak Disyorkan

`patterns` menyenaraikan keupayaan HX asli dengan contoh konkrit. Entrinya ialah:

| Corak | Bila hendak digunakan |
| --- | --- |
| `reactive-model-and-inherited-binding` | Membina borang atau halaman boleh sunting yang membaca dan menulis data aplikasi reaktif. |
| `native-check-validation-and-label-wrapper` | Medan borang memerlukan label, penanda diperlukan/tooltip dan mesej pengesahan sebaris. |
| `form-value-conversion-and-commit` | Nilai model tersimpan mempunyai bentuk berbeza daripada nilai kawalan yang dipaparkan, atau kawalan memerlukan masa komit tersuai. |
| `form-submit-and-check-dispatch` | Menghantar borang, menyimpan tindanan atau menjalankan pas pengesahan berskop selepas mengikat medan dengan $check. |
| `reactive-visibility-disabled-readonly` | Medan, bahagian atau tindakan bergantung pada nilai model lain tanpa memasang semula komponen. |
| `native-tooltip-and-label-tooltip` | Menerangkan kawalan atau anotasi semasa hover. |
| `overlay-templates-and-context` | Memaparkan dialog, drawer, pengesahan, makluman atau toast. |
| `data-table-with-criteria` | Merender senarai dengan isihan, penapisan, carian kabur, penomboran atau tindakan pengaki. |
| `table-nested-and-group-rows` | Jadual memerlukan baris butiran boleh kembang di bawah baris data, baris ringkasan/kumpulan, atau lajur tersemat. |
| `table-inline-add-and-bulk-removal` | Jadual memerlukan penciptaan baris sebaris atau pembuangan berkelompok terbina dalam dengan kotak semak pemilihan baris. |
| `dynamic-option-controls` | Select, multi-select, kotak semak/radio berkumpulan atau label pilihan hanya-baca memerlukan pilihan statik, tak segerak atau bergantung. |
| `layout-containers-and-model-propagation` | Menyusun kad, bahagian halaman, grid atau borang bertab. |
| `native-dom-groups-and-events` | Nod memerlukan atribut HTML, CSS sebaris, pengendali peristiwa DOM atau atribut data-* reaktif. |
| `content-slots-and-react-nodes` | Mengisi anak, label, sel jadual, tab, pilihan, tooltip atau kandungan pengaki dengan teks biasa, nombor, elemen React atau nod halaman bersarang. |
| `scenario-specific-style-hooks` | Input memerlukan label awalan/akhiran tertanam atau ikon, atau gaya visual data-hx-* khusus senario lain. |
| `upload-format-and-datetime-fields` | Mengumpul fail, nombor/integer/tarikh masa berformat atau nilai kalendar. |
| `grid-layout-containers` | Memilih cara anak diletakkan dalam bekas berasaskan grid (HxGrid, badan panel, badan tab, jadual dan bekas bukan grid). |
| `grid-column-span-defaults` | Meletakkan anak dalam grid, badan panel, badan tab atau akar grid halaman. |
| `layout-spacing-and-extension` | Memilih nilai margin/padding/jurang, mengatasi jarak tepat, atau melanjutkan sistem token/slot praset tanpa memecahkan susun atur. |
| `grid-rows-columns-and-cell-placement` | Meletakkan sel pada baris/lajur grid tertentu, merentangi baris, atau membetulkan baris/lajur susun atur yang runtuh atau melimpah. |
| `plain-text-props-not-label-nodes` | Menghantar teks statik kepada prop komponen yang menerima kandungan halaman, atau menetapkan pengepala panel/tab, pemegang tempat, mesej dan kunci jadual/penomboran. |
| `table-row-actions-and-row-height` | Meletakkan tindakan atau butang dalam sel badan jadual, menggunakan kandungan pengaki tersuai, atau mahukan baris jadual lebih tinggi. |
| `tabs-header-plain-text` | Mentakrifkan pengepala tab, terutamanya dengan ikon atau label tersuai. |
| `reactive-model-reads-and-repaint` | Mengubah model reaktif daripada pengendali peristiwa, menogol bendera yang menjejaskan medan lain, atau memaparkan nilai terbitan daripada medan model. |
| `explicit-vertical-padding` | Menambah padding atau jarak menegak pada bekas flex/grid/box/panel/actions atau nod HX lain. |
| `actions-popup-width` | Menggunakan juntai bawah actions sebagai anak berdiri sendiri bagi bekas blok (box, blok badan panel, aliran blok halaman) dan bukannya dalam baris flex. |
| `page-visual-composition` | Menyusun halaman atau pameran realistik supaya ia kelihatan seperti skrin produk dan bukannya tempat ujian komponen. |
| `layout-tokens-and-component-metrics` | Memilih saiz lalai, jurang, padding, tinggi baris/pengepala, lebar popup dan penjajaran untuk halaman sebenar. |
| `ero-model-path-and-array-gotchas` | Mengikat dan mengubah model reaktif ERO, melanggan perubahan, dan bekerja dengan tatasusunan atau laluan bersarang. |
| `page-initializer-and-states` | Memulakan halaman yang memerlukan kebenaran, parameter halaman atau model tak segerak sebelum render, dan mengendalikan keadaan memuat/ralat pada sempadan halaman. |
| `runtime-validation-and-render-config` | Mengesahkan pokok yang dijana, memasang halaman dalam aplikasi, atau menogol pengesahan halaman dan panduan AI dalam pembangunan atau pengeluaran. |
| `host-settings-and-extension-apis` | Mengkonfigurasi lalai HX secara global, membalut aplikasi hos dengan HxRoot, atau membina komponen React hos/nod tersuai dengan cangkuk dan utiliti yang dieksport. |
| `panel-layout-and-collapse` | Membina bahagian boleh lipat atau bekas seperti kad dengan HxPanel. |
| `tabs-layout-and-body-container` | Menyusun halaman bertab dan mengawal saiz serta susun atur pengepala/badan tab. |
| `table-layout-metrics-and-columns` | Menala dimensi jadual, lebar lajur, tatal, pengepala, indeks baris atau susun atur pengaki. |
| `form-control-sizing-and-commit` | Menyusun borang dan menala saiz input/select/date-time/checkbox/radio, pemegang tempat dan masa komit. |
| `overlay-and-popup-sizing` | Menetapkan saiz dialog, drawer, makluman, toast, popup tindakan/select dan tooltip serta mengendalikan fokus tindanan. |
| `keyboard-and-focus-behavior` | Mereka bentuk borang, menu, tab, penomboran atau tindanan dengan tingkah laku papan kekunci dan fokus yang boleh diramal. |
| `upload-io-and-validation` | Membina kawalan muat naik fail dengan pengesahan, kemajuan, cuba semula dan pratonton. |
| `date-time-formats-and-calendars` | Membina medan tarikh, masa atau tarikh masa dengan format, kalendar tempatan atau pengesahan. |
| `styling-tokens-slots-and-rtl` | Mengatasi visual komponen, menggunakan token, atau membina halaman sedar RTL/tema. |
| `enterprise-page-shell-and-breadcrumbs` | Mereka bentuk halaman dalaman perusahaan yang memerlukan tajuk halaman, navigasi jejak remah, panel kandungan dan rangka halaman yang konsisten. |
| `enterprise-layout-columns-and-panels` | Menyusun borang perusahaan, halaman butiran atau papan pemuka dengan medan 3 atau 4 lajur dan berbilang panel berkumpulan. |
| `sticky-bottom-action-bar` | Halaman borang, butiran atau sunting memerlukan tindakan utama dan sekunder yang disematkan di bahagian bawah viewport atau bekas tatal. |
| `spec-or-chat-to-page-delivery-workflow` | Menukar spesifikasi bertulis, cerita pengguna atau permintaan sembang tidak formal menjadi halaman HX yang siap — buku panduan peringkat atas yang menggabungkan corak aliran kerja dan DSL lain. |
| `audience-and-background-calibration` | Pada permulaan mana-mana perbualan reka bentuk halaman atau bantuan pengekodan, sebelum bertanya soalan keperluan atau mencadangkan susun atur. |
| `spec-to-design-json-first` | Memulakan halaman baharu daripada spesifikasi produk, cerita pengguna, penerangan tangkapan skrin atau kontrak API. |
| `design-discovery-qa` | Keperluan ringkas atau ambigu; tanya dahulu sebelum menetapkan reka bentuk halaman, struktur JSON dan UI. |
| `loading-empty-error-no-permission-states` | Memastikan halaman mengendalikan keadaan memuat, kosong, ralat dan tiada kebenaran dan bukannya laluan gembira sahaja. |
| `responsive-narrow-layout-without-breakpoints` | Menjadikan halaman perusahaan boleh digunakan pada hos sempit atau tertanam apabila DSL tiada prop titik putus. |
| `accessibility-labels-focus-keyboard` | Mereka bentuk borang, bar alat, tindanan dan jadual yang perlu boleh digunakan dengan papan kekunci dan teknologi bantuan. |
| `destructive-confirmation-and-feedback` | Halaman mempunyai tindakan padam, lumpuh, set semula, hantar atau tindakan berisiko lain yang memerlukan pengesahan dan maklum balas kejayaan/ralat yang jelas. |
| `list-page-toolbar-filters-and-bulk-actions` | Membina halaman senarai/jadual perusahaan dengan penapis, isihan, carian, penomboran, tindakan baris dan pembuangan berkelompok yang selamat. |
| `visual-verification-loop` | Selepas menjana atau menyunting halaman, sebelum memberitahu pengguna ia siap. |
| `i18n-setup-and-language-switching` | Membina halaman yang mesti memaparkan berbilang bahasa dan membolehkan pengguna menukar bahasa pada masa jalan. |
| `theme-switching-and-built-in-skins` | Menyokong kulit tema cerah, gelap, mengikut sistem atau tersuai dalam halaman aplikasi. |
| `custom-skin-token-overrides` | Mencipta tema berjenama, kulit tersuai, atau menggayakan semula kawasan halaman tanpa menulis CSS khusus komponen. |
| `realistic-showcase-story` | Membina demo bersatu atau senario Storybook yang melatih keseluruhan katalog. |
| `escape-hatch-hxc-and-rc` | Komponen HX belum mempunyai pembina halaman semantik, atau halaman memerlukan komponen React standard atau tag asli dalam pokok. |
| `custom-page-node-registration` | Projek hos memerlukan jenis nod halaman tersuai dengan pengesahan dan render sendiri melebihi hxc dan rc. |
| `page-testing-and-verification` | Menulis ujian unit, integrasi atau asap cerita untuk halaman yang dibina dengan @hxbl/page. |
| `debugging-invalid-page-trees` | validatePage melaporkan nod tidak sah atau renderPage/renderRoot mengembalikan elemen ralat `<pre>` dan bukannya halaman. |
| `static-page-files-and-separated-functions` | Menyusun fail sumber halaman: mengekalkan susun atur, fungsi tempatan halaman dan panggilan jauh supaya statik serta dipisahkan bagi setiap halaman. |

`example` bagi setiap corak ialah rentetan kod padat yang menunjukkan gabungan yang disyorkan.

## Dari Mana Perbendaharaan Kata Datang

Direktori `ai/` ialah lapisan `@hxbl/page` yang menghadap AI. Ia tinggal di luar `src` kerana ia bukan masa jalan pakej; binaan menulisnya ke `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (hanya `vocabulary.json` diterbitkan di bawah `dist/ai/`). Akar pakej juga menghantar `AGENTS.md` dan bahagian README `For AI agents` yang menunjuk kepada perbendaharaan kata.

| Laluan | Tujuan |
| --- | --- |
| `ai/types.ts` | Kontrak manifest: `NodeSpec`, `NodeFieldSpec`, `NodeAuthoring`, `FieldEntry`, `NodeFields`, `ElementBase`, `TypeValues`, `UsagePattern`. |
| `ai/field.ts` | Pembantu untuk entri jadual medan pilihan dan diperlukan. |
| `ai/registry.ts` | Pendaftaran spesifikasi (`registerNodeSpec`, `nodeSpecs`) yang mencerminkan pendaftaran nod masa jalan. |
| `ai/vocabulary.ts` | Builds the split JSON assets, deduplicates shared fields/type aliases and assembles guide, patterns, reference, examples and API data. |
| `ai/reference.ts` | Structured reference topics (tokens, containers, components, data-model, styling, i18n, styling-hooks, field-semantics, native-capabilities, type-shapes), node catalog, composition and skill materialization data. |
| `ai/api.ts` | Complete catalog of public runtime exports from `@hxbl/data`, `@hxbl/components` and `@hxbl/page` grouped by package and usage scenario. |
| `ai/page-examples.ts` | Empat contoh halaman JSON design -> DSL lengkap. |
| `ai/spec/base.ts` | Asas elemen dan nilai jenis berkongsi (`HxColor`, `HxGap`, ...). |
| `ai/spec/common.ts` | Penerangan medan berkongsi (`$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, prop saiz/jarak/sel, kumpulan DOM, tooltip, medan with-check dan with-label). |
| `ai/spec/groups.ts` | Kumpulan nama medan biasa yang dikongsi supaya setiap nod mengisytiharkan tepat blok berkongsi yang diterima komponennya. |
| `ai/builder/std.ts` | `composeFields` dan `markRequired` menyusun senarai medan nod. |
| `ai/components/<name>/` | Satu direktori bagi setiap nod: `fields.ts` ialah jadual medan yang diselenggara tangan; `builder.ts` mendokumenkan dan mendaftarkan `NodeSpec`nya; `index.ts` mengeksport semula kedua-duanya. |
| `ai/components/index.ts` | Satu ruang nama bagi setiap nod dalam susunan pendaftaran perbendaharaan kata. |
| `ai/write.ts` | Writes `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (called by the build). |
| `ai/README.md` | Nota penulisan untuk lapisan AI (tidak disalin ke `dist/`). |
| `AGENTS.md` | Panduan masuk ejen AI akar pakej yang dihantar dengan pakej. |

Setiap nod menerima tiga jenis medan:

- **Prop komponen** — jadual medan yang diselenggara tangan dan disemak seperti kod, diselaraskan dengan jenis prop komponen. Apabila prop komponen berubah, kemas kini `fields.ts`nya dalam perubahan yang sama.
- **Prop Hx berkongsi dan kumpulan DOM** — diterangkan sekali dalam `ai/spec/common.ts`; jadual medan nod menyenaraikan nama berkongsi yang ia warisi melalui kumpulan.
- **Semantik penulisan** — ditulis bagi setiap nod dalam `ai/components/<name>/builder.ts`: penerangan, rujukan elemen, senarai kilang, tandatangan panggilan, nota dan contoh tersusun.

`test/ai-spec.test.ts` menegaskan bahawa senarai medan setiap nod meliputi tepat medannya campur entri berkongsi — tiada yang hilang, tiada yang lebih — dan bahawa diperlukan/pilihan kekal saling eksklusif, setiap asas elemen wujud dan setiap corak penggunaan terbentuk dengan baik. `test/acceptance.test.ts` menegaskan bahawa setiap nod mempunyai peranti pembina/render, setiap medan menolak nilai tidak sah dengan ralat bernama medan dan prop visual/reaktif berkongsi merender atribut data mereka.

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

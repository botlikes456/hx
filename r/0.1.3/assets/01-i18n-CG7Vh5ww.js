import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`# Internasionalisasi (i18n)

Komponen Hx memiliki sistem i18n bawaan berbasis singleton \`HxLanguageContext\` dan konvensi awalan \`~\`. Sistem ini mendukung pergantian bahasa dinamis, kunci terjemahan bersarang, dan fallback otomatis.

---

## Penyiapan

### Memasang Paket Bahasa

Gunakan \`StdHxLanguages\` untuk memasang data terjemahan sebelum rendering. Registry mulai kosong: pustaka **tidak** memasang paket bahasa apa pun secara otomatis, sehingga label bawaan merender kuncinya sampai Anda memasang paket. Untuk mendapatkan label bahasa Inggris bawaan, pasang \`HxI18NDefaults\`:

\`\`\`ts
import { StdHxLanguages, HxI18NDefaults } from '@hxbl/components';

StdHxLanguages.install('en', HxI18NDefaults);
\`\`\`

\`StdHxLanguages.create(...)\` memasang beberapa paket sekaligus. Mutator ini mengembalikan \`void\` — tidak dapat di-chain:

\`\`\`ts
import { StdHxLanguages, HxLanguageProvider } from '@hxbl/components';

StdHxLanguages.create({
  en: {
    Common: {
      Save: 'Save',
      Cancel: 'Cancel',
      Delete: 'Delete',
    },
    App: {
      Title: 'My Application',
      Welcome: 'Welcome, {name}',
    },
  },
  'zh-CN': {
    Common: {
      Save: '保存',
      Cancel: '取消',
      Delete: '删除',
    },
    App: {
      Title: '我的应用',
      Welcome: '欢迎，{name}',
    },
  },
});
\`\`\`

### Bungkus Aplikasi dengan Provider

\`\`\`tsx
import { HxLanguageProvider } from '@hxbl/components';

<HxLanguageProvider>
  <App />
</HxLanguageProvider>
\`\`\`

Provider otomatis menginisialisasi bahasa dari \`localStorage\` (kunci \`HX-LANGUAGE\`), cadangannya \`configHxRoot().languageCode\` (default \`"en"\`).

---

## Konfigurasi Global

\`\`\`ts
import { configHxRoot } from '@hxbl/components';

configHxRoot({
  languageCode: 'zh-CN',  // default language, used when no saved preference
});
\`\`\`

---

## Konvensi Awalan \`~\`

Prop string apa pun yang menerima konten i18n menggunakan awalan \`~\` untuk menandainya sebagai kunci terjemahan:

\`\`\`tsx
<HxButton text="~Common.Save" />              // resolved to language pack's Common.Save
<HxLabel text="~App.Title" />                  // resolved to App.Title
<HxBadge text="~Status.Active" color="success" />
\`\`\`

Untuk menampilkan karakter \`~\` literal, escape dengan \`\\\`:

\`\`\`tsx
<HxLabel text="\\~literal text" />  // displays "~literal text", not resolved as i18n
\`\`\`

### \`I18NUtils\`

\`\`\`ts
import { I18NUtils } from '@hxbl/components';

I18NUtils.isI18NKey('~Common.Save');  // [true, 'Common.Save']
I18NUtils.isI18NKey('\\\\~text');       // [false, '~text']
I18NUtils.isI18NKey('plain');         // [false, 'plain']

I18NUtils.addI18NPrefix('Common.Save');  // '~Common.Save'
I18NUtils.delI18NPrefix('~Common.Save'); // 'Common.Save'
\`\`\`

---

## Komponen dengan Dukungan i18n

### Prop Teks/Label (resolve otomatis)

Prop ini otomatis me-resolve string berawalan \`~\`:

| Komponen | Prop | Catatan |
|-----------|------|-------|
| Button | \`text\` | Dirender melalui \`HxLabel\`, sehingga hanya awalan \`~\` yang memicu resolusi |
| Label | \`text\` | Awalan \`~\` memicu resolusi i18n |
| Badge | \`text\` | Sama dengan Label |

### i18n Reaktif (\`valueUseI18N\`)

Saat \`$field\` ditetapkan dan nilai model membutuhkan terjemahan:

\`\`\`tsx
// model.status contains an i18n key like "Status.Active"
<HxButton $model={form} $field="status" valueUseI18N />
<HxLabel $model={form} $field="status" valueUseI18N />
<HxBadge $model={form} $field="status" valueUseI18N />
\`\`\`

\`valueUseI18N\` tidak berpengaruh saat \`text\` digunakan langsung (tanpa \`$field\`).

### Label Opsi Select

Label opsi di \`HxSelect\`, \`HxMCheckbox\`, \`HxMRadio\` dirender sebagai \`HxLabel\` secara internal, sehingga label berawalan \`~\` otomatis di-resolve:

\`\`\`tsx
const options = [
  { value: 'active', label: '~Status.Active' },
  { value: 'inactive', label: '~Status.Inactive' },
];
\`\`\`

### Kunci i18n yang Dapat Dikustomisasi

Beberapa komponen mengekspos prop kunci i18n untuk menyesuaikan label bawaan:

**Select**:

| Prop | Kunci Default | Default Inggris |
|------|-------------|-----------------|
| \`placeholderKey\` | \`HxCommon.SelectPlaceholder\` | "Please select..." |
| \`filterPlaceholderKey\` | \`HxCommon.SelectFilterPlaceholder\` | "Filter..." |
| \`optionsOnLoadKey\` | \`HxCommon.SelectOptionsOnLoad\` | "Options on loading..." |
| \`noOptionsKey\` | \`HxCommon.SelectNoOptions\` | "No options" |

\`HxMSelect\` mengekspos empat prop kunci yang sama.

**Upload**:

| Prop | Kunci Default | Default Inggris |
|------|-------------|-----------------|
| \`buttonUploadKey\` | \`HxCommon.ButtonUpload\` | "Upload" |
| \`galleryUploadKey\` | \`HxCommon.GalleryUpload\` | "Upload" |
| \`dndUploadKey\` | \`HxCommon.DndUpload\` | "Click or drag file to this area to upload" |
| \`dndDescKey\` | — | — |

**Pagination**:

| Label | Kunci Default |
|-------|--------------|
| Per page | \`HxCommon.PerPage\` ("/ Page") |
| Total items | \`HxCommon.TotalItems1\` ("Total") + \`HxCommon.TotalItems2\` ("Items") |

**Tombol Dialog Alert**:

| Tombol | Kunci Default | Default Inggris |
|--------|-------------|-----------------|
| OK | \`HxCommon.OkButton\` | "Ok" |
| Cancel | \`HxCommon.CancelButton\` | "Cancel" |
| Discard | \`HxCommon.DiscardButton\` | "Discard" |
| Close | \`HxCommon.CloseButton\` | "Close" |
| Dismiss (Toast) | \`HxCommon.DismissButton\` | "Dismiss" |
| Yes | \`HxCommon.YesButton\` | "Yes" |
| No | \`HxCommon.NoButton\` | "No" |

**Kunci Umum** (didefinisikan di \`HxI18NDefaults\`):

| Kunci | Default Inggris |
|-----|-----------------|
| \`HxCommon.OkButton\` | "Ok" |
| \`HxCommon.SaveButton\` | "Save" |
| \`HxCommon.SubmitButton\` | "Submit" |
| \`HxCommon.ApplyButton\` | "Apply" |
| \`HxCommon.CancelButton\` | "Cancel" |
| \`HxCommon.DiscardButton\` | "Discard" |
| \`HxCommon.CloseButton\` | "Close" |
| \`HxCommon.DismissButton\` | "Dismiss" |
| \`HxCommon.YesButton\` / \`NoButton\` | "Yes" / "No" |
| \`HxCommon.ClearButton\` | "Clear" |
| \`HxCommon.SortAsc\` / \`SortDesc\` | "Asc" / "Desc" |
| \`HxCommon.InputPlaceholder\` | "Input here..." |
| \`HxCommon.SelectOptionNotFound\` | "Option not found" |

**DateTimePicker**:

| Kunci | Default Inggris |
|-----|-----------------|
| \`HxCommon.DtpPlaceholder\` | "Pick a..." |
| \`HxCommon.DtpTodayButton\` | "Today" |
| \`HxCommon.DtpNowButton\` | "Now" |
| \`HxCommon.DtpStartOfDayButton\` | "Start" |
| \`HxCommon.DtpNoonOfDayButton\` | "Noon" |
| \`HxCommon.DtpEndOfDayButton\` | "End" |

**Table / Pagination**:

| Kunci | Default Inggris |
|-----|-----------------|
| \`HxCommon.TableNoData\` | "No Data." |
| \`HxCommon.TableFuzzyPlaceholder\` | "\\"a b,c\\" means \\"a or (b and c)\\", enter to search." |
| \`HxCommon.TableNoSortColumn\` | "No sorted column" |
| \`HxCommon.TableAddToSort\` | "Pick to sort" |
| \`HxCommon.TableNoMoreSortColumn\` | "No more column" |
| \`HxCommon.TableFilterMatch\` / \`TableFilterNotMatch\` | "matches" / "not matches" |
| \`HxCommon.TableFilterBetween\` / \`TableFilterNotBetween\` | "between" / "not between" |
| \`HxCommon.TableNoFilterColumn\` | "No filtered column" |
| \`HxCommon.TableFilterMatchPlaceholder\` | "\\"a b,c\\" means \\"a or (b and c)\\"" |
| \`HxCommon.TableAddToFilter\` | "Pick to filter" |
| \`HxCommon.TableNoMoreFilterColumn\` | "No more column" |
| \`HxCommon.TableClearCriteria\` | "Clear All" |
| \`HxCommon.OfTotalPages\` | "/" |
| \`HxCommon.TotalComma\` | "," |
| \`HxCommon.PerPage\` | "/ Page" |
| \`HxCommon.TotalItems1\` / \`TotalItems2\` | "Total" / "Items" |

**Pesan Error Upload**:

| Error | Kunci Default | Default Inggris |
|-------|-------------|-----------------|
| Over max size | \`HxCommon.UploadOverMaxSize\` | "Over max file size." |
| Over max count | \`HxCommon.UploadOverMaxCount\` | "Over max file count, ignored." |
| Not acceptable | \`HxCommon.UploadNotAcceptable\` | "File type not acceptable." |
| Read error | \`HxCommon.UploadReadFileError\` | "Failed to read file, ignored." |
| Upload failed | \`HxCommon.UploadError\` | "Upload failed." |

### Menimpa Kunci Bawaan

Untuk menyesuaikan label bawaan apa pun, sertakan kunci yang sesuai di paket bahasa Anda:

\`\`\`ts
StdHxLanguages.install('en', {
  HxCommon: {
    OkButton: 'Confirm',
    CancelButton: 'Go Back',
    SelectPlaceholder: 'Choose an option...',
    ButtonUpload: 'Add File',
  },
});
\`\`\`

Atau, berikan string kustom langsung ke prop komponen:

\`\`\`tsx
<HxSelect placeholder="Pick one..." />                         // plain string
<HxUpload buttonUploadKey="Add Files" />                       // plain string
<HxUpload buttonUploadKey="~MyApp.UploadLabel" />              // i18n key
\`\`\`

---

## Pergantian Bahasa

### Pergantian Terprogram

\`\`\`ts
import { HxLanguageContext } from '@hxbl/components';

HxLanguageContext.switchTo('zh-CN');
\`\`\`

Semua komponen me-render ulang dengan bahasa baru. Preferensinya dipersistensikan ke \`localStorage\` (kunci \`HX-LANGUAGE\`). Atribut \`data-hx-language\` pada elemen root diperbarui secara otomatis.

### Menggunakan Hook

\`\`\`tsx
import { useHxLanguage } from '@hxbl/components';

function LanguageSwitcher() {
  const lang = useHxLanguage();

  return (
    <select
      value={lang.current()}
      onChange={(e) => lang.switchTo(e.target.value)}
    >
      <option value="en">English</option>
      <option value="zh-CN">中文</option>
    </select>
  );
}
\`\`\`

\`useHxLanguage()\` mengembalikan:

| Metode | Deskripsi |
|--------|-------------|
| \`switchTo(code)\` | Beralih ke kode bahasa yang diberikan |
| \`current()\` | Mendapatkan kode bahasa saat ini |
| \`get(key)\` | Mendapatkan konten terjemahan untuk kunci (mendukung path bersarang seperti \`"Common.Save"\`) |
| \`initialize()\` | Jalankan ulang inisialisasi (preferensi tersimpan → default terkonfigurasi) |
| \`on(listener)\` | Daftarkan listener perubahan bahasa |
| \`off(listener)\` | Hapus listener perubahan bahasa |

### Mendengarkan Perubahan Bahasa

\`\`\`ts
import { HxLanguageContext } from '@hxbl/components';

const listener = (languageCode: string, type: string) => {
  console.log(\`Language changed to \${languageCode} (\${type})\`);
  // type is 'language-code-change' or 'languages-change'
};
HxLanguageContext.on(listener);

// Remember to clean up
HxLanguageContext.off(listener);
\`\`\`

---

## Fallback Bahasa

Saat kunci terjemahan tidak ditemukan di paket bahasa saat ini, sistem otomatis melakukan fallback:

1. Coba kode bahasa persis (misalnya, \`"zh-CN"\`)
2. Coba bahasa induk (misalnya, \`"zh"\`)
3. Coba bahasa default (dari \`configHxRoot\`)
4. Kembalikan kunci itu sendiri sebagai nilai tampilan

Ini berarti Anda hanya perlu menyediakan terjemahan untuk bahasa yang aktif Anda dukung. Kunci yang hilang akan menampilkan nama kuncinya sebagai indikator yang terlihat.

---

## Data Attribute

| Atribut | Ditetapkan pada | Nilai |
|-----------|--------|-------|
| \`data-hx-language\` | \`[data-hx-root]\`, \`[data-hx-portal-root]\` | Kode bahasa saat ini (misalnya, \`"zh-CN"\`) |

Gunakan untuk CSS khusus bahasa:

\`\`\`css
[data-hx-language="zh-CN"] [data-hx-button] {
  /* Chinese-specific button styles */
}
\`\`\`
`;function i(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`internasionalisasi-i18n`,children:`Internasionalisasi (i18n)`}),`
`,(0,t.jsxs)(n.p,{children:[`Komponen Hx memiliki sistem i18n bawaan berbasis singleton `,(0,t.jsx)(n.code,{children:`HxLanguageContext`}),` dan konvensi awalan `,(0,t.jsx)(n.code,{children:`~`}),`. Sistem ini mendukung pergantian bahasa dinamis, kunci terjemahan bersarang, dan fallback otomatis.`]}),`
`,(0,t.jsx)(n.hr,{}),`
`,(0,t.jsx)(n.h2,{id:`penyiapan`,children:`Penyiapan`}),`
`,(0,t.jsx)(n.h3,{id:`memasang-paket-bahasa`,children:`Memasang Paket Bahasa`}),`
`,(0,t.jsxs)(n.p,{children:[`Gunakan `,(0,t.jsx)(n.code,{children:`StdHxLanguages`}),` untuk memasang data terjemahan sebelum rendering. Registry mulai kosong: pustaka `,(0,t.jsx)(n.strong,{children:`tidak`}),` memasang paket bahasa apa pun secara otomatis, sehingga label bawaan merender kuncinya sampai Anda memasang paket. Untuk mendapatkan label bahasa Inggris bawaan, pasang `,(0,t.jsx)(n.code,{children:`HxI18NDefaults`}),`:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { StdHxLanguages, HxI18NDefaults } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`StdHxLanguages.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`install`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'en'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, HxI18NDefaults);`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`StdHxLanguages.create(...)`}),` memasang beberapa paket sekaligus. Mutator ini mengembalikan `,(0,t.jsx)(n.code,{children:`void`}),` — tidak dapat di-chain:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { StdHxLanguages, HxLanguageProvider } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`StdHxLanguages.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`create`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  en: {`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    Common: {`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      Save: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Save'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      Cancel: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Cancel'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      Delete: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Delete'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    },`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    App: {`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      Title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'My Application'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      Welcome: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Welcome, {name}'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    },`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  },`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`  'zh-CN'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: {`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    Common: {`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      Save: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'保存'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      Cancel: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'取消'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      Delete: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'删除'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    },`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    App: {`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      Title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'我的应用'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      Welcome: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'欢迎，{name}'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    },`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  },`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})}),`
`,(0,t.jsx)(n.h3,{id:`bungkus-aplikasi-dengan-provider`,children:`Bungkus Aplikasi dengan Provider`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { HxLanguageProvider } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLanguageProvider`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`App`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLanguageProvider`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Provider otomatis menginisialisasi bahasa dari `,(0,t.jsx)(n.code,{children:`localStorage`}),` (kunci `,(0,t.jsx)(n.code,{children:`HX-LANGUAGE`}),`), cadangannya `,(0,t.jsx)(n.code,{children:`configHxRoot().languageCode`}),` (default `,(0,t.jsx)(n.code,{children:`"en"`}),`).`]}),`
`,(0,t.jsx)(n.hr,{}),`
`,(0,t.jsx)(n.h2,{id:`konfigurasi-global`,children:`Konfigurasi Global`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { configHxRoot } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`configHxRoot`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  languageCode: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'zh-CN'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,  `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// default language, used when no saved preference`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})}),`
`,(0,t.jsx)(n.hr,{}),`
`,(0,t.jsxs)(n.h2,{id:`konvensi-awalan-`,children:[`Konvensi Awalan `,(0,t.jsx)(n.code,{children:`~`})]}),`
`,(0,t.jsxs)(n.p,{children:[`Prop string apa pun yang menerima konten i18n menggunakan awalan `,(0,t.jsx)(n.code,{children:`~`}),` untuk menandainya sebagai kunci terjemahan:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxButton`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` text`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"~Common.Save"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />              `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// resolved to language pack's Common.Save`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLabel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` text`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"~App.Title"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />                  `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// resolved to App.Title`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxBadge`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` text`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"~Status.Active"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` color`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"success"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Untuk menampilkan karakter `,(0,t.jsx)(n.code,{children:`~`}),` literal, escape dengan `,(0,t.jsx)(n.code,{children:`\\`}),`:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsx)(n.code,{children:(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLabel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` text`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"\\~literal text"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />  `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// displays "~literal text", not resolved as i18n`})]})})})}),`
`,(0,t.jsx)(n.h3,{id:`i18nutils`,children:(0,t.jsx)(n.code,{children:`I18NUtils`})}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { I18NUtils } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`I18NUtils.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`isI18NKey`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'~Common.Save'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);  `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// [true, 'Common.Save']`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`I18NUtils.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`isI18NKey`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`\\\\`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`~text'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);       `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// [false, '~text']`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`I18NUtils.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`isI18NKey`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'plain'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);         `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// [false, 'plain']`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`I18NUtils.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`addI18NPrefix`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Common.Save'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);  `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// '~Common.Save'`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`I18NUtils.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`delI18NPrefix`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'~Common.Save'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`); `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// 'Common.Save'`})]})]})})}),`
`,(0,t.jsx)(n.hr,{}),`
`,(0,t.jsx)(n.h2,{id:`komponen-dengan-dukungan-i18n`,children:`Komponen dengan Dukungan i18n`}),`
`,(0,t.jsx)(n.h3,{id:`prop-tekslabel-resolve-otomatis`,children:`Prop Teks/Label (resolve otomatis)`}),`
`,(0,t.jsxs)(n.p,{children:[`Prop ini otomatis me-resolve string berawalan `,(0,t.jsx)(n.code,{children:`~`}),`:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Komponen`}),(0,t.jsx)(n.th,{children:`Prop`}),(0,t.jsx)(n.th,{children:`Catatan`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Button`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`text`})}),(0,t.jsxs)(n.td,{children:[`Dirender melalui `,(0,t.jsx)(n.code,{children:`HxLabel`}),`, sehingga hanya awalan `,(0,t.jsx)(n.code,{children:`~`}),` yang memicu resolusi`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Label`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`text`})}),(0,t.jsxs)(n.td,{children:[`Awalan `,(0,t.jsx)(n.code,{children:`~`}),` memicu resolusi i18n`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Badge`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`text`})}),(0,t.jsx)(n.td,{children:`Sama dengan Label`})]})]})]}),`
`,(0,t.jsxs)(n.h3,{id:`i18n-reaktif-valueusei18n`,children:[`i18n Reaktif (`,(0,t.jsx)(n.code,{children:`valueUseI18N`}),`)`]}),`
`,(0,t.jsxs)(n.p,{children:[`Saat `,(0,t.jsx)(n.code,{children:`$field`}),` ditetapkan dan nilai model membutuhkan terjemahan:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// model.status contains an i18n key like "Status.Active"`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxButton`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{form} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"status"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` valueUseI18N`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLabel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{form} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"status"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` valueUseI18N`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxBadge`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{form} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"status"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` valueUseI18N`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`valueUseI18N`}),` tidak berpengaruh saat `,(0,t.jsx)(n.code,{children:`text`}),` digunakan langsung (tanpa `,(0,t.jsx)(n.code,{children:`$field`}),`).`]}),`
`,(0,t.jsx)(n.h3,{id:`label-opsi-select`,children:`Label Opsi Select`}),`
`,(0,t.jsxs)(n.p,{children:[`Label opsi di `,(0,t.jsx)(n.code,{children:`HxSelect`}),`, `,(0,t.jsx)(n.code,{children:`HxMCheckbox`}),`, `,(0,t.jsx)(n.code,{children:`HxMRadio`}),` dirender sebagai `,(0,t.jsx)(n.code,{children:`HxLabel`}),` secara internal, sehingga label berawalan `,(0,t.jsx)(n.code,{children:`~`}),` otomatis di-resolve:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` options`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { value: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'active'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'~Status.Active'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { value: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'inactive'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'~Status.Inactive'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})})]})})}),`
`,(0,t.jsx)(n.h3,{id:`kunci-i18n-yang-dapat-dikustomisasi`,children:`Kunci i18n yang Dapat Dikustomisasi`}),`
`,(0,t.jsx)(n.p,{children:`Beberapa komponen mengekspos prop kunci i18n untuk menyesuaikan label bawaan:`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`Select`}),`:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Prop`}),(0,t.jsx)(n.th,{children:`Kunci Default`}),(0,t.jsx)(n.th,{children:`Default Inggris`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`placeholderKey`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.SelectPlaceholder`})}),(0,t.jsx)(n.td,{children:`"Please select..."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`filterPlaceholderKey`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.SelectFilterPlaceholder`})}),(0,t.jsx)(n.td,{children:`"Filter..."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`optionsOnLoadKey`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.SelectOptionsOnLoad`})}),(0,t.jsx)(n.td,{children:`"Options on loading..."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`noOptionsKey`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.SelectNoOptions`})}),(0,t.jsx)(n.td,{children:`"No options"`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`HxMSelect`}),` mengekspos empat prop kunci yang sama.`]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`Upload`}),`:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Prop`}),(0,t.jsx)(n.th,{children:`Kunci Default`}),(0,t.jsx)(n.th,{children:`Default Inggris`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`buttonUploadKey`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.ButtonUpload`})}),(0,t.jsx)(n.td,{children:`"Upload"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`galleryUploadKey`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.GalleryUpload`})}),(0,t.jsx)(n.td,{children:`"Upload"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`dndUploadKey`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DndUpload`})}),(0,t.jsx)(n.td,{children:`"Click or drag file to this area to upload"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`dndDescKey`})}),(0,t.jsx)(n.td,{children:`—`}),(0,t.jsx)(n.td,{children:`—`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`Pagination`}),`:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Label`}),(0,t.jsx)(n.th,{children:`Kunci Default`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Per page`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxCommon.PerPage`}),` ("/ Page")`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Total items`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxCommon.TotalItems1`}),` ("Total") + `,(0,t.jsx)(n.code,{children:`HxCommon.TotalItems2`}),` ("Items")`]})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`Tombol Dialog Alert`}),`:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Tombol`}),(0,t.jsx)(n.th,{children:`Kunci Default`}),(0,t.jsx)(n.th,{children:`Default Inggris`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`OK`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.OkButton`})}),(0,t.jsx)(n.td,{children:`"Ok"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Cancel`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.CancelButton`})}),(0,t.jsx)(n.td,{children:`"Cancel"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Discard`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DiscardButton`})}),(0,t.jsx)(n.td,{children:`"Discard"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Close`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.CloseButton`})}),(0,t.jsx)(n.td,{children:`"Close"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Dismiss (Toast)`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DismissButton`})}),(0,t.jsx)(n.td,{children:`"Dismiss"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Yes`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.YesButton`})}),(0,t.jsx)(n.td,{children:`"Yes"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`No`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.NoButton`})}),(0,t.jsx)(n.td,{children:`"No"`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`Kunci Umum`}),` (didefinisikan di `,(0,t.jsx)(n.code,{children:`HxI18NDefaults`}),`):`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Kunci`}),(0,t.jsx)(n.th,{children:`Default Inggris`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.OkButton`})}),(0,t.jsx)(n.td,{children:`"Ok"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.SaveButton`})}),(0,t.jsx)(n.td,{children:`"Save"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.SubmitButton`})}),(0,t.jsx)(n.td,{children:`"Submit"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.ApplyButton`})}),(0,t.jsx)(n.td,{children:`"Apply"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.CancelButton`})}),(0,t.jsx)(n.td,{children:`"Cancel"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DiscardButton`})}),(0,t.jsx)(n.td,{children:`"Discard"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.CloseButton`})}),(0,t.jsx)(n.td,{children:`"Close"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DismissButton`})}),(0,t.jsx)(n.td,{children:`"Dismiss"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxCommon.YesButton`}),` / `,(0,t.jsx)(n.code,{children:`NoButton`})]}),(0,t.jsx)(n.td,{children:`"Yes" / "No"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.ClearButton`})}),(0,t.jsx)(n.td,{children:`"Clear"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxCommon.SortAsc`}),` / `,(0,t.jsx)(n.code,{children:`SortDesc`})]}),(0,t.jsx)(n.td,{children:`"Asc" / "Desc"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.InputPlaceholder`})}),(0,t.jsx)(n.td,{children:`"Input here..."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.SelectOptionNotFound`})}),(0,t.jsx)(n.td,{children:`"Option not found"`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`DateTimePicker`}),`:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Kunci`}),(0,t.jsx)(n.th,{children:`Default Inggris`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DtpPlaceholder`})}),(0,t.jsx)(n.td,{children:`"Pick a..."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DtpTodayButton`})}),(0,t.jsx)(n.td,{children:`"Today"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DtpNowButton`})}),(0,t.jsx)(n.td,{children:`"Now"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DtpStartOfDayButton`})}),(0,t.jsx)(n.td,{children:`"Start"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DtpNoonOfDayButton`})}),(0,t.jsx)(n.td,{children:`"Noon"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DtpEndOfDayButton`})}),(0,t.jsx)(n.td,{children:`"End"`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`Table / Pagination`}),`:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Kunci`}),(0,t.jsx)(n.th,{children:`Default Inggris`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableNoData`})}),(0,t.jsx)(n.td,{children:`"No Data."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableFuzzyPlaceholder`})}),(0,t.jsx)(n.td,{children:`""a b,c" means "a or (b and c)", enter to search."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableNoSortColumn`})}),(0,t.jsx)(n.td,{children:`"No sorted column"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableAddToSort`})}),(0,t.jsx)(n.td,{children:`"Pick to sort"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableNoMoreSortColumn`})}),(0,t.jsx)(n.td,{children:`"No more column"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxCommon.TableFilterMatch`}),` / `,(0,t.jsx)(n.code,{children:`TableFilterNotMatch`})]}),(0,t.jsx)(n.td,{children:`"matches" / "not matches"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxCommon.TableFilterBetween`}),` / `,(0,t.jsx)(n.code,{children:`TableFilterNotBetween`})]}),(0,t.jsx)(n.td,{children:`"between" / "not between"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableNoFilterColumn`})}),(0,t.jsx)(n.td,{children:`"No filtered column"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableFilterMatchPlaceholder`})}),(0,t.jsx)(n.td,{children:`""a b,c" means "a or (b and c)""`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableAddToFilter`})}),(0,t.jsx)(n.td,{children:`"Pick to filter"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableNoMoreFilterColumn`})}),(0,t.jsx)(n.td,{children:`"No more column"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableClearCriteria`})}),(0,t.jsx)(n.td,{children:`"Clear All"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.OfTotalPages`})}),(0,t.jsx)(n.td,{children:`"/"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TotalComma`})}),(0,t.jsx)(n.td,{children:`","`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.PerPage`})}),(0,t.jsx)(n.td,{children:`"/ Page"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxCommon.TotalItems1`}),` / `,(0,t.jsx)(n.code,{children:`TotalItems2`})]}),(0,t.jsx)(n.td,{children:`"Total" / "Items"`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`Pesan Error Upload`}),`:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Error`}),(0,t.jsx)(n.th,{children:`Kunci Default`}),(0,t.jsx)(n.th,{children:`Default Inggris`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Over max size`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.UploadOverMaxSize`})}),(0,t.jsx)(n.td,{children:`"Over max file size."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Over max count`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.UploadOverMaxCount`})}),(0,t.jsx)(n.td,{children:`"Over max file count, ignored."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Not acceptable`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.UploadNotAcceptable`})}),(0,t.jsx)(n.td,{children:`"File type not acceptable."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Read error`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.UploadReadFileError`})}),(0,t.jsx)(n.td,{children:`"Failed to read file, ignored."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Upload failed`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.UploadError`})}),(0,t.jsx)(n.td,{children:`"Upload failed."`})]})]})]}),`
`,(0,t.jsx)(n.h3,{id:`menimpa-kunci-bawaan`,children:`Menimpa Kunci Bawaan`}),`
`,(0,t.jsx)(n.p,{children:`Untuk menyesuaikan label bawaan apa pun, sertakan kunci yang sesuai di paket bahasa Anda:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`StdHxLanguages.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`install`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'en'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, {`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  HxCommon: {`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    OkButton: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Confirm'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    CancelButton: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Go Back'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    SelectPlaceholder: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Choose an option...'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    ButtonUpload: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Add File'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  },`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})}),`
`,(0,t.jsx)(n.p,{children:`Atau, berikan string kustom langsung ke prop komponen:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxSelect`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` placeholder`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Pick one..."`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />                         `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// plain string`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxUpload`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` buttonUploadKey`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Add Files"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />                       `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// plain string`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxUpload`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` buttonUploadKey`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"~MyApp.UploadLabel"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />              `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// i18n key`})]})]})})}),`
`,(0,t.jsx)(n.hr,{}),`
`,(0,t.jsx)(n.h2,{id:`pergantian-bahasa`,children:`Pergantian Bahasa`}),`
`,(0,t.jsx)(n.h3,{id:`pergantian-terprogram`,children:`Pergantian Terprogram`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { HxLanguageContext } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`HxLanguageContext.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`switchTo`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'zh-CN'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Semua komponen me-render ulang dengan bahasa baru. Preferensinya dipersistensikan ke `,(0,t.jsx)(n.code,{children:`localStorage`}),` (kunci `,(0,t.jsx)(n.code,{children:`HX-LANGUAGE`}),`). Atribut `,(0,t.jsx)(n.code,{children:`data-hx-language`}),` pada elemen root diperbarui secara otomatis.`]}),`
`,(0,t.jsx)(n.h3,{id:`menggunakan-hook`,children:`Menggunakan Hook`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { useHxLanguage } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`function`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` LanguageSwitcher`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`() {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` lang`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` useHxLanguage`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`();`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`  return`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`select`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`      value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{lang.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`current`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`()}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`      onChange`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`e`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` lang.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`switchTo`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(e.target.value)}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    >`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`option`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"en"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>English</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`option`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`option`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"zh-CN"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>中文</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`option`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    </`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`select`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  );`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`useHxLanguage()`}),` mengembalikan:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Metode`}),(0,t.jsx)(n.th,{children:`Deskripsi`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`switchTo(code)`})}),(0,t.jsx)(n.td,{children:`Beralih ke kode bahasa yang diberikan`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`current()`})}),(0,t.jsx)(n.td,{children:`Mendapatkan kode bahasa saat ini`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`get(key)`})}),(0,t.jsxs)(n.td,{children:[`Mendapatkan konten terjemahan untuk kunci (mendukung path bersarang seperti `,(0,t.jsx)(n.code,{children:`"Common.Save"`}),`)`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`initialize()`})}),(0,t.jsx)(n.td,{children:`Jalankan ulang inisialisasi (preferensi tersimpan → default terkonfigurasi)`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`on(listener)`})}),(0,t.jsx)(n.td,{children:`Daftarkan listener perubahan bahasa`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`off(listener)`})}),(0,t.jsx)(n.td,{children:`Hapus listener perubahan bahasa`})]})]})]}),`
`,(0,t.jsx)(n.h3,{id:`mendengarkan-perubahan-bahasa`,children:`Mendengarkan Perubahan Bahasa`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { HxLanguageContext } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` listener`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` (`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`languageCode`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`type`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`:`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` string`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  console.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`Language changed to ${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`languageCode`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} (${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`type`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"})`"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  // type is 'language-code-change' or 'languages-change'`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`};`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`HxLanguageContext.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(listener);`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// Remember to clean up`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`HxLanguageContext.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`off`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(listener);`})]})]})})}),`
`,(0,t.jsx)(n.hr,{}),`
`,(0,t.jsx)(n.h2,{id:`fallback-bahasa`,children:`Fallback Bahasa`}),`
`,(0,t.jsx)(n.p,{children:`Saat kunci terjemahan tidak ditemukan di paket bahasa saat ini, sistem otomatis melakukan fallback:`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[`Coba kode bahasa persis (misalnya, `,(0,t.jsx)(n.code,{children:`"zh-CN"`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[`Coba bahasa induk (misalnya, `,(0,t.jsx)(n.code,{children:`"zh"`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[`Coba bahasa default (dari `,(0,t.jsx)(n.code,{children:`configHxRoot`}),`)`]}),`
`,(0,t.jsx)(n.li,{children:`Kembalikan kunci itu sendiri sebagai nilai tampilan`}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`Ini berarti Anda hanya perlu menyediakan terjemahan untuk bahasa yang aktif Anda dukung. Kunci yang hilang akan menampilkan nama kuncinya sebagai indikator yang terlihat.`}),`
`,(0,t.jsx)(n.hr,{}),`
`,(0,t.jsx)(n.h2,{id:`data-attribute`,children:`Data Attribute`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`Atribut`}),(0,t.jsx)(n.th,{children:`Ditetapkan pada`}),(0,t.jsx)(n.th,{children:`Nilai`})]})}),(0,t.jsx)(n.tbody,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`data-hx-language`})}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`[data-hx-root]`}),`, `,(0,t.jsx)(n.code,{children:`[data-hx-portal-root]`})]}),(0,t.jsxs)(n.td,{children:[`Kode bahasa saat ini (misalnya, `,(0,t.jsx)(n.code,{children:`"zh-CN"`}),`)`]})]})})]}),`
`,(0,t.jsx)(n.p,{children:`Gunakan untuk CSS khusus bahasa:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`data-hx-language`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"zh-CN"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] [`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`data-hx-button`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] {`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  /* Chinese-specific button styles */`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};
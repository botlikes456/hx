import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`# การรองรับหลายภาษา (i18n)

คอมโพเนนต์ Hx มีระบบ i18n ในตัวที่อิงกับ \`HxLanguageContext\` แบบซิงเกิลตันและแบบแผนคำนำหน้า \`~\` รองรับการสลับภาษาระหว่างการใช้งาน คีย์การแปลแบบซ้อนกัน และการถอยกลับอัตโนมัติ

---

## การตั้งค่า

### ติดตั้งชุดภาษา

ใช้ \`StdHxLanguages\` เพื่อติดตั้งข้อมูลการแปลก่อนการเรนเดอร์ ทะเบียนเริ่มต้นว่างเปล่า: ไลบรารี **ไม่** ติดตั้งชุดภาษาใดโดยอัตโนมัติ ดังนั้นป้ายกำกับในตัวจะแสดงคีย์จนกว่าคุณจะติดตั้งชุดภาษา หากต้องการป้ายกำกับภาษาอังกฤษที่มาพร้อมชุด ให้ติดตั้ง \`HxI18NDefaults\`:

\`\`\`ts
import { StdHxLanguages, HxI18NDefaults } from '@hxbl/components';

StdHxLanguages.install('en', HxI18NDefaults);
\`\`\`

\`StdHxLanguages.create(...)\` ติดตั้งหลายชุดภาษาพร้อมกัน ตัวแก้ไขเหล่านี้คืน \`void\` — จึงไม่สามารถเชื่อมต่อกันได้:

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

### ห่อแอปด้วย Provider

\`\`\`tsx
import { HxLanguageProvider } from '@hxbl/components';

<HxLanguageProvider>
  <App />
</HxLanguageProvider>
\`\`\`

Provider จะเริ่มต้นภาษาจาก \`localStorage\` (คีย์ \`HX-LANGUAGE\`) โดยอัตโนมัติ และถอยกลับไปใช้ \`configHxRoot().languageCode\` (ค่าเริ่มต้น \`"en"\`)

---

## การกำหนดค่าส่วนกลาง

\`\`\`ts
import { configHxRoot } from '@hxbl/components';

configHxRoot({
  languageCode: 'zh-CN',  // default language, used when no saved preference
});
\`\`\`

---

## แบบแผนคำนำหน้า \`~\`

พร็อพสตริงใดก็ตามที่รับเนื้อหา i18n จะใช้คำนำหน้า \`~\` เพื่อระบุว่าเป็นคีย์การแปล:

\`\`\`tsx
<HxButton text="~Common.Save" />              // resolved to language pack's Common.Save
<HxLabel text="~App.Title" />                  // resolved to App.Title
<HxBadge text="~Status.Active" color="success" />
\`\`\`

หากต้องการแสดงอักขระ \`~\` ตามจริง ให้หลีกเลี่ยงด้วย \`\\\`:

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

## คอมโพเนนต์ที่รองรับ i18n

### พร็อพข้อความ/ป้ายกำกับ (resolve อัตโนมัติ)

พร็อพเหล่านี้จะ resolve สตริงที่มีคำนำหน้า \`~\` โดยอัตโนมัติ:

| คอมโพเนนต์ | พร็อพ | หมายเหตุ |
|-----------|------|-------|
| Button | \`text\` | เรนเดอร์ผ่าน \`HxLabel\` ดังนั้นเฉพาะคำนำหน้า \`~\` เท่านั้นที่กระตุ้นการ resolve |
| Label | \`text\` | คำนำหน้า \`~\` กระตุ้นการ resolve i18n |
| Badge | \`text\` | เหมือนกับ Label |

### i18n แบบรีแอกทีฟ (\`valueUseI18N\`)

เมื่อระบุ \`$field\` และค่าของโมเดลต้องได้รับการแปล:

\`\`\`tsx
// model.status contains an i18n key like "Status.Active"
<HxButton $model={form} $field="status" valueUseI18N />
<HxLabel $model={form} $field="status" valueUseI18N />
<HxBadge $model={form} $field="status" valueUseI18N />
\`\`\`

\`valueUseI18N\` ไม่มีผลเมื่อใช้ \`text\` โดยตรง (โดยไม่มี \`$field\`)

### ป้ายกำกับตัวเลือกของ Select

ป้ายกำกับตัวเลือกใน \`HxSelect\`, \`HxMCheckbox\`, \`HxMRadio\` ถูกเรนเดอร์เป็น \`HxLabel\` ภายใน ดังนั้นป้ายกำกับที่มีคำนำหน้า \`~\` จึงถูก resolve โดยอัตโนมัติ:

\`\`\`tsx
const options = [
  { value: 'active', label: '~Status.Active' },
  { value: 'inactive', label: '~Status.Inactive' },
];
\`\`\`

### คีย์ i18n ที่ปรับแต่งได้

คอมโพเนนต์บางตัวมีพร็อพคีย์ i18n สำหรับปรับแต่งป้ายกำกับในตัว:

**Select**:

| พร็อพ | คีย์เริ่มต้น | ค่าเริ่มต้นภาษาอังกฤษ |
|------|-------------|-----------------|
| \`placeholderKey\` | \`HxCommon.SelectPlaceholder\` | "Please select..." |
| \`filterPlaceholderKey\` | \`HxCommon.SelectFilterPlaceholder\` | "Filter..." |
| \`optionsOnLoadKey\` | \`HxCommon.SelectOptionsOnLoad\` | "Options on loading..." |
| \`noOptionsKey\` | \`HxCommon.SelectNoOptions\` | "No options" |

\`HxMSelect\` เปิดเผยพร็อพคีย์สี่ตัวเดียวกัน

**Upload**:

| พร็อพ | คีย์เริ่มต้น | ค่าเริ่มต้นภาษาอังกฤษ |
|------|-------------|-----------------|
| \`buttonUploadKey\` | \`HxCommon.ButtonUpload\` | "Upload" |
| \`galleryUploadKey\` | \`HxCommon.GalleryUpload\` | "Upload" |
| \`dndUploadKey\` | \`HxCommon.DndUpload\` | "Click or drag file to this area to upload" |
| \`dndDescKey\` | — | — |

**Pagination**:

| ป้ายกำกับ | คีย์เริ่มต้น |
|-------|--------------|
| ต่อหน้า | \`HxCommon.PerPage\` ("/ Page") |
| รายการทั้งหมด | \`HxCommon.TotalItems1\` ("Total") + \`HxCommon.TotalItems2\` ("Items") |

**ปุ่มของ Alert Dialog**:

| ปุ่ม | คีย์เริ่มต้น | ค่าเริ่มต้นภาษาอังกฤษ |
|--------|-------------|-----------------|
| OK | \`HxCommon.OkButton\` | "Ok" |
| Cancel | \`HxCommon.CancelButton\` | "Cancel" |
| Discard | \`HxCommon.DiscardButton\` | "Discard" |
| Close | \`HxCommon.CloseButton\` | "Close" |
| Dismiss (Toast) | \`HxCommon.DismissButton\` | "Dismiss" |
| Yes | \`HxCommon.YesButton\` | "Yes" |
| No | \`HxCommon.NoButton\` | "No" |

**คีย์ทั่วไป** (กำหนดใน \`HxI18NDefaults\`):

| คีย์ | ค่าเริ่มต้นภาษาอังกฤษ |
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

| คีย์ | ค่าเริ่มต้นภาษาอังกฤษ |
|-----|-----------------|
| \`HxCommon.DtpPlaceholder\` | "Pick a..." |
| \`HxCommon.DtpTodayButton\` | "Today" |
| \`HxCommon.DtpNowButton\` | "Now" |
| \`HxCommon.DtpStartOfDayButton\` | "Start" |
| \`HxCommon.DtpNoonOfDayButton\` | "Noon" |
| \`HxCommon.DtpEndOfDayButton\` | "End" |

**Table / Pagination**:

| คีย์ | ค่าเริ่มต้นภาษาอังกฤษ |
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

**ข้อความข้อผิดพลาดของ Upload**:

| ข้อผิดพลาด | คีย์เริ่มต้น | ค่าเริ่มต้นภาษาอังกฤษ |
|-------|-------------|-----------------|
| เกินขนาดสูงสุด | \`HxCommon.UploadOverMaxSize\` | "Over max file size." |
| เกินจำนวนสูงสุด | \`HxCommon.UploadOverMaxCount\` | "Over max file count, ignored." |
| ไม่ยอมรับ | \`HxCommon.UploadNotAcceptable\` | "File type not acceptable." |
| ข้อผิดพลาดการอ่าน | \`HxCommon.UploadReadFileError\` | "Failed to read file, ignored." |
| อัปโหลดล้มเหลว | \`HxCommon.UploadError\` | "Upload failed." |

### การเขียนทับคีย์ในตัว

หากต้องการปรับแต่งป้ายกำกับในตัวใดก็ตาม ให้ใส่คีย์ที่เกี่ยวข้องในชุดภาษาของคุณ:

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

หรืออีกทางหนึ่ง ให้ส่งสตริงแบบกำหนดเองโดยตรงไปที่พร็อพของคอมโพเนนต์:

\`\`\`tsx
<HxSelect placeholder="Pick one..." />                         // plain string
<HxUpload buttonUploadKey="Add Files" />                       // plain string
<HxUpload buttonUploadKey="~MyApp.UploadLabel" />              // i18n key
\`\`\`

---

## การสลับภาษา

### สลับผ่านโค้ด

\`\`\`ts
import { HxLanguageContext } from '@hxbl/components';

HxLanguageContext.switchTo('zh-CN');
\`\`\`

คอมโพเนนต์ทั้งหมดจะเรนเดอร์ใหม่ด้วยภาษาใหม่ ค่ากำหนดจะถูกบันทึกใน \`localStorage\` (คีย์ \`HX-LANGUAGE\`) แอตทริบิวต์ \`data-hx-language\` บนองค์ประกอบรากจะถูกอัปเดตโดยอัตโนมัติ

### การใช้ Hook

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

\`useHxLanguage()\` คืน:

| เมธอด | คำอธิบาย |
|--------|-------------|
| \`switchTo(code)\` | สลับไปยังรหัสภาษาที่ระบุ |
| \`current()\` | รับรหัสภาษาปัจจุบัน |
| \`get(key)\` | รับเนื้อหาที่แปลสำหรับคีย์ (รองรับเส้นทางซ้อนเช่น \`"Common.Save"\`) |
| \`initialize()\` | เริ่มต้นใหม่ (ค่ากำหนดที่บันทึก → ค่าเริ่มต้นที่กำหนด) |
| \`on(listener)\` | ลงทะเบียนตัวรับฟังการเปลี่ยนภาษา |
| \`off(listener)\` | ลบตัวรับฟังการเปลี่ยนภาษา |

### การรับฟังการเปลี่ยนภาษา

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

## การถอยกลับภาษา

เมื่อไม่พบคีย์การแปลในชุดภาษาปัจจุบัน ระบบจะถอยกลับโดยอัตโนมัติ:

1. ลองรหัสภาษาที่ตรงกัน (เช่น \`"zh-CN"\`)
2. ลองภาษาหลัก (เช่น \`"zh"\`)
3. ลองภาษาเริ่มต้น (จาก \`configHxRoot\`)
4. คืนคีย์นั้นเองเป็นค่าที่แสดง

หมายความว่าคุณต้องให้การแปลเฉพาะภาษาที่คุณรองรับอย่างจริงจังเท่านั้น คีย์ที่ขาดจะแสดงชื่อคีย์เป็นตัวบ่งชี้ที่มองเห็นได้

---

## แอตทริบิวต์ข้อมูล

| แอตทริบิวต์ | ตั้งบน | ค่า |
|-----------|--------|-------|
| \`data-hx-language\` | \`[data-hx-root]\`, \`[data-hx-portal-root]\` | รหัสภาษาปัจจุบัน (เช่น \`"zh-CN"\`) |

ใช้สิ่งนี้สำหรับ CSS เฉพาะภาษา:

\`\`\`css
[data-hx-language="zh-CN"] [data-hx-button] {
  /* Chinese-specific button styles */
}
\`\`\`
`;function i(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`การรองรับหลายภาษา-i18n`,children:`การรองรับหลายภาษา (i18n)`}),`
`,(0,t.jsxs)(n.p,{children:[`คอมโพเนนต์ Hx มีระบบ i18n ในตัวที่อิงกับ `,(0,t.jsx)(n.code,{children:`HxLanguageContext`}),` แบบซิงเกิลตันและแบบแผนคำนำหน้า `,(0,t.jsx)(n.code,{children:`~`}),` รองรับการสลับภาษาระหว่างการใช้งาน คีย์การแปลแบบซ้อนกัน และการถอยกลับอัตโนมัติ`]}),`
`,(0,t.jsx)(n.hr,{}),`
`,(0,t.jsx)(n.h2,{id:`การตั้งค่า`,children:`การตั้งค่า`}),`
`,(0,t.jsx)(n.h3,{id:`ติดตั้งชุดภาษา`,children:`ติดตั้งชุดภาษา`}),`
`,(0,t.jsxs)(n.p,{children:[`ใช้ `,(0,t.jsx)(n.code,{children:`StdHxLanguages`}),` เพื่อติดตั้งข้อมูลการแปลก่อนการเรนเดอร์ ทะเบียนเริ่มต้นว่างเปล่า: ไลบรารี `,(0,t.jsx)(n.strong,{children:`ไม่`}),` ติดตั้งชุดภาษาใดโดยอัตโนมัติ ดังนั้นป้ายกำกับในตัวจะแสดงคีย์จนกว่าคุณจะติดตั้งชุดภาษา หากต้องการป้ายกำกับภาษาอังกฤษที่มาพร้อมชุด ให้ติดตั้ง `,(0,t.jsx)(n.code,{children:`HxI18NDefaults`}),`:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { StdHxLanguages, HxI18NDefaults } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`StdHxLanguages.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`install`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'en'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, HxI18NDefaults);`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`StdHxLanguages.create(...)`}),` ติดตั้งหลายชุดภาษาพร้อมกัน ตัวแก้ไขเหล่านี้คืน `,(0,t.jsx)(n.code,{children:`void`}),` — จึงไม่สามารถเชื่อมต่อกันได้:`]}),`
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
`,(0,t.jsx)(n.h3,{id:`ห่อแอปด้วย-provider`,children:`ห่อแอปด้วย Provider`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { HxLanguageProvider } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLanguageProvider`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`App`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLanguageProvider`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`Provider จะเริ่มต้นภาษาจาก `,(0,t.jsx)(n.code,{children:`localStorage`}),` (คีย์ `,(0,t.jsx)(n.code,{children:`HX-LANGUAGE`}),`) โดยอัตโนมัติ และถอยกลับไปใช้ `,(0,t.jsx)(n.code,{children:`configHxRoot().languageCode`}),` (ค่าเริ่มต้น `,(0,t.jsx)(n.code,{children:`"en"`}),`)`]}),`
`,(0,t.jsx)(n.hr,{}),`
`,(0,t.jsx)(n.h2,{id:`การกำหนดค่าส่วนกลาง`,children:`การกำหนดค่าส่วนกลาง`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { configHxRoot } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`configHxRoot`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  languageCode: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'zh-CN'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,  `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// default language, used when no saved preference`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})}),`
`,(0,t.jsx)(n.hr,{}),`
`,(0,t.jsxs)(n.h2,{id:`แบบแผนคำนำหน้า-`,children:[`แบบแผนคำนำหน้า `,(0,t.jsx)(n.code,{children:`~`})]}),`
`,(0,t.jsxs)(n.p,{children:[`พร็อพสตริงใดก็ตามที่รับเนื้อหา i18n จะใช้คำนำหน้า `,(0,t.jsx)(n.code,{children:`~`}),` เพื่อระบุว่าเป็นคีย์การแปล:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxButton`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` text`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"~Common.Save"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />              `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// resolved to language pack's Common.Save`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLabel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` text`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"~App.Title"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />                  `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// resolved to App.Title`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxBadge`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` text`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"~Status.Active"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` color`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"success"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`หากต้องการแสดงอักขระ `,(0,t.jsx)(n.code,{children:`~`}),` ตามจริง ให้หลีกเลี่ยงด้วย `,(0,t.jsx)(n.code,{children:`\\`}),`:`]}),`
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
`,(0,t.jsx)(n.h2,{id:`คอมโพเนนต์ที่รองรับ-i18n`,children:`คอมโพเนนต์ที่รองรับ i18n`}),`
`,(0,t.jsx)(n.h3,{id:`พร็อพข้อความป้ายกำกับ-resolve-อัตโนมัติ`,children:`พร็อพข้อความ/ป้ายกำกับ (resolve อัตโนมัติ)`}),`
`,(0,t.jsxs)(n.p,{children:[`พร็อพเหล่านี้จะ resolve สตริงที่มีคำนำหน้า `,(0,t.jsx)(n.code,{children:`~`}),` โดยอัตโนมัติ:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`คอมโพเนนต์`}),(0,t.jsx)(n.th,{children:`พร็อพ`}),(0,t.jsx)(n.th,{children:`หมายเหตุ`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Button`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`text`})}),(0,t.jsxs)(n.td,{children:[`เรนเดอร์ผ่าน `,(0,t.jsx)(n.code,{children:`HxLabel`}),` ดังนั้นเฉพาะคำนำหน้า `,(0,t.jsx)(n.code,{children:`~`}),` เท่านั้นที่กระตุ้นการ resolve`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Label`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`text`})}),(0,t.jsxs)(n.td,{children:[`คำนำหน้า `,(0,t.jsx)(n.code,{children:`~`}),` กระตุ้นการ resolve i18n`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Badge`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`text`})}),(0,t.jsx)(n.td,{children:`เหมือนกับ Label`})]})]})]}),`
`,(0,t.jsxs)(n.h3,{id:`i18n-แบบรีแอกทีฟ-valueusei18n`,children:[`i18n แบบรีแอกทีฟ (`,(0,t.jsx)(n.code,{children:`valueUseI18N`}),`)`]}),`
`,(0,t.jsxs)(n.p,{children:[`เมื่อระบุ `,(0,t.jsx)(n.code,{children:`$field`}),` และค่าของโมเดลต้องได้รับการแปล:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// model.status contains an i18n key like "Status.Active"`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxButton`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{form} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"status"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` valueUseI18N`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLabel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{form} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"status"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` valueUseI18N`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxBadge`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{form} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"status"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` valueUseI18N`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`valueUseI18N`}),` ไม่มีผลเมื่อใช้ `,(0,t.jsx)(n.code,{children:`text`}),` โดยตรง (โดยไม่มี `,(0,t.jsx)(n.code,{children:`$field`}),`)`]}),`
`,(0,t.jsx)(n.h3,{id:`ป้ายกำกับตัวเลือกของ-select`,children:`ป้ายกำกับตัวเลือกของ Select`}),`
`,(0,t.jsxs)(n.p,{children:[`ป้ายกำกับตัวเลือกใน `,(0,t.jsx)(n.code,{children:`HxSelect`}),`, `,(0,t.jsx)(n.code,{children:`HxMCheckbox`}),`, `,(0,t.jsx)(n.code,{children:`HxMRadio`}),` ถูกเรนเดอร์เป็น `,(0,t.jsx)(n.code,{children:`HxLabel`}),` ภายใน ดังนั้นป้ายกำกับที่มีคำนำหน้า `,(0,t.jsx)(n.code,{children:`~`}),` จึงถูก resolve โดยอัตโนมัติ:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` options`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { value: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'active'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'~Status.Active'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  { value: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'inactive'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'~Status.Inactive'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` },`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`];`})})]})})}),`
`,(0,t.jsx)(n.h3,{id:`คีย์-i18n-ที่ปรับแต่งได้`,children:`คีย์ i18n ที่ปรับแต่งได้`}),`
`,(0,t.jsx)(n.p,{children:`คอมโพเนนต์บางตัวมีพร็อพคีย์ i18n สำหรับปรับแต่งป้ายกำกับในตัว:`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`Select`}),`:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`พร็อพ`}),(0,t.jsx)(n.th,{children:`คีย์เริ่มต้น`}),(0,t.jsx)(n.th,{children:`ค่าเริ่มต้นภาษาอังกฤษ`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`placeholderKey`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.SelectPlaceholder`})}),(0,t.jsx)(n.td,{children:`"Please select..."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`filterPlaceholderKey`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.SelectFilterPlaceholder`})}),(0,t.jsx)(n.td,{children:`"Filter..."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`optionsOnLoadKey`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.SelectOptionsOnLoad`})}),(0,t.jsx)(n.td,{children:`"Options on loading..."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`noOptionsKey`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.SelectNoOptions`})}),(0,t.jsx)(n.td,{children:`"No options"`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`HxMSelect`}),` เปิดเผยพร็อพคีย์สี่ตัวเดียวกัน`]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`Upload`}),`:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`พร็อพ`}),(0,t.jsx)(n.th,{children:`คีย์เริ่มต้น`}),(0,t.jsx)(n.th,{children:`ค่าเริ่มต้นภาษาอังกฤษ`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`buttonUploadKey`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.ButtonUpload`})}),(0,t.jsx)(n.td,{children:`"Upload"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`galleryUploadKey`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.GalleryUpload`})}),(0,t.jsx)(n.td,{children:`"Upload"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`dndUploadKey`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DndUpload`})}),(0,t.jsx)(n.td,{children:`"Click or drag file to this area to upload"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`dndDescKey`})}),(0,t.jsx)(n.td,{children:`—`}),(0,t.jsx)(n.td,{children:`—`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`Pagination`}),`:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`ป้ายกำกับ`}),(0,t.jsx)(n.th,{children:`คีย์เริ่มต้น`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`ต่อหน้า`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxCommon.PerPage`}),` ("/ Page")`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`รายการทั้งหมด`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxCommon.TotalItems1`}),` ("Total") + `,(0,t.jsx)(n.code,{children:`HxCommon.TotalItems2`}),` ("Items")`]})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`ปุ่มของ Alert Dialog`}),`:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`ปุ่ม`}),(0,t.jsx)(n.th,{children:`คีย์เริ่มต้น`}),(0,t.jsx)(n.th,{children:`ค่าเริ่มต้นภาษาอังกฤษ`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`OK`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.OkButton`})}),(0,t.jsx)(n.td,{children:`"Ok"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Cancel`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.CancelButton`})}),(0,t.jsx)(n.td,{children:`"Cancel"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Discard`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DiscardButton`})}),(0,t.jsx)(n.td,{children:`"Discard"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Close`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.CloseButton`})}),(0,t.jsx)(n.td,{children:`"Close"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Dismiss (Toast)`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DismissButton`})}),(0,t.jsx)(n.td,{children:`"Dismiss"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Yes`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.YesButton`})}),(0,t.jsx)(n.td,{children:`"Yes"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`No`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.NoButton`})}),(0,t.jsx)(n.td,{children:`"No"`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`คีย์ทั่วไป`}),` (กำหนดใน `,(0,t.jsx)(n.code,{children:`HxI18NDefaults`}),`):`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`คีย์`}),(0,t.jsx)(n.th,{children:`ค่าเริ่มต้นภาษาอังกฤษ`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.OkButton`})}),(0,t.jsx)(n.td,{children:`"Ok"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.SaveButton`})}),(0,t.jsx)(n.td,{children:`"Save"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.SubmitButton`})}),(0,t.jsx)(n.td,{children:`"Submit"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.ApplyButton`})}),(0,t.jsx)(n.td,{children:`"Apply"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.CancelButton`})}),(0,t.jsx)(n.td,{children:`"Cancel"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DiscardButton`})}),(0,t.jsx)(n.td,{children:`"Discard"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.CloseButton`})}),(0,t.jsx)(n.td,{children:`"Close"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DismissButton`})}),(0,t.jsx)(n.td,{children:`"Dismiss"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxCommon.YesButton`}),` / `,(0,t.jsx)(n.code,{children:`NoButton`})]}),(0,t.jsx)(n.td,{children:`"Yes" / "No"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.ClearButton`})}),(0,t.jsx)(n.td,{children:`"Clear"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxCommon.SortAsc`}),` / `,(0,t.jsx)(n.code,{children:`SortDesc`})]}),(0,t.jsx)(n.td,{children:`"Asc" / "Desc"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.InputPlaceholder`})}),(0,t.jsx)(n.td,{children:`"Input here..."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.SelectOptionNotFound`})}),(0,t.jsx)(n.td,{children:`"Option not found"`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`DateTimePicker`}),`:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`คีย์`}),(0,t.jsx)(n.th,{children:`ค่าเริ่มต้นภาษาอังกฤษ`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DtpPlaceholder`})}),(0,t.jsx)(n.td,{children:`"Pick a..."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DtpTodayButton`})}),(0,t.jsx)(n.td,{children:`"Today"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DtpNowButton`})}),(0,t.jsx)(n.td,{children:`"Now"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DtpStartOfDayButton`})}),(0,t.jsx)(n.td,{children:`"Start"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DtpNoonOfDayButton`})}),(0,t.jsx)(n.td,{children:`"Noon"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.DtpEndOfDayButton`})}),(0,t.jsx)(n.td,{children:`"End"`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`Table / Pagination`}),`:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`คีย์`}),(0,t.jsx)(n.th,{children:`ค่าเริ่มต้นภาษาอังกฤษ`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableNoData`})}),(0,t.jsx)(n.td,{children:`"No Data."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableFuzzyPlaceholder`})}),(0,t.jsx)(n.td,{children:`""a b,c" means "a or (b and c)", enter to search."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableNoSortColumn`})}),(0,t.jsx)(n.td,{children:`"No sorted column"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableAddToSort`})}),(0,t.jsx)(n.td,{children:`"Pick to sort"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableNoMoreSortColumn`})}),(0,t.jsx)(n.td,{children:`"No more column"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxCommon.TableFilterMatch`}),` / `,(0,t.jsx)(n.code,{children:`TableFilterNotMatch`})]}),(0,t.jsx)(n.td,{children:`"matches" / "not matches"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxCommon.TableFilterBetween`}),` / `,(0,t.jsx)(n.code,{children:`TableFilterNotBetween`})]}),(0,t.jsx)(n.td,{children:`"between" / "not between"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableNoFilterColumn`})}),(0,t.jsx)(n.td,{children:`"No filtered column"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableFilterMatchPlaceholder`})}),(0,t.jsx)(n.td,{children:`""a b,c" means "a or (b and c)""`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableAddToFilter`})}),(0,t.jsx)(n.td,{children:`"Pick to filter"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableNoMoreFilterColumn`})}),(0,t.jsx)(n.td,{children:`"No more column"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TableClearCriteria`})}),(0,t.jsx)(n.td,{children:`"Clear All"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.OfTotalPages`})}),(0,t.jsx)(n.td,{children:`"/"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.TotalComma`})}),(0,t.jsx)(n.td,{children:`","`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.PerPage`})}),(0,t.jsx)(n.td,{children:`"/ Page"`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxCommon.TotalItems1`}),` / `,(0,t.jsx)(n.code,{children:`TotalItems2`})]}),(0,t.jsx)(n.td,{children:`"Total" / "Items"`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`ข้อความข้อผิดพลาดของ Upload`}),`:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`ข้อผิดพลาด`}),(0,t.jsx)(n.th,{children:`คีย์เริ่มต้น`}),(0,t.jsx)(n.th,{children:`ค่าเริ่มต้นภาษาอังกฤษ`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`เกินขนาดสูงสุด`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.UploadOverMaxSize`})}),(0,t.jsx)(n.td,{children:`"Over max file size."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`เกินจำนวนสูงสุด`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.UploadOverMaxCount`})}),(0,t.jsx)(n.td,{children:`"Over max file count, ignored."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`ไม่ยอมรับ`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.UploadNotAcceptable`})}),(0,t.jsx)(n.td,{children:`"File type not acceptable."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`ข้อผิดพลาดการอ่าน`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.UploadReadFileError`})}),(0,t.jsx)(n.td,{children:`"Failed to read file, ignored."`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`อัปโหลดล้มเหลว`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`HxCommon.UploadError`})}),(0,t.jsx)(n.td,{children:`"Upload failed."`})]})]})]}),`
`,(0,t.jsx)(n.h3,{id:`การเขียนทับคีย์ในตัว`,children:`การเขียนทับคีย์ในตัว`}),`
`,(0,t.jsx)(n.p,{children:`หากต้องการปรับแต่งป้ายกำกับในตัวใดก็ตาม ให้ใส่คีย์ที่เกี่ยวข้องในชุดภาษาของคุณ:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`StdHxLanguages.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`install`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'en'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, {`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  HxCommon: {`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    OkButton: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Confirm'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    CancelButton: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Go Back'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    SelectPlaceholder: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Choose an option...'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    ButtonUpload: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Add File'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  },`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})})]})})}),`
`,(0,t.jsx)(n.p,{children:`หรืออีกทางหนึ่ง ให้ส่งสตริงแบบกำหนดเองโดยตรงไปที่พร็อพของคอมโพเนนต์:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxSelect`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` placeholder`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Pick one..."`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />                         `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// plain string`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxUpload`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` buttonUploadKey`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Add Files"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />                       `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// plain string`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxUpload`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` buttonUploadKey`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"~MyApp.UploadLabel"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />              `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// i18n key`})]})]})})}),`
`,(0,t.jsx)(n.hr,{}),`
`,(0,t.jsx)(n.h2,{id:`การสลับภาษา`,children:`การสลับภาษา`}),`
`,(0,t.jsx)(n.h3,{id:`สลับผ่านโค้ด`,children:`สลับผ่านโค้ด`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` { HxLanguageContext } `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/components'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`HxLanguageContext.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`switchTo`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'zh-CN'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`คอมโพเนนต์ทั้งหมดจะเรนเดอร์ใหม่ด้วยภาษาใหม่ ค่ากำหนดจะถูกบันทึกใน `,(0,t.jsx)(n.code,{children:`localStorage`}),` (คีย์ `,(0,t.jsx)(n.code,{children:`HX-LANGUAGE`}),`) แอตทริบิวต์ `,(0,t.jsx)(n.code,{children:`data-hx-language`}),` บนองค์ประกอบรากจะถูกอัปเดตโดยอัตโนมัติ`]}),`
`,(0,t.jsx)(n.h3,{id:`การใช้-hook`,children:`การใช้ Hook`}),`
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
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`useHxLanguage()`}),` คืน:`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`เมธอด`}),(0,t.jsx)(n.th,{children:`คำอธิบาย`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`switchTo(code)`})}),(0,t.jsx)(n.td,{children:`สลับไปยังรหัสภาษาที่ระบุ`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`current()`})}),(0,t.jsx)(n.td,{children:`รับรหัสภาษาปัจจุบัน`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`get(key)`})}),(0,t.jsxs)(n.td,{children:[`รับเนื้อหาที่แปลสำหรับคีย์ (รองรับเส้นทางซ้อนเช่น `,(0,t.jsx)(n.code,{children:`"Common.Save"`}),`)`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`initialize()`})}),(0,t.jsx)(n.td,{children:`เริ่มต้นใหม่ (ค่ากำหนดที่บันทึก → ค่าเริ่มต้นที่กำหนด)`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`on(listener)`})}),(0,t.jsx)(n.td,{children:`ลงทะเบียนตัวรับฟังการเปลี่ยนภาษา`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`off(listener)`})}),(0,t.jsx)(n.td,{children:`ลบตัวรับฟังการเปลี่ยนภาษา`})]})]})]}),`
`,(0,t.jsx)(n.h3,{id:`การรับฟังการเปลี่ยนภาษา`,children:`การรับฟังการเปลี่ยนภาษา`}),`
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
`,(0,t.jsx)(n.h2,{id:`การถอยกลับภาษา`,children:`การถอยกลับภาษา`}),`
`,(0,t.jsx)(n.p,{children:`เมื่อไม่พบคีย์การแปลในชุดภาษาปัจจุบัน ระบบจะถอยกลับโดยอัตโนมัติ:`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[`ลองรหัสภาษาที่ตรงกัน (เช่น `,(0,t.jsx)(n.code,{children:`"zh-CN"`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[`ลองภาษาหลัก (เช่น `,(0,t.jsx)(n.code,{children:`"zh"`}),`)`]}),`
`,(0,t.jsxs)(n.li,{children:[`ลองภาษาเริ่มต้น (จาก `,(0,t.jsx)(n.code,{children:`configHxRoot`}),`)`]}),`
`,(0,t.jsx)(n.li,{children:`คืนคีย์นั้นเองเป็นค่าที่แสดง`}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`หมายความว่าคุณต้องให้การแปลเฉพาะภาษาที่คุณรองรับอย่างจริงจังเท่านั้น คีย์ที่ขาดจะแสดงชื่อคีย์เป็นตัวบ่งชี้ที่มองเห็นได้`}),`
`,(0,t.jsx)(n.hr,{}),`
`,(0,t.jsx)(n.h2,{id:`แอตทริบิวต์ข้อมูล`,children:`แอตทริบิวต์ข้อมูล`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`แอตทริบิวต์`}),(0,t.jsx)(n.th,{children:`ตั้งบน`}),(0,t.jsx)(n.th,{children:`ค่า`})]})}),(0,t.jsx)(n.tbody,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`data-hx-language`})}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`[data-hx-root]`}),`, `,(0,t.jsx)(n.code,{children:`[data-hx-portal-root]`})]}),(0,t.jsxs)(n.td,{children:[`รหัสภาษาปัจจุบัน (เช่น `,(0,t.jsx)(n.code,{children:`"zh-CN"`}),`)`]})]})})]}),`
`,(0,t.jsx)(n.p,{children:`ใช้สิ่งนี้สำหรับ CSS เฉพาะภาษา:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`[`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`data-hx-language`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"zh-CN"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] [`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`data-hx-button`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] {`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`  /* Chinese-specific button styles */`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};
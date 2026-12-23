# แนวคิดร่วม

รูปแบบที่ใช้ร่วมกันซึ่งใช้กับคอมโพเนนต์ Hx ทั้งหมด: การกำหนดค่าส่วนกลาง คอนเท็กซ์ ข้อตกลงด้านสไตล์ การส่งต่อเหตุการณ์เนทีฟ และชนิดตัวเลือกที่ใช้ร่วมกัน

---

## การกำหนดค่าส่วนกลาง

แต่ละกลุ่มคอมโพเนนต์มีฟังก์ชัน `configHx*()` ค่าเริ่มต้นจะถูกอ่านตอนเรนเดอร์ (ไม่ถูกจับไว้ใน closure) ดังนั้นการกำหนดค่าจึงมีผลทั่วทั้งแอปทันที

```ts
import {
  configHxRoot,
  configHxCallout,
  configHxButton,
  configHxInput,
  configHxFormatInput,
  configHxSelect,
  configHxTextarea,
  configHxCheckbox,
  configHxMCheckbox,
  configHxMRadio,
  configHxMSelect,
  configHxRadio,
  configHxOptionsLabel,
  configHxBadge,
  configHxBox,
  configHxFlex,
  configHxGrid,
  configHxLabel,
  configHxSeparator,
  configHxPanel,
  configHxPagination,
  configHxTabs,
  configHxTable,
  configHxDateTimePicker,
  configHxUpload,
  configHxOverlay,
  configHxWithCheck,
  configHxWithCheckContext,
  configHxActions,
  configHxButtonBar,
  configHxTooltip,
  configHxWithPopup,
} from '@hxbl/components';
```

สำหรับจุดเข้าเดียว `HxSettings.setup(settings)` รับอ็อบเจกต์ที่คีย์ตามชื่อกลุ่ม (`root`, `overlay`, `tooltip`, `withCheck`, `withCheckContext`, `withPopup`, …) และเรียกฟังก์ชัน `configHx*` ที่ตรงกัน

### รูปแบบโมเดล

`configHxRoot()` ยังตั้งรูปแบบการจัดรูปแบบส่วนกลางสำหรับการแสดงค่าของโมเดล:

```ts
configHxRoot({
  datetimeValueFormat: 'y/m/dTh:n:s',  // default: year-month-day Thour:min:sec
  dateValueFormat: 'y/m/d',            // default: year-month-day
  timeValueFormat: 'h:n:s',            // default: hour:min:sec
});
```

---

## คอนเท็กซ์และธีม

| การส่งออก | วัตถุประสงค์ |
|--------|---------|
| `HxRoot` / `useHxContext` | รูทของแอป; ให้การรองรับการแทรก `$model`, ธีม, ภาษา, overlay, tooltip, ลำดับชั้น, registry การตรวจสอบ `checks` และแฟล็ก reset ส่วนกลาง; เรนเดอร์ `data-hx-root` พร้อม `data-hx-root-handle` ที่ไม่ซ้ำกัน |
| `HxThemeProvider` / `useHxTheme` | ควบคุมธีม: `initialize`, `switchTo`, `light`, `dark`, `system`, `clear`, `current`, `currentForDOM` การสลับจะเขียน `data-hx-theme` บนโหนดรูท/พอร์ทัลและไม่เรนเดอร์ลูกใหม่ |
| `HxLanguageProvider` / `useHxLanguage` | ควบคุมภาษา (ดู [I18n](/components/i18n)) |
| `HxOverlayProvider` / `useHxOverlay` | `show(id, $model, callback)` สำหรับเทมเพลต overlay (ดู [Overlay](/components/overlay)) |
| `HxOverlayTemplateProvider` / `useHxOverlayTemplate` | การลงทะเบียนอินสแตนซ์ต่อเทมเพลตและการแจ้งเสร็จสิ้นการซ่อน |
| `HxOverlayInstanceProvider` / `useHxOverlayInstance` | `getHandle()` และ `hide` ต่ออินสแตนซ์; เข้าถึงได้จากทุกคอนเท็กซ์ผ่าน `findClosestHxOverlayInstance(useHxContext())` |
| `HxHierarchyProvider` | ห่อคอนเท็กซ์คอมโพเนนต์เข้ากับสายของบรรพบุรุษ (สะท้อน React tree); พร้อม `useHxHierarchy` / `useHxHierarchyBound` และตัวค้นหา DOM (ดู [Hooks](/components/hooks#usehxhierarchy)) |
| `HxTooltipProvider` / `useHxTooltip` | พอร์ทัลและวงจรชีวิตของ tooltip (ดู [Tooltip](/components/tooltip)) |

`HxRoot` ซ้อน providers ของธีม ภาษา overlay และ tooltip ไว้อยู่แล้ว; เรนเดอร์ provider แต่ละตัวแยกเฉพาะเมื่อสร้างภายนอก HxRoot

## Tooltip (อุปกรณ์เสริม)

Tooltips เป็นอุปกรณ์เสริม ไม่ใช่คอมโพเนนต์แบบเดี่ยว คอมโพเนนต์ใดก็ตามที่รับพร็อพทั่วไปสามารถแนบ tooltip ผ่านพร็อพ `tooltip` ร่วมได้; `usePropsToDomExpose` เชื่อม `onMouseEnter` / `onMouseLeave` (เฉพาะ hover ไม่ใช่ focus) สำหรับการควบคุมเต็มรูปแบบ คอมโพเนนต์ใช้คอนเท็กซ์ tooltip (`useHxTooltip`)

```tsx
<HxButton text="Hover" tooltip="A short hint" />
<HxButton text="Hover" tooltip={{ content: 'Below', position: 'bottom' }} />
```

ดู [Tooltip](/components/tooltip) สำหรับ 12 ตำแหน่ง, API ของคอนเท็กซ์ และค่าเริ่มต้นของ `configHxTooltip`

---

## ข้อตกลงด้านสไตล์

คอมโพเนนต์ใช้แอตทริบิวต์ `data-*` สำหรับสไตล์ — ไม่มี CSS-in-JS โทเคนการออกแบบทั้งหมดอยู่ใน `src/styles/variables/` แยกตามหมวดหมู่และรวมผ่าน `variables/index.css` สไตล์ของคอมโพเนนต์จัดเป็นกฎร่วมใน `src/styles/common/` บวกโมดูลต่อคอมโพเนนต์ใน `src/styles/components/<name>/`; แต่ละโมดูลตั้งตัวแปร slot ของสไตล์ (`--hx-*-this` / `--hx-*-this-default`) ที่กฎร่วมใช้ ดังนั้นพาเรนต์หรือผู้ใช้สามารถแทนที่แง่มุมเดียวของคอมโพเนนต์ได้โดยตั้งค่า slot เดียวแทนการจัดสไตล์ภายในใหม่

```html
<button data-hx-button data-hx-color="primary" data-hx-variant="solid">...</button>
```

ค่าต่าง ๆ เช่น `HxColor`, `HxSize`, `HxDirection` และอื่น ๆ เป็น string literal union ที่แมปตรงกับ CSS custom properties

### เลเยอร์ cascade

สไตล์ชีตทุกไฟล์ถูกนำเข้าเลเยอร์ cascade `hx`: `src/styles/index.css` นำเข้าแต่ละไฟล์ด้วย `layer(hx)` และ `hx-components.css` ที่สร้างขึ้นจะมาเป็นบล็อก `@layer hx { ... }` เดียว สไตล์แอปพลิเคชันที่ไม่อยู่ในเลเยอร์จึงชนะสไตล์ hx เสมอ ไม่ว่าความจำเพาะของตัวเลือกจะเป็นเท่าใด — การแทนที่กฎของคอมโพเนนต์ไม่จำเป็นต้องใช้ `!important` หรือตัวเลือกที่แรงกว่า

```css
/* Unlayered rule, wins over any hx rule of the same property */
.my-button {
  text-transform: none;
}
```

โทเคนดีไซน์เป็นไปตามกฎเดียวกัน: การประกาศโทเคนใน CSS ที่ไม่อยู่ในเลเยอร์จะแทนที่ค่าเริ่มต้นของ hx โทเคนฟอนต์ของคอมโพเนนต์ (`--hx-button-font-family`, `--hx-input-font-family`, ...) มีค่าเริ่มต้นเป็น `--hx-font-family` และการประกาศ `font-family` แต่ละครั้งใช้โทเคนนั้นเป็นชุดฟอนต์ทั้งหมด ดังนั้นควรใส่ตระกูลฟอนต์ทั่วไป (เช่น `system-ui`) ในค่าโทเคนเมื่อจะแทนที่

### การรีเซ็ตส่วนกลาง

ไลบรารีรีเซ็ตเฉพาะสิ่งที่มันเป็นเจ้าของ `box-sizing: border-box` และ `div { position: relative }` ถูกจำกัดขอบเขตอยู่ภายใน subtree `[data-hx-root]` และ `[data-hx-portal-root]` หน้าโฮสต์จึงคงโมเดลกล่องของตัวเองไว้

การรีเซ็ต `html` และ `body` ควบคุมด้วยแอตทริบิวต์ `data-hx-reset-styles`:

| อิลิเมนต์ | แอตทริบิวต์ | สลับโดย |
|---------|-----------|------------|
| `<html>` | `data-hx-reset-styles` | `HxRoot` พร็อพ `resetHtmlStyles` |
| `<body>` | `data-hx-reset-styles` | `HxRoot` พร็อพ `resetBodyStyles` |

ทั้งสองมีค่าเริ่มต้นเป็น `true` ปิดได้ต่อ provider หรือทั่วทั้งแอป:

```tsx
<HxRoot resetHtmlStyles={false} resetBodyStyles={false}>
  <App />
</HxRoot>
```

```ts
configHxRoot({ resetHtmlStyles: false, resetBodyStyles: false });
```

---

## การส่งต่อเหตุการณ์ DOM เนทีฟ

คอมโพเนนต์ทั้งหมดส่งต่อเหตุการณ์ DOM เนทีฟไปยังอิลิเมนต์ HTML ใต้ชั้น เหตุการณ์ที่ไม่ได้ใช้ภายในจะถูกส่งต่อไป ประเภทเหตุการณ์ที่รองรับต่อชนิดอิลิเมนต์:

| อิลิเมนต์ | เหตุการณ์ |
|---------|--------|
| `<button>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up/Press`, `onFocus`, `onBlur`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<input>` | ทั้งหมดข้างต้น + `onChange`, `onInput`, `onBeforeInput`, `onCompositionStart/End/Update` |
| `<textarea>` | เหมือน `<input>` |
| `<div>`, `<span>` | `onClick`, `onMouseDown/Up/Enter/Leave/Move/Over/Out`, `onKeyDown/Up`, `onFocus`, `onBlur`, `onScroll`, `onTouchStart/End/Move`, `onPointerDown/Up/Enter/Leave` |
| `<svg>` | เหตุการณ์ pointer/focus ของ SVG มาตรฐานทั้งหมด |

---

## อัมพาตชั่วคราว

ชื่อแอตทริบิวต์ที่ตั้งใจให้ดูแปลก ซึ่งล็อกคอนโทรลไว้ชั่วคราวระหว่างการทำงานสั้น ๆ:

```tsx
el.setAttribute('data-hx-temporary-paralysis', '');
```

ขณะนี้มีเพียง `HxSelect` ที่ให้ความสำคัญกับมัน ในขณะที่แอตทริบิวต์ยังอยู่ อินพุต select จะเพิกเฉยต่อการเปิดใช้งานด้วยตัวชี้ แป้นพิมพ์ และปุ่มล้าง ดังนั้นดร็อปดาวน์จะเปิดไม่ได้ มันไม่ใช่สถานะ `disabled` ทางภาพ — คอนโทรลยังคงรูปลักษณ์และการโฟกัสไว้ — และมันปกป้องเฉพาะจุดเข้าเท่านั้น: ป็อปอัปที่เปิดอยู่แล้วอยู่นอกเหนือการควบคุมของมัน

`HxPagination` ตั้งแอตทริบิวต์นี้บน select ทั้งสองของซึ่งมี ระหว่างคำขอหน้าหรือขนาดหน้า; ดังนั้น select จึงไม่สามารถเริ่มคำขอที่สองได้ ใช้เฉพาะเมื่อต้องล็อกคอนโทรลโดยไม่เปลี่ยนสถานะ `$disabled` ของมัน; การปิดใช้งานตามปกติยังคงใช้ `$disabled`

---

## ตัวเลือกของ select

ระบบตัวเลือก (`HxSelectOptions`) ใช้ร่วมกันโดย `HxSelect`, `HxMSelect`, `HxMCheckbox` และ `HxMRadio`

### HxSelectOption

```ts
interface HxSelectOption<V = any, T extends object = object> {
  value: V;
  label: ReactNode;
  selectedLabel?: ReactNode;          // label shown after selection
  $visible?: VisiblePropValue<T>;     // boolean, function, or monitor — same forms as $visible; invisible options don't render
  $disabled?: DisabledPropValue<T>;   // boolean, function, or monitor — same forms as $disabled
}
```

ไม่มีฟิลด์ `disabled` และไม่มี index signature แบบเปิด

### HxSelectOptions (ชนิด union)

```ts
type HxSelectOptions<T extends object, V = any> =
  | Array<HxSelectOption<V>>
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Array<HxSelectOption<V>>)
  | ((model: HxObject<T> | null | undefined, context: HxContext) => Promise<Array<HxSelectOption<V>>>);
```

รูปแบบฟังก์ชันรับโมเดลและคอนเท็กซ์, **ไม่ใช่** สตริงค้นหา เมื่อโหลดตัวเลือกแล้ว การกรองจะทำฝั่งไคลเอนต์บนเลเบิล; การเปลี่ยนตัวกรองจะไม่ดึงข้อมูลใหม่

```tsx
const opts = [
  { value: 'us', label: 'United States' },
  { value: 'cn', label: 'China' },
];

<HxSelect options={opts} />
<HxMCheckbox options={async (model, context) => fetchOptions(model, context)} />
<HxMRadio options={opts} />
```

พร็อพที่เกี่ยวข้องซึ่งใช้ร่วมกันโดยผู้บริโภคเหล่านี้: `optionsDependsOn` (รีเฟรชเมื่อพาธที่กำหนดเปลี่ยน) และ `onOptionsChange` (`'none' | 'clear' | (options) => HxSelectOption | undefined`, ค่าเริ่มต้น `'clear'`)

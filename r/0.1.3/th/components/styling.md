# ระบบสไตล์

สไตล์ของ hx เป็น CSS custom properties ธรรมดา จัดเป็นโทเคน slot ต่ออิลิเมนต์ และสถานะที่ขับด้วย data-attribute ไม่มี CSS-in-JS ไม่มีการสร้างสไตล์ตอนรันไทม์ และไม่มี API ชื่อคลาส: พื้นผิวสไตล์สาธารณะของคอมโพเนนต์คือ **data attributes** บวกกับ **custom properties ที่พวกมันอ่าน**

หน้านี้อธิบายกลไก สำหรับค่าสีและไฟล์ธีมดู [Theming](/components/theming)

---

## Cascade และขอบเขต

สไตล์ชีตทุกไฟล์ในไลบรารีถูกนำเข้าภายใน cascade layer:

```css
@layer hx;
```

ภายในเลเยอร์ `src/styles/` แบ่งเป็นสี่ส่วน:

| ส่วน | บทบาท |
|------|------|
| `variables/` | โทเคนดีไซน์ที่ประกาศบน `div[data-hx-root], div[data-hx-portal-root]` |
| `common/` | กฎ slot ต่ออิลิเมนต์ที่ใช้ร่วมกันทุกคอมโพเนนต์ (สี พื้นหลัง เส้นขอบ padding margin ช่องว่าง ความกว้าง ความสูง การเปลี่ยนผ่าน การแสดงผล) |
| `components/<name>/` | โมดูลต่อคอมโพเนนต์ (`base`, `hover`, `active`, `focus`, `disabled`, `readonly`, ...) |
| `reset/` | การรีเซ็ตที่จำกัดขอบเขตสำหรับสองรูท บวกการรีเซ็ตหน้าที่เลือกใช้ได้ผ่าน `data-hx-reset-styles` |

เพราะไลบรารีอยู่ใน `@layer hx` กฎแอปพลิเคชันที่ **ไม่อยู่ในเลเยอร์** ใดก็ตามจะชนะกฎ hx ใดก็ตามโดยไม่ต้องเล่นกลความจำเพาะหรือ `!important` หากแอปของคุณใช้เลเยอร์ด้วย ให้ประกาศหลังจาก `hx` เพื่อผลลัพธ์เดียวกัน

ไม่มีอะไรนอก `div[data-hx-root]` และ `div[data-hx-portal-root]` ที่ถูกจัดสไตล์โดยไลบรารี และพอร์ทัลได้ธีมเดียวกับรูท

---

## โทเคน

การตัดสินใจด้านการออกแบบทั้งหมดเป็นโทเคน เป็น custom properties ธรรมดาที่ประกาศบนสองรูท จึงสืบทอดทุกที่และสามารถอ่านหรือแทนที่จากบรรพบุรุษใดก็ได้

| กลุ่ม | ตัวอย่าง |
|-------|----------|
| สีธีม ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-primary`, `--hx-color-hover-danger`, `--hx-color-contrast-warn`, `--hx-border-color-focus-info` |
| พื้นผิว | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade` |
| ข้อความ | `--hx-text-color`, `-strong`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| เส้นขอบและรัศมี | `--hx-border-color`, `-light`, `-fix`, `--hx-border-radius-*`, `--hx-border-width-*` |
| ระยะห่าง | `--hx-padding-x-*`, `--hx-padding-y-*`, `--hx-margin-*`, `--hx-gap-*` |
| ขนาด | `--hx-size-*`, `--hx-width-*`, `--hx-height-*` |
| ตัวอักษร | `--hx-font-*`, `--hx-line-height-*`, `--hx-text-height-*` |
| การเคลื่อนไหว | `--hx-transition-*`, `--hx-animation-*` |
| overlay | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast`, `--hx-color-box-shadow` |

โทเคนที่ได้มาจะตามค่าอินพุตของมันอัตโนมัติ: `--hx-border-color-hover` ถูกกำหนดเป็น `var(--hx-border-color-hover-primary)` และสีเส้นขอบ disabled/readonly ผสมจาก `--hx-border-color` และ `--hx-text-color-disabled` ตอนรันไทม์

---

## Slots: `--hx-*-this` and `--hx-*-this-default`

อิลิเมนต์แต่ละตัวที่เข้าร่วม slot สไตล์ได้ slot มาจากสามระดับ ตรวจตามลำดับนี้:

```css
color: var(--hx-color-this, var(--hx-color-this-default, revert));
```

1. `--hx-color-this` — **การแทนที่ของผู้บริโภค** ตั้งบนอิลิเมนต์ (ในบรรทัดหรือผ่านคลาส) เพื่อแทนที่อิลิเมนต์เดียวโดยไม่แตะ CSS ของคอมโพเนนต์
2. `--hx-color-this-default` — **ค่าเริ่มต้นของคอมโพเนนต์** ตั้งโดยกฎของคอมโพเนนต์เอง; นี่คือสิ่งที่ทำให้ปุ่ม `primary` เป็นสีน้ำเงิน
3. ค่า fallback — `revert` สำหรับสี (สืบทอด), `transparent` สำหรับพื้นหลัง, `0` สำหรับระยะห่าง และอื่น ๆ

รูปแบบเดียวกันมีอยู่สำหรับพื้นหลัง (`--hx-bg-color-this`), สีเส้นขอบ (`--hx-border-color-this`), padding, margin, gap, width, height, รัศมีมุม, ความกว้างเส้นขอบ, transition และ display อิลิเมนต์ภายในคล้ายไอคอนใช้ slot ขนาด

ผลลัพธ์สองข้อที่ควรจำ:

- ตัวแปรของคอมโพเนนต์เป็นเพียงกฎที่กำหนด `-this-default`; การแทนที่ `-this` บนอิลิเมนต์ชนะไม่ว่าตัวแปรจะเป็นใด
- สถานะ disabled ใช้คู่ของตัวเอง `--hx-color-disabled-this` / `-default` ดังนั้นการปิดใช้งานอิลิเมนต์ไม่เคยทำให้สีตอนเปิดใช้งานหายไป

---

## สถานะมาจาก data attributes

พร็อพถูกคอมไพล์เป็นแอตทริบิวต์ `data-hx-*` โดย `HxDataPropToAttrValueComputer` ต่อคอมโพเนนต์ CSS ไม่เคยอ่านชื่อคลาส; มันใช้แอตทริบิวต์เป็นกุญแจ:

| แอตทริบิวต์ | เขียนโดย | ใช้เป็น |
|-----------|------------|-------------|
| `data-hx-color`, `data-hx-variant` | พร็อพ `color` / `variant` | แมป `--hx-color-polychrome-this` ไปยังโทเคนบทบาทที่ตรงกัน |
| `data-hx-padding-x`, `-padding-y`, `-padding-t`, `-padding-b`, `-margin-*`, `-gap-*` | พร็อพระยะห่าง | กำหนดค่า slot สำหรับอิลิเมนต์นั้น |
| `data-hx-disabled`, `data-hx-readonly` | `$disabled` / `$readonly` | สลับเป็นค่า slot disabled/readonly |
| `data-hx-visible` | `$visible` | ซ่อนโดยไม่ถอดออกจากต้นไม้ |
| `data-hx-focus` | การจัดการโฟกัส | กฎวงแหวนโฟกัส |
| `data-hx-theme` | คอนเท็กซ์ธีม | เลือกบล็อกโทเคนของไฟล์ธีม |

สัญญาแอตทริบิวต์เป็นทางเดียว: ไลบรารีตั้งค่า และ CSS ของแอปพลิเคชันอาจจับคู่ได้ อย่าเปลี่ยนชื่อในโค้ดแอป

สถานะการโต้ตอบขับด้วยแอตทริบิวต์หรือ pseudo-class: `:hover`, `:focus`, `:active`, `[data-hx-disabled]`, `[data-hx-readonly]`, `[data-hx-focus]` โมดูลสถานะต่อคอมโพเนนต์อยู่ข้าง `base.css` (`hover.css`, `active.css`, `focus.css`, `disabled.css`, `readonly.css`)

---

## การแทนที่: สามระดับ

เลือกระดับที่แคบที่สุดที่ทำงานได้

**1. ระดับโทเคน (ทั่วทั้งแอปหรือ subtree).** Custom properties สืบทอด ดังนั้น wrapper หนึ่งตัวเปลี่ยนสีทุกอย่างภายใน:

```tsx
<div style={{'--hx-color-primary': '#7c3aed'}}>
  <HxButton text="Solid" />
  <HxButton text="Outline" variant="outline" />
</div>
```

**2. ระดับ slot (อิลิเมนต์เดียว).** แทนที่ slot `-this` โดยตรงเมื่อต้องการเปลี่ยนเฉพาะอิลิเมนต์เดียว:

```tsx
<HxButton text="Solid" style={{'--hx-color-primary': '#7c3aed'}} />
```

**3. ระดับกฎ (โครงสร้าง).** สำหรับสิ่งที่โทเคนไม่ครอบคลุม เขียน CSS นอกเลเยอร์ที่จับคู่ data attributes:

```css
div[data-hx-root] div[data-hx-table] div[data-hx-table-header-cell] {
  font-size: 13px;
}
```

แนะนำสองข้อแรก: โทเคนและ slot อยู่รอดเมื่อมาร์กอัปภายในเปลี่ยน ตัวเลือกระดับกฎอาจไม่

---

## ค่าเริ่มต้นส่วนกลางผ่าน `configHx*`

ค่าเริ่มต้นของคอมโพเนนต์กำหนดค่าได้โดยไม่ต้องใช้ CSS เช่นกัน แต่ละคอมโพเนนต์ส่งออกฟังก์ชัน `configHx<Name>`; ค่าเริ่มต้นเลย์เอาต์/สไตล์ถูกใช้กับ attribute computer:

```ts
import {configHxButton, configHxBox} from '@hxbl/components';

configHxButton({variant: 'outline', uppercase: false});
configHxBox({border: true});
```

ใช้สำหรับข้อตกลงทั่วทั้งโปรเจกต์ และใช้โทเคน/slot สำหรับค่าทางภาพ

---

## RTL และ logical properties

กฎระยะห่างและการวางตำแหน่งทั้งหมดใช้ logical properties (`margin-inline-start`, `padding-block-end`, `inset-inline-end`, ...) สไตล์ชีตเดียวกันขับเคลื่อน LTR และ RTL; ทิศทางการเขียนมาจากเอกสาร (`dir`) และพอร์ทัลสืบทอดมัน ไฟล์ธีมและกฎของคอมโพเนนต์ไม่เคยเขียนซ้าย/ขวาตายตัว

---

## การเชื่อมธีม

ธีมเป็นบล็อกของการแทนที่โทเคนที่ควบคุมด้วย `data-hx-theme` เพราะ slot อ่านโทเคนแบบ lazy การสลับแอตทริบิวต์จึงเปลี่ยนสีทุกคอมโพเนนต์โดยไม่เรนเดอร์ React ใหม่ ดู [Theming](/components/theming) สำหรับธีมในตัว โครงธีมกำหนดเอง และ `HxThemeContext`

---

## ข้อควรระวัง

- อย่าใช้ `!important`; cascade layer ให้กฎนอกเลเยอร์ของคุณมีลำดับความสำคัญก่อนอยู่แล้ว
- อย่าพึ่งโครงสร้าง DOM ภายใน (คลาส ความลึกการซ้อน); เล็ง data attributes แทน
- พร็อพทางลัด `paddingY` / `marginY` ถูกบังในที่ที่คอมโพเนนต์ประกาศค่าเริ่มต้นบน/ล่างของตัวเอง — สำหรับ `HxBox` ใช้ `paddingT` บวก `paddingB`
- ไฟล์โทเคนธีมแทนที่เฉพาะค่า; หากคอมโพเนนต์เขียนค่าคงที่ตายตัวนอก `variables/` ธีมไปไม่ถึง รายงานการรั่วเช่นนั้นแทนการแพตช์ต่อธีม


#### Demo: token-override

```tsx
import type {CSSProperties} from 'react';
import {HxButton, HxFlex, HxLabel} from '@hxbl/components';

const brand = {'--hx-color-primary': '#7c3aed'} as CSSProperties;

export default () => (
	<HxFlex direction="dir-y" gapY="sm" alignItems="start">
		<HxLabel text="Default primary"/>
		<HxFlex direction="dir-x" gapX="sm">
			<HxButton text="Solid"/>
			<HxButton text="Outline" variant="outline"/>
		</HxFlex>
		<HxLabel text="Same buttons inside a wrapper with --hx-color-primary overridden"/>
		<div style={brand}>
			<HxFlex direction="dir-x" gapX="sm">
				<HxButton text="Solid"/>
				<HxButton text="Outline" variant="outline"/>
			</HxFlex>
		</div>
	</HxFlex>
);
```

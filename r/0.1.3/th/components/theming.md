# ธีม

สีทั้งหมดในคอมโพเนนต์ hx เป็น CSS custom properties ที่ประกาศบน `div[data-hx-root]` และ `div[data-hx-portal-root]` ธีมเป็นเพียงชุดค่าสำหรับพร็อพเพอร์ตีเหล่านั้น เปิดใช้โดยแอตทริบิวต์ `data-hx-theme` บนอิลิเมนต์รูท ไม่มี CSS-in-JS และไม่มีการคำนวณสไตล์ตอนรันไทม์ — การสลับธีมเขียนแอตทริบิวต์เดียวและทุกอย่างตามไป

> **ธีมที่มาพร้อมระบบเป็นตัวอย่าง ไม่ใช่คำประกาศด้านการออกแบบ** พาเลตต์ `dark` และ `fresh` มีอยู่เพื่อพิสูจน์ว่าระบบโทเคนทำงานได้ครบวงจร โทเคนคือตัวผลิตภัณฑ์; ถือทุกสีที่จัดส่งมาเป็นตัวแทนแล้วจัดสไตล์ตามรสนิยมของคุณเอง — พาเลตต์ที่กำหนดเองเต็มรูปแบบคือไฟล์ CSS ไฟล์เดียว

---

## ธีมในตัว

| รหัส | พาเลตต์ | หมายเหตุ |
|------|---------|-------|
| `light` | Base | ค่าเริ่มต้น; ไม่ต้องมีไฟล์ธีม โทเคนอยู่ใน `styles/variables/` |
| `dark` | "Graphite" | พื้นผิวกราไฟต์, ตัวเน้นน้ำหนัก 400, หมึกเข้มบนพื้นเน้น |
| `fresh` | "Mint" | primary สีคราม, กลางสีเขียวเทา, พื้นผิวเกือบขาว |
| `system` | — | ตาม `prefers-color-scheme` แปลงเป็น `light` หรือ `dark` |

### การสลับ

```ts
import { HxThemeContext } from '@hxbl/components';

HxThemeContext.switchTo('dark');   // explicit code, stops system monitor
HxThemeContext.dark();             // shorthand for switchTo('dark')
HxThemeContext.light();
HxThemeContext.system();           // follow the OS setting
HxThemeContext.clear();            // back to the configured default
HxThemeContext.current();          // 'light' | 'dark' | 'system' | custom code
```

`switchTo` รับสตริงใดก็ได้ รหัสธีมที่กำหนดเองจึงทำงานแบบเดียวกัน การสลับอัปเดตแอตทริบิวต์ `data-hx-theme` บน **ทุก** `div[data-hx-root]` และ `div[data-hx-portal-root]` ในเอกสาร — รวมถึงพอร์ทัล — โดยไม่เรนเดอร์อะไรใหม่ ตัวเลือกนี้ถูกเก็บถาวรใน `localStorage` (คีย์ `HX-THEME`) และซิงก์ข้ามแท็บของเบราว์เซอร์

ค่าเริ่มต้นสามารถตั้งได้ทั่วทั้งแอป:

```ts
import { configHxRoot } from '@hxbl/components';

configHxRoot({ themeCode: 'dark' });
```

ภายใน React tree `useHxTheme()` เปิดเผยเมธอดเดียวกัน

---

## ธีมกำหนดเอง

ไฟล์ธีมเป็นไฟล์ CSS ธรรมดาที่ควบคุมด้วยแอตทริบิวต์ คัดลอก `styles/variables/theme-dark.css` เป็นโครงแล้วแทนค่าต่าง ๆ:

```css
/* my-theme.css */
div[data-hx-root][data-hx-theme="my-brand"],
div[data-hx-portal-root][data-hx-theme="my-brand"] {
    --hx-color-primary: #7c5cff;
    --hx-color-hover-primary: #9b7dff;
    --hx-color-focus-primary: #6a48e8;
    --hx-color-contrast-primary: #ffffff;
    --hx-bg-color: #ffffff;
    /* override as many or as few tokens as you like */
}
```

นำเข้าได้ทุกที่หลังสไตล์ของคอมโพเนนต์แล้วสลับ: `HxThemeContext.switchTo('my-brand')`

แทนที่เฉพาะโทเคนใบที่ต้องการเปลี่ยน — โทเคนที่ได้มาจะตามไปอัตโนมัติ ตัวอย่างเช่น `--hx-border-color-hover` ได้มาจาก `--hx-border-color-hover-primary` และสีเส้นขอบ disabled/readonly ผสมจาก `--hx-border-color` + `--hx-text-color-disabled` ตอนรันไทม์

หากพื้นผิวของคุณเป็นสีเข้ม ให้ยก `--hx-opacity-muted` (ค่าเริ่มต้นโหมดสว่างคือ `0.5`; โหมดมืดให้ `0.75`) ความทึบผสมเข้ากับพื้นผิวที่อยู่ด้านหลัง ดังนั้นส่วนที่หรี่ไว้ขณะพัก (ไอคอนล้างใน select / datetime-picker) จะอ่านไม่ออกบนพื้นผิวมืดเว้นแต่ยกค่า

### การแทนที่ใน subtree

โทเคนเป็น custom properties ที่สืบทอดได้ ดังนั้นคุณจึงเปลี่ยนสกินของภูมิภาคได้โดยไม่ต้องมีธีม:

```css
aside.cool-region {
    --hx-bg-color: #f6f8fc;
    --hx-text-color: #4a5560;
}
```

อิลิเมนต์ hx ทุกตัวภายใน `aside.cool-region` จะรับค่าเหล่านี้ สังเกตว่า `--hx-bg-color` ยังระบายสีผืนผ้าใบรูทเองด้วย การแทนที่ที่รูทจึงเปลี่ยนสีทั้งพื้นผิว

---

## เอกสารอ้างอิงโทเคน

| กลุ่ม | โทเคน |
|-------|--------|
| สีธีม ×6 (`primary` `success` `danger` `warn` `info` `waive`) | `--hx-color-{role}`, `--hx-color-hover-{role}`, `--hx-color-focus-{role}`, `--hx-color-contrast-{role}`, `--hx-border-color-{role}`, `--hx-border-color-hover-{role}`, `--hx-border-color-focus-{role}` |
| พื้นผิว | `--hx-bg-color`, `-hover`, `-active`, `-disabled`, `-readonly`, `-empty-table-cell`, `-shade`, `--hx-bg-color-toast-dismiss-bar-from` / `-to` |
| ข้อความ | `--hx-text-color-strong`, `--hx-text-color`, `-placeholder`, `-assistant`, `-disabled`, `-readonly`, `-weekend` |
| เส้นขอบ | `--hx-border-color`, `-light`, `-fix` (`-atomic` / `-container` / `-disabled` / `-readonly` ได้มา) |
| ความทึบ | `--hx-opacity-muted` |
| แบ็กดร็อป | `--hx-bg-color-backdrop`, `--hx-color-backdrop-contrast` |
| เงา | `--hx-color-box-shadow` (`--hx-box-shadow` ได้มา) |

โทเคนคอนทราสต์เป็นต่อบทบาทสี ไม่ใช่ค่าเดียวทั่วทั้งระบบ — เช่น warn ให้หมึกเข้มเพราะสีขาวใช้ไม่ได้บนสีเหลืองอำพัน เลือกคอนทราสต์ของแต่ละบทบาทสำหรับพื้นสีของมันเอง

---

## แอตทริบิวต์ข้อมูล

| แอตทริบิวต์ | ตั้งบน | ค่า |
|-----------|--------|-------|
| `data-hx-theme` | `[data-hx-root]`, `[data-hx-portal-root]` | รหัสธีมที่แปลงแล้ว (`"light"`, `"dark"`, หรือรหัสที่กำหนดเอง) |

ใช้สำหรับ CSS ที่ควบคุมด้วยธีมของคุณเอง:

```css
div[data-hx-root][data-hx-theme="my-brand"] div[data-hx-button] {
    /* your styles */
}
```

## ตัวอย่างสด

คอมโพเนนต์ hx จริงที่ทำงานบนหน้านี้ จัดสไตล์ใหม่ทั้งหมดโดยธีมที่ทำงานอยู่ สลับระหว่างธีมที่มาพร้อมระบบและดูทุกสีเปลี่ยนตาม — นี่คือ API `HxThemeContext.switchTo()` เดียวกับที่อธิบายด้านบน ซึ่งขับเคลื่อนโดยเดโมเอง

#### Demo: theme-toggle

```tsx
import {HxButton, HxThemeContext} from '@hxbl/components';
import {useEffect} from 'react';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;

export default () => {
	// The docs site itself is rendered by hx components, so switching the theme restyles
	// this whole page. Restore the site default when the demo unmounts.
	useEffect(() => () => HxThemeContext.clear(), []);

	return (
		<div style={{display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', alignItems: 'center'}}>
			{colors.map(color => (
				<HxButton key={color} color={color} text={color}/>
			))}
			<HxButton
				variant="outline"
				text="Mint theme"
				onClick={() => HxThemeContext.switchTo('fresh')}
			/>
			<HxButton
				variant="outline"
				text="Default theme"
				onClick={() => HxThemeContext.clear()}
			/>
		</div>
	);
};
```

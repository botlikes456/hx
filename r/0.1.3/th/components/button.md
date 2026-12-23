# Button

## การใช้งานพื้นฐาน

เรนเดอร์ `<button type="button">` ปุ่มทริกเกอร์การกระทำหลักในแบบฟอร์มและไดอะล็อก

```tsx
// Basic click handler
<HxButton text="Submit" onClick={() => submit()} />

// Variants
<HxButton text="Delete" color="danger" variant="outline" onClick={remove} />
<HxButton text="Cancel" variant="ghost" onClick={close} />
<HxButton text="Learn More" variant="link" />

// i18n: static text only resolves with the ~ prefix
<HxButton text="~Common.Save" />

// Model value translated (valueUseI18N only applies when the text comes from $field)
<HxButton $model={form} $field="label" valueUseI18N />

// Reactive disabled
<HxButton text="Save"
          $disabled={{on: 'dirty', handle: (_ev, m) => !m.dirty, default: (m) => !m.dirty}} />

// Model-bound text
<HxButton $model={form} $field="submitLabel" onClick={submit} />
```

## พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `text` | `ReactNode` | — | เนื้อหาข้อความปุ่ม |
| `color` | `HxColor` | `'primary'` | โทนสี |
| `variant` | `'solid' \| 'outline' \| 'ghost' \| 'link'` | `'solid'` | รูปแบบการแสดงผล |
| `uppercase` | `boolean` | `true` | CSS `text-transform: uppercase` เมื่อข้อความมาจาก `$field` จะถูกปิดเสมอเว้นแต่ตั้ง `valueUseI18N` |
| `valueUseI18N` | `boolean` | `false` | ใช้การแปล i18n กับค่าฟิลด์ของโมเดลเมื่อตั้ง `$field` ไม่มีผลเมื่อใช้ `text` |
| `$model` | `HxObject<T>` | — | โมเดลรีแอกทีฟสำหรับการผูกค่า/สถานะปิดใช้งาน |
| `$field` | `ModelPath<T> \| HxDataPath` | — | เมื่อตั้งไว้ ข้อความปุ่มจะอ่านจากฟิลด์โมเดลนี้และ `text` จะถูกเพิกเฉย; `uppercase` ถูกปิดเสมอเว้นแต่ตั้ง `valueUseI18N` |
| `$visible` | `VisiblePropValue<T>` | `true` | มีสามรูปแบบเดียวกับ `$disabled` |
| `$disabled` | `DisabledPropValue<T>` | — | บูลีน ฟังก์ชันที่ประเมินตอนเมานต์ / เรนเดอร์พาเรนต์ใหม่ หรือตัวเฝ้าดู `{on, handle}` สำหรับสถานะจากโมเดล |
| `$change` | `ChangePropValue<T>` | — | ตัวรับฟังเหตุการณ์ที่ถูกเรียกด้วย `(event, model, context)` เมื่อพาธที่เฝ้าดูเปลี่ยน |

## เหตุการณ์ DOM แบบเนทีฟ

`onClick` เป็นเหตุการณ์หลักของ Button เหตุการณ์ `<button>` มาตรฐานอื่น ๆ ทั้งหมดถูกส่งต่อแต่ไม่ค่อยจำเป็น:

`onClick` ถูกป้องกันด้วยกลไกเหตุการณ์ซ้ำ (AEMT): ระหว่างที่ตัวจัดการเหตุการณ์ยังทำงานอยู่ การคลิก `click` ครั้งที่สองบนปุ่มเดียวกันจะถูกเพิกเฉย ตัวจัดการเหตุการณ์แบบซิงโครนัสจะปล่อยตัวป้องกันเมื่อส่งค่ากลับ ส่วนตัวจัดการเหตุการณ์ที่คืน promise จะถือไว้จนกว่า promise นั้นจะเสร็จสิ้น ดู [Utilities](/components/utilities#repeated-event-guard) สำหรับกฎของตัวป้องกัน

**ที่ใช้บ่อย**: `onClick`

**มีให้แต่ โดยทั่วไป ไม่จำเป็น** (คอมโพเนนต์จัดการภายใน): ค่า/สถานะปิดใช้งานผ่าน `$model`/`$disabled`

**มีให้ถ้าจำเป็น**: `onFocus`, `onBlur`, `onKeyDown`, `onKeyUp`, `onMouseEnter`, `onMouseLeave`, `onMouseDown`, `onMouseUp`, `onMouseMove`, `onMouseOver`, `onMouseOut`, `onTouchStart`, `onTouchEnd`, `onTouchMove`, `onPointerDown`, `onPointerUp`, `onPointerEnter`, `onPointerLeave`

**แอตทริบิวต์เนทีฟที่ถูกยกเว้น**: `disabled` (ใช้ `$disabled`), `type` (ตรึงเป็น `"button"`), `value`, `color`, `children`, `defaultValue`, `defaultChecked`, `radioGroup`, `prefix`

แอตทริบิวต์ `<button>` มาตรฐานอื่น ๆ (รวมถึง `autoFocus`, `form`, `name`) จะถูกส่งต่อ

## การกำหนดค่าส่วนกลาง

```ts
import { configHxButton } from '@hxbl/components';
configHxButton({ color: 'primary', variant: 'solid', uppercase: true });
```

## สถานะรีแอกทีฟ

## ทุกสไตล์

ทุกชุดค่าผสมของ `color` × `variant` ปุ่มจะแสดงเป็นตัวพิมพ์ใหญ่โดยค่าเริ่มต้น (พร็อพ `uppercase`) ส่วน `link` จะไม่สนใจการเติมสีและทำงานเหมือนข้อความในบรรทัด

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxButton, HxFlex} from '@hxbl/components';

const model = ERO.reactive({locked: true});

export default () => (
	<HxFlex direction="dir-x" gapX="sm">
		<HxButton $model={model} text="Save" $disabled={{on: 'locked', handle: (_event, m) => Boolean((m as {locked?: boolean}).locked), default: (m) => Boolean((m as {locked?: boolean}).locked)}}/>
		<HxButton text="Force save" variant="outline"/>
	</HxFlex>
);
```


#### Demo: basic

```tsx
import {HxButton} from '@hxbl/components';

export default () => (
	<div style={{display: 'flex', flexWrap: 'wrap', gap: 8}}>
		<HxButton text="Primary"/>
		<HxButton text="Danger" color="danger" variant="outline"/>
		<HxButton text="Ghost" variant="ghost"/>
		<HxButton text="Link" variant="link"/>
		<HxButton text="Disabled" $disabled/>
	</div>
);
```


#### Demo: styles

```tsx
import {Fragment} from 'react';
import {HxButton, HxLabel} from '@hxbl/components';

const colors = ['primary', 'success', 'danger', 'warn', 'info', 'waive'] as const;
const variants = ['solid', 'outline', 'ghost', 'link'] as const;

export default () => (
	<div style={{display: 'grid', gridTemplateColumns: '80px repeat(4, auto)', gap: 8, alignItems: 'center'}}>
		<span/>
		{variants.map(variant => <HxLabel key={variant} text={variant}/>)}
		{colors.map(color => { return <Fragment key={color}>
			<HxLabel text={color}/>
			{variants.map(variant => (
				<HxButton key={variant} text={color} color={color} variant={variant}/>
			))}
		</Fragment>; })}
	</div>
);
```

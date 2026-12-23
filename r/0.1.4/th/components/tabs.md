# Tabs

## การใช้งานพื้นฐาน

เนื้อหาแบบแท็บพร้อมการนำทางส่วนหัวและการสลับเนื้อหา แต่ละแท็บถูกกำหนดเป็นอ็อบเจกต์ในอาร์เรย์ `content`

ตัวชี้แท็บที่ทำงานอยู่และการเลื่อนส่วนหัวใช้ออฟเซ็ตเชิงตรรกะ ในทิศทาง RTL แท็บจะจัดเรียงจากขวาไปซ้าย ตัวชี้วางจากขอบ inline-start (ขวา) และดร็อปดาวน์แท็บ more ส่วนเกินยึดที่ขอบ inline-end (ซ้าย)

```tsx
<HxTabs
  $model={form}
  content={[
    { mark: 'general', header: 'General', body: <GeneralTab />, defaultActive: true },
    { mark: 'security', header: 'Security', body: <SecurityTab /> },
    { mark: 'billing', header: 'Billing', body: <BillingTab />,
      $disabled: {on: 'canBill', handle: (_ev, m) => !m.canBill, default: (m) => !m.canBill} },
  ]}
  border
  borderRadius="md"
  contentPaddingX="lg"
  restoreScroll
/>
```

## พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | โมเดลรีแอกทีฟ ส่งไปยังเนื้อหาแท็บทั้งหมด |
| `$field` | `ModelPath<T> \| HxDataPath` | — | พาธฟิลด์โมเดลแบบซ้อน |
| `content` | `HxTab[]` | **จำเป็น** | อาร์เรย์การกำหนดแท็บ |
| `border` | `boolean` | `false` | แสดงเส้นขอบรอบแถบส่วนหัวและพื้นที่เนื้อหา; เมื่อเปิด ตัวชี้แท็บที่ทำงานอยู่แบบเลื่อนจะถูกซ่อน |
| `borderRadius` | `HxTabsBorderRadius` | — | รัศมีมุม |
| `contentPaddingX` | `HxTabsPaddingX` | — | padding แนวนอนเนื้อหา ค่า fallback 12px ใช้เฉพาะเมื่อไม่ได้ตั้งทั้ง `padding-x` และ `padding-y` |
| `contentPaddingT` | `HxTabsPaddingT` | — | padding ด้านบนเนื้อหา |
| `contentPaddingB` | `HxTabsPaddingB` | — | padding ด้านล่างเนื้อหา |
| `contentContainerType` | `'block' \| 'flex' \| 'grid'` | `'grid'` | CSS display สำหรับเนื้อหาแท็บ |
| `restoreScroll` | `boolean` | `true` | คืนตำแหน่งการเลื่อนเมื่อกลับไปยังแท็บที่เคยดู |

## การกำหนด HxTab

แต่ละอิลิเมนต์ใน `content`:

| พร็อพ | ชนิด | จำเป็น | คำอธิบาย |
|------|------|----------|-------------|
| `mark` | `string` | ไม่ | ตัวระบุไม่ซ้ำสำหรับการนำทางด้วยโปรแกรมและเป็นค่า `data-hx-tab-mark` |
| `header` | `ReactNode` | ไม่ | เนื้อหาที่เรนเดอร์ในส่วนหัวแท็บ |
| `body` | `ReactNode` | ไม่ | เนื้อหาที่เรนเดอร์เมื่อแท็บนี้ทำงานอยู่ |
| `defaultActive` | `boolean` | ไม่ | แท็บที่ทำงานอยู่เริ่มต้น; มิฉะนั้นแท็บแรกจะทำงานอยู่ |
| `$visible` | `VisiblePropValue<T>` | ไม่ | บูลีน, ฟังก์ชันที่ประเมินตอนเมานต์ / เรนเดอร์พาเรนต์ใหม่ หรือตัวเฝ้าดู `{on, handle}` แท็บที่ซ่อนยังเรนเดอร์ด้วย `data-hx-visible="no"`; เนื้อหายังเมานต์อยู่ (เนื้อหาที่ไม่ทำงานเป็น `display: none`) สถานะแท็บจึงถูกเก็บไว้ แท็บที่ซ่อนจะไม่เข้าในดร็อปดาวน์ more ส่วนเกินและไม่สามารถเปิดใช้งานได้ รวมถึงผ่าน `active()` เมื่อแท็บที่ทำงานอยู่กลายเป็นซ่อน การเปิดใช้งานจะเลื่อนอัตโนมัติไปยังแท็บที่พร้อมใช้งานใกล้ที่สุด |
| `$disabled` | `DisabledPropValue<T>` | ไม่ | บูลีน, ฟังก์ชันที่ประเมินตอนเมานต์ / เรนเดอร์พาเรนต์ใหม่ หรือตัวเฝ้าดู `{on, handle}` — ไม่สามารถเลือกได้; แท็บที่ทำงานอยู่กลายเป็นปิดใช้งานจะเลื่อนอัตโนมัติแบบเดียวกัน |

## คอมโพเนนต์ย่อย

`HxTabsHeader` / `HxTabsBody` / `HxTabHeader` / `HxTabBody` ภายใน **ไม่** ถูกส่งออกจาก barrel ของแพ็กเกจ

- **`HxTabsHeader`** — แถวส่วนหัวแท็บ รวมถึงตัวชี้แท็บที่ทำงานอยู่แบบเลื่อนและตัวเลือก "more" ส่วนเกิน
- **`HxTabsBody`** — คอนเทนเนอร์สำหรับเนื้อหาแท็บทั้งหมด
- **`HxTabHeader`** — ส่วนหัวแท็บแต่ละแท็บ (คลิกหรือแป้นพิมพ์เพื่อสลับ)
- **`HxTabBody`** — เนื้อหาแท็บแต่ละแท็บ; เนื้อหาที่ไม่ทำงานยังเมานต์อยู่และถูกซ่อนด้วย `display: none`

## การนำทางด้วยแป้นพิมพ์

- **Enter / Space** — เปิดใช้งานส่วนหัวแท็บที่โฟกัส
- **Tab** — เลื่อนโฟกัสเข้าสู่แถวส่วนหัว / เนื้อหาแท็บที่ทำงานอยู่ตามลำดับปกติของเบราว์เซอร์

ไม่มีการนำทางลูกศรซ้าย / ขวาระดับกลุ่ม แต่ละส่วนหัวเป็นจุดหยุด Tab ของตัวเอง

## Hooks

- `useHxTabs()` — คอนเท็กซ์คอนเทนเนอร์ที่ขับด้วยเหตุการณ์: `getActiveMarkAndIndex`, `checkActive`, `checkActiveable`, `active`, `doActive`, `activeChanged` แต่ละตัวมีตัวรับฟัง `on…` / `off…`
- `useHxTabHeader()` — คอนเท็กซ์ส่วนหัวแท็บที่ขับด้วยเหตุการณ์: `checkActive`, `active`, การลงทะเบียนตัวรับฟังเท่านั้น
- `useHxTabBody()` — คอนเท็กซ์เนื้อหาแท็บที่ขับด้วยเหตุการณ์: `checkActive`, `checkActiveable`, `active({markOrIndex, activeCheck?, activeableCheck?})` — ให้คอมโพเนนต์ภายในแท็บเปิดใช้งานแท็บได้เอง

ฮุกเหล่านี้ถูกส่งออกจาก barrel ของแพ็กเกจ จากภายนอก subtree ของ tabs เข้าถึงได้ผ่านลำดับชั้น: `findClosestHxTabs(useHxContext())` / `findClosestHxTabBody(useHxContext())` (ดู [Hooks](/components/hooks#usehxhierarchy))

## เหตุการณ์ DOM แบบเนทีฟ

เหตุการณ์ทั้งหมดถูกส่งต่อ ในทางปฏิบัติ การสลับแท็บจัดการภายในผ่านการคลิกส่วนหัวและการนำทางด้วยแป้นพิมพ์ `onClick` บนส่วนหัวแท็บมีให้ใช้แต่มักไม่จำเป็น — ให้ตอบสนองผ่านการผูก `$model` หรือคอนเท็กซ์ร่วมแทน

## การกำหนดค่าส่วนกลาง

```ts
import { configHxTabs } from '@hxbl/components';
configHxTabs({ restoreScroll: true, containerType: 'grid' });
```

## แท็บที่ปิดใช้งาน

## ไม่มีเส้นขอบ

`border` ปิดอยู่โดยค่าเริ่มต้น: ตัวชี้แท็บที่ทำงานอยู่แบบเลื่อนจะแสดง และไม่มีกรอบวาดรอบส่วนหัวหรือเนื้อหา

## แท็บ more ส่วนเกิน

เมื่อส่วนหัวไม่มีที่ว่างพอ แท็บที่เหลือจะยุบเป็นดร็อปดาวน์ "more" ที่ตรึงไว้ที่ปลาย inline (ขอบซ้ายใน RTL)

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({canBill: false});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{
				mark: 'billing',
				header: 'Billing',
				body: <div style={{padding: 12}}>Billing requires the billing role.</div>,
				$disabled: {on: 'canBill', handle: (_event, m) => !(m as {canBill?: boolean}).canBill, default: (m) => !(m as {canBill?: boolean}).canBill}
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{
				mark: 'general',
				header: 'General',
				body: <div style={{padding: 12}}>General settings.</div>,
				defaultActive: true
			},
			{
				mark: 'security',
				header: 'Security',
				body: <div style={{padding: 12}}>Security settings.</div>
			}
		]}
		border
		borderRadius="md"
	/>
);
```


#### Demo: borderless

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<HxTabs
		$model={model}
		content={[
			{mark: 'general', header: 'General', body: <div style={{padding: 12}}>General settings.</div>, defaultActive: true},
			{mark: 'security', header: 'Security', body: <div style={{padding: 12}}>Security settings.</div>},
			{mark: 'billing', header: 'Billing', body: <div style={{padding: 12}}>Billing settings.</div>}
		]}
	/>
);
```


#### Demo: overflow

```tsx
import {ERO} from '@hxbl/data';
import {HxTabs} from '@hxbl/components';

const model = ERO.reactive({});

export default () => (
	<div style={{width: 420}}>
		<HxTabs
			$model={model}
			content={[
			{mark: 'tab-0', header: 'Overview', body: <div style={{padding: 12}}>Overview content.</div>, defaultActive: true},
			{mark: 'tab-1', header: 'Members', body: <div style={{padding: 12}}>Members content.</div>},
			{mark: 'tab-2', header: 'Billing', body: <div style={{padding: 12}}>Billing content.</div>},
			{mark: 'tab-3', header: 'Security', body: <div style={{padding: 12}}>Security content.</div>},
			{mark: 'tab-4', header: 'Integrations', body: <div style={{padding: 12}}>Integrations content.</div>},
			{mark: 'tab-5', header: 'Notifications', body: <div style={{padding: 12}}>Notifications content.</div>},
			{mark: 'tab-6', header: 'Audit log', body: <div style={{padding: 12}}>Audit log content.</div>},
			{mark: 'tab-7', header: 'API keys', body: <div style={{padding: 12}}>API keys content.</div>},
			{mark: 'tab-8', header: 'Danger zone', body: <div style={{padding: 12}}>Danger zone content.</div>}
			]}
		/>
	</div>
);
```

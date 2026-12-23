# @hxbl/components

HX เป็นไลบรารีคอมโพเนนต์ React ที่มีขนาดเบาและขับเคลื่อนด้วยระบบออกแบบสำหรับแอปพลิเคชันระดับองค์กร พร้อมกับเลเยอร์ข้อมูลแบบรีแอกทีฟที่เป็นรากฐาน ส่วนนี้จัดทำเอกสารสำหรับ `@hxbl/components` ส่วนเลเยอร์ข้อมูลอยู่ที่ [`@hxbl/data`](/data/overview)

## แพ็กเกจ

| แพ็กเกจ | คำอธิบาย |
|---|---|
| [`@hxbl/data`](/data/overview) | โมเดลข้อมูลแบบรีแอกทีฟที่ใช้ Proxy พร้อมเหตุการณ์เปลี่ยนแปลงแบบระบุเส้นทาง และไม่มี dependency ตอนรัน |
| [`@hxbl/components`](/components/overview) | ไลบรารีคอมโพเนนต์ React: ตัวควบคุมฟอร์ม เลย์เอาต์ overlay ตาราง แท็บ การอัปโหลด และตัวเลือกวันที่-เวลาหลายปฏิทิน |
| [`@hxbl/page`](/page/overview) | DSL หน้ารูปแบบต้นไม้ที่อ่านง่ายสำหรับสร้างหน้า HX จากข้อมูลธรรมดา |

## เริ่มต้นอย่างรวดเร็ว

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

ป้ายกำกับในตัว (ปุ่ม dialog ข้อความ upload placeholder) เป็นคีย์ i18n ไลบรารีไม่ได้ติดตั้งชุดภาษาเริ่มต้น ให้ติดตั้งก่อนการเรนเดอร์ เช่น `StdHxLanguages.install('en', HxI18NDefaults)` ดู [I18n](/components/i18n)

## ดัชนีคอมโพเนนต์

| คอมโพเนนต์ | หน้า | คำอธิบาย |
|-----------|------|-------------|
| **ฟอร์ม** | | |
| Button | [→](/components/button) | ทริกเกอร์การทำงานพร้อมระบบสี/variant |
| Input | [→](/components/input) | อินพุตข้อความ/รหัสผ่านพร้อมคำนำหน้า/คำต่อท้าย |
| FormatInput | [→](/components/format-input) | อินพุตตัวเลข/วันที่/เวลาที่จัดรูปแบบ |
| Textarea | [→](/components/textarea) | ข้อความหลายบรรทัดที่ขยายอัตโนมัติ |
| Checkbox | [→](/components/checkbox) | ช่องทำเครื่องหมายเดี่ยวพร้อมคู่ค่า |
| Radio | [→](/components/radio) | ปุ่มตัวเลือกเดี่ยวที่ยกเลิกการเลือกได้ |
| MCheckbox | [→](/components/mcheckbox) | กลุ่มช่องทำเครื่องหมายหลายตัว |
| MRadio | [→](/components/mradio) | กลุ่มปุ่มตัวเลือก |
| Select | [→](/components/select) | ดร็อปดาวน์พร้อมตัวกรอง/การเรียง/การล้าง |
| MSelect | [→](/components/mselect) | ดร็อปดาวน์เลือกได้หลายรายการพร้อมป้ายที่ลบได้ |
| DateTimePicker | [→](/components/date-time-picker) | ตัวเลือกวันที่/เวลาพร้อมป๊อปอัปปฏิทินและรองรับหลายปฏิทิน |
| Upload | [→](/components/upload) | การอัปโหลดไฟล์พร้อมการติดตามความคืบหน้า |
| Table | [→](/components/table) | ตารางข้อมูลพร้อมการเรียง การกรอง และการเลือก |
| WithLabel | [→](/components/with-label) | HOC แถวป้ายกำกับสำหรับคอมโพเนนต์ใดก็ได้ |
| **เลย์เอาต์** | | |
| Box | [→](/components/box) | คอนเทนเนอร์พร้อมขอบ/ระยะห่าง |
| Flex | [→](/components/flex) | Flexbox พร้อมทิศทาง/การจัดวาง/ช่องว่าง |
| Grid | [→](/components/grid) | CSS Grid พร้อม 12/15/16 คอลัมน์ |
| Separator | [→](/components/separator) | เส้นแบ่งแนวนอน/แนวตั้ง |
| PenetrableBasic | [→](/components/penetrable-basic) | ตัวห่อ HTML เชิงความหมาย (HxDiv, HxH1, ...) |
| **การแสดงผล** | | |
| Badge | [→](/components/badge) | ป้ายสถานะ/แท็ก |
| Label | [→](/components/label) | ข้อความที่มีสไตล์พร้อมสถานะ hover/active |
| Options Label | [→](/components/options-label) | แปลงค่าที่ผูกไว้เป็นป้ายกำกับตัวเลือก |
| Callout | [→](/components/callout) | ข้อความแจ้งเตือนแบบอินไลน์ |
| Icons | [→](/components/icons) | คอมโพเนนต์ไอคอน SVG 62 ตัว |
| **Overlay** | | |
| Overlay | [→](/components/overlay) | ระบบ modal/drawer/toast ที่ใช้พอร์ทัล |
| Alert | [→](/components/alert) | dialog แจ้งเตือนแบบ modal |
| Toast | [→](/components/toast) | การแจ้งเตือนแบบไม่บล็อก |
| Popup | [→](/components/popup) | overlay ป๊อปอัปแบบยึดติด |
| Actions | [→](/components/actions) | เมนูการทำงานแบบดร็อปดาวน์ |
| **โครงสร้าง** | | |
| Tabs | [→](/components/tabs) | เนื้อหาแบบแท็บพร้อมการนำทางส่วนหัว |
| Panel | [→](/components/panel) | พาเนลที่พับได้พร้อมส่วนหัว |
| Pagination | [→](/components/pagination) | การนำทางหน้าเว็บพร้อมตัวเลือกขนาด |
| ButtonBar | [→](/components/button-bar) | การจัดกลุ่มปุ่มในแนวนอน |
| **การตรวจสอบความถูกต้อง** | | |
| WithCheck | [→](/components/with-check) | HOC การตรวจสอบความถูกต้อง + ตัวแปรสำเร็จรูป |
| **ที่ใช้ร่วมกัน** | | |
| Common | [→](/components/common) | การกำหนดค่าส่วนกลาง ข้อตกลงสไตล์ การส่งต่อเหตุการณ์ |
| Design | [→](/components/design) | ปรัชญาการออกแบบโค้ดของคอมโพเนนต์และข้อดี |
| Styling | [→](/components/styling) | โทเค็น slot และ CSS ที่ขับเคลื่อนด้วยแอตทริบิวต์ข้อมูล |
| Theming | [→](/components/theming) | การสลับธีมและชุดสีแบบกำหนดเอง |
| I18n | [→](/components/i18n) | ระบบการรองรับหลายภาษาและคีย์ในตัว |
| Data Attributes | [→](/components/data-attributes) | แอตทริบิวต์ `data-hx-*` ทั้งหมดของแต่ละคอมโพเนนต์ |
| Hooks | [→](/components/hooks) | useHxPopup, usePopupVisibleRef, hook ภายในที่ใช้ร่วมกัน |
| Utilities | [→](/components/utilities) | readPaginationData, parseFileName, การแปลวันที่, ... |
| Tooltip | [→](/components/tooltip) | พร็อพ `tooltip` ที่ใช้ร่วมกันและบริบท tooltip |

## สถาปัตยกรรม

- **การผูกแบบรีแอกทีฟ** — รูปแบบ `$model` + `$field` ผ่าน `ERO.getValue()`/`ERO.setValue()` `$model` จะกระจายไปยังลูกโดยอัตโนมัติ
- **โทเค็นการออกแบบ** — การจัดสไตล์ผ่านแอตทริบิวต์ `data-*` (`data-hx-button`, `data-hx-color`) ไม่มี CSS-in-JS
- **การกำหนดค่าส่วนกลาง** — แต่ละกลุ่มคอมโพเนนต์เปิดเผย `configHx*()` สำหรับค่าเริ่มต้น ซึ่งอ่านตอนเรนเดอร์
- **ขับเคลื่อนด้วยเหตุการณ์** — ป๊อปอัป overlay แท็บ และ upload ใช้ `EventEmitter` ภายในเพื่อสื่อสารระหว่างคอมโพเนนต์

## สัญญาอนุญาต

การใช้งานที่ไม่ใช่เชิงพาณิชย์ได้รับอนุญาตภายใต้เงื่อนไข MIT ส่วนการใช้งานเชิงพาณิชย์ต้องลงทะเบียนและได้รับการรับรองฟรี แต่ละโปรเจกต์เชิงพาณิชย์ต้องลงทะเบียนแยกกัน ดู [LICENSE](https://github.com/botlikes456/hx/blob/main/LICENSE)

การลงทะเบียนทำได้สองวิธี:

- **WeChat (เร็วกว่า)**: ค้นหาบัญชี `bradwoo8621` และใส่ "request for HXBL" ในคำขอเพิ่มเพื่อน
- **GitHub issue**: เปิด issue ที่ [https://github.com/botlikes456/hx/issues](https://github.com/botlikes456/hx/issues) issue จะถูกตรวจสอบเป็นครั้งคราว ดังนั้นวิธีผ่าน WeChat จึงมักเร็วกว่า

ติดต่อเรื่องสัญญาอนุญาตเชิงพาณิชย์: [bradwoo8621](https://github.com/bradwoo8621)

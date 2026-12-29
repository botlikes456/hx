# @hxbl/data

การจัดการข้อมูลรีแอกทีฟแบบ proxy สำหรับ TypeScript ไม่มี dependency, tree-shakeable และปลอดภัยด้านชนิดเต็มรูปแบบ

## ฟีเจอร์หลัก

- **รีแอกทีฟแบบซ้อน** — อ็อบเจกต์และอาร์เรย์ถูกห่อใน proxy อัตโนมัติ
- **การติดตามการเปลี่ยนแปลงตามพาธ** — สมัครรับการเปลี่ยนแปลงที่ความลึกใดก็ได้ด้วยพาธเครื่องหมายจุด
- **การรับฟังแบบไวลด์การ์ด** — จับการเปลี่ยนแปลงทั้งหมด (`*`), subtree ของสาขา (`user.*`) หรือส่วนเดียวใดก็ได้ (`items.*.name`)
- **การนำทางลำดับชั้น** — เดินขึ้น/ลงต้นไม้รีแอกทีฟ: พาเรนต์ ราก การแก้พาธ
- **การเพิกถอน** — แกะอ็อบเจกต์รีแอกทีฟกลับเป็น JavaScript ธรรมดา
- **ยูทิลิตี้พาธแบบมีชนิด** — `get`/`set` เชิงลึกที่ปลอดภัยพร้อมการอนุมานชนิดเต็มรูปแบบ

## การติดตั้ง

```bash
pnpm add @hxbl/data
```

## ตัวอย่างสั้น ๆ

```ts
import { reactive, ERO } from '@hxbl/data';

// Create a reactive root
const state = reactive({
  user: {
    name: 'John',
    address: { city: 'New York' }
  },
  count: 0
});

// Watch changes
ERO.on(state, 'user.name', (event) => {
  console.log(`Name: ${event.oldValue} → ${event.newValue}`);
});

ERO.on(state, '*', (event) => {
  console.log(`[${event.pathToRoot}] changed`);
});

// Modifications trigger listeners automatically
state.user.name = 'Jane';
state.count = 1;
state.user.address.city = 'Boston';
```

## แผนที่ API

| หมวดหมู่ | API | คำอธิบาย |
|----------|-----|-------------|
| การสร้าง | `reactive()` | สร้างอ็อบเจกต์รากรีแอกทีฟ (อาร์เรย์ต้องซ้อนอยู่ ไม่ใช่ราก) |
| การรับฟัง | `ERO.on()` | สมัครรับการเปลี่ยนแปลง |
| | `ERO.off()` | ยกเลิกการสมัครรับ |
| | `ERO.emit()` | เรียกเหตุการณ์ change ด้วยมือ |
| | `ERO.changeEventOf()` | สร้างเหตุการณ์ change โดยไม่ส่ง |
| การตรวจสอบ | `ERO.isReactiveRoot()` | ตรวจสอบว่าอ็อบเจกต์เป็นรากรีแอกทีฟหรือไม่ |
| | `ERO.isReactiveObject()` | ตรวจสอบว่าอ็อบเจกต์เป็นรีแอกทีฟหรือไม่ |
| การนำทาง | `ERO.rootOf()` | รับรากจากอ็อบเจกต์ที่ซ้อนกันใดก็ได้ |
| | `ERO.parentOf()` | รับพาเรนต์ |
| | `ERO.pathOf()` | แก้พาธไป/จากโหนดใดก็ได้ |
| | `ERO.pathToRoot()` | รับพาธสัมบูรณ์จากราก |
| | `ERO.pathToParent()` | รับส่วนพาธจากพาเรนต์ |
| | `ERO.loosePathOf()` | เหมือน `pathOf` แต่คืน `undefined` สำหรับอินพุต null |
| การเข้าถึงค่า | `ERO.getValue()` | รับค่าที่พาธ (ธรรมดาหรือรีแอกทีฟ) |
| | `ERO.setValue()` | ตั้งค่าที่พาธ (ส่งเหตุการณ์) |
| | `ERO.setValueSilent()` | ตั้งค่าโดยไม่ส่งเหตุการณ์ |
| การเพิกถอน | `ERO.revoke()` | แกะรีแอกทีฟ → อ็อบเจกต์ธรรมดา |
| ยูทิลิตี้ | `ERO.fake()` | สร้างอ็อบเจกต์รีแอกทีฟจำลอง |
| | `get()` / `set()` | การเดินพาธระดับต่ำ |
| | `parsePath()` | แยกวิเคราะห์ `"a.b.[0].c"` เป็นส่วน |
| | `EventEmitter` | ระบบ pub/sub แบบเดี่ยว |

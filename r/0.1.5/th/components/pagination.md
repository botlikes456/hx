# Pagination

## การใช้งานพื้นฐาน

ตัวควบคุมการนำทางหน้าเว็บพร้อมตัวเลือกขนาดหน้าตามตัวเลือก

```tsx
// With page size selector
<HxPagination
  $model={form}
  $field="pagination"
  allowedPageSizes={[10, 20, 50]}
  showPageSize
  onPageNumberChange={async () => await fetchData()}
  onPageSizeChange={async (_, data) => { data.pageNumber = 1; await fetchData(); }}
/>

// Minimal — just page navigation
<HxPagination
  $model={form}
  $field="pagination"
  onPageNumberChange={async () => await loadPage()}
/>
```

## พร็อพ

| พร็อพ | ประเภท | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | **จำเป็น** โมเดลแบบรีแอกทีฟ; สำเนาที่ปรับมาตรฐานภายในจะขับเคลื่อนการเรนเดอร์ และการเปลี่ยนแปลงจะถูกเขียนกลับ (หรือผ่าน `write`) |
| `$field` | `ModelPath<T> \| HxDataPath` | — | เส้นทางฟิลด์ของโมเดลสำหรับ `HxPaginationData` |
| `allowedPageSizes` | `[number, ...Array<number>]` | `[20]` | ตัวเลือกขนาดหน้าที่ใช้ได้ `pageSize` ปัจจุบันจะถูกรวมเข้าไปและรายการจะถูกเรียงลำดับ |
| `showPageSize` | `boolean` | `false` | มีผลเฉพาะเมื่อมีขนาดเดียว: แสดงขนาดเป็นข้อความอ่านอย่างเดียว เมื่อมีหลายขนาด ตัวเลือกจะเรนเดอร์เสมอ |
| `gapX` | `HxGap` | `'xs'` | ระยะห่างแนวนอนระหว่างตัวควบคุม |
| `read` | `($model, value, context) => Partial<HxPaginationData>` | — | แมปโมเดลที่มีรูปแบบไม่มาตรฐานเป็นข้อมูลการแบ่งหน้า |
| `write` | `($model, data, context) => void` | — | การเขียนกลับแบบกำหนดเอง (แทนที่การเขียนโมเดลเริ่มต้น) |
| `ofTotalPagesKey` | `ReactNode` | `'~HxCommon.OfTotalPages'` | ข้อความหรือคีย์ i18n หลังหมายเลขหน้า เช่น `/` ใน `1 / 5` |
| `perPageKey` | `ReactNode` | `'~HxCommon.PerPage'` | ข้อความหรือคีย์ i18n หลังหมายเลขขนาดหน้า เช่น `/ Page` |
| `totalItemsKey1` | `ReactNode` | `'~HxCommon.TotalItems1'` | ข้อความหรือคีย์ i18n ก่อนจำนวนรายการทั้งหมด เช่น `Total` |
| `totalItemsKey2` | `ReactNode` | `'~HxCommon.TotalItems2'` | ข้อความหรือคีย์ i18n หลังจำนวนรายการทั้งหมด เช่น `Items` |
| `totalCommaKey` | `ReactNode` | `'~HxCommon.TotalComma'` | ข้อความหรือคีย์ i18n ระหว่างจำนวนทั้งหมดและขนาดหน้า เช่น `,` |
| `loading` | `'none' \| 'start' \| 'end'` | `'none'` | แสดงตัวบ่งชี้แบบหมุนเหนือตัวควบคุมขณะ callback การเปลี่ยนแปลงกำลังทำงาน (ตำแหน่ง `start` / `end`) |
| `onPageNumberChange` | `($model, data, context) => Promise<void>` | — | callback แบบอะซิงก์เมื่อเปลี่ยนหน้า; การเปลี่ยนแปลงจะย้อนกลับหากถูกปฏิเสธ |
| `onPageSizeChange` | `($model, data, context) => Promise<void>` | — | callback แบบอะซิงก์เมื่อเปลี่ยนขนาดหน้า; การเปลี่ยนแปลงจะย้อนกลับหากถูกปฏิเสธ |
| `onPageChanged` | `($model, data, context) => Promise<void>` | — | ทำงานครั้งเดียวหลังการเปลี่ยนหมายเลขหน้า/ขนาดถูกนำไปใช้และเขียนกลับ; ข้อผิดพลาดจะถูกบันทึกและไม่ย้อนการเปลี่ยนแปลง |

## หมายเหตุการเรนเดอร์

ปุ่มหน้าก่อนหน้าถูกปิดใช้งานที่หน้า 1; ปุ่มหน้าถัดไปจะไม่ถูกเรนเดอร์ที่หน้าสุดท้าย รายการทั้งหมดจะเรนเดอร์ด้วยรูปแบบตัวคั่นหลักพัน `nf0`

## callback การเปลี่ยนแปลง

`onPageNumberChange` / `onPageSizeChange` ได้รับ **สแนปช็อตธรรมดา** ของข้อมูลการแบ่งหน้าภายในเป็น `data` การแก้ไข `totalPages` / `totalItems` บนสแนปช็อตภายใน callback เป็นวิธีที่รองรับในการสะท้อนผลลัพธ์จากเซิร์ฟเวอร์ — ฟิลด์ที่เปลี่ยนแปลงจะถูกเขียนกลับไปยัง `$model` โดยอัตโนมัติและตัวควบคุมจะวาดใหม่ callback ของขนาดหน้าอาจรีเซ็ต `pageNumber` ได้ด้วย (เช่น กระโดดกลับหน้า 1 หลังเปลี่ยนขนาด); การแก้ไขฟิลด์ที่กระตุ้นการเปลี่ยนแปลงเองไม่มีผล เมื่อพรอมิสที่คืนถูกปฏิเสธ ฟิลด์ที่กระตุ้นจะย้อนกลับเป็นค่าเดิมทั้งในโมเดลภายในและ `$model`

ขณะ callback กำลังทำงาน ตัวควบคุมจะบล็อกการโต้ตอบเพิ่มเติมด้วย overlay เต็มขนาด (รวมถึงการคลิกเมาส์) พร็อพ `loading` ควบคุมเพียงว่ามีตัวบ่งชี้แบบหมุนจะมองเห็นได้ในช่วงนั้นหรือไม่ — การบล็อกการโต้ตอบใช้ได้ในทุกโหมด การป้อนด้วยคีย์บอร์ดบนป๊อปอัปที่เปิดอยู่แล้วไม่อยู่ภายใต้ overlay

`onPageChanged` ทำงานหลัง `onPageNumberChange` / `onPageSizeChange` resolve และสแนปช็อต (ที่อาจถูกแก้ไข) ถูกเขียนกลับไปยัง `$model` หนึ่งครั้งต่อการโต้ตอบที่สำเร็จ ต่างจากสองตัวแรก การปฏิเสธไม่ย้อนอะไรกลับ — การเปลี่ยนแปลงยังคงถูกนำไปใช้และข้อผิดพลาดจะถูกบันทึกในคอนโซล ใช้สำหรับงานติดตามที่ไม่ควรยับยั้งการเปลี่ยนแปลง เช่น การรีเฟรชเนื้อหาตารางที่ผูกกับโมเดลการแบ่งหน้าเดียวกัน (`HxTable` เชื่อมการรีเฟรชเนื้อหาผ่าน callback นี้)

## การเรนเดอร์แบบมีเงื่อนไข

- ปุ่มก่อนหน้า/ถัดไปและดร็อปดาวน์หมายเลขหน้าจะเรนเดอร์เฉพาะเมื่อ `totalPages > 1`
- ตัวเลือกขนาดหน้าจะเรนเดอร์เมื่อรายการขนาดที่รวมแล้วมีมากกว่าหนึ่งรายการ เมื่อมีรายการเดียว `showPageSize` จะแสดงข้อความขนาดแบบอ่านอย่างเดียวแทน
- ป้ายเครื่องหมายจุลภาครวมจะเรนเดอร์เฉพาะเมื่อมีองค์ประกอบขนาดหน้า

## โมเดลภายใน (`HxPaginationData`)

| ฟิลด์ | ประเภท | คำอธิบาย |
|-------|------|-------------|
| `pageSize` | `number` | รายการต่อหน้า |
| `pageNumber` | `number` | หน้าปัจจุบัน (เริ่มที่ 1) |
| `totalPages` | `number` | จำนวนหน้าทั้งหมด |
| `totalItems` | `number` | จำนวนรายการทั้งหมด |

> **อย่าแนบตัวรับฟัง `ERO.on` กับฟิลด์ข้อมูลการแบ่งหน้า** คอมโพเนนต์ซิงก์สถานะหน้าภายในและโมเดลในหลายขั้นตอนทุกการเปลี่ยนแปลง ดังนั้นตัวรับฟังฟิลด์จะได้รับหลายเหตุการณ์ต่อการโต้ตอบและเห็นค่ากลาง ให้ตอบสนองต่อการเปลี่ยนแปลงการแบ่งหน้าผ่าน `onPageNumberChange` / `onPageSizeChange` แทน — จะทำงานครั้งเดียวต่อการโต้ตอบ หลังโมเดลถูกเขียน และการปฏิเสธจะกระตุ้นการย้อนกลับเป็นค่าเดิม

## ยูทิลิตี้

```ts
import { readPaginationData } from '@hxbl/components';

// Reads $model.$field (with the optional `read` mapper) and normalizes it
readPaginationData({ $model, $field: 'pagination', allowedPageSizes: [20] }, context);
// => { pageSize: 20, pageNumber: 1, totalPages: 1, totalItems: ... }
```

## การกำหนดค่าส่วนกลาง

```ts
import { configHxPagination } from '@hxbl/components';
configHxPagination({ allowedPageSizes: [20], showPageSize: false, gapX: 'xs' });
```

## ตัวเลือกขนาดหน้า

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 20, totalItems: 200});

export default () => (
	<HxPagination
		$model={model}
		allowedPageSizes={[10, 20, 50]}
		showPageSize
		onPageNumberChange={async () => void 0}
	/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxPagination} from '@hxbl/components';

const model = ERO.reactive({pageNumber: 1, pageSize: 10, totalPages: 8, totalItems: 80});

export default () => (
	<HxPagination $model={model} onPageNumberChange={async () => void 0}/>
);
```

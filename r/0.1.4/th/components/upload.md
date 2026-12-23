# Upload

## การใช้งานพื้นฐาน

การอัปโหลดไฟล์ที่มีรูปแบบการแสดงผลหลายแบบ การติดตามความคืบหน้า และการดูตัวอย่างภาพ

ในทิศทาง RTL ตัวอย่างเต็มจอของแกลเลอรีจะสะท้อน: การเปลี่ยนผ่านจากแบ็กดร็อปไปยังภาพย่อและการจัดกึ่งกลางแถบการทำงานด้านล่างเป็นไปตามขอบ inline-start ของภาพย่อทริกเกอร์

`HxWithCheckUpload` เพิ่มการตรวจสอบความถูกต้อง (ดู [WithCheck](/components/with-check))

## สัญญาการอัปโหลด

`upload` รับอ็อบเจกต์ `File` ของเบราว์เซอร์และต้องแปลงเป็น `HxUploadingFile` หนึ่งรายการต่อไฟล์ มันไม่ได้อัปโหลดอะไรเอง; คอมโพเนนต์เรียก callback `upload` ที่คืนออกมาแต่ละตัว

```tsx
// Button-style, single file
<HxUpload
  $model={form} $field="resume"
  maxFileCount={1}
  accept={['.pdf', '.docx']}
  maxFileSize={10 * 1024 * 1024}
  upload={async files => files.map(raw => ({
    details: {name: raw.name, size: raw.size},
    percentageSupport: true,
    upload: async onProgress => api.upload(raw, onProgress)
  }))}
  download={async (file) => downloadFile(file)}
/>

// Drag-and-drop zone
<HxUpload
  $model={form} $field="docs"
  variant="dnd"
  upload={uploadFn}
  download={downloadFn}
  dndUploadKey="Drop files here"
  dndDescKey="Max 10MB per file"
/>

// Image gallery with preview
<HxUpload
  $model={form} $field="photos"
  variant="gallery"
  accept="image/*"
  maxFileCount={5}
  upload={uploadFn}
  download={downloadFn}
  preview={async (file) => fetchFullImage(file)}
  thumbnail={async (file) => fetchThumbnail(file)}
/>

// Camera capture on mobile
<HxUpload
  $model={form} $field="idPhoto"
  maxFileCount={1}
  capture="environment"
  accept="image/*"
  upload={uploadFn}
  download={downloadFn}
/>
```

## พร็อพ

| พร็อพ | ชนิด | ค่าเริ่มต้น | คำอธิบาย |
|------|------|---------|-------------|
| `$model` | `HxObject<T>` | — | โมเดลรีแอกทีฟ |
| `$field` | `ModelPath<T> \| HxDataPath` | — | พาธฟิลด์ของโมเดล |
| `color` | `HxColor` | `'primary'` | สีธีมสำหรับปุ่มและไฮไลต์ |
| `variant` | `HxButtonVariant \| 'dnd' \| 'gallery'` | `'solid'` | ตัวแปรการแสดงผล (`solid`, `outline`, `ghost`, `link`, `dnd`, `gallery`) |
| `maxFileCount` | `number` | `Infinity` | จำนวนไฟล์สูงสุด `1` = โหมดไฟล์เดียว; `<= 0` กลายเป็น `Infinity` |
| `maxFileSize` | `number` | `Infinity` | ขนาดไฟล์สูงสุดเป็นไบต์ ตรวจต่อไฟล์; `<= 0` กลายเป็น `Infinity` |
| `accept` | `string \| string[]` | — | ชนิด MIME (`'image/*'`) หรือนามสกุล (`['.pdf', '.docx']`) |
| `capture` | `boolean \| 'environment' \| 'user'` | — | โหมดถ่ายภาพด้วยกล้องบนมือถือ |
| `read` | `($model, $field, value, context) => HxUploadFile[]` | — | ตัวอ่านโมเดลที่กำหนดเอง |
| `write` | `($model, $field, data, context) => void` | — | ตัวเขียนโมเดลที่กำหนดเอง |
| `upload` | `(files: File[], $model, context) => Promise<HxUploadingFile[]>` | **จำเป็น** | สร้างตัวจัดการอัปโหลดต่อไฟล์ promise ที่คืนมาต้องไม่ reject |
| `download` | `(file, $model, context) => Promise<void>` | **จำเป็น** | ทำงานดาวน์โหลดเอง |
| `preview` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | ไบต์ภาพเต็ม (โหมดแกลเลอรี) |
| `thumbnail` | `(file, $model, context) => Promise<Uint8Array \| undefined>` | — | ไบต์ภาพย่อ (โหมดแกลเลอรี); ถอยกลับไปใช้ `preview` |
| `buttonUploadKey` | `ReactNode` | `'~HxCommon.ButtonUpload'` | เลเบิลทริกเกอร์สำหรับตัวแปรแบบปุ่ม |
| `galleryUploadKey` | `ReactNode` | `'~HxCommon.GalleryUpload'` | เลเบิลทริกเกอร์สำหรับโหมดแกลเลอรี |
| `dndUploadKey` | `ReactNode` | `'~HxCommon.DndUpload'` | เลเบิลทริกเกอร์สำหรับโหมด DnD |
| `dndDescKey` | `ReactNode` | — | ข้อความคำอธิบายสำหรับโหมด DnD |

`upload` และ `download` จำเป็นทั้งคู่

## ชนิดไฟล์

### HxUploadFile

```ts
interface HxUploadFile {
  name: string;
  size?: number;   // bytes, copy it from the browser File.size
  mimeType?: string;
}
```

`size` คือสิ่งที่การตรวจ `maxFileSize` อ่าน หากการใช้งาน `upload` ละไว้ ไฟล์นั้นจะถือว่าวัดไม่ได้และถูกอัปโหลดไม่ว่า `maxFileSize` จะเป็นเท่าใด

### HxUploadingFile

```ts
interface HxUploadingFile {
  details: HxUploadFile & {bytes?: Uint8Array};  // required
  upload: (callback: (percentage: number) => void) => Promise<HxUploadFile | string>;
  percentageSupport?: boolean;
  abort?: AbortController;
}
```

- `upload` แปลงเป็นรายละเอียดที่อัปโหลดแล้ว หรือสตริงที่ไม่ว่างเพื่อแสดงข้อผิดพลาดต่อไฟล์ที่กำหนดเอง สตริง `'over-max-size'`, `'not-acceptable'` และ `'error'` ถูกสงวนไว้: แมปเป็นข้อความ i18n ในตัวแทนการแสดงตามจริง promise ที่ **reject** ถูกจับและแสดงเป็นข้อความ `'error'` ทั่วไป; อย่า reject เพื่อรายงานข้อผิดพลาดโดเมน
- `percentageSupport` ต้องเป็น `true` เพื่อให้ callback ความคืบหน้า (และแถบความคืบหน้า) ทำงาน มิฉะนั้น callback ไม่ทำอะไรและไม่มีแถบเรนเดอร์
- `abort` ถูกยกเลิกเมื่อผู้ใช้ลบไฟล์ที่กำลังดำเนินการ และเมื่อการอัปโหลดไฟล์เดียวถูกแทนที่ด้วยการเลือกใหม่

### HxUploadedFile

```ts
interface HxUploadedFile {
  details: HxUploadFile;
}
```

#### การแทนที่รายละเอียดไฟล์หลังอัปโหลด

ฟังก์ชัน `upload` ต่อไฟล์เป็นเจ้าของ `HxUploadingFile` ของมัน ดังนั้นจึงเขียน `file.details` ใหม่ได้ระหว่างคำขอทำงาน สิ่งใดที่ `file.details` ชี้อยู่เมื่อการอัปโหลดสำเร็จคือสิ่งที่ถูกเขียนลงในโมเดล:

```tsx
upload={async files => files.map(raw => {
  const uploading: HxUploadingFile = {
    details: {name: raw.name, size: raw.size},
    upload: async () => {
      const saved = await api.save(raw);
      // replace the local details with what the server returned
      uploading.details = {name: saved.name, size: saved.size, mimeType: saved.mimeType};
      return saved;
    }
  };
  return uploading;
})}
```

การแก้ไขอ็อบเจกต์ `details` ที่มีอยู่ในที่เดิมก็ใช้ได้เช่นกัน; การกำหนดอ็อบเจกต์ใหม่เก็บรายละเอียดก่อนอัปโหลดไว้ให้โค้ดที่ถือการอ้างอิง

## การตรวจสอบขนาดไฟล์

`maxFileSize` บังคับใช้ต่อไฟล์ หลังการเลือก:

- ไฟล์ที่เลือกทุกไฟล์เข้าสู่รายการ รวมถึงไฟล์ที่ใหญ่เกิน ไฟล์ใหญ่เกินจะไม่ถูกกรองออก
- ไฟล์ที่ใหญ่เกินไม่เคยเริ่มอัปโหลด มันเรนเดอร์ด้วยข้อความ `fileOverMaxSizeKey` แทนแถบความคืบหน้า ข้างปุ่มลองใหม่และลบ; ปุ่มลองใหม่รันการตรวจเดียวกัน
- การตรวจเดียวกันรันสำหรับการอัปโหลดครั้งแรกและการลองใหม่
- ในโหมดไฟล์เดียว ไฟล์ก่อนหน้าจะถูกล้างทันทีเมื่อเลือกไฟล์ใหม่ (การอัปโหลดที่กำลังดำเนินการถูกยกเลิก) ดังนั้นการเลือกไฟล์ทดแทนที่ใหญ่เกินจะเหลือโมเดลว่างพร้อมรายการที่ผิดพลาดหนึ่งรายการในรายการ
- หากการเลือกเกิน `maxFileCount` **การเลือกทั้งหมดจะถูกปฏิเสธ** (ไม่มีอะไรถูกเพิ่ม) ด้วย `filesOverMaxCountKey`; ไฟล์ที่มีอยู่ยังคงอยู่
- หาก promise ของพร็อพ `upload` เอง reject (ความล้มเหลวในการอ่าน) การเลือกทั้งหมดจะถูกล้างและข้อผิดพลาดส่วนกลาง `fileReadErrorKey` ถูกยกขึ้น

## ตัวแปร

| ตัวแปร | ทริกเกอร์ |
|---------|---------|
| `solid` / `outline` / `ghost` / `link` | ปุ่ม — เปิดตัวเลือกไฟล์เนทีฟ |
| `dnd` | โซนลากและวางพร้อมตัวเลือกไฟล์สำรอง |
| `gallery` | กริดภาพย่อพร้อมพอร์ทัลดูตัวอย่างเต็มจอ (ซูม ดาวน์โหลด ปิดด้วยแบ็กดร็อปแบบแอนิเมชัน) |

โหมดแกลเลอรีต้องมี `accept` แบบภาพ; หากไม่มี `useAcceptCheck` บันทึกคำเตือน/ตารางในคอนโซล รูปแบบภาพที่รองรับตรวจจาก magic bytes: JPEG, PNG, GIF, WEBP, BMP, APNG, AVIF

## การส่งออก

นอกจาก `HxUpload` และ `HxWithCheckUpload` barrel ยังส่งออก `configHxUpload`, ชนิด `HxUploadSettings` และชนิดพร็อพ/ไฟล์ คอมโพเนนต์รายการ/ทริกเกอร์ภายใน (`UploadButton`, `UploadDnd`, `UploadGallery`, `UploadItemGallery`, `UploadItemList`, `UploadItemGalleryPreview`, `UploadError`) ไม่เป็นสาธารณะ

## เหตุการณ์ DOM แบบเนทีฟ

อินพุตไฟล์ โซนวาง และอิลิเมนต์แกลเลอรีส่งต่อเหตุการณ์ DOM มาตรฐาน แต่การโต้ตอบหลักผ่าน callback: `upload`, `download`, `preview`, `thumbnail` เหตุการณ์ DnD จัดการภายใน

## การกำหนดค่าส่วนกลาง

```ts
import { configHxUpload } from '@hxbl/components';
configHxUpload({
  color: 'primary',
  variant: 'solid',
  previewZIndex: 1000,  // min 10
  // i18n message keys used by the built-in checks and errors
  filesOverMaxCountKey: '~HxCommon.UploadOverMaxCount',
  fileOverMaxSizeKey: '~HxCommon.UploadOverMaxSize',
  fileNotAcceptableKey: '~HxCommon.UploadNotAcceptable',
  fileReadErrorKey: '~HxCommon.UploadReadFileError',
  fileUploadErrorKey: '~HxCommon.UploadError'
});
```

## ลากและวาง

## พร้อมการตรวจสอบความถูกต้อง

การตรวจสอบความถูกต้องทำงานเมื่อมีการเปลี่ยนแปลง อัปโหลดไฟล์ แล้วลบออก

#### Demo: advanced

```tsx
import {ERO} from '@hxbl/data';
import {HxUpload} from '@hxbl/components';

const upload = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size},
	percentageSupport: true,
	upload: async (onProgress: (percent: number) => void) => {
		for (let percent = 0; percent <= 100; percent += 20) {
			await new Promise(resolve => setTimeout(resolve, 80));
			onProgress(percent);
		}
		return {name: file.name, size: file.size};
	}
}));
const download = async () => void 0;
const model = ERO.reactive({files: []});

export default () => (
	<HxUpload $model={model} $field="files" variant="dnd" upload={upload} download={download}/>
);
```


#### Demo: basic

```tsx
import {ERO} from '@hxbl/data';
import {HxUpload} from '@hxbl/components';

const upload = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size},
	percentageSupport: true,
	upload: async (onProgress: (percent: number) => void) => {
		for (let percent = 0; percent <= 100; percent += 20) {
			await new Promise(resolve => setTimeout(resolve, 80));
			onProgress(percent);
		}
		return {name: file.name, size: file.size};
	}
}));

const download = async () => void 0;
const model = ERO.reactive({files: []});

export default () => (
	<HxUpload $model={model} $field="files" upload={upload} download={download}/>
);
```


#### Demo: with-check

```tsx
import {ERO} from '@hxbl/data';
import {HxWithCheckUpload} from '@hxbl/components';

const upload = async (files: Array<File>) => files.map(file => ({
	details: {name: file.name, size: file.size},
	percentageSupport: true,
	upload: async (onProgress: (percent: number) => void) => {
		for (let percent = 0; percent <= 100; percent += 20) {
			await new Promise(resolve => setTimeout(resolve, 80));
			onProgress(percent);
		}
		return {name: file.name, size: file.size};
	}
}));
const download = async () => void 0;
const model = ERO.reactive({files: []});

export default () => (
	<div style={{width: 280}}>
		<HxWithCheckUpload
			$model={model}
			$field="files"
			upload={upload}
			download={download}
			$check={{handle: (_event, m) => ((m as {files?: unknown[]}).files?.length ?? 0) > 0 ? void 0 : 'Upload at least one file'}}
		/>
	</div>
);
```

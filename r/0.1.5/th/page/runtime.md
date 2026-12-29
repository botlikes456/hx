# รันไทม์และการตรวจสอบความถูกต้อง

ตัวสร้างเพียงสร้างข้อมูลธรรมดา รันไทม์ตรวจสอบต้นไม้และเรนเดอร์เป็นอิลิเมนต์ HX React จุดเข้าสาธารณะถูกส่งออกจากรากแพ็กเกจพร้อมชนิดโหนดและคลาส `HxPageRuntime`

## การเรนเดอร์

### `renderRoot(node, initializer?)`

ตรวจสอบต้นไม้ เรนเดอร์ และห่อผลลัพธ์ใน `HxRoot` ดังนั้นอิลิเมนต์ที่คืนมาสามารถเมานต์ได้โดยตรงโดยไม่ต้องตั้งค่า provider เพิ่มเติม โหนดรูทต้องเป็นโหนด `$hx-flex` หรือ `$hx-grid` (ใช้ `page.flex` หรือ `page.grid` เพื่อทำเครื่องหมายว่าเป็นรูทของหน้า)

```tsx
import {page, button, renderRoot} from '@hxbl/page';
import {createRoot} from 'react-dom/client';

const element = renderRoot(page.flex.vertical({gapY: 'md'}, [button('Save')]));
createRoot(document.getElementById('root')!).render(element);
```

### `renderPage(node, initializer?)`

ตรวจสอบต้นไม้และเรนเดอร์โดยไม่ห่อใน `HxRoot` ใช้เมื่อแอปพลิเคชันมี `HxRoot` อยู่แล้ว (เช่นภายในแอปเชลล์หรือเดโมเอกสาร) ทั้ง `renderRoot` และ `renderPage` รับ [`PageInitOptions`](#page-initialization) แบบเลือกได้ เมื่อต้นไม้ไม่ถูกต้อง พวกมันคืนอิลิเมนต์ `<pre>` แทนการโยนข้อผิดพลาด; ข้อความของอิลิเมนต์แสดงปัญหาการตรวจสอบทุกข้อเป็นบรรทัด `Path=..., Message=...` แบบมีเลข:

```text
1. Path=$hx-flex[0] > $hx-button, Message=Property[text] must be a non-empty string, a page node or a React element.
```

การเรนเดอร์เดินต้นไม้แบบเรียกซ้ำ: โหนดหน้าส่งไปยังตัวเรนเดอร์ที่ลงทะเบียนไว้สำหรับ `$nodeType` ของมัน อาร์เรย์และช่องเนื้อหาเรนเดอร์แบบเรียกซ้ำ และ React node ส่งผ่านโดยไม่เปลี่ยน

### การเริ่มต้นหน้า

`renderRoot(node, initializer?)` และ `renderPage(node, initializer?)` รับอ็อบเจกต์ `PageInitOptions` สำหรับการตั้งค่าอะซิงก์ระดับหน้า:

| ตัวเลือก | ชนิด | พฤติกรรม |
| --- | --- | --- |
| `authorize` | `() => Promise<PageAuthorization>` | เลือกได้ แปลงการอนุญาตปัจจุบัน ส่งไปยังการดึงโมเดล |
| `params` | `() => PageParameters` | เลือกได้ อ่านพารามิเตอร์หน้าอย่างซิงโครนัส ส่งไปยังการดึงโมเดล |
| `model` | `(params?, auth?) => Promise<M extends object>` | เลือกได้ ดึงโมเดลของหน้า; ผลลัพธ์ถูกแนบเป็น `$model` ของรูทก่อนเรนเดอร์ |
| `ReadyPage` | `FC<ReadyPageProps>` | เลือกได้ เรนเดอร์ `{page}` ขณะการเริ่มต้นยังรอดำเนินการ |
| `ErrorPage` | `FC<ErrorPageProps>` | เลือกได้ เรนเดอร์ `{page, error, reload}` เมื่อ `authorize`, `params` หรือ `model` โยนข้อผิดพลาด; การเรียก `reload()` รีเซ็ตและลองเริ่มต้นใหม่ |
| `Page` | `FC<PageProps>` | wrapper ขั้นสูงแบบเลือกได้ที่แทน `PageWithHxRoot` (สำหรับ `renderRoot`) หรือ `PageWithoutHxRoot` (สำหรับ `renderPage`) ค่าเริ่มต้น; รับ `{page, options}` |

```tsx
import {ERO} from '@hxbl/data';
import {page, input, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: ERO.reactive({name: ''})}, [
	label({$field: 'name'}),
	input({$field: 'name'})
]);

const element = renderPage(tree, {
	authorize: () => authService.current(),
	params: () => ({orderId: 'SO-1001'}),
	model: async (params, auth) => {
		await Promise.resolve();
		return api.loadOrder(params.orderId, auth);
	},
	ReadyPage: () => label('Loading...'),
	ErrorPage: ({error, reload}) => button('Retry', {
		$events: {onClick: reload}
	})
});
```

การเริ่มต้นทำงานเมื่อหน้าเมานต์และรีเซ็ต/ทำงานใหม่ทุกครั้งที่พร็อพ `page` เปลี่ยน `authorize`, `params` และ `model` ทำงานตามลำดับนั้น; ความล้มเหลวตั้งสถานะข้อผิดพลาดและเรนเดอร์ `ErrorPage` แทนหน้า การตรวจสอบความถูกต้องทำงานก่อนการเริ่มต้น ดังนั้นหน้าซึ่งลูกผูก `$field` ควรมี `$model` รูทแบบตัวแทน (ดังด้านบน) หรือปิดการตรวจสอบความถูกต้อง

## การตรวจสอบความถูกต้อง

### `validatePage(tree)`

ตรวจสอบต้นไม้ใดก็ได้ที่สร้างโดยตัวสร้างหรือเขียนเป็นข้อมูลธรรมดา และเก็บปัญหาทุกข้อแทนการโยนข้อผิดพลาด ตัวเก็บที่คืนมามี `result()`:

```ts
import {validatePage} from '@hxbl/page';

const {valid, errors} = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button'}]
}).result();

// valid === false
// errors === [{
//   path: '$hx-flex[0] > $hx-button',
//   message: 'Property[text] must be a non-empty string, a page node or a React element.'
// }]
```

โหนดที่ไม่มี `$nodeType` รายงานพาธของโหนดนั้นเอง:

```ts
validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{type: '$hx-button'}]
}).result();
// errors[0] === {path: '$hx-flex[0]', message: 'Node.$nodeType must be a non-empty string.'}
```

รูปร่างของผลลัพธ์คือ:

```ts
interface PageContentNodeValidationResult {
	readonly valid: boolean;
	readonly errors: readonly {readonly path: string; readonly message: string;}[];
}
```

พาธระบุโหนดและฟิลด์ที่ล้มเหลว: พาธรากคือ `$nodeType` ของราก; ลูกอ้างอิงเป็น `parent[index] > $hx-child`; ฟิลด์ซ้อนใช้ `parent.field` หรือ `parent > $tooltip > $hx-child`

การตรวจสอบความถูกต้องตรวจ:

- รูปร่างโหนดและการมีอยู่และการลงทะเบียนของ `$nodeType`; ชนิดโหนดที่ไม่รู้จักรายงาน `Unknown node type "..."`.
- ฟิลด์ที่จำเป็น ชนิดฟิลด์ ค่า enum ค่าคงที่ และค่าเนื้อหา (สตริงที่ไม่ว่าง โหนดหน้า React node อาร์เรย์)
- สถานะรีแอกทีฟ กฎการเปลี่ยนแปลง กฎการตรวจสอบความถูกต้อง คีย์/ตำแหน่ง/ความหน่วงของ tooltip กลุ่ม DOM (`$attrs`/`$style`/`$events`) และฟิลด์ with-label/with-check
- การผูกโมเดล: `$model` จำเป็นเว้นแต่คอนเทนเนอร์บรรพบุรุษจัดหาให้ผ่านการส่งต่อโมเดล; `$field` จำเป็นบนโหนดฟอร์มแบบฟิลด์เดียว
- ไอดีเทมเพลตโอเวอร์เลย์: ไอดีต้องไม่ซ้ำกันทั่วต้นไม้หน้าทั้งหมด (เว้นแต่ referenced อ็อบเจกต์โหนดเดียวกันสองครั้ง ซึ่งยังถูกปฏิเสธว่าเป็นไอดีซ้ำ) โดยเพิกเฉยข้อมูลโมเดลและ React element ระหว่างการเดิน

### สวิตช์การกำหนดค่า

การตรวจสอบความถูกต้องและข้อความคอนโซลคำแนะนำ AI `[hx-page]` เปิดใช้งานโดยค่าเริ่มต้นนอก production และปิดใน production (`NODE_ENV=production` หรือ `import.meta.env.PROD` / `MODE=production`) ใน production `validatePage(tree).result()` คืน `{valid: true, errors: []}` โดยไม่เดินต้นไม้ และ `renderPage` / `renderRoot` เรนเดอร์โดยตรง

```ts
import {configHxPageAiGuidance, configHxPageValidation} from '@hxbl/page';

configHxPageValidation({enabled: true});   // force validation in production
configHxPageAiGuidance({enabled: false});  // silence console guidance
configHxPageValidation({enabled: undefined}); // restore the environment default
```

ข้อความคำแนะนำถูกบันทึกทุกครั้งที่ตรวจสอบหรือเรนเดอร์ ไม่ว่าการตรวจสอบจะสำเร็จหรือล้มเหลว โดยอิสระจากสวิตช์การตรวจสอบความถูกต้อง

## การส่งออกและชนิด

รากแพ็กเกจ (`@hxbl/page`) ส่งออก:

- ตัวสร้าง: `page`, `flex`, `grid`, `box`, `separator`, `badge`, `callout`, `basic`, `icon`, `button`, `label`, `input`, `textarea`, `checkbox`, `radio`, `mCheckbox`, `mRadio`, `select`, `mSelect`, `optionsLabel`, `datetime`, `date`, `time`, `upload`, `actions`, `buttonBar`, `pagination`, `panel`, `tabs`, `table`, `overlay`, `dialog`, `drawer`, `alert`, `toast`, `rc`, `hxc`.
- ค่าคงที่: `ICON_NAMES`
- รันไทม์: `renderRoot`, `renderPage`, `validatePage`, `configHxPageValidation`, `configHxPageAiGuidance`, `HxPageRuntime`.
- ชนิด: ชนิดโหนดและตัวเลือก เช่น `PageContentNode`, `PageContentOrReactNode`, `PageContentNodeValidationResult`, `PageContentNodeValidationError`, `PageInitOptions`, `PageProps`, `ReadyPageProps`, `ErrorPageProps`, `PageAuthorization`, `PageParameters`, `FlexNode`, `GridNode`, `InputNode`, `TableNode` และชนิดโหนด/ตัวเลือกเฉพาะคอมโพเนนต์

`HxPageRuntime` เป็นคลาสเบื้องหลัง helper รันไทม์ที่ส่งออก มันถือ registry โหนด (`register(type, render, validate)`), เมธอด `validatePage` / `renderPage` / `renderRoot` / `renderContent` / `renderNode`, helper ตัวสร้างโหนด (`buildContentNode`, `isContentNode`, `isReactNode`, `isChildrenNodes`, `isNodeOptions`) และ helper ร่วม (`resolveAttrs`, `resolveDomAttrs`, `buildDomGroup`, `buildReactProps`, `renderTooltip`, `renderWithLabelTooltip`, `buildWithLabelProps`, `validateDomGroup`, `validateTooltip`, `validateContentValue`, `validateChildren`, ...) หน้าทั่วไปไม่จำเป็นต้องเรียกมันโดยตรง; มันเป็นสาธารณะสำหรับการผสานรวมขั้นสูงและงานโหนดกำหนดเอง

#### Demo: validation

```tsx
import {callout, flex, label, page, renderPage, validatePage} from '@hxbl/page';

const invalidResult = validatePage({
	$nodeType: '$hx-flex',
	direction: 'dir-y',
	$children: [{$nodeType: '$hx-button', text: ''}]
}).result();

const validResult = validatePage(
	page.flex.vertical([label('Valid page')])
).result();

export default () => renderPage(
	page.flex.vertical({gapY: 'sm', paddingX: 'md', paddingY: 'md'}, [
		label(`Valid tree: ${String(validResult.valid)}`),
		label(`Invalid tree: ${String(invalidResult.valid)}`),
		label(`Errors found: ${String(invalidResult.errors.length)}`),
		flex.vertical({gapY: 'xs'}, invalidResult.errors.map(error => callout.error({
			message: label(`${error.path} — ${error.message}`)
		})))
	])
);
```

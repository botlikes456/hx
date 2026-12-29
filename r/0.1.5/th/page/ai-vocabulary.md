# คำศัพท์สำหรับ AI

**เอเจนต์ AI: อ่าน `@hxbl/page/ai/vocabulary.json` (ติดตั้งที่
`node_modules/@hxbl/page/dist/ai/{vocabulary,patterns,reference,page-examples,api}.json`) ก่อนเขียน ตรวจทาน หรือแก้ไข
โค้ดหน้า และทำตามรายการตรวจสอบเวิร์กโฟลว์ใน `AGENTS.md` ของแพ็กเกจ** เมื่อเปิด
คำแนะนำ AI รันไทม์จะบันทึกข้อความแนะนำที่ชี้กลับไปยังคำศัพท์ทุกครั้งที่มีการตรวจสอบหรือเรนเดอร์

คำศัพท์ของหน้าจัดส่งเป็นแอสเซต JSON ธรรมดา:

```
@hxbl/page/ai/vocabulary.json
@hxbl/page/ai/patterns.json
@hxbl/page/ai/reference.json
@hxbl/page/ai/page-examples.json
@hxbl/page/ai/api.json
```

ใช้ได้โดยไม่ต้องรันไลบรารีและไม่ต้องพึ่งการส่งออกตอนรันไทม์ JSON เป็นสิ่งประดิษฐ์ AI เพียงอย่างเดียว: ไม่มีอะไรเกี่ยวกับคำศัพท์ถูกส่งออกตอนรันไทม์

## โครงสร้าง manifest

| ฟิลด์ | เนื้อหา |
| --- | --- |
| `version` | เวอร์ชันแพ็กเกจที่สร้าง manifest |
| `description` | สรุป DSL หนึ่งย่อหน้า |
| `guide` | วิธีอ่านไฟล์: กฎต้นไม้ การสะกดชื่อโหนด DOM groups และ tooltip การจัดการอิลิเมนต์ การค้นหาชนิด การใช้พร็อพร่วม การละค่าเริ่มต้น เทมเพลตโอเวอร์เลย์ และอาร์เรย์ `patterns` |
| `example` | นิพจน์หน้าทั้งหมดที่ถูกต้อง |
| `nodes` | หนึ่งรายการต่อชนิดโหนด ตามลำดับการลงทะเบียน |
| `wrap_nodes` | wrapper ระดับหน้า (`page.flex`, `page.grid`) และแฟกทอรีของมัน |
| `types` | ชื่อชนิดร่วม (`HxGap`, `HxColor`, `HxGridColumns`, ...) พร้อมค่าที่อนุญาต |
| `bases` | ต่อชนิดอิลิเมนต์ที่เรนเดอร์: ชื่อ `attrs` ที่ส่งผ่านและชื่อตัวจัดการเหตุการณ์ `events` |
| `files` | Pointers, counts and `how_to_use` instructions for `patterns.json`, `reference.json`, `page-examples.json` and `api.json`. |
| `catalog` | แถวแค็ตตาล็อกโหนด (`area`, `node`, `role`) |
| `composition` | การส่งออกเฉพาะการประกอบและบทบาทของมัน |
| `shared_fields` | Shared field definitions stored once and referenced by field name from `nodes[].fields`. |
| `page-examples.json` | ตัวอย่างหน้า `design` JSON -> `dsl` ทั้งหมดสี่แบบ (list, detail/edit, create form, dashboard) |
| `skill_materialization` | คำแนะนำสำหรับการสร้างวัสดุของ patterns/reference ลงเป็นทักษะในโปรเจกต์โฮสต์ |

แต่ละรายการใน `nodes` มี:

- `type` — ตัวแยก `$nodeType` (`$hx-flex`, `$hx-button`, `hxc`, `rc`, ...)
- `description` — บทบาทของโหนดหนึ่งประโยค
- `element` — คีย์ใน `bases` ที่ระบุชื่อแอตทริบิวต์และเหตุการณ์ของอิลิเมนต์ที่เรนเดอร์; โหนดที่เรนเดอร์คอมโพเนนต์ใดก็ได้ (เช่น `rc`) จะละฟิลด์นี้และบันทึกฟิลด์ของตัวเอง
- `fields` — รายการฟิลด์ของโหนด ทุกฟิลด์มีอย่างใดอย่างหนึ่งพอดีระหว่าง `required: true` หรือ `optional: true` บวก `type`, `values` (ค่าที่อนุญาตแบบลิเทอรัล) แบบเลือกได้, `default`, `defaultConfig` และ `description`
- `authoring` — วิธีเขียนโหนดในโค้ด:
  - `factories` — ชื่อ constructor/แฟกทอรี (`flex`, `flex.horizontal`, `callout.info`, ...)
  - `call` — รูปแบบการเรียกและอาร์กิวเมนต์ที่จำเป็น
  - `notes` — กฎตัวแปรและความละเอียดอ่อนของคอมโพเนนต์
  - `wraps` — ชื่อรายการ `wrap_nodes` ที่ใช้กับโหนดนี้ เมื่อมี
  - `examples` — โหนดเดียวกันตั้งแต่การเรียกน้อยที่สุดไปจนถึงเต็มรูปแบบ ตามลำดับ

ฟิลด์ที่ไม่มี `type` ที่ระบุใช้สตริงที่อธิบายโดย `type`; เมื่อ `type` ตรงกับคีย์ใต้ `types` รายการนั้นจะระบุค่าที่อนุญาต `default` คือค่าที่ใช้เมื่อละฟิลด์ และ `defaultConfig` ระบุรายการ `configHx*` / `HxSettings` ที่แทนที่ค่าเริ่มต้นนั้นได้ ละฟิลด์ที่มีค่าที่มีผลเท่ากับค่าเริ่มต้น

## กฎการอ่าน

กฎหลักในฟิลด์ `guide`:

- หน้าคือโหนดรูทเดียว: `$hx-flex` หรือ `$hx-grid` โหนดเป็นออบเจกต์ที่มี `$nodeType` และฟิลด์ที่ระบุใต้ `nodes`; children ซ้อนผ่าน `$children` ซึ่งเขียนเป็นตัวสุดท้ายเสมอ คอนเทนเนอร์คือ `flex`, `grid`, `box`, `panel`, `basic`, `overlay`, `dialog` และ `drawer`; `tabs` และ `table` มีเนื้อหาหน้าแบบซ้อนในฟิลด์แทน
- constructor รับตัวเลือกของพาเรนต์ก่อนและ children ทีหลัง; ส่วนใดอาจละได้เมื่อถูกต้อง แฟกทอรีแบบเนื้อหาก่อนรักษาลำดับฟิลด์ (`button(text, options?)`, `basic(tag, options?, children?)`, `input.number(pattern, options)`) โหนด JSON ธรรมดาใช้ `$nodeType` และ `$children` ไม่ใช่ `type`/`children`
- ค่าเนื้อหาใน `$children` และ slot เนื้อหารับสตริงที่ไม่ว่าง ตัวเลข อิลิเมนต์ React โหนดหน้า หรืออาร์เรย์; สตริงว่าง `null` บูลีน และออบเจกต์ธรรมดาถูกปฏิเสธ อิลิเมนต์ React ผ่านไปโดยไม่เปลี่ยนแปลงและไม่ถูกแปลหรือทำให้เป็นอนุกรม โหนดเนื้อหาเซลล์ตารางได้รับแถวเป็น `$model` ขณะที่โหนดชื่อเรื่องของส่วนหัว/เรียง/กรองตารางไม่สืบทอดโมเดลตาราง
- การขยายสไตล์และเลย์เอาต์: พร็อพโทเคนเท่านั้น (padding/margin 4/8/12/16/20px, gapX 8/16/24/32/40px, gapY 4/8/12/16/20px, คอลัมน์กริด 12/15/16); `paddingY` ถูกบังบน flex/grid/box (ใช้ `paddingT`+`paddingB`); ค่าที่แน่นอนใช้ slot `$style` (`--hx-padding-*-this`, `--hx-cell-gap-*-this`, `--hx-margin-*-this`) หรือ CSS นอกเลเยอร์; margin ตัวเลข -10..10px ผ่าน `$attrs` `data-hx-margin-t/r/b/l`; การวางกริดเป็น 1-based 1..16 บนลูกโดยตรงของ HxGrid พร้อม `gridColumnSpan` ชัดเจน
- การรวมกับโฮสต์: หัวข้ออ้างอิง `api.json` ครอบคลุมสแตก HxRoot/provider, HxSettings/configHx*, ฮุกที่ส่งออก, ยูทิลิตี้, ปลั๊กอิน provider ปฏิทิน และคอมโพเนนต์การเลือกของตาราง; อย่าพึ่งเอกสารภายนอกหรือซอร์ส
- การส่งมอบครบวงจร: ทำตาม `spec-or-chat-to-page-delivery-workflow` (ปรับกลุ่มเป้าหมาย -> ชี้แจงด้วยค่าเริ่มต้น -> ออกแบบ JSON -> ลงมือ -> ตรวจสอบ -> ตรวจทางภาพ -> ส่งมอบพร้อมสมมติฐาน)
- พร็อพของคอมโพเนนต์อยู่ระดับบนสุด `$attrs`, `$style`, `$events` และ `$tooltip` ถูกแยกออก `$attrs` รับออบเจกต์ (รวมถึงฟังก์ชัน `data-*` แบบรีแอกทีฟและอาร์เรย์ `emptyValued`) หรืออาร์เรย์สตริงของชื่อแฟล็กค่าเป็นสตริงว่าง; ชื่อแอตทริบิวต์และเหตุการณ์ที่ใช้ได้มาจาก `bases[element]` คอมโพเนนต์สร้างแอตทริบิวต์ `data-hx-*` ของตัวเอง; พวกมันจัดการภายในและต้องไม่เขียนผ่าน `$attrs`
- ฟิลด์ที่ขึ้นต้นด้วย `$` ผูกกับโมเดลรีแอกทีฟ: `$model` คือออบเจกต์ `$field` คือพาธ; `$visible`, `$disabled` และ `$readonly` รับรูปแบบบูลีน ฟังก์ชัน หรือ monitor; `$change` รับกฎที่คืน `'repaint'`; `$check` เป็นกฎการตรวจสอบที่มี `on`, `handle` และ `scopes` แบบเลือกได้; `$label`/`$labelTooltip`/`$labelBox` เรนเดอร์ผ่าน `HxWithLabel`
- `$model` ส่งต่อผ่านคอนเทนเนอร์ `flex`, `grid`, `box`, `panel`, `tabs` และ `basic` (แปลง `$field` ของคอนเทนเนอร์ก่อน); โหนดสืบทอดจึงละ `$model` ได้ `$model` ของลูกราชัดเจนแทนที่การสืบทอด เนื้อหาโอเวอร์เลย์ได้รับโมเดลที่ส่งไปยัง `context.overlay.show(id, model)`
- พร็อพร่วมถูกใช้อย่างเลือกต่อโหนด ตรวจสอบ `fields` ของโหนดเอง; อย่าสมมติว่าพร็อพทั่วไปมีอยู่ทุกโหนด
- โหนดโอเวอร์เลย์เป็นเทมเพลตที่ลงทะเบียนด้วย `id` ที่ไม่ซ้ำ ทางลัด named handle ใช้ชื่อเมธอดเป็น id (`dialog.edit(...)`, `alert.question.deleteConfirm(...)`, `toast.info.infoToast(...)`); การเรียกพรีเซ็ตโดยตรงต้องมี `id` ชัดเจน เรียกด้วย `context.overlay.show(id, model)`; ซ่อนด้วย `context.overlay.hide(instanceHandle, callback?)` หรือ `findClosestHxOverlayInstance(context)?.hide(...)` ภายในเนื้อหาโอเวอร์เลย์
- ตัวจัดการเหตุการณ์และฟังก์ชันในพร็อพ `$` เป็นโค้ด ไม่ใช่ JSON ตัวจัดการเหตุการณ์ได้รับ `(event, model, context)`
- สไตล์เฉพาะสถานการณ์เป็นฮุก `data-hx-*` แบบเลือกใช้ที่ส่งผ่าน `$attrs` (เช่น `data-hx-label-input-embed` พร้อม `data-hx-label-input-prefix`/`-suffix` และ `data-hx-label-svg-icon`); ดูรูปแบบ `scenario-specific-style-hooks`
- รันไทม์: นำเข้า `@hxbl/components/hx-components.css` หนึ่งครั้งในรายการแอป `validatePage(tree)` คืนตัวรวบรวม; เรียก `.result()` เพื่อรับ `{valid, errors}` `renderRoot` ห่อด้วย `HxRoot`, `renderPage` เรนเดอร์โดยไม่ห่อ และต้นไม้ที่ไม่ถูกต้องคืนอิลิเมนต์ข้อผิดพลาด `<pre>` การตรวจสอบและข้อความคอนโซลคำแนะนำ AI `[hx-page]` เปิดใน dev/ปิดใน prod และแทนที่ได้ด้วย `configHxPageValidation({enabled})` / `configHxPageAiGuidance({enabled})` (`enabled: undefined` คืนค่าเริ่มต้น); ดูหัวข้ออ้างอิง `runtime`
- อย่าสร้างฟิลด์ที่ไม่อยู่ในรายการ ในโค้ด สร้างโหนดด้วยหนึ่งใน `authoring.factories` โดยใช้ `authoring.call`; ใน JSON ธรรมดา ส่งออบเจกต์โหนดโดยตรงด้วย `$nodeType`

## รูปแบบที่แนะนำ

`patterns` ระบุความสามารถเนทีฟของ HX พร้อมตัวอย่างที่เป็นรูปธรรม รายการคือ:

| รูปแบบ | เมื่อใดควรใช้ |
| --- | --- |
| `reactive-model-and-inherited-binding` | สร้างแบบฟอร์มหรือหน้าที่แก้ไขได้ซึ่งอ่านและเขียนข้อมูลแอปพลิเคชันแบบรีแอกทีฟ |
| `native-check-validation-and-label-wrapper` | ฟิลด์ฟอร์มต้องมีเลเบิล เครื่องหมาย/ทูลทิปแบบจำเป็น และข้อความตรวจสอบในบรรทัด |
| `form-value-conversion-and-commit` | ค่าโมเดลที่เก็บมีรูปร่างต่างจากค่าคอนโทรลที่แสดง หรือคอนโทรลต้องใช้เวลาส่งค่าแบบกำหนดเอง |
| `form-submit-and-check-dispatch` | ส่งแบบฟอร์ม บันทึกโอเวอร์เลย์ หรือรันการตรวจสอบแบบกำหนดขอบเขตหลังผูกฟิลด์ด้วย $check |
| `reactive-visibility-disabled-readonly` | ฟิลด์ ส่วน หรือการดำเนินการขึ้นอยู่กับค่าโมเดลอื่นโดยไม่เมานต์คอมโพเนนต์ใหม่ |
| `native-tooltip-and-label-tooltip` | อธิบายคอนโทรลหรือคำอธิบายเมื่อ hover |
| `overlay-templates-and-context` | แสดงไดอะล็อก ดรอว์เวอร์ การยืนยัน การแจ้งเตือน หรือทอสต์ |
| `data-table-with-criteria` | เรนเดอร์รายการพร้อมการเรียง การกรอง การค้นหาแบบ fuzzy การแบ่งหน้า หรือการดำเนินการส่วนท้าย |
| `table-nested-and-group-rows` | ตารางต้องมีแถวรายละเอียดที่ขยายได้ใต้แถวข้อมูล แถวสรุป/กลุ่ม หรือคอลัมน์ที่ตรึง |
| `table-inline-add-and-bulk-removal` | ตารางต้องสร้างแถวในบรรทัดหรือลบแบบกลุ่มในตัวพร้อม checkbox เลือกแถว |
| `dynamic-option-controls` | select, multi-select, checkbox/radio แบบกลุ่ม หรือเลเบิลตัวเลือกแบบอ่านอย่างเดียวต้องมีตัวเลือกคงที่ อะซิงก์ หรือขึ้นกับค่า |
| `layout-containers-and-model-propagation` | ประกอบการ์ด ส่วนหน้า กริด หรือแบบฟอร์มแบบแท็บ |
| `native-dom-groups-and-events` | โหนดต้องมีแอตทริบิวต์ HTML, CSS ในบรรทัด, ตัวจัดการเหตุการณ์ DOM หรือแอตทริบิวต์ data-* แบบรีแอกทีฟ |
| `content-slots-and-react-nodes` | เติม children, เลเบิล, เซลล์ตาราง, แท็บ, ตัวเลือก, tooltip หรือเนื้อหาส่วนท้ายด้วยข้อความธรรมดา ตัวเลข อิลิเมนต์ React หรือโหนดหน้าแบบซ้อน |
| `scenario-specific-style-hooks` | อินพุตต้องมีเลเบิล/ไอคอนคำนำหน้า/คำต่อท้ายที่ฝัง หรือสไตล์ทางภาพ data-hx-* เฉพาะสถานการณ์อื่น |
| `upload-format-and-datetime-fields` | เก็บไฟล์ ตัวเลข/จำนวนเต็ม/วันที่เวลาที่จัดรูปแบบ หรือค่าวันที่ปฏิทิน |
| `grid-layout-containers` | เลือกวิธีวาง children ภายในคอนเทนเนอร์แบบกริด (HxGrid, เนื้อหา panel, เนื้อหา tab, ตาราง และคอนเทนเนอร์ที่ไม่ใช่กริด) |
| `grid-column-span-defaults` | วาง children ภายในกริด เนื้อหา panel เนื้อหา tabs หรือรูทกริดของหน้า |
| `layout-spacing-and-extension` | เลือกค่า margin/padding/gap แทนที่ระยะห่างที่แน่นอน หรือขยายระบบโทเคน/slot ที่ตั้งไว้โดยไม่พังเลย์เอาต์ |
| `grid-rows-columns-and-cell-placement` | วางเซลล์บนแถว/คอลัมน์กริดที่ระบุ ขยายแถว หรือแก้แถว/คอลัมน์เลย์เอาต์ที่ยุบหรือล้น |
| `plain-text-props-not-label-nodes` | ส่งข้อความคงที่ให้พร็อพคอมโพเนนต์ที่รับเนื้อหาหน้า หรือตั้งส่วนหัว panel/tabs, ตัวแทน, ข้อความ และคีย์ตาราง/การแบ่งหน้า |
| `table-row-actions-and-row-height` | ใส่การดำเนินการหรือปุ่มในเซลล์เนื้อหาตาราง ใช้เนื้อหาส่วนท้ายกำหนดเอง หรือต้องการแถวตารางสูงขึ้น |
| `tabs-header-plain-text` | กำหนดส่วนหัวแท็บ โดยเฉพาะที่มีไอคอนหรือเลเบิลกำหนดเอง |
| `reactive-model-reads-and-repaint` | แก้ไขโมเดลรีแอกทีฟจากตัวจัดการเหตุการณ์ สลับแฟล็กที่ส่งผลต่อฟิลด์อื่น หรือแสดงค่าที่ได้มาจากฟิลด์โมเดล |
| `explicit-vertical-padding` | เพิ่ม padding หรือระยะห่างแนวตั้งให้คอนเทนเนอร์ flex/grid/box/panel/actions หรือโหนด HX อื่น |
| `actions-popup-width` | ใช้ดร็อปดาวน์ actions เป็นลูกเดี่ยวของคอนเทนเนอร์แบบบล็อก (box, เนื้อหา panel แบบบล็อก, กระแสบล็อกของหน้า) แทนภายในแถว flex |
| `page-visual-composition` | ประกอบหน้าหรือโชว์เคสที่สมจริงให้ดูเหมือนหน้าผลิตภัณฑ์ไม่ใช่ชุดทดสอบคอมโพเนนต์ |
| `layout-tokens-and-component-metrics` | เลือกขนาดเริ่มต้น ช่องว่าง padding ความสูงแถว/ส่วนหัว ความกว้างป็อปอัป และการจัดแนวสำหรับหน้าจริง |
| `ero-model-path-and-array-gotchas` | ผูกและแก้ไขโมเดลรีแอกทีฟ ERO สมัครสมาชิกการเปลี่ยนแปลง และทำงานกับอาร์เรย์หรือพาธซ้อน |
| `page-initializer-and-states` | บูตสแตรปหน้าที่ต้องมีการอนุญาต พารามิเตอร์หน้า หรือโมเดลอะซิงก์ก่อนเรนเดอร์ และจัดการสถานะกำลังโหลด/ข้อผิดพลาดที่ขอบหน้า |
| `runtime-validation-and-render-config` | ตรวจสอบต้นไม้ที่สร้าง เมานต์หน้าในแอป หรือสลับการตรวจสอบหน้าและคำแนะนำ AI ใน dev หรือโปรดักชัน |
| `host-settings-and-extension-apis` | กำหนดค่าเริ่มต้น HX ส่วนกลาง ห่อแอปโฮสต์ด้วย HxRoot หรือสร้างคอมโพเนนต์ React/โหนดกำหนดเองของโฮสต์ด้วยฮุกและยูทิลิตี้ที่ส่งออก |
| `panel-layout-and-collapse` | สร้างส่วนที่พับได้หรือคอนเทนเนอร์คล้ายการ์ดด้วย HxPanel |
| `tabs-layout-and-body-container` | ประกอบหน้าแบบแท็บและควบคุมขนาด/เลย์เอาต์ส่วนหัว/เนื้อหาแท็บ |
| `table-layout-metrics-and-columns` | ปรับขนาดตาราง ความกว้างคอลัมน์ การเลื่อน ส่วนหัว ดัชนีแถว หรือเลย์เอาต์ส่วนท้าย |
| `form-control-sizing-and-commit` | จัดเลย์เอาต์แบบฟอร์มและปรับขนาด input/select/date-time/checkbox/radio ตัวแทน และเวลาส่งค่า |
| `overlay-and-popup-sizing` | ปรับขนาดไดอะล็อก ดรอว์เวอร์ การแจ้งเตือน ทอสต์ ป็อปอัป actions/select และ tooltip และจัดการโฟกัสโอเวอร์เลย์ |
| `keyboard-and-focus-behavior` | ออกแบบแบบฟอร์ม เมนู แท็บ การแบ่งหน้า หรือโอเวอร์เลย์ที่มีพฤติกรรมแป้นพิมพ์และโฟกัสคาดเดาได้ |
| `upload-io-and-validation` | สร้างคอนโทรลอัปโหลดไฟล์พร้อมการตรวจสอบ ความคืบหน้า ลองใหม่ และดูตัวอย่าง |
| `date-time-formats-and-calendars` | สร้างฟิลด์วันที่ เวลา หรือวันที่เวลาพร้อมรูปแบบ ปฏิทิน locale หรือการตรวจสอบ |
| `styling-tokens-slots-and-rtl` | แทนที่รูปภาพคอมโพเนนต์ ใช้โทเคน หรือสร้างหน้าที่รองรับ RTL/ธีม |
| `enterprise-page-shell-and-breadcrumbs` | ออกแบบหน้าองค์กรภายในที่ต้องมีชื่อหน้า การนำทางแบบเบรดครัมบ์ แผงเนื้อหา และโครมหน้าที่สอดคล้อง |
| `enterprise-layout-columns-and-panels` | จัดเลย์เอาต์แบบฟอร์มองค์กร หน้ารายละเอียด หรือแดชบอร์ดด้วยฟิลด์ 3 หรือ 4 คอลัมน์และแผงกลุ่มหลายแผง |
| `sticky-bottom-action-bar` | หน้าแบบฟอร์ม รายละเอียด หรือแก้ไขต้องมีการดำเนินการหลักและรองที่ตรึงไว้ด้านล่างของวิวพอร์ตหรือคอนเทนเนอร์เลื่อน |
| `spec-or-chat-to-page-delivery-workflow` | เปลี่ยนสเปกที่เป็นลายลักษณ์ คำอธิบายผู้ใช้ หรือคำขอแชตอย่างไม่เป็นทางการให้เป็นหน้าผลิตภัณฑ์ HX ที่เสร็จสมบูรณ์ — คู่มือระดับบนที่ประกอบรูปแบบเวิร์กโฟลว์และ DSL อื่น |
| `audience-and-background-calibration` | ตอนเริ่มต้นของการสนทนาเกี่ยวกับการออกแบบหน้าหรือการช่วยเขียนโค้ด ก่อนถามคำถามความต้องการหรือเสนอเลย์เอาต์ |
| `spec-to-design-json-first` | เริ่มหน้าใหม่จากสเปกผลิตภัณฑ์ คำอธิบายผู้ใช้ คำอธิบายภาพหน้าจอ หรือสัญญา API |
| `design-discovery-qa` | ความต้องการสั้นหรือคลุมเครือ; ถามก่อนล็อกการออกแบบหน้า โครงสร้าง JSON และ UI |
| `loading-empty-error-no-permission-states` | ทำให้หน้าจัดการสถานะกำลังโหลด ว่าง ข้อผิดพลาด และไม่มีสิทธิ์แทนเฉพาะเส้นทางที่สำเร็จ |
| `responsive-narrow-layout-without-breakpoints` | ทำให้หน้าองค์กรใช้งานได้บนโฮสต์แคบหรือฝังตัวเมื่อ DSL ไม่มีพร็อพ breakpoint |
| `accessibility-labels-focus-keyboard` | ออกแบบแบบฟอร์ม แถบเครื่องมือ โอเวอร์เลย์ และตารางที่ต้องใช้งานได้ด้วยแป้นพิมพ์และเทคโนโลยีช่วยเหลือ |
| `destructive-confirmation-and-feedback` | หน้ามีการลบ ปิดใช้งาน รีเซ็ต ส่ง หรือการดำเนินการเสี่ยงอื่นที่ต้องมีการยืนยันและข้อความตอบกลับความสำเร็จ/ข้อผิดพลาดที่ชัดเจน |
| `list-page-toolbar-filters-and-bulk-actions` | สร้างหน้ารายการ/ตารางองค์กรพร้อมตัวกรอง การเรียง การค้นหา การแบ่งหน้า การดำเนินการแถว และการลบแบบกลุ่มที่ปลอดภัย |
| `visual-verification-loop` | หลังสร้างหรือแก้ไขหน้า ก่อนบอกผู้ใช้ว่าเสร็จแล้ว |
| `i18n-setup-and-language-switching` | สร้างหน้าที่ต้องแสดงหลายภาษาและให้ผู้ใช้สลับภาษาตอนรันไทม์ |
| `theme-switching-and-built-in-skins` | รองรับธีมโหมดสว่าง โหมดมืด ตามระบบ หรือกำหนดเองในหน้าของแอปพลิเคชัน |
| `custom-skin-token-overrides` | สร้างธีมแบรนด์ สกินกำหนดเอง หรือจัดสไตล์ภูมิภาคของหน้าใหม่โดยไม่เขียน CSS เฉพาะคอมโพเนนต์ |
| `realistic-showcase-story` | สร้างเดโมหรือสถานการณ์ Storybook ที่รวมเป็นหนึ่งเดียวซึ่งทดสอบแค็ตตาล็อกทั้งหมด |
| `escape-hatch-hxc-and-rc` | คอมโพเนนต์ HX ยังไม่มี constructor หน้าเชิงความหมาย หรือหน้าต้องมีคอมโพเนนต์ React มาตรฐานหรือแท็กเนทีฟในต้นไม้ |
| `custom-page-node-registration` | โปรเจกต์โฮสต์ต้องมีชนิดโหนดหน้าจัดการเองพร้อมการตรวจสอบและเรนเดอร์ของตัวเองเกินกว่า hxc และ rc |
| `page-testing-and-verification` | เขียนยูนิต อินทิเกรชัน หรือ smoke test ของ story สำหรับหน้าที่สร้างด้วย @hxbl/page |
| `debugging-invalid-page-trees` | validatePage รายงานโหนดที่ไม่ถูกต้อง หรือ renderPage/renderRoot คืนอิลิเมนต์ข้อผิดพลาด `<pre>` แทนหน้า |
| `static-page-files-and-separated-functions` | จัดโครงสร้างไฟล์ซอร์สของหน้า: ทำให้เลย์เอาต์ ฟังก์ชันเฉพาะของหน้า และการเรียกระยะไกลแบบ static เท่าที่ทำได้ และแยกไฟล์ตามหน้า |

`example` ของแต่ละรูปแบบเป็นสตริงโค้ดกะทัดรัดที่แสดงการรวมที่แนะนำ

## คำศัพท์มาจากที่ใด

ไดเรกทอรี `ai/` เป็นชั้นที่หันหน้าไปทาง AI ของ `@hxbl/page` มันอยู่นอก `src` เพราะไม่ใช่รันไทม์ของแพ็กเกจ; การบิลด์เขียนไปที่ `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (เผยแพร่เฉพาะ `vocabulary.json` ใต้ `dist/ai/`) รูทของแพ็กเกจยังจัดส่ง `AGENTS.md` และส่วน `For AI agents` ใน README ที่ชี้ไปยังคำศัพท์

| พาธ | วัตถุประสงค์ |
| --- | --- |
| `ai/types.ts` | สัญญาของ manifest: `NodeSpec`, `NodeFieldSpec`, `NodeAuthoring`, `FieldEntry`, `NodeFields`, `ElementBase`, `TypeValues`, `UsagePattern` |
| `ai/field.ts` | helper สำหรับรายการตารางฟิลด์แบบเลือกได้และจำเป็น |
| `ai/registry.ts` | registry ของสเปก (`registerNodeSpec`, `nodeSpecs`) ที่สะท้อน registry โหนดของรันไทม์ |
| `ai/vocabulary.ts` | Builds the split JSON assets, deduplicates shared fields/type aliases and assembles guide, patterns, reference, examples and API data. |
| `ai/reference.ts` | Structured reference topics (tokens, containers, components, data-model, styling, i18n, styling-hooks, field-semantics, native-capabilities, type-shapes), node catalog, composition and skill materialization data. |
| `ai/api.ts` | Complete catalog of public runtime exports from `@hxbl/data`, `@hxbl/components` and `@hxbl/page` grouped by package and usage scenario. |
| `ai/page-examples.ts` | ตัวอย่างหน้า design JSON -> DSL ทั้งหมดสี่แบบ |
| `ai/spec/base.ts` | ฐานอิลิเมนต์และค่าชนิดร่วม (`HxColor`, `HxGap`, ...) |
| `ai/spec/common.ts` | คำอธิบายฟิลด์ร่วม (`$model`, `$field`, `$visible`, `$change`, `$disabled`, `$readonly`, พร็อพขนาด/ระยะห่าง/เซลล์, DOM groups, tooltip, ฟิลด์ with-check และ with-label) |
| `ai/spec/groups.ts` | กลุ่มชื่อฟิลด์ร่วมที่ใช้ร่วมกันเพื่อให้ทุกโหนดประกาศบล็อกร่วมที่คอมโพเนนต์ของมันรองรับพอดี |
| `ai/builder/std.ts` | `composeFields` และ `markRequired` ประกอบรายการฟิลด์ของโหนด |
| `ai/components/<name>/` | หนึ่งไดเรกทอรีต่อโหนด: `fields.ts` เป็นตารางฟิลด์ที่ดูแลด้วยมือ; `builder.ts` บันทึกและลงทะเบียน `NodeSpec` ของมัน; `index.ts` ส่งออกทั้งสองซ้ำ |
| `ai/components/index.ts` | หนึ่งเนมสเปซต่อโหนดตามลำดับการลงทะเบียนของคำศัพท์ |
| `ai/write.ts` | Writes `dist/ai/{vocabulary,patterns,reference,page-examples,api}.json` (called by the build). |
| `ai/README.md` | บันทึกการเขียนสำหรับชั้น AI (ไม่คัดลอกลง `dist/`) |
| `AGENTS.md` | คู่มือเข้าของเอเจนต์ AI ที่รูทแพ็กเกจ จัดส่งพร้อมแพ็กเกจ |

แต่ละโหนดรับฟิลด์สามชนิด:

- **พร็อพของคอมโพเนนต์** — ตารางฟิลด์ที่ดูแลด้วยมือและตรวจทานเหมือนโค้ด เก็บซิงก์กับชนิดพร็อพของคอมโพเนนต์ เมื่อพร็อพคอมโพเนนต์เปลี่ยน ให้อัปเดต `fields.ts` ของมันในการเปลี่ยนแปลงเดียวกัน
- **พร็อพร่วม Hx และ DOM groups** — อธิบายครั้งเดียวใน `ai/spec/common.ts`; ตารางฟิลด์ของโหนดระบุว่าชื่อร่วมใดสืบทอดผ่านกลุ่ม
- **ความหมายการเขียน** — เขียนต่อโหนดใน `ai/components/<name>/builder.ts`: คำอธิบาย การอ้างอิงอิลิเมนต์ รายการแฟกทอรี ลายเซ็นการเรียก หมายเหตุ และตัวอย่างตามลำดับ

`test/ai-spec.test.ts` ยืนยันว่ารายการฟิลด์ของทุกโหนดครอบคลุมฟิลด์ของมันบวกรายการร่วมพอดี — ไม่ขาด ไม่เกิน — และ required/optional ยังแยกกันอยู่เสมอ ฐานอิลิเมนต์ทุกตัวมีอยู่ และรูปแบบการใช้งานทุกอันมีรูปแบบถูกต้อง `test/acceptance.test.ts` ยืนยันว่าทุกโหนดมี fixture constructor/เรนเดอร์ ทุกฟิลด์ปฏิเสธค่าที่ไม่ถูกต้องด้วยข้อผิดพลาดที่ระบุชื่อฟิลด์ และพร็อพทางภาพ/รีแอกทีฟร่วมเรนเดอร์แอตทริบิวต์ข้อมูลของพวกมัน

## Bootstrap, Split Assets and CLI

**AI agents: read `bootstrap.md` first, then load only the slice you need.**
The package ships a compact `bootstrap.md` with stable-id MUST/SHOULD rules,
both output modes (TypeScript factory DSL and plain JSON node trees), the page
workflow and CLI examples.

```
@hxbl/page/ai/bootstrap.md
@hxbl/page/ai/schema.json
@hxbl/page/ai/nodes/index.json        # -> nodes/<name>.json (resolved fields)
@hxbl/page/ai/patterns/index.json     # -> patterns/<name>.json
@hxbl/page/ai/api/index.json          # -> api/<package>.json
@hxbl/page/ai/vocabulary.json         # combined form, includes rules[]
```

`nodes/<name>.json` files are fully resolved: every field already carries
`type`, `description`, `required`/`optional`, `values`, `default`, `defaultConfig`
and authoring `factories`/`call`/`examples`, plus the element `bases` and used
`types`, so no `shared_fields` join is required. Use `patterns/index.json` to
pick a recipe by tags/when and read only its pattern file. Use `api/index.json`
to confirm an export before calling it. `schema.json` is a JSON Schema for plain
JSON page trees.

Strict validation is enabled outside production: `validatePage(tree).result()`
reports unknown top-level fields as
`Property[<field>] is not a valid field of <nodeType>` with the valid field list
and a `Did you mean "..."?` suggestion. Override with
`configHxPageValidation({enabled, strict})`.

The `hx-page-ai` CLI reads the same assets on demand:

```bash
hx-page-ai node $hx-table
hx-page-ai pattern --tag table
hx-page-ai api HxSettings
hx-page-ai rules
hx-page-ai schema
hx-page-ai validate page.json
hx-page-ai init
hx-page-ai skills
```

`init` writes `HX_PAGE_AI.md`, `hx-page-ai.schema.json` and an `AGENTS.md`
section into the current project; `skills` materializes per-pattern skill files
under `.hx-page-ai/skills/`.

import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`# ถ้าข้อมูลคือสถานะ หน้าคือ DSL และทั้งสแตกมุ่งเน้น AI ล่ะ?

*ไม่มีการคัดลอก useState ไม่มีการซิงก์ useEffect ไม่ต้องต่อท่อ useRef มีเพียงโมเดลรีแอกทีฟ การผูกอัตโนมัติ DSL ของหน้า — และคำศัพท์ที่ AI agent อ่านได้*

*เผยแพร่ด้วยที่ [Medium](https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad)*

มีไลบรารีคอมโพเนนต์ React อยู่แล้วมากมาย บางตัวออกแบบอย่างสวยงาม บางตัวมีคอมโพเนนต์หลายร้อยตัว บางตัวมาพร้อม primitive ด้านการเข้าถึงที่คุณต้องการครบ การเพิ่มอีกตัวต้องมีเหตุผลที่ดีกว่า "ตัวที่มีอยู่ไม่ตรงรสนิยมเรา"

HX คือคำตอบของเราต่อคำถามนั้น: **ข้อมูลคือสถานะ และหน้าคือ DSL** มันมีอยู่ด้วยเหตุผลเดียว — **ไลบรารีคอมโพเนนต์ React ส่วนใหญ่ทิ้งส่วนที่ยากไว้ให้แอปพลิเคชัน**

พวกมันให้ปุ่ม อินพุต ตาราง และไดอะล็อกแก่คุณ จากนั้นแอปพลิเคชันต้องตัดสินว่าข้อมูลอยู่ที่ไหน ฟิลด์ฟอร์มไปถึงมันอย่างไร ข้อความตรวจสอบความถูกต้องไปถึงฟิลด์อย่างไร ปุ่มที่ถูกปิดใช้งานรู้ได้อย่างไรว่าฟอร์มไม่ถูกต้อง ตารางกับฟอร์มซิงก์กันอย่างไร และจะกันไม่ให้ทั้งหมดกลายเป็นกอง \`useState\`, \`onChange\` และฮุก \`useEffect\` ได้อย่างไร โค้ดเชื่อมต่อนั้นคือที่ที่แอปพลิเคชัน React องค์กรส่วนใหญ่ใช้เวลา — และที่ที่บั๊กส่วนใหญ่อยู่

HX มีจุดยืนในคำถามนั้นแทนที่จะปล่อยให้เปิด มันไม่ใช่แค่ชุดวิดเจ็ต; มันคือสแตกเล็ก ๆ ของแนวคิดสี่ข้อที่เชื่อมกัน:

1. **Reactive Model** — เลเยอร์ข้อมูลที่ไม่ขึ้นกับเฟรมเวิร์ก พร้อมเหตุการณ์การเปลี่ยนแปลงที่ระบุด้วยพาธ
2. **Auto Binding** — คอมโพเนนต์อ่านและเขียนโมเดลผ่าน \`$model\` และ \`$field\`
3. **Stateless React** — สถานะธุรกิจอยู่ในโมเดล ไม่ใช่ในคอมโพเนนต์
4. **DSLilize** — ทั้งหน้าสามารถอธิบายเป็นต้นไม้ข้อมูลที่อ่านได้

แนวคิดทั้งสี่คือเหตุผลที่ไลบรารีมีอยู่ ทุกอย่างอื่นตามมาจากมัน — รวมถึงเลเยอร์ที่มุ่งเน้น AI: เพราะหน้าคือต้นไม้ข้อมูลที่มีคำศัพท์ที่จัดส่งและทดสอบแล้ว มนุษย์หรือ agent สามารถสร้างและตรวจสอบมันเทียบกับสัญญาเดียวกันได้ พวกมันยังเปลี่ยนวิธีที่ทีมองค์กรแบ่งงาน: นักออกแบบหรือนักวิเคราะห์ธุรกิจสามารถอธิบายหน้าในต้นไม้เดียวกันที่โปรแกรมเมอร์ขยายต่อในที่เดิมภายหลังโดยไม่ต้องเขียนใหม่

## ปัญหาโค้ดเชื่อมต่อ

นี่คือฟอร์ม React ทั่วไป — รูปแบบที่นักพัฒนา React ทุกคนเขียนมาหลายร้อยครั้ง:

\`\`\`tsx
const [user, setUser] = useState({name: '', email: ''});

<Input
  value={user.name}
  onChange={event => setUser({...user, name: event.target.value})}
/>
<Input
  value={user.email}
  onChange={event => setUser({...user, email: event.target.value})}
/>
\`\`\`

มันเริ่มเล็ก ๆ แล้วคุณเพิ่มไลบรารีแบบฟอร์มเพื่อจัดการการตรวจสอบความถูกต้อง สโตร์ร่วมเพื่อซิงก์สองแผง derived state หรือ \`useEffect\` เพื่อปิดใช้งานปุ่มเมื่อฟิลด์ว่าง สำเนาข้อมูลแถวสำหรับตาราง และการกระทำ reset ที่ต้องจำทุกฟิลด์ แต่ละสำเนาของสถานะเป็นอีกจุดที่ค่าอาจคลาดเคลื่อน

ไม่มีอะไรในนี้เป็นการวิจารณ์ React โมเดลคอมโพเนนต์แบบควบคุมของ React นั้นเรียบง่ายและคาดเดาได้ แต่หมายความว่าไลบรารีคอมโพเนนต์ที่สร้างบนมันทุกตัวต้องส่งปัญหาการต่อสายเดียวกันกลับไปให้แอปพลิเคชัน

HX แก้มันในเลเยอร์ข้อมูล

## 01 — โมเดลรีแอกทีฟ

\`@hxbl/data\` คือโมเดลรีแอกทีฟแบบ proxy พร้อม **เหตุการณ์การเปลี่ยนแปลงที่ระบุด้วยพาธ** คุณสร้างอ็อบเจกต์ธรรมดา ห่อด้วย \`reactive()\` แล้วแก้ไขเหมือน JavaScript ปกติ:

\`\`\`ts
import {reactive, ERO} from '@hxbl/data';

const order = reactive({
  customer: {name: 'Ada Lovelace', email: 'ada@example.com'},
  amount: 1250.5
});

ERO.on(order, 'customer.name', event => {
  console.log(\`\${event.pathToRoot}: \${event.oldValue} -> \${event.newValue}\`);
});

order.customer.name = 'Grace Hopper';
\`\`\`

เหตุการณ์ถือพาธ (\`customer.name\` หรือ \`items.[0].quantity\`) ค่าเก่า และค่าใหม่ ไวลด์การ์ดก็ใช้ได้: \`customer.*\` เฝ้าดูทั้ง subtree, \`*\` เฝ้าดูทุกอย่าง อาร์เรย์ก็รีแอกทีฟเช่นกัน ดังนั้น \`push\`, \`splice\`, \`sort\` และเพื่อน ๆ จึงส่งการเปลี่ยนแปลง

ไม่มีสถานะ React เกี่ยวข้องในระดับนี้ โมเดลคือสโตร์ที่แก้ไขได้ซึ่งอ่านแบบซิงโครนัสได้จากทุกที่ — ตัวจัดการเหตุการณ์ ฟังก์ชันตรวจสอบความถูกต้อง เซอร์วิส หรือการทดสอบ — โดยไม่ต้องถาม React ถึงค่าปัจจุบัน

## 02 — การผูกอัตโนมัติ

คอมโพเนนต์ผูกกับโมเดลนั้นโดยตรง:

\`\`\`tsx
<HxInput $model={order} $field="customer.name" />
<HxLabel $model={order} $field="customer.name" />
\`\`\`

ไม่ต้องเขียนคู่ \`value\` / \`onChange\` การพิมพ์ในอินพุตจะเขียนผ่าน proxy และคอมโพเนนต์ทุกตัวที่สมัครรับพาธนั้นจะอัปเดต — ไม่ว่าจะอยู่ข้างอินพุต ในแท็บอื่น ในเซลล์ตาราง หรือในแถบเครื่องมือที่ขึ้นกับมัน ไม่ต้องใช้คอนเท็กซ์ร่วม event bus หรือการเรนเดอร์พาเรนต์ใหม่; การซิงก์ข้ามคอมโพเนนต์เกิดจากระบบเหตุการณ์ของโมเดล

\`$model\` ยัง **สืบทอดลงต้นไม้** ตั้งครั้งเดียวบนคอนเทนเนอร์ แล้วลูกหลานต้องการเพียง \`$field\`:

\`\`\`tsx
<HxPanel $model={order} $field="customer">
  <HxInput $field="name" />
  <HxInput $field="email" />
</HxPanel>
\`\`\`

สถานะรีแอกทีฟเป็นส่วนหนึ่งของเรื่องการผูกเดียวกัน \`$visible\`, \`$disabled\` และ \`$readonly\` รับบูลีน ฟังก์ชัน หรือตัวเฝ้าดู \`{on, handle}\` ที่ประเมินใหม่เมื่อพาธที่เฝ้าดูเปลี่ยน ปุ่มสามารถขึ้นกับว่า \`customer.name\` ไม่ว่าง; ฟิลด์สามารถกลายเป็นอ่านอย่างเดียวเมื่อ \`order.locked\` เปลี่ยน การตรวจสอบความถูกต้องประกาศด้วย \`$check\` และทำงานผ่านโมเดลรีแอกทีฟเดียวกัน

ผลลัพธ์คือโมเดลเดียว รูปแบบการผูกเดียว และไม่มีเลเยอร์ต่อสายระหว่างกัน

## 03 — React แบบไม่มีสถานะ

นี่คือแนวคิดที่คนมักเข้าใจผิด ดังนั้นควรพูดให้แม่น: **ข้อมูลคือสถานะ**

"Stateless React" ไม่ได้หมายความว่าแอป React ไม่มีสถานะเลย มันหมายความว่า **สถานะธุรกิจไม่ได้อยู่ภายในสถานะของคอมโพเนนต์** โมเดลเป็นเจ้าของมัน คอมโพเนนต์เป็นตัวเรนเดอร์เล็ก ๆ ที่สมัครรับพาธที่ตนแสดงและเขียนพาธที่ตนแก้ไข \`useState\` ของ React สงวนไว้สำหรับเรื่อง UI เท่านั้น เช่นป็อปอัปที่เปิดหรือแถวที่ hover

นั่นมีผลในทางปฏิบัติ:

- ฟอร์มไม่ได้ถือสำเนาของเรกคอร์ดที่กำลังแก้ไข
- ตารางไม่ได้ถือสำเนาของแถวที่มันเรนเดอร์
- แถบเครื่องมือไม่จำเป็นต้องส่งพร็อพผ่านสี่ชั้นเพียงเพื่อรู้ว่าฟอร์มถูกต้องหรือไม่
- การ reset คือการแก้ไขโมเดล ไม่ใช่การทัวร์สถานะท้องถิ่นของทุกคอมโพเนนต์

ไลบรารียังใช้ React ตามปกติ: มันเป็นคอมโพเนนต์ React 18/19 ธรรมดา เรนเดอร์โดย React พร้อมฮุกและคอนเท็กซ์เมื่อการใช้งานต้องการ ความต่างคือแหล่งความจริงอยู่ที่ไหน โมเดลการเรนเดอร์ของ React ไม่เปลี่ยน; คอมโพเนนต์สมัครรับพาธอย่างชัดเจนและอัปเดตเฉพาะเมื่อพาธที่ตนสนใจเปลี่ยน

สิ่งยังทำให้โมเดลง่ายต่อการทดสอบ คุณสามารถแก้ไขมัน เรียก validator และยืนยันผลลัพธ์โดยไม่ต้องเมานต์ต้นไม้คอมโพเนนต์

## 04 — การทำเป็น DSL

ถ้าข้อมูลคือสถานะ คำถามถัดไปก็เป็นธรรมชาติ: ทำไมหน้าจึงต้องเป็น JSX ที่ต่อสายด้วยมือ?

HX จัดส่งแพ็กเกจที่สอง \`@hxbl/page\` ซึ่งอธิบายหน้าเป็น **ต้นไม้ข้อมูลธรรมดาที่อ่านได้** หน้าจะดูเหมือนหน้า:

\`\`\`ts
import {page, flex, grid, input, select, table, button, label, renderPage} from '@hxbl/page';

const tree = page.flex.vertical({gapY: 'md', $model: order}, [
  grid.c12({gapX: 'md'}, [
    input({$field: 'customer.name', $label: 'Customer', gridColumnSpan: 6}),
    select({$field: 'priority', $label: 'Priority', gridColumnSpan: 6, options: priorityOptions}),
    table({
      $field: 'items',
      gridColumnSpan: 12,
      headers: [{title: 'SKU'}, {title: 'Item'}, {title: 'Qty'}],
      columns: [
        {content: label({$field: 'sku'})},
        {content: label({$field: 'name'})},
        {content: label({$field: 'quantity'})}
      ]
    })
  ]),
  button('Submit', {color: 'primary', $events: {onClick: submit}})
]);

const element = renderPage(tree);
\`\`\`

ชื่อเดียวกับที่คุณรู้จักจากไลบรารีคอมโพเนนต์ — \`$model\`, \`$field\`, \`$visible\`, \`$disabled\`, \`$check\`, \`$change\` — ทำงานในระดับต้นไม้ constructor คืนอ็อบเจกต์ธรรมดาและไม่เรนเดอร์อะไรเอง รันไทม์ตรวจสอบต้นไม้และเรนเดอร์ผ่านคอมโพเนนต์ \`@hxbl/components\` จริงตัวเดียวกัน

"DSLilize" คือกริยาที่เราใช้เรียกสิ่งนี้: การเปลี่ยนหน้าเป็นคำอธิบายที่อ่านได้และทำให้เป็นอนุกรมได้ มันยังเป็น TypeScript ยังถูกตรวจโดยคอมไพเลอร์ ยังเป็น React ใต้ชั้น — แต่เลเยอร์การประกอบคือข้อมูล

ทำไมสิ่งนั้นจึงสำคัญ?

- **หน้าอ่านเหมือนผลลัพธ์** เลย์เอาต์ ฟิลด์ ตาราง และการดำเนินการมองเห็นได้ในต้นไม้ย่อหน้าหนึ่งแทนที่จะกระจายในไฟล์คอมโพเนนต์
- **ทั้งหน้าใช้โมเดลเดียว** การผูก การตรวจสอบความถูกต้อง สถานะรีแอกทีฟ และการดำเนินการสืบทอดจากราก
- **ตรวจสอบได้ในฐานะข้อมูล** เพราะต้นไม้เป็นอ็อบเจกต์ธรรมดา เครื่องมือจึงเดิน ตรวจสอบ หรือสร้างมันได้
- **ออกแบบมาให้เครื่องมืออ่านได้** เพราะต้นไม้เป็นข้อมูลธรรมดา จึงสามารถตรวจสอบ ตรวจความถูกต้อง ทำให้เป็นอนุกรม หรือสร้างได้ — รวมถึงโดย AI agent หัวข้อถัดไปอธิบายว่ามันทำงานอย่างไร

เราไม่เถียงว่าทุกแอปพลิเคชันต้องเขียนหน้าเป็นต้นไม้ \`@hxbl/components\` ยังเป็นไลบรารีคอมโพเนนต์ React ปกติ และ DSL มีทางออก (\`hxc\` / \`rc\`) สำหรับคอมโพเนนต์ React หรือแท็กเนทีฟใด ๆ แต่สำหรับหน้าองค์กรที่เน้นฟอร์มและตาราง การอธิบายหน้าเป็นข้อมูลลบอีกชั้นของโค้ดเชื่อมต่อออก

## จากนักออกแบบหรือ BA สู่โปรดักชัน โดยไม่ต้องเขียนใหม่

หนึ่งในการส่งต่องานที่แพงที่สุดในทีมซอฟต์แวร์องค์กรเกิดขึ้นระหว่างคนที่เข้าใจหน้าธุรกิจกับคนที่นำไปใช้งาน

นักวิเคราะห์ธุรกิจหรือนักออกแบบรู้ว่าหน้าคำสั่งซื้อควรมีอะไร: ฟิลด์ใดอยู่ด้วยกัน ฟิลด์ใดอ่านอย่างเดียวหลังส่ง ตารางอยู่ใต้ฟอร์มอย่างไร การดำเนินการใดเปิดไดอะล็อกยืนยัน ข้อความตรวจสอบความถูกต้องใดปรากฏเมื่อชื่อลูกค้าสั้นเกินไป พวกเขาแสดงสิ่งนั้นในตั๋ว เฟรม Figma สเปรดชีต หรือการประชุม จากนั้นนักพัฒนาก็แปลเป็น React: ต้นไม้คอมโพเนนต์ สถานะ ตัวจัดการ การตรวจสอบความถูกต้อง โอเวอร์เลย์ ข้อกำหนดเปลี่ยน เฟรม Figma เปลี่ยน ตั๋วถูกอัปเดต — และการใช้งาน React ถูกแปลอีกครั้ง ทุกขั้นการแปลสูญเสียรายละเอียด และคนที่ใส่ใจกฎธุรกิจอ่านโค้ดที่กฎนั้นอยู่ไม่ได้

HX เปลี่ยนสื่อของการส่งต่องานนั้น

เพราะหน้าคือต้นไม้ธรรมดาของโหนดที่มีเอกสาร นักออกแบบหรือ BA สามารถอธิบายมันได้โดยตรง — ด้วยมือ โดยแก้ไฟล์ JSON ออกแบบ หรือกับผู้ช่วย AI ที่อ่านคำศัพท์ที่จัดส่ง พวกเขาทำงานกับแนวคิดเดียวกับการใช้งาน: \`flex.vertical\`, \`grid.c12\`, \`input\` ที่มี \`$label\`, \`table\` ที่มีนิยามคอลัมน์, \`button\` ที่ \`$events\` เปิดไดอะล็อก ผลลัพธ์ไม่ใช่ mockup ที่ต้องเขียนใหม่ภายหลัง มันคือคำอธิบายหน้าที่อ่านได้ซึ่งแสดงโครงสร้าง เลเบิล เลย์เอาต์ และเจตนาการโต้ตอบอยู่แล้ว

จากนั้นโปรแกรมเมอร์รับต้นไม้เดียวกันและขยายต่อในที่เดิม:

- ผูก \`$model\` ที่รากและเพิ่มพาธ \`$field\`;
- เพิ่มการตรวจสอบความถูกต้อง \`$check\`, กฎ \`$visible\` / \`$disabled\` / \`$readonly\` และตัวเฝ้าดู \`$change\`;
- แนบตัวจัดการเหตุการณ์จริงผ่าน \`$events\` และ API \`context\` (\`overlay\`, \`checks\`, \`language\`, \`theme\`);
- แทนที่ตัวเลือก placeholder ด้วยแหล่งข้อมูลไดนามิก เชื่อมการแบ่งหน้า ต่อ overlay และ toast;
- เพิ่มทางออก \`hxc\` / \`rc\` เมื่อต้องการคอมโพเนนต์ React กำหนดเอง

ไม่มีอะไรถูกทิ้งระหว่างสองขั้นตอน diff ระหว่าง "คำอธิบายของ BA" กับ "หน้าสู่โปรดักชัน" คือตรรกะธุรกิจเอง — การผูก การตรวจสอบความถูกต้อง ตัวจัดการ ข้อมูล — ไม่ใช่การเขียนใหม่จากสิ่งประดิษฐ์ทางภาพเป็นโมเดลการเขียนโปรแกรมอื่น นักออกแบบยังอ่านต้นไม้ได้หลังโปรแกรมเมอร์ทำเสร็จ BA ตรวจสอบได้ว่ากฎที่ขออยู่ตรงที่ตั้งใจหรือไม่ เมื่อข้อกำหนดเปลี่ยน การเปลี่ยนแปลงเกิดขึ้นในที่ที่อ่านได้แห่งเดียว และ \`validatePage(tree)\` รายงานข้อผิดพลาดเชิงโครงสร้างพร้อมพาธโหนดที่แน่นอนก่อนใครเปิดเบราว์เซอร์

การแบ่งงานนี้ไม่ใช่เรื่องการแทนที่นักออกแบบหรือนักพัฒนา นักออกแบบยังเป็นเจ้าของการออกแบบทางภาพ ความละเอียดของการโต้ตอบ และดีไซน์ซิสเต็ม; นักพัฒนายังเป็นเจ้าของสถาปัตยกรรม การไหลของข้อมูล ประสิทธิภาพ และคุณภาพโปรดักชัน สิ่งที่หายไปคือเลเยอร์การแปลที่สูญเสียข้อมูลระหว่าง "หน้าที่หมายความว่าอะไร" กับ "หน้าคืออะไร" ต้นไม้หน้าคือทั้งสองอย่าง นั่นคือส่วนที่ทีมองค์กรจำนวนมากขาดหายไป: คำอธิบายหน้าจอที่ใช้ร่วมกันและรันได้ซึ่งอยู่รอดจากการส่งต่อจากภาษาธุรกิจไปยังโค้ดโปรดักชัน


## มุ่งเน้น AI โดยการออกแบบ

ตอนนี้หลายไลบรารีเพิ่ม "การรองรับ AI" เป็นตัวห่อบาง ๆ: prompt หน้าอกสาร หรือบางทีเซิร์ฟเวอร์ MCP HX ปฏิบัติต่อ AI agent ในฐานะผู้บริโภคชั้นหนึ่งของสถาปัตยกรรมเดียวกัน เพราะแนวคิดสี่ข้อข้างต้นสร้างสิ่งที่ agent ทำงานด้วยได้ดีเป็นพิเศษอยู่แล้ว: **คำศัพท์จำกัดและต้นไม้ข้อมูลที่ตรวจสอบได้ก่อนเรนเดอร์**

เลเยอร์ที่หันหน้าให้ AI จัดส่งภายใน \`@hxbl/page\` เป็นไฟล์ JSON เดียว ส่งออกที่ \`@hxbl/page/ai/vocabulary.json\` มันไม่ใช่ข้อความเอกสารที่สร้างภายหลัง; มันคือสัญญาที่การทดสอบตรวจสอบ มันประกอบด้วย:

- **\`nodes\`** — โหนดหน้าทุกตัวและ factory, ฟิลด์, ชนิด, ค่าเริ่มต้น, กฎการตรวจสอบความถูกต้อง และกฎเนื้อหาที่แน่นอน
- **\`guide\`** — วิธีอ่านต้นไม้: รูปร่างโหนด กลุ่ม DOM การส่งต่อ \`$model\` เทมเพลต overlay และข้อมูลอ้างอิง
- **\`patterns\`** — สูตรตามงาน ("เมื่อต้องการ X ให้ประกอบโหนดเช่นนี้") รวมถึงขั้นตอนการทำงานตั้งแต่คำขอผู้ใช้ถึงหน้าที่ตรวจสอบแล้ว: ปรับระดับผู้อ่าน ถามคำถามเพื่อความชัดเจนพร้อมค่าเริ่มต้น เขียน JSON ออกแบบแบบมีโครงสร้างก่อน อนุมานโมเดล ERO และต้นไม้หน้า ครอบคลุมสถานะ loading/empty/error และการเข้าถึง แล้วตรวจสอบผลลัพธ์ที่เรนเดอร์ในเบราว์เซอร์ด้วยตา
- **\`reference\`** — เอกสารค้นหาที่แน่นอน: โทเคน ระยะห่าง กฎกริด ความหมายฟิลด์ กฎโมเดลข้อมูล i18n ธีม พฤติกรรมรันไทม์ และ API โฮสต์เนทีฟ
- **\`page_examples\`** — ตัวอย่างสมบูรณ์ที่จับคู่ JSON ออกแบบแบบมีโครงสร้างกับ DSL หน้าที่ตรวจสอบแล้วสำหรับหน้ารายการ รายละเอียด/แก้ไข สร้างฟอร์ม และแดชบอร์ด
- **\`skill_materialization\`** — แนวทางเปลี่ยนแพตเทิร์นและรายการอ้างอิงเป็นสกิลของโปรเจกต์โฮสต์

นอกจากนี้ แพ็กเกจจัดส่งเช็กลิสต์ \`AGENTS.md\` ที่บอก agent ให้อ่านคำศัพท์ก่อน รายการข้อผิดพลาดที่ผิดง่ายที่สุด (\`gridColumnSpan\` เฉพาะบนลูกกริดโดยตรง อ็อบเจกต์ตัวเฝ้าดูสำหรับ \`$visible\`/\`$disabled\` ที่ขับโดยโมเดล กฎ \`valueFormat\` ของวันที่/เวลา, \`hxc\` เทียบกับ \`rc\` ฯลฯ) และเอกสารวิธีตรวจสอบหน้า

ทำไมสิ่งนี้ทำงานได้ดีกว่าการให้คอมโพเนนต์ไลบรารีใหญ่กับ agent แล้วหวัง?

1. **ไวยากรณ์ปิดและชัดเจน** agent ไม่ต้องเดาว่าพร็อพคือ \`paddingY\` หรือ \`paddingT\` ค่าคือโทเคนหรือตัวเลขพิกเซล หรือแอตทริบิวต์ \`data-hx-*\` ใดถูกลิบบรารีจัดการ คำศัพท์ระบุฟิลด์ที่ยอมรับและค่าที่ถูกต้องของทุกโหนด
2. **หน้าทำให้เป็นอนุกรมได้** เพราะหน้าคือต้นไม้ของอ็อบเจกต์ธรรมดา agent จึงสร้าง JSON ออกแบบแบบมีโครงสร้าง แล้วเปลี่ยนเป็นต้นไม้หน้า ตรวจสอบ และอธิบายทางเลือกได้ รูปร่างบนหน้าจอคงเป็นรูปร่างในข้อมูล
3. **ข้อผิดพลาดมีโครงสร้าง ไม่ใช่ข้อยกเว้น** \`validatePage(tree)\` คืน collector ที่ \`.result()\` ให้ \`{valid, errors}\`; \`renderPage\` / \`renderRoot\` เรนเดอร์รายการ \`Path=..., Message=...\` แบบมีเลขเมื่อต้นไม้ไม่ถูกต้อง แทนที่จะปล่อย agent กับหน้าจอว่างหรือ stack trace การตรวจสอบเปิดโดยค่าเริ่มต้นนอกโปรดักชันและสลับได้อย่างชัดเจน
4. **รันไทม์ชี้นำ agent กลับไปยังแหล่งความจริง** การตรวจสอบหรือเรนเดอร์แต่ละครั้งบันทึกข้อความแนะนำเฉพาะการพัฒนาที่ชี้ไปยังคำศัพท์และคู่มือ agent (กำหนดได้ผ่าน \`configHxPageAiGuidance\`) ดังนั้น agent จึงค้นพบสัญญาจากหน้าที่ล้มเหลวแทนการค้นอินเทอร์เน็ต
5. **คำศัพท์ถูกทดสอบ ไม่ใช่เพียงความหวัง** \`test/ai-spec.test.ts\` ยืนยันว่าตารางฟิลด์ ฟิลด์ร่วม และกลุ่ม DOM ยังซิงก์กับโหนดรันไทม์ และทุกแพตเทิร์นมีรูปแบบถูกต้อง มาตรฐานการยอมรับชัดเจน: agent ต้องใช้ทุกโหนดได้ถูกต้อง ค้นพบความสามารถเนทีฟ จัดวางหน้าโดยไม่ลองผิดลองถูก และทำตามขั้นตอนการส่งมอบจาก \`vocabulary.json\` อย่างเดียว

การผูกทำงานในทิศทางเดียวกัน \`$model\` และ \`$field\` เป็นสตริงที่ถือพาธเข้าไปในอ็อบเจกต์ธรรมดา (\`order.customer\`, \`items.[0].quantity\`) ดังนั้น agent จึงอ่านและเขียนโมเดลเดียวกันด้วยการดำเนินการ JSON ธรรมดา และคอมโพเนนต์ทุกตัวที่ผูกกับพาธจะอัปเดตตัวเอง คำศัพท์ร่วมใน \`@hxbl/components\`, \`@hxbl/data\` และ \`@hxbl/page\` หมายความว่า agent เรียนกฎครั้งเดียวแล้วใช้กับอินพุต ตาราง ตัวเลือก คอนเทนเนอร์เลย์เอาต์ และ overlay เช่นกัน

นี่ไม่ได้หมายความว่าหน้า HX เป็น "AI-generated" หรือ agent แทนที่นักพัฒนา มันหมายความว่าไลบรารีเปิดเผยสัญญาที่เครื่องอ่านได้ การตรวจสอบที่กำหนดได้ และ primitive ที่ประกอบได้ชุดเล็ก แทนการซ่อนพฤติกรรมหลังธรรมเนียมคอมโพเนนต์โดยปริยาย สิ่งนั้นมีประโยชน์กับมนุษย์ที่อ่านโค้ดเบสที่ไม่คุ้นเคยเช่นกัน — คำศัพท์เดียวกันที่ทำให้ agent สร้างหน้าได้ถูกต้องคือสิ่งที่ทำให้ต้นไม้หน้าอ่านได้สำหรับเพื่อนร่วมทีมใหม่


## การจัดสไตล์โดยไม่ต้องต่อสู้

สถานะ React ไม่ใช่ที่เดียวที่ไลบรารีคอมโพเนนต์สร้างความเสียดทาน การจัดสไตล์คืออีกที่หนึ่ง

HX ไม่ใช้ CSS-in-JS คอมโพเนนต์เรนเดอร์ DOM ธรรมดาและเปิดเผยพื้นผิวสไตล์ผ่านแอตทริบิวต์ \`data-hx-*\`:

\`\`\`html
<button
  data-hx-button
  data-hx-color="danger"
  data-hx-button-variant="solid"
  data-hx-disabled=""
>
  Delete
</button>
\`\`\`

สถานะเช่น hover, focus, active, disabled และ checked เป็นแอตทริบิวต์เช่นกัน ดังนั้น CSS จึงตอบสนองต่อสถานะได้เอง — กฎเดียวครอบคลุมทั้งการโฟกัสด้วยเมาส์และแป้นพิมพ์

การตัดสินใจอีกสองข้อทำให้การแทนที่ง่าย:

- **Slot custom properties** ทุกค่าทางภาพเป็น custom property \`--hx-*\` การจัดสไตล์ใหม่มักหมายถึงการนิยามโทเคนหรือ slot ใหม่ (\`--hx-button-font-family\`, \`--hx-bg-color-this-default\`) แทนการต่อสู้ห่วงโซ่ความจำเพาะ
- **Cascade layer เดียว** สไตล์ชีต HX ทุกไฟล์อยู่ใน \`@layer hx\` CSS ของแอปพลิเคชันที่ไม่อยู่ในเลเยอร์ชนะเสมอไม่ว่าความจำเพาะจะเป็นเท่าใด — ไม่มี \`!important\` ไม่มีกล \`:where()\` ไม่มีการแข่งอาวุธด้านเวลา code generation

ไลบรารียังรีเซ็ตเฉพาะสิ่งที่มันเป็นเจ้าของ: \`box-sizing\` และ \`position: relative\` ถูกจำกัดขอบเขตที่ \`[data-hx-root]\` / \`[data-hx-portal-root]\` และการรีเซ็ต \`html\` / \`body\` เป็นการเลือกใช้ การวาง HX ลงในแอปที่มีอยู่ไม่สามารถเปลี่ยนโมเดลกล่องของหน้าโฮสต์อย่างเงียบ ๆ ได้

ทางเลือกเหล่านี้เป็นส่วนหนึ่งของ API ถ้าคุณชอบพร็อพ \`sx\` และอ็อบเจกต์สไตล์รันไทม์ HX จะรู้สึกมีจุดยืนและระดับต่ำ ถ้าคุณชอบ CSS ที่คาดเดาได้และอ่านใน devtools ได้ มันจะรู้สึกโล่งใจ

## สิ่งที่อยู่ในกล่อง

สแตกปัจจุบันจัดส่งสามแพ็กเกจ:

- **\`@hxbl/data\`** — โมเดลรีแอกทีฟพร้อมเหตุการณ์การเปลี่ยนแปลงที่ระบุพาธและไม่มี dependency รันไทม์
- **\`@hxbl/components\`** — คอมโพเนนต์ React: อินพุตและอินพุตมีรูปแบบ checkbox และ radio, select, ตัวเลือกวันที่เวลาหลายปฏิทิน, ปุ่มและแถบการดำเนินการ, primitive เลย์เอาต์, แผง, แท็บ, ตารางและการแบ่งหน้า, overlay (dialog, drawer, alert, toast, popup), upload, tooltip, hook และยูทิลิตี้ ประมาณ 35 คอมโพเนนต์ ทั้งหมดใช้คำศัพท์พร็อพเดียวกัน แอตทริบิวต์ \`data-hx-*\` และ cascade layer
- **\`@hxbl/page\`** — DSL ของหน้า การตรวจสอบรันไทม์ overlay และ constructor เลย์เอาต์ บวกกับคำศัพท์ AI

มีฟีเจอร์ไม่กี่อย่างที่ควรกล่าวถึงเป็นพิเศษ:

- **ตัวเลือกวันที่เวลาหลายปฏิทิน** นอกเหนือจากปฏิทินเกรกอเรียน ตัวเลือกรองรับ provider ปฏิทินเช่นยุคญี่ปุ่น พุทธ จีน ฮีบรู เอธิโอเปีย อิสลาม และเปอร์เซีย พร้อมส่วนหัว ชื่อเดือน และการจัดการยุคต่อปฏิทิน แต่ละ provider เปิดอย่างชัดเจน และการนำทางด้วยแป้นพิมพ์และตัวชี้ใช้สถานะไฮไลต์เดียว เมาส์จึงไม่มีเส้นทางการโต้ตอบที่แป้นพิมพ์ขาด
- **ตารางที่ผูกกับโมเดล** อาร์เรย์แถว นิยามคอลัมน์ และเซลล์ผูกผ่านกลไก \`$field\` เดียวกับอินพุต การแก้ฟิลด์ในฟอร์มและแสดงในแผงหรือตารางอื่นไม่ต้องใช้โค้ดซิงก์
- **โทเคนดีไซน์แบบมีชนิด** พร็อพใช้ token union (\`paddingX="md"\`, \`color="primary"\`, \`borderRadius="md"\`) ที่แมป 1:1 กับ CSS custom properties ค่าพิกเซลเฉพาะกิจส่งผ่าน \`style\` ไม่ใช่ผ่าน API โทเคน
- **ช่องทางเหตุการณ์ตามขอบเขต provider** popup, select, ตัวเลือก, upload และ actions สื่อสารภายในผ่านตัวส่งเหตุการณ์ตามขอบเขตแทนการยกสถานะไปยัง provider ราก

## ข้อแลกเปลี่ยน

HX ไม่ใช่ตัวแทนแบบใช้แทนกันได้สำหรับไลบรารีคอมโพเนนต์แบบควบคุม และไม่ได้พยายามเป็น การรับเอามันหมายถึงการรับจุดยืนของมัน:

- **โมเดลมีจุดยืน** HX จัดส่งเลเยอร์ข้อมูลและรูปแบบการผูกของตัวเอง หากแอปพลิเคชันมีคอนเทนเนอร์สถานะที่คุณรักอยู่แล้ว HX ไม่ได้เสียบเข้ากับมันเหมือนไลบรารีแบบฟอร์ม
- **โมเดลอยู่นอกวงจรการเรนเดอร์ของ React** การแก้ไขโมเดลไม่ได้เรนเดอร์ต้นไม้ใหม่เอง; คอมโพเนนต์สมัครรับพาธอย่างชัดเจน นี่คือสิ่งที่ทำให้การอัปเดตตรงจุดและตรรกะทดสอบได้ แต่มันเป็นโมเดลทางความคิดที่ต่างจาก \`useState\`
- **CSS เป็นส่วนหนึ่งของ API** การจัดสไตล์ใหม่หมายถึงการเขียน CSS กับแอตทริบิวต์และ custom property ที่มีเอกสาร ไม่มีพร็อพสไตล์ JavaScript ให้ถอยกลับไปใช้
- **ระบบนิเวศยังใหม่** HX อยู่ที่เวอร์ชัน 0.1.x พื้นผิวคอมโพเนนต์มีมาก แต่ชุมชนและการผสานรวมจากภายนอกยังก่อตัว
- **มันเป็นสแตกเต็ม ไม่ใช่ชุดวิดเจ็ต** แนวคิดทั้งสี่มีประโยชน์ด้วยกันมากกว่าแยกกัน หากต้องการเพียงปุ่ม ระบบนิเวศที่ใหญ่กว่าอาจเป็นทางเลือกที่ดีกว่า

ควรอ่านสัญญาอนุญาตก่อนรับใช้เช่นกัน: การใช้งานที่ไม่ใช่เชิงพาณิชย์อยู่ภายใต้เงื่อนไข MIT ขณะที่การใช้เชิงพาณิชย์ต้องลงทะเบียนและรับรองฟรีต่อโปรเจกต์ การลงทะเบียนเชิงพาณิชย์ฟรี; ดู \`LICENSE\` ในรีโพสำหรับเงื่อนไขที่แน่นอน

## เหมาะกับใคร?

HX สร้างสำหรับทีมที่เขียนแอปพลิเคชันภายในที่ข้อมูลหนาแน่นใน React: การจัดการคำสั่งซื้อ ฟอร์มหลังบ้าน ตารางที่กำหนดได้ ขั้นตอนการทำงานหลายขั้น และหน้าที่รวมโมเดล การตรวจสอบความถูกต้อง การดำเนินการ และ overlay มันยังเป็นการทดลองว่าไลบรารีคอมโพเนนต์จะเป็นอย่างไรเมื่อเลเยอร์ข้อมูล สัญญาการผูก และคำอธิบายหน้าถูกออกแบบด้วยกันแทนการประกอบแยกในสามไลบรารี

มันยังเหมาะกับทีมที่นักออกแบบ นักวิเคราะห์ธุรกิจ และนักพัฒนาต้องทำงานบนหน้าองค์กรเดียวกัน: ต้นไม้หน้าอ่านได้โดยทั้งสามฝ่าย และนักพัฒนาสามารถขยายสิ่งที่ BA หรือนักออกแบบอธิบายไว้แทนการเริ่มจากภาพหน้าจอใหม่

ถ้าคุณเคยคัดลอกเรกคอร์ดเข้าสถานะ React เพียงเพื่อให้ฟอร์มแก้ไขได้ เขียน \`useEffect\` เพื่อปิดใช้งานปุ่มตามฟิลด์ หรือต่อสู้กับ \`!important\` เพื่อจัดสไตล์คอมโพเนนต์ภายนอก HX น่าดู

## ลิงก์

- **หน้าแรก:** [https://hxbl.vercel.app/](https://hxbl.vercel.app/)
- **เอกสาร:** [https://botlikes456.github.io/hx/](https://botlikes456.github.io/hx/)
- **Storybook (คอมโพเนนต์):** [https://hxbl-storybook.vercel.app/components/](https://hxbl-storybook.vercel.app/components/)
- **Storybook (page DSL):** [https://hxbl-storybook.vercel.app/page/](https://hxbl-storybook.vercel.app/page/)
- **GitHub:** [https://github.com/botlikes456/hx](https://github.com/botlikes456/hx)
- **npm:** [\`@hxbl/data\`](https://www.npmjs.com/package/@hxbl/data) · [\`@hxbl/components\`](https://www.npmjs.com/package/@hxbl/components) · [\`@hxbl/page\`](https://www.npmjs.com/package/@hxbl/page)

\`\`\`bash
npm install @hxbl/components
\`\`\`
`;function i(e){let n={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`ถ้าข้อมูลคือสถานะ-หน้าคือ-dsl-และทั้งสแตกมุ่งเน้น-ai-ล่ะ`,children:`ถ้าข้อมูลคือสถานะ หน้าคือ DSL และทั้งสแตกมุ่งเน้น AI ล่ะ?`}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsx)(n.em,{children:`ไม่มีการคัดลอก useState ไม่มีการซิงก์ useEffect ไม่ต้องต่อท่อ useRef มีเพียงโมเดลรีแอกทีฟ การผูกอัตโนมัติ DSL ของหน้า — และคำศัพท์ที่ AI agent อ่านได้`})}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsxs)(n.em,{children:[`เผยแพร่ด้วยที่ `,(0,t.jsx)(n.a,{href:`https://medium.com/@bradwoo8621/what-if-data-were-the-state-pages-were-a-dsl-and-the-whole-stack-was-ai-oriented-0b1f3763d6ad`,children:`Medium`})]})}),`
`,(0,t.jsx)(n.p,{children:`มีไลบรารีคอมโพเนนต์ React อยู่แล้วมากมาย บางตัวออกแบบอย่างสวยงาม บางตัวมีคอมโพเนนต์หลายร้อยตัว บางตัวมาพร้อม primitive ด้านการเข้าถึงที่คุณต้องการครบ การเพิ่มอีกตัวต้องมีเหตุผลที่ดีกว่า "ตัวที่มีอยู่ไม่ตรงรสนิยมเรา"`}),`
`,(0,t.jsxs)(n.p,{children:[`HX คือคำตอบของเราต่อคำถามนั้น: `,(0,t.jsx)(n.strong,{children:`ข้อมูลคือสถานะ และหน้าคือ DSL`}),` มันมีอยู่ด้วยเหตุผลเดียว — `,(0,t.jsx)(n.strong,{children:`ไลบรารีคอมโพเนนต์ React ส่วนใหญ่ทิ้งส่วนที่ยากไว้ให้แอปพลิเคชัน`})]}),`
`,(0,t.jsxs)(n.p,{children:[`พวกมันให้ปุ่ม อินพุต ตาราง และไดอะล็อกแก่คุณ จากนั้นแอปพลิเคชันต้องตัดสินว่าข้อมูลอยู่ที่ไหน ฟิลด์ฟอร์มไปถึงมันอย่างไร ข้อความตรวจสอบความถูกต้องไปถึงฟิลด์อย่างไร ปุ่มที่ถูกปิดใช้งานรู้ได้อย่างไรว่าฟอร์มไม่ถูกต้อง ตารางกับฟอร์มซิงก์กันอย่างไร และจะกันไม่ให้ทั้งหมดกลายเป็นกอง `,(0,t.jsx)(n.code,{children:`useState`}),`, `,(0,t.jsx)(n.code,{children:`onChange`}),` และฮุก `,(0,t.jsx)(n.code,{children:`useEffect`}),` ได้อย่างไร โค้ดเชื่อมต่อนั้นคือที่ที่แอปพลิเคชัน React องค์กรส่วนใหญ่ใช้เวลา — และที่ที่บั๊กส่วนใหญ่อยู่`]}),`
`,(0,t.jsx)(n.p,{children:`HX มีจุดยืนในคำถามนั้นแทนที่จะปล่อยให้เปิด มันไม่ใช่แค่ชุดวิดเจ็ต; มันคือสแตกเล็ก ๆ ของแนวคิดสี่ข้อที่เชื่อมกัน:`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Reactive Model`}),` — เลเยอร์ข้อมูลที่ไม่ขึ้นกับเฟรมเวิร์ก พร้อมเหตุการณ์การเปลี่ยนแปลงที่ระบุด้วยพาธ`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Auto Binding`}),` — คอมโพเนนต์อ่านและเขียนโมเดลผ่าน `,(0,t.jsx)(n.code,{children:`$model`}),` และ `,(0,t.jsx)(n.code,{children:`$field`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Stateless React`}),` — สถานะธุรกิจอยู่ในโมเดล ไม่ใช่ในคอมโพเนนต์`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`DSLilize`}),` — ทั้งหน้าสามารถอธิบายเป็นต้นไม้ข้อมูลที่อ่านได้`]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`แนวคิดทั้งสี่คือเหตุผลที่ไลบรารีมีอยู่ ทุกอย่างอื่นตามมาจากมัน — รวมถึงเลเยอร์ที่มุ่งเน้น AI: เพราะหน้าคือต้นไม้ข้อมูลที่มีคำศัพท์ที่จัดส่งและทดสอบแล้ว มนุษย์หรือ agent สามารถสร้างและตรวจสอบมันเทียบกับสัญญาเดียวกันได้ พวกมันยังเปลี่ยนวิธีที่ทีมองค์กรแบ่งงาน: นักออกแบบหรือนักวิเคราะห์ธุรกิจสามารถอธิบายหน้าในต้นไม้เดียวกันที่โปรแกรมเมอร์ขยายต่อในที่เดิมภายหลังโดยไม่ต้องเขียนใหม่`}),`
`,(0,t.jsx)(n.h2,{id:`ปัญหาโค้ดเชื่อมต่อ`,children:`ปัญหาโค้ดเชื่อมต่อ`}),`
`,(0,t.jsx)(n.p,{children:`นี่คือฟอร์ม React ทั่วไป — รูปแบบที่นักพัฒนา React ทุกคนเขียนมาหลายร้อยครั้ง:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` [`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`user`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`] `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` useState`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({name: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, email: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Input`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{user.name}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onChange`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`user, name: event.target.value})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`Input`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  value`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{user.email}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  onChange`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` setUser`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`...`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`user, email: event.target.value})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>`})})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`มันเริ่มเล็ก ๆ แล้วคุณเพิ่มไลบรารีแบบฟอร์มเพื่อจัดการการตรวจสอบความถูกต้อง สโตร์ร่วมเพื่อซิงก์สองแผง derived state หรือ `,(0,t.jsx)(n.code,{children:`useEffect`}),` เพื่อปิดใช้งานปุ่มเมื่อฟิลด์ว่าง สำเนาข้อมูลแถวสำหรับตาราง และการกระทำ reset ที่ต้องจำทุกฟิลด์ แต่ละสำเนาของสถานะเป็นอีกจุดที่ค่าอาจคลาดเคลื่อน`]}),`
`,(0,t.jsx)(n.p,{children:`ไม่มีอะไรในนี้เป็นการวิจารณ์ React โมเดลคอมโพเนนต์แบบควบคุมของ React นั้นเรียบง่ายและคาดเดาได้ แต่หมายความว่าไลบรารีคอมโพเนนต์ที่สร้างบนมันทุกตัวต้องส่งปัญหาการต่อสายเดียวกันกลับไปให้แอปพลิเคชัน`}),`
`,(0,t.jsx)(n.p,{children:`HX แก้มันในเลเยอร์ข้อมูล`}),`
`,(0,t.jsx)(n.h2,{id:`01--โมเดลรีแอกทีฟ`,children:`01 — โมเดลรีแอกทีฟ`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`@hxbl/data`}),` คือโมเดลรีแอกทีฟแบบ proxy พร้อม `,(0,t.jsx)(n.strong,{children:`เหตุการณ์การเปลี่ยนแปลงที่ระบุด้วยพาธ`}),` คุณสร้างอ็อบเจกต์ธรรมดา ห่อด้วย `,(0,t.jsx)(n.code,{children:`reactive()`}),` แล้วแก้ไขเหมือน JavaScript ปกติ:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {reactive, ERO} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/data'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` order`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  customer: {name: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Ada Lovelace'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, email: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'ada@example.com'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  amount: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`1250.5`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`ERO`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`on`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(order, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'customer.name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  console.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`log`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"`${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`pathToRoot`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}: ${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`oldValue`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"} -> ${"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`newValue`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:"}`"}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`);`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`});`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`order.customer.name `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` 'Grace Hopper'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`เหตุการณ์ถือพาธ (`,(0,t.jsx)(n.code,{children:`customer.name`}),` หรือ `,(0,t.jsx)(n.code,{children:`items.[0].quantity`}),`) ค่าเก่า และค่าใหม่ ไวลด์การ์ดก็ใช้ได้: `,(0,t.jsx)(n.code,{children:`customer.*`}),` เฝ้าดูทั้ง subtree, `,(0,t.jsx)(n.code,{children:`*`}),` เฝ้าดูทุกอย่าง อาร์เรย์ก็รีแอกทีฟเช่นกัน ดังนั้น `,(0,t.jsx)(n.code,{children:`push`}),`, `,(0,t.jsx)(n.code,{children:`splice`}),`, `,(0,t.jsx)(n.code,{children:`sort`}),` และเพื่อน ๆ จึงส่งการเปลี่ยนแปลง`]}),`
`,(0,t.jsx)(n.p,{children:`ไม่มีสถานะ React เกี่ยวข้องในระดับนี้ โมเดลคือสโตร์ที่แก้ไขได้ซึ่งอ่านแบบซิงโครนัสได้จากทุกที่ — ตัวจัดการเหตุการณ์ ฟังก์ชันตรวจสอบความถูกต้อง เซอร์วิส หรือการทดสอบ — โดยไม่ต้องถาม React ถึงค่าปัจจุบัน`}),`
`,(0,t.jsx)(n.h2,{id:`02--การผูกอัตโนมัติ`,children:`02 — การผูกอัตโนมัติ`}),`
`,(0,t.jsx)(n.p,{children:`คอมโพเนนต์ผูกกับโมเดลนั้นโดยตรง:`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLabel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`ไม่ต้องเขียนคู่ `,(0,t.jsx)(n.code,{children:`value`}),` / `,(0,t.jsx)(n.code,{children:`onChange`}),` การพิมพ์ในอินพุตจะเขียนผ่าน proxy และคอมโพเนนต์ทุกตัวที่สมัครรับพาธนั้นจะอัปเดต — ไม่ว่าจะอยู่ข้างอินพุต ในแท็บอื่น ในเซลล์ตาราง หรือในแถบเครื่องมือที่ขึ้นกับมัน ไม่ต้องใช้คอนเท็กซ์ร่วม event bus หรือการเรนเดอร์พาเรนต์ใหม่; การซิงก์ข้ามคอมโพเนนต์เกิดจากระบบเหตุการณ์ของโมเดล`]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`$model`}),` ยัง `,(0,t.jsx)(n.strong,{children:`สืบทอดลงต้นไม้`}),` ตั้งครั้งเดียวบนคอนเทนเนอร์ แล้วลูกหลานต้องการเพียง `,(0,t.jsx)(n.code,{children:`$field`}),`:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxPanel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{order} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"customer"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  <`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"email"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` />`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxPanel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`สถานะรีแอกทีฟเป็นส่วนหนึ่งของเรื่องการผูกเดียวกัน `,(0,t.jsx)(n.code,{children:`$visible`}),`, `,(0,t.jsx)(n.code,{children:`$disabled`}),` และ `,(0,t.jsx)(n.code,{children:`$readonly`}),` รับบูลีน ฟังก์ชัน หรือตัวเฝ้าดู `,(0,t.jsx)(n.code,{children:`{on, handle}`}),` ที่ประเมินใหม่เมื่อพาธที่เฝ้าดูเปลี่ยน ปุ่มสามารถขึ้นกับว่า `,(0,t.jsx)(n.code,{children:`customer.name`}),` ไม่ว่าง; ฟิลด์สามารถกลายเป็นอ่านอย่างเดียวเมื่อ `,(0,t.jsx)(n.code,{children:`order.locked`}),` เปลี่ยน การตรวจสอบความถูกต้องประกาศด้วย `,(0,t.jsx)(n.code,{children:`$check`}),` และทำงานผ่านโมเดลรีแอกทีฟเดียวกัน`]}),`
`,(0,t.jsx)(n.p,{children:`ผลลัพธ์คือโมเดลเดียว รูปแบบการผูกเดียว และไม่มีเลเยอร์ต่อสายระหว่างกัน`}),`
`,(0,t.jsx)(n.h2,{id:`03--react-แบบไม่มีสถานะ`,children:`03 — React แบบไม่มีสถานะ`}),`
`,(0,t.jsxs)(n.p,{children:[`นี่คือแนวคิดที่คนมักเข้าใจผิด ดังนั้นควรพูดให้แม่น: `,(0,t.jsx)(n.strong,{children:`ข้อมูลคือสถานะ`})]}),`
`,(0,t.jsxs)(n.p,{children:[`"Stateless React" ไม่ได้หมายความว่าแอป React ไม่มีสถานะเลย มันหมายความว่า `,(0,t.jsx)(n.strong,{children:`สถานะธุรกิจไม่ได้อยู่ภายในสถานะของคอมโพเนนต์`}),` โมเดลเป็นเจ้าของมัน คอมโพเนนต์เป็นตัวเรนเดอร์เล็ก ๆ ที่สมัครรับพาธที่ตนแสดงและเขียนพาธที่ตนแก้ไข `,(0,t.jsx)(n.code,{children:`useState`}),` ของ React สงวนไว้สำหรับเรื่อง UI เท่านั้น เช่นป็อปอัปที่เปิดหรือแถวที่ hover`]}),`
`,(0,t.jsx)(n.p,{children:`นั่นมีผลในทางปฏิบัติ:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:`ฟอร์มไม่ได้ถือสำเนาของเรกคอร์ดที่กำลังแก้ไข`}),`
`,(0,t.jsx)(n.li,{children:`ตารางไม่ได้ถือสำเนาของแถวที่มันเรนเดอร์`}),`
`,(0,t.jsx)(n.li,{children:`แถบเครื่องมือไม่จำเป็นต้องส่งพร็อพผ่านสี่ชั้นเพียงเพื่อรู้ว่าฟอร์มถูกต้องหรือไม่`}),`
`,(0,t.jsx)(n.li,{children:`การ reset คือการแก้ไขโมเดล ไม่ใช่การทัวร์สถานะท้องถิ่นของทุกคอมโพเนนต์`}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`ไลบรารียังใช้ React ตามปกติ: มันเป็นคอมโพเนนต์ React 18/19 ธรรมดา เรนเดอร์โดย React พร้อมฮุกและคอนเท็กซ์เมื่อการใช้งานต้องการ ความต่างคือแหล่งความจริงอยู่ที่ไหน โมเดลการเรนเดอร์ของ React ไม่เปลี่ยน; คอมโพเนนต์สมัครรับพาธอย่างชัดเจนและอัปเดตเฉพาะเมื่อพาธที่ตนสนใจเปลี่ยน`}),`
`,(0,t.jsx)(n.p,{children:`สิ่งยังทำให้โมเดลง่ายต่อการทดสอบ คุณสามารถแก้ไขมัน เรียก validator และยืนยันผลลัพธ์โดยไม่ต้องเมานต์ต้นไม้คอมโพเนนต์`}),`
`,(0,t.jsx)(n.h2,{id:`04--การทำเป็น-dsl`,children:`04 — การทำเป็น DSL`}),`
`,(0,t.jsx)(n.p,{children:`ถ้าข้อมูลคือสถานะ คำถามถัดไปก็เป็นธรรมชาติ: ทำไมหน้าจึงต้องเป็น JSX ที่ต่อสายด้วยมือ?`}),`
`,(0,t.jsxs)(n.p,{children:[`HX จัดส่งแพ็กเกจที่สอง `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),` ซึ่งอธิบายหน้าเป็น `,(0,t.jsx)(n.strong,{children:`ต้นไม้ข้อมูลธรรมดาที่อ่านได้`}),` หน้าจะดูเหมือนหน้า:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`import`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` {page, flex, grid, input, select, table, button, label, renderPage} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`from`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` '@hxbl/page'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` tree`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` page.flex.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`vertical`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({gapY: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'md'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $model: order}, [`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  grid.`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`c12`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({gapX: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'md'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, [`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    input`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'customer.name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Customer'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`6`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}),`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    select`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'priority'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $label: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Priority'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`6`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, options: priorityOptions}),`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    table`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      $field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'items'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      gridColumnSpan: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`12`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`,`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      headers: [{title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'SKU'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, {title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Item'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}, {title: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Qty'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}],`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      columns: [`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'sku'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})},`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`        {content: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`label`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({$field: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'quantity'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`})}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`      ]`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`    })`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  ]),`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  button`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Submit'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, {color: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'primary'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, $events: {onClick: submit}})`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`]);`})}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` element`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` renderPage`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`(tree);`})]})]})})}),`
`,(0,t.jsxs)(n.p,{children:[`ชื่อเดียวกับที่คุณรู้จักจากไลบรารีคอมโพเนนต์ — `,(0,t.jsx)(n.code,{children:`$model`}),`, `,(0,t.jsx)(n.code,{children:`$field`}),`, `,(0,t.jsx)(n.code,{children:`$visible`}),`, `,(0,t.jsx)(n.code,{children:`$disabled`}),`, `,(0,t.jsx)(n.code,{children:`$check`}),`, `,(0,t.jsx)(n.code,{children:`$change`}),` — ทำงานในระดับต้นไม้ constructor คืนอ็อบเจกต์ธรรมดาและไม่เรนเดอร์อะไรเอง รันไทม์ตรวจสอบต้นไม้และเรนเดอร์ผ่านคอมโพเนนต์ `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),` จริงตัวเดียวกัน`]}),`
`,(0,t.jsx)(n.p,{children:`"DSLilize" คือกริยาที่เราใช้เรียกสิ่งนี้: การเปลี่ยนหน้าเป็นคำอธิบายที่อ่านได้และทำให้เป็นอนุกรมได้ มันยังเป็น TypeScript ยังถูกตรวจโดยคอมไพเลอร์ ยังเป็น React ใต้ชั้น — แต่เลเยอร์การประกอบคือข้อมูล`}),`
`,(0,t.jsx)(n.p,{children:`ทำไมสิ่งนั้นจึงสำคัญ?`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`หน้าอ่านเหมือนผลลัพธ์`}),` เลย์เอาต์ ฟิลด์ ตาราง และการดำเนินการมองเห็นได้ในต้นไม้ย่อหน้าหนึ่งแทนที่จะกระจายในไฟล์คอมโพเนนต์`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`ทั้งหน้าใช้โมเดลเดียว`}),` การผูก การตรวจสอบความถูกต้อง สถานะรีแอกทีฟ และการดำเนินการสืบทอดจากราก`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`ตรวจสอบได้ในฐานะข้อมูล`}),` เพราะต้นไม้เป็นอ็อบเจกต์ธรรมดา เครื่องมือจึงเดิน ตรวจสอบ หรือสร้างมันได้`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`ออกแบบมาให้เครื่องมืออ่านได้`}),` เพราะต้นไม้เป็นข้อมูลธรรมดา จึงสามารถตรวจสอบ ตรวจความถูกต้อง ทำให้เป็นอนุกรม หรือสร้างได้ — รวมถึงโดย AI agent หัวข้อถัดไปอธิบายว่ามันทำงานอย่างไร`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`เราไม่เถียงว่าทุกแอปพลิเคชันต้องเขียนหน้าเป็นต้นไม้ `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),` ยังเป็นไลบรารีคอมโพเนนต์ React ปกติ และ DSL มีทางออก (`,(0,t.jsx)(n.code,{children:`hxc`}),` / `,(0,t.jsx)(n.code,{children:`rc`}),`) สำหรับคอมโพเนนต์ React หรือแท็กเนทีฟใด ๆ แต่สำหรับหน้าองค์กรที่เน้นฟอร์มและตาราง การอธิบายหน้าเป็นข้อมูลลบอีกชั้นของโค้ดเชื่อมต่อออก`]}),`
`,(0,t.jsx)(n.h2,{id:`จากนักออกแบบหรือ-ba-สู่โปรดักชัน-โดยไม่ต้องเขียนใหม่`,children:`จากนักออกแบบหรือ BA สู่โปรดักชัน โดยไม่ต้องเขียนใหม่`}),`
`,(0,t.jsx)(n.p,{children:`หนึ่งในการส่งต่องานที่แพงที่สุดในทีมซอฟต์แวร์องค์กรเกิดขึ้นระหว่างคนที่เข้าใจหน้าธุรกิจกับคนที่นำไปใช้งาน`}),`
`,(0,t.jsx)(n.p,{children:`นักวิเคราะห์ธุรกิจหรือนักออกแบบรู้ว่าหน้าคำสั่งซื้อควรมีอะไร: ฟิลด์ใดอยู่ด้วยกัน ฟิลด์ใดอ่านอย่างเดียวหลังส่ง ตารางอยู่ใต้ฟอร์มอย่างไร การดำเนินการใดเปิดไดอะล็อกยืนยัน ข้อความตรวจสอบความถูกต้องใดปรากฏเมื่อชื่อลูกค้าสั้นเกินไป พวกเขาแสดงสิ่งนั้นในตั๋ว เฟรม Figma สเปรดชีต หรือการประชุม จากนั้นนักพัฒนาก็แปลเป็น React: ต้นไม้คอมโพเนนต์ สถานะ ตัวจัดการ การตรวจสอบความถูกต้อง โอเวอร์เลย์ ข้อกำหนดเปลี่ยน เฟรม Figma เปลี่ยน ตั๋วถูกอัปเดต — และการใช้งาน React ถูกแปลอีกครั้ง ทุกขั้นการแปลสูญเสียรายละเอียด และคนที่ใส่ใจกฎธุรกิจอ่านโค้ดที่กฎนั้นอยู่ไม่ได้`}),`
`,(0,t.jsx)(n.p,{children:`HX เปลี่ยนสื่อของการส่งต่องานนั้น`}),`
`,(0,t.jsxs)(n.p,{children:[`เพราะหน้าคือต้นไม้ธรรมดาของโหนดที่มีเอกสาร นักออกแบบหรือ BA สามารถอธิบายมันได้โดยตรง — ด้วยมือ โดยแก้ไฟล์ JSON ออกแบบ หรือกับผู้ช่วย AI ที่อ่านคำศัพท์ที่จัดส่ง พวกเขาทำงานกับแนวคิดเดียวกับการใช้งาน: `,(0,t.jsx)(n.code,{children:`flex.vertical`}),`, `,(0,t.jsx)(n.code,{children:`grid.c12`}),`, `,(0,t.jsx)(n.code,{children:`input`}),` ที่มี `,(0,t.jsx)(n.code,{children:`$label`}),`, `,(0,t.jsx)(n.code,{children:`table`}),` ที่มีนิยามคอลัมน์, `,(0,t.jsx)(n.code,{children:`button`}),` ที่ `,(0,t.jsx)(n.code,{children:`$events`}),` เปิดไดอะล็อก ผลลัพธ์ไม่ใช่ mockup ที่ต้องเขียนใหม่ภายหลัง มันคือคำอธิบายหน้าที่อ่านได้ซึ่งแสดงโครงสร้าง เลเบิล เลย์เอาต์ และเจตนาการโต้ตอบอยู่แล้ว`]}),`
`,(0,t.jsx)(n.p,{children:`จากนั้นโปรแกรมเมอร์รับต้นไม้เดียวกันและขยายต่อในที่เดิม:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`ผูก `,(0,t.jsx)(n.code,{children:`$model`}),` ที่รากและเพิ่มพาธ `,(0,t.jsx)(n.code,{children:`$field`}),`;`]}),`
`,(0,t.jsxs)(n.li,{children:[`เพิ่มการตรวจสอบความถูกต้อง `,(0,t.jsx)(n.code,{children:`$check`}),`, กฎ `,(0,t.jsx)(n.code,{children:`$visible`}),` / `,(0,t.jsx)(n.code,{children:`$disabled`}),` / `,(0,t.jsx)(n.code,{children:`$readonly`}),` และตัวเฝ้าดู `,(0,t.jsx)(n.code,{children:`$change`}),`;`]}),`
`,(0,t.jsxs)(n.li,{children:[`แนบตัวจัดการเหตุการณ์จริงผ่าน `,(0,t.jsx)(n.code,{children:`$events`}),` และ API `,(0,t.jsx)(n.code,{children:`context`}),` (`,(0,t.jsx)(n.code,{children:`overlay`}),`, `,(0,t.jsx)(n.code,{children:`checks`}),`, `,(0,t.jsx)(n.code,{children:`language`}),`, `,(0,t.jsx)(n.code,{children:`theme`}),`);`]}),`
`,(0,t.jsx)(n.li,{children:`แทนที่ตัวเลือก placeholder ด้วยแหล่งข้อมูลไดนามิก เชื่อมการแบ่งหน้า ต่อ overlay และ toast;`}),`
`,(0,t.jsxs)(n.li,{children:[`เพิ่มทางออก `,(0,t.jsx)(n.code,{children:`hxc`}),` / `,(0,t.jsx)(n.code,{children:`rc`}),` เมื่อต้องการคอมโพเนนต์ React กำหนดเอง`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`ไม่มีอะไรถูกทิ้งระหว่างสองขั้นตอน diff ระหว่าง "คำอธิบายของ BA" กับ "หน้าสู่โปรดักชัน" คือตรรกะธุรกิจเอง — การผูก การตรวจสอบความถูกต้อง ตัวจัดการ ข้อมูล — ไม่ใช่การเขียนใหม่จากสิ่งประดิษฐ์ทางภาพเป็นโมเดลการเขียนโปรแกรมอื่น นักออกแบบยังอ่านต้นไม้ได้หลังโปรแกรมเมอร์ทำเสร็จ BA ตรวจสอบได้ว่ากฎที่ขออยู่ตรงที่ตั้งใจหรือไม่ เมื่อข้อกำหนดเปลี่ยน การเปลี่ยนแปลงเกิดขึ้นในที่ที่อ่านได้แห่งเดียว และ `,(0,t.jsx)(n.code,{children:`validatePage(tree)`}),` รายงานข้อผิดพลาดเชิงโครงสร้างพร้อมพาธโหนดที่แน่นอนก่อนใครเปิดเบราว์เซอร์`]}),`
`,(0,t.jsx)(n.p,{children:`การแบ่งงานนี้ไม่ใช่เรื่องการแทนที่นักออกแบบหรือนักพัฒนา นักออกแบบยังเป็นเจ้าของการออกแบบทางภาพ ความละเอียดของการโต้ตอบ และดีไซน์ซิสเต็ม; นักพัฒนายังเป็นเจ้าของสถาปัตยกรรม การไหลของข้อมูล ประสิทธิภาพ และคุณภาพโปรดักชัน สิ่งที่หายไปคือเลเยอร์การแปลที่สูญเสียข้อมูลระหว่าง "หน้าที่หมายความว่าอะไร" กับ "หน้าคืออะไร" ต้นไม้หน้าคือทั้งสองอย่าง นั่นคือส่วนที่ทีมองค์กรจำนวนมากขาดหายไป: คำอธิบายหน้าจอที่ใช้ร่วมกันและรันได้ซึ่งอยู่รอดจากการส่งต่อจากภาษาธุรกิจไปยังโค้ดโปรดักชัน`}),`
`,(0,t.jsx)(n.h2,{id:`มุ่งเน้น-ai-โดยการออกแบบ`,children:`มุ่งเน้น AI โดยการออกแบบ`}),`
`,(0,t.jsxs)(n.p,{children:[`ตอนนี้หลายไลบรารีเพิ่ม "การรองรับ AI" เป็นตัวห่อบาง ๆ: prompt หน้าอกสาร หรือบางทีเซิร์ฟเวอร์ MCP HX ปฏิบัติต่อ AI agent ในฐานะผู้บริโภคชั้นหนึ่งของสถาปัตยกรรมเดียวกัน เพราะแนวคิดสี่ข้อข้างต้นสร้างสิ่งที่ agent ทำงานด้วยได้ดีเป็นพิเศษอยู่แล้ว: `,(0,t.jsx)(n.strong,{children:`คำศัพท์จำกัดและต้นไม้ข้อมูลที่ตรวจสอบได้ก่อนเรนเดอร์`})]}),`
`,(0,t.jsxs)(n.p,{children:[`เลเยอร์ที่หันหน้าให้ AI จัดส่งภายใน `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),` เป็นไฟล์ JSON เดียว ส่งออกที่ `,(0,t.jsx)(n.code,{children:`@hxbl/page/ai/vocabulary.json`}),` มันไม่ใช่ข้อความเอกสารที่สร้างภายหลัง; มันคือสัญญาที่การทดสอบตรวจสอบ มันประกอบด้วย:`]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`nodes`})}),` — โหนดหน้าทุกตัวและ factory, ฟิลด์, ชนิด, ค่าเริ่มต้น, กฎการตรวจสอบความถูกต้อง และกฎเนื้อหาที่แน่นอน`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`guide`})}),` — วิธีอ่านต้นไม้: รูปร่างโหนด กลุ่ม DOM การส่งต่อ `,(0,t.jsx)(n.code,{children:`$model`}),` เทมเพลต overlay และข้อมูลอ้างอิง`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`patterns`})}),` — สูตรตามงาน ("เมื่อต้องการ X ให้ประกอบโหนดเช่นนี้") รวมถึงขั้นตอนการทำงานตั้งแต่คำขอผู้ใช้ถึงหน้าที่ตรวจสอบแล้ว: ปรับระดับผู้อ่าน ถามคำถามเพื่อความชัดเจนพร้อมค่าเริ่มต้น เขียน JSON ออกแบบแบบมีโครงสร้างก่อน อนุมานโมเดล ERO และต้นไม้หน้า ครอบคลุมสถานะ loading/empty/error และการเข้าถึง แล้วตรวจสอบผลลัพธ์ที่เรนเดอร์ในเบราว์เซอร์ด้วยตา`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`reference`})}),` — เอกสารค้นหาที่แน่นอน: โทเคน ระยะห่าง กฎกริด ความหมายฟิลด์ กฎโมเดลข้อมูล i18n ธีม พฤติกรรมรันไทม์ และ API โฮสต์เนทีฟ`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`page_examples`})}),` — ตัวอย่างสมบูรณ์ที่จับคู่ JSON ออกแบบแบบมีโครงสร้างกับ DSL หน้าที่ตรวจสอบแล้วสำหรับหน้ารายการ รายละเอียด/แก้ไข สร้างฟอร์ม และแดชบอร์ด`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`skill_materialization`})}),` — แนวทางเปลี่ยนแพตเทิร์นและรายการอ้างอิงเป็นสกิลของโปรเจกต์โฮสต์`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`นอกจากนี้ แพ็กเกจจัดส่งเช็กลิสต์ `,(0,t.jsx)(n.code,{children:`AGENTS.md`}),` ที่บอก agent ให้อ่านคำศัพท์ก่อน รายการข้อผิดพลาดที่ผิดง่ายที่สุด (`,(0,t.jsx)(n.code,{children:`gridColumnSpan`}),` เฉพาะบนลูกกริดโดยตรง อ็อบเจกต์ตัวเฝ้าดูสำหรับ `,(0,t.jsx)(n.code,{children:`$visible`}),`/`,(0,t.jsx)(n.code,{children:`$disabled`}),` ที่ขับโดยโมเดล กฎ `,(0,t.jsx)(n.code,{children:`valueFormat`}),` ของวันที่/เวลา, `,(0,t.jsx)(n.code,{children:`hxc`}),` เทียบกับ `,(0,t.jsx)(n.code,{children:`rc`}),` ฯลฯ) และเอกสารวิธีตรวจสอบหน้า`]}),`
`,(0,t.jsx)(n.p,{children:`ทำไมสิ่งนี้ทำงานได้ดีกว่าการให้คอมโพเนนต์ไลบรารีใหญ่กับ agent แล้วหวัง?`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`ไวยากรณ์ปิดและชัดเจน`}),` agent ไม่ต้องเดาว่าพร็อพคือ `,(0,t.jsx)(n.code,{children:`paddingY`}),` หรือ `,(0,t.jsx)(n.code,{children:`paddingT`}),` ค่าคือโทเคนหรือตัวเลขพิกเซล หรือแอตทริบิวต์ `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` ใดถูกลิบบรารีจัดการ คำศัพท์ระบุฟิลด์ที่ยอมรับและค่าที่ถูกต้องของทุกโหนด`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`หน้าทำให้เป็นอนุกรมได้`}),` เพราะหน้าคือต้นไม้ของอ็อบเจกต์ธรรมดา agent จึงสร้าง JSON ออกแบบแบบมีโครงสร้าง แล้วเปลี่ยนเป็นต้นไม้หน้า ตรวจสอบ และอธิบายทางเลือกได้ รูปร่างบนหน้าจอคงเป็นรูปร่างในข้อมูล`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`ข้อผิดพลาดมีโครงสร้าง ไม่ใช่ข้อยกเว้น`}),` `,(0,t.jsx)(n.code,{children:`validatePage(tree)`}),` คืน collector ที่ `,(0,t.jsx)(n.code,{children:`.result()`}),` ให้ `,(0,t.jsx)(n.code,{children:`{valid, errors}`}),`; `,(0,t.jsx)(n.code,{children:`renderPage`}),` / `,(0,t.jsx)(n.code,{children:`renderRoot`}),` เรนเดอร์รายการ `,(0,t.jsx)(n.code,{children:`Path=..., Message=...`}),` แบบมีเลขเมื่อต้นไม้ไม่ถูกต้อง แทนที่จะปล่อย agent กับหน้าจอว่างหรือ stack trace การตรวจสอบเปิดโดยค่าเริ่มต้นนอกโปรดักชันและสลับได้อย่างชัดเจน`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`รันไทม์ชี้นำ agent กลับไปยังแหล่งความจริง`}),` การตรวจสอบหรือเรนเดอร์แต่ละครั้งบันทึกข้อความแนะนำเฉพาะการพัฒนาที่ชี้ไปยังคำศัพท์และคู่มือ agent (กำหนดได้ผ่าน `,(0,t.jsx)(n.code,{children:`configHxPageAiGuidance`}),`) ดังนั้น agent จึงค้นพบสัญญาจากหน้าที่ล้มเหลวแทนการค้นอินเทอร์เน็ต`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`คำศัพท์ถูกทดสอบ ไม่ใช่เพียงความหวัง`}),` `,(0,t.jsx)(n.code,{children:`test/ai-spec.test.ts`}),` ยืนยันว่าตารางฟิลด์ ฟิลด์ร่วม และกลุ่ม DOM ยังซิงก์กับโหนดรันไทม์ และทุกแพตเทิร์นมีรูปแบบถูกต้อง มาตรฐานการยอมรับชัดเจน: agent ต้องใช้ทุกโหนดได้ถูกต้อง ค้นพบความสามารถเนทีฟ จัดวางหน้าโดยไม่ลองผิดลองถูก และทำตามขั้นตอนการส่งมอบจาก `,(0,t.jsx)(n.code,{children:`vocabulary.json`}),` อย่างเดียว`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`การผูกทำงานในทิศทางเดียวกัน `,(0,t.jsx)(n.code,{children:`$model`}),` และ `,(0,t.jsx)(n.code,{children:`$field`}),` เป็นสตริงที่ถือพาธเข้าไปในอ็อบเจกต์ธรรมดา (`,(0,t.jsx)(n.code,{children:`order.customer`}),`, `,(0,t.jsx)(n.code,{children:`items.[0].quantity`}),`) ดังนั้น agent จึงอ่านและเขียนโมเดลเดียวกันด้วยการดำเนินการ JSON ธรรมดา และคอมโพเนนต์ทุกตัวที่ผูกกับพาธจะอัปเดตตัวเอง คำศัพท์ร่วมใน `,(0,t.jsx)(n.code,{children:`@hxbl/components`}),`, `,(0,t.jsx)(n.code,{children:`@hxbl/data`}),` และ `,(0,t.jsx)(n.code,{children:`@hxbl/page`}),` หมายความว่า agent เรียนกฎครั้งเดียวแล้วใช้กับอินพุต ตาราง ตัวเลือก คอนเทนเนอร์เลย์เอาต์ และ overlay เช่นกัน`]}),`
`,(0,t.jsx)(n.p,{children:`นี่ไม่ได้หมายความว่าหน้า HX เป็น "AI-generated" หรือ agent แทนที่นักพัฒนา มันหมายความว่าไลบรารีเปิดเผยสัญญาที่เครื่องอ่านได้ การตรวจสอบที่กำหนดได้ และ primitive ที่ประกอบได้ชุดเล็ก แทนการซ่อนพฤติกรรมหลังธรรมเนียมคอมโพเนนต์โดยปริยาย สิ่งนั้นมีประโยชน์กับมนุษย์ที่อ่านโค้ดเบสที่ไม่คุ้นเคยเช่นกัน — คำศัพท์เดียวกันที่ทำให้ agent สร้างหน้าได้ถูกต้องคือสิ่งที่ทำให้ต้นไม้หน้าอ่านได้สำหรับเพื่อนร่วมทีมใหม่`}),`
`,(0,t.jsx)(n.h2,{id:`การจัดสไตล์โดยไม่ต้องต่อสู้`,children:`การจัดสไตล์โดยไม่ต้องต่อสู้`}),`
`,(0,t.jsx)(n.p,{children:`สถานะ React ไม่ใช่ที่เดียวที่ไลบรารีคอมโพเนนต์สร้างความเสียดทาน การจัดสไตล์คืออีกที่หนึ่ง`}),`
`,(0,t.jsxs)(n.p,{children:[`HX ไม่ใช้ CSS-in-JS คอมโพเนนต์เรนเดอร์ DOM ธรรมดาและเปิดเผยพื้นผิวสไตล์ผ่านแอตทริบิวต์ `,(0,t.jsx)(n.code,{children:`data-hx-*`}),`:`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-button`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-color`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"danger"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-button-variant`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"solid"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`  data-hx-disabled`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`""`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  Delete`})}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`</`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#22863A`,"--shiki-dark":`#85E89D`},children:`button`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`>`})]})]})})}),`
`,(0,t.jsx)(n.p,{children:`สถานะเช่น hover, focus, active, disabled และ checked เป็นแอตทริบิวต์เช่นกัน ดังนั้น CSS จึงตอบสนองต่อสถานะได้เอง — กฎเดียวครอบคลุมทั้งการโฟกัสด้วยเมาส์และแป้นพิมพ์`}),`
`,(0,t.jsx)(n.p,{children:`การตัดสินใจอีกสองข้อทำให้การแทนที่ง่าย:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Slot custom properties`}),` ทุกค่าทางภาพเป็น custom property `,(0,t.jsx)(n.code,{children:`--hx-*`}),` การจัดสไตล์ใหม่มักหมายถึงการนิยามโทเคนหรือ slot ใหม่ (`,(0,t.jsx)(n.code,{children:`--hx-button-font-family`}),`, `,(0,t.jsx)(n.code,{children:`--hx-bg-color-this-default`}),`) แทนการต่อสู้ห่วงโซ่ความจำเพาะ`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Cascade layer เดียว`}),` สไตล์ชีต HX ทุกไฟล์อยู่ใน `,(0,t.jsx)(n.code,{children:`@layer hx`}),` CSS ของแอปพลิเคชันที่ไม่อยู่ในเลเยอร์ชนะเสมอไม่ว่าความจำเพาะจะเป็นเท่าใด — ไม่มี `,(0,t.jsx)(n.code,{children:`!important`}),` ไม่มีกล `,(0,t.jsx)(n.code,{children:`:where()`}),` ไม่มีการแข่งอาวุธด้านเวลา code generation`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`ไลบรารียังรีเซ็ตเฉพาะสิ่งที่มันเป็นเจ้าของ: `,(0,t.jsx)(n.code,{children:`box-sizing`}),` และ `,(0,t.jsx)(n.code,{children:`position: relative`}),` ถูกจำกัดขอบเขตที่ `,(0,t.jsx)(n.code,{children:`[data-hx-root]`}),` / `,(0,t.jsx)(n.code,{children:`[data-hx-portal-root]`}),` และการรีเซ็ต `,(0,t.jsx)(n.code,{children:`html`}),` / `,(0,t.jsx)(n.code,{children:`body`}),` เป็นการเลือกใช้ การวาง HX ลงในแอปที่มีอยู่ไม่สามารถเปลี่ยนโมเดลกล่องของหน้าโฮสต์อย่างเงียบ ๆ ได้`]}),`
`,(0,t.jsxs)(n.p,{children:[`ทางเลือกเหล่านี้เป็นส่วนหนึ่งของ API ถ้าคุณชอบพร็อพ `,(0,t.jsx)(n.code,{children:`sx`}),` และอ็อบเจกต์สไตล์รันไทม์ HX จะรู้สึกมีจุดยืนและระดับต่ำ ถ้าคุณชอบ CSS ที่คาดเดาได้และอ่านใน devtools ได้ มันจะรู้สึกโล่งใจ`]}),`
`,(0,t.jsx)(n.h2,{id:`สิ่งที่อยู่ในกล่อง`,children:`สิ่งที่อยู่ในกล่อง`}),`
`,(0,t.jsx)(n.p,{children:`สแตกปัจจุบันจัดส่งสามแพ็กเกจ:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),` — โมเดลรีแอกทีฟพร้อมเหตุการณ์การเปลี่ยนแปลงที่ระบุพาธและไม่มี dependency รันไทม์`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/components`})}),` — คอมโพเนนต์ React: อินพุตและอินพุตมีรูปแบบ checkbox และ radio, select, ตัวเลือกวันที่เวลาหลายปฏิทิน, ปุ่มและแถบการดำเนินการ, primitive เลย์เอาต์, แผง, แท็บ, ตารางและการแบ่งหน้า, overlay (dialog, drawer, alert, toast, popup), upload, tooltip, hook และยูทิลิตี้ ประมาณ 35 คอมโพเนนต์ ทั้งหมดใช้คำศัพท์พร็อพเดียวกัน แอตทริบิวต์ `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` และ cascade layer`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:(0,t.jsx)(n.code,{children:`@hxbl/page`})}),` — DSL ของหน้า การตรวจสอบรันไทม์ overlay และ constructor เลย์เอาต์ บวกกับคำศัพท์ AI`]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`มีฟีเจอร์ไม่กี่อย่างที่ควรกล่าวถึงเป็นพิเศษ:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`ตัวเลือกวันที่เวลาหลายปฏิทิน`}),` นอกเหนือจากปฏิทินเกรกอเรียน ตัวเลือกรองรับ provider ปฏิทินเช่นยุคญี่ปุ่น พุทธ จีน ฮีบรู เอธิโอเปีย อิสลาม และเปอร์เซีย พร้อมส่วนหัว ชื่อเดือน และการจัดการยุคต่อปฏิทิน แต่ละ provider เปิดอย่างชัดเจน และการนำทางด้วยแป้นพิมพ์และตัวชี้ใช้สถานะไฮไลต์เดียว เมาส์จึงไม่มีเส้นทางการโต้ตอบที่แป้นพิมพ์ขาด`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`ตารางที่ผูกกับโมเดล`}),` อาร์เรย์แถว นิยามคอลัมน์ และเซลล์ผูกผ่านกลไก `,(0,t.jsx)(n.code,{children:`$field`}),` เดียวกับอินพุต การแก้ฟิลด์ในฟอร์มและแสดงในแผงหรือตารางอื่นไม่ต้องใช้โค้ดซิงก์`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`โทเคนดีไซน์แบบมีชนิด`}),` พร็อพใช้ token union (`,(0,t.jsx)(n.code,{children:`paddingX="md"`}),`, `,(0,t.jsx)(n.code,{children:`color="primary"`}),`, `,(0,t.jsx)(n.code,{children:`borderRadius="md"`}),`) ที่แมป 1:1 กับ CSS custom properties ค่าพิกเซลเฉพาะกิจส่งผ่าน `,(0,t.jsx)(n.code,{children:`style`}),` ไม่ใช่ผ่าน API โทเคน`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`ช่องทางเหตุการณ์ตามขอบเขต provider`}),` popup, select, ตัวเลือก, upload และ actions สื่อสารภายในผ่านตัวส่งเหตุการณ์ตามขอบเขตแทนการยกสถานะไปยัง provider ราก`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`ข้อแลกเปลี่ยน`,children:`ข้อแลกเปลี่ยน`}),`
`,(0,t.jsx)(n.p,{children:`HX ไม่ใช่ตัวแทนแบบใช้แทนกันได้สำหรับไลบรารีคอมโพเนนต์แบบควบคุม และไม่ได้พยายามเป็น การรับเอามันหมายถึงการรับจุดยืนของมัน:`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`โมเดลมีจุดยืน`}),` HX จัดส่งเลเยอร์ข้อมูลและรูปแบบการผูกของตัวเอง หากแอปพลิเคชันมีคอนเทนเนอร์สถานะที่คุณรักอยู่แล้ว HX ไม่ได้เสียบเข้ากับมันเหมือนไลบรารีแบบฟอร์ม`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`โมเดลอยู่นอกวงจรการเรนเดอร์ของ React`}),` การแก้ไขโมเดลไม่ได้เรนเดอร์ต้นไม้ใหม่เอง; คอมโพเนนต์สมัครรับพาธอย่างชัดเจน นี่คือสิ่งที่ทำให้การอัปเดตตรงจุดและตรรกะทดสอบได้ แต่มันเป็นโมเดลทางความคิดที่ต่างจาก `,(0,t.jsx)(n.code,{children:`useState`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`CSS เป็นส่วนหนึ่งของ API`}),` การจัดสไตล์ใหม่หมายถึงการเขียน CSS กับแอตทริบิวต์และ custom property ที่มีเอกสาร ไม่มีพร็อพสไตล์ JavaScript ให้ถอยกลับไปใช้`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`ระบบนิเวศยังใหม่`}),` HX อยู่ที่เวอร์ชัน 0.1.x พื้นผิวคอมโพเนนต์มีมาก แต่ชุมชนและการผสานรวมจากภายนอกยังก่อตัว`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`มันเป็นสแตกเต็ม ไม่ใช่ชุดวิดเจ็ต`}),` แนวคิดทั้งสี่มีประโยชน์ด้วยกันมากกว่าแยกกัน หากต้องการเพียงปุ่ม ระบบนิเวศที่ใหญ่กว่าอาจเป็นทางเลือกที่ดีกว่า`]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[`ควรอ่านสัญญาอนุญาตก่อนรับใช้เช่นกัน: การใช้งานที่ไม่ใช่เชิงพาณิชย์อยู่ภายใต้เงื่อนไข MIT ขณะที่การใช้เชิงพาณิชย์ต้องลงทะเบียนและรับรองฟรีต่อโปรเจกต์ การลงทะเบียนเชิงพาณิชย์ฟรี; ดู `,(0,t.jsx)(n.code,{children:`LICENSE`}),` ในรีโพสำหรับเงื่อนไขที่แน่นอน`]}),`
`,(0,t.jsx)(n.h2,{id:`เหมาะกับใคร`,children:`เหมาะกับใคร?`}),`
`,(0,t.jsx)(n.p,{children:`HX สร้างสำหรับทีมที่เขียนแอปพลิเคชันภายในที่ข้อมูลหนาแน่นใน React: การจัดการคำสั่งซื้อ ฟอร์มหลังบ้าน ตารางที่กำหนดได้ ขั้นตอนการทำงานหลายขั้น และหน้าที่รวมโมเดล การตรวจสอบความถูกต้อง การดำเนินการ และ overlay มันยังเป็นการทดลองว่าไลบรารีคอมโพเนนต์จะเป็นอย่างไรเมื่อเลเยอร์ข้อมูล สัญญาการผูก และคำอธิบายหน้าถูกออกแบบด้วยกันแทนการประกอบแยกในสามไลบรารี`}),`
`,(0,t.jsx)(n.p,{children:`มันยังเหมาะกับทีมที่นักออกแบบ นักวิเคราะห์ธุรกิจ และนักพัฒนาต้องทำงานบนหน้าองค์กรเดียวกัน: ต้นไม้หน้าอ่านได้โดยทั้งสามฝ่าย และนักพัฒนาสามารถขยายสิ่งที่ BA หรือนักออกแบบอธิบายไว้แทนการเริ่มจากภาพหน้าจอใหม่`}),`
`,(0,t.jsxs)(n.p,{children:[`ถ้าคุณเคยคัดลอกเรกคอร์ดเข้าสถานะ React เพียงเพื่อให้ฟอร์มแก้ไขได้ เขียน `,(0,t.jsx)(n.code,{children:`useEffect`}),` เพื่อปิดใช้งานปุ่มตามฟิลด์ หรือต่อสู้กับ `,(0,t.jsx)(n.code,{children:`!important`}),` เพื่อจัดสไตล์คอมโพเนนต์ภายนอก HX น่าดู`]}),`
`,(0,t.jsx)(n.h2,{id:`ลิงก์`,children:`ลิงก์`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`หน้าแรก:`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl.vercel.app/`,children:`https://hxbl.vercel.app/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`เอกสาร:`}),` `,(0,t.jsx)(n.a,{href:`https://botlikes456.github.io/hx/`,children:`https://botlikes456.github.io/hx/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Storybook (คอมโพเนนต์):`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl-storybook.vercel.app/components/`,children:`https://hxbl-storybook.vercel.app/components/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`Storybook (page DSL):`}),` `,(0,t.jsx)(n.a,{href:`https://hxbl-storybook.vercel.app/page/`,children:`https://hxbl-storybook.vercel.app/page/`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`GitHub:`}),` `,(0,t.jsx)(n.a,{href:`https://github.com/botlikes456/hx`,children:`https://github.com/botlikes456/hx`})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`npm:`}),` `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/data`,children:(0,t.jsx)(n.code,{children:`@hxbl/data`})}),` · `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/components`,children:(0,t.jsx)(n.code,{children:`@hxbl/components`})}),` · `,(0,t.jsx)(n.a,{href:`https://www.npmjs.com/package/@hxbl/page`,children:(0,t.jsx)(n.code,{children:`@hxbl/page`})})]}),`
`]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsx)(n.code,{children:(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`npm`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` install`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` @hxbl/components`})]})})})})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};
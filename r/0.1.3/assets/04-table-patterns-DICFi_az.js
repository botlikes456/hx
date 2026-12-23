import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## ส่วนหัวหลายแถว

ส่วนหัวรวมข้าม \`rows\` / \`cols\`; เซลล์ในแถวส่วนหัวถัดไปประกาศ \`row\` เริ่มต้นของตัวเอง กริดรวมเป็นชื่อคอลัมน์แบบกลุ่ม

<Demo id="multiheader"/>

## แถวซ้อน

การเพิ่มเซลล์ \`{nested: true}\` ต่อท้ายจะเปลี่ยนแถวข้อมูลแต่ละแถวเป็นแถวที่ขยายได้ เมื่อเปิด \`rowIndex\` ตัวดำเนินการ +/− จะใช้คอลัมน์ดัชนีแถวร่วมกัน

<Demo id="nested"/>

## แถวกลุ่ม

ฟังก์ชัน \`columns\` สามารถต่อเซลล์กลุ่มใต้แถวที่ระบุได้: เซลล์ปกติเป็นไปตามกริดคอลัมน์ เซลล์ \`fullLine\` ใช้ความกว้างทั้งหมด

<Demo id="groups"/>

## การแบ่งหน้า

\`pagination\` เชื่อมตัวแบ่งหน้าส่วนท้ายเข้ากับตาราง การตัดหน้าเกิดขึ้นในเนื้อหาตาราง; \`renderPrepare\` คืนแถวทั้งหมด (ที่กรองแล้ว) และแก้ไขยอดรวมบนอ็อบเจกต์เกณฑ์ในที่เดิม

<Demo id="pagination"/>

## ปุ่มส่วนท้ายในตัว

\`buttons\` เลือกใช้การทำงานส่วนท้ายที่กำหนดไว้ล่วงหน้า — จะเรนเดอร์เป็นแถบปุ่มและทำงานกับโมเดลที่ผูกโดยตรง: \`addInlineRow\` (ต่อแถว อาจมาจากฟังก์ชันสร้าง), \`removeSelectedRows\` (คิวลบที่เติมโดย checkbox ของแถว), \`removeRenderedRows\` (หน้าปัจจุบัน) และ \`removeAllRows\` \`custom\` ใส่เนื้อหาเพิ่มเติมข้าง ๆ

<Demo id="add-remove"/>

## การเลื่อนแนวนอน

เมื่อคอลัมน์นำหน้าตรึงไว้ กริดจะเลื่อนแนวนอนขณะที่คอลัมน์แรกยังตรึงอยู่ เซลล์กลุ่มแบบเต็มบรรทัดใช้ความกว้าง scrollport และตรึงไว้ที่ขอบ inline-start ดังนั้นเลเบิลจึงมองเห็นได้ขณะเนื้อหาเลื่อนอยู่ข้างใต้

<Demo id="horizontal-scroll"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`ส่วนหัวหลายแถว`,children:`ส่วนหัวหลายแถว`}),`
`,(0,t.jsxs)(n.p,{children:[`ส่วนหัวรวมข้าม `,(0,t.jsx)(n.code,{children:`rows`}),` / `,(0,t.jsx)(n.code,{children:`cols`}),`; เซลล์ในแถวส่วนหัวถัดไปประกาศ `,(0,t.jsx)(n.code,{children:`row`}),` เริ่มต้นของตัวเอง กริดรวมเป็นชื่อคอลัมน์แบบกลุ่ม`]}),`
`,(0,t.jsx)(r,{id:`multiheader`}),`
`,(0,t.jsx)(n.h2,{id:`แถวซ้อน`,children:`แถวซ้อน`}),`
`,(0,t.jsxs)(n.p,{children:[`การเพิ่มเซลล์ `,(0,t.jsx)(n.code,{children:`{nested: true}`}),` ต่อท้ายจะเปลี่ยนแถวข้อมูลแต่ละแถวเป็นแถวที่ขยายได้ เมื่อเปิด `,(0,t.jsx)(n.code,{children:`rowIndex`}),` ตัวดำเนินการ +/− จะใช้คอลัมน์ดัชนีแถวร่วมกัน`]}),`
`,(0,t.jsx)(r,{id:`nested`}),`
`,(0,t.jsx)(n.h2,{id:`แถวกลุ่ม`,children:`แถวกลุ่ม`}),`
`,(0,t.jsxs)(n.p,{children:[`ฟังก์ชัน `,(0,t.jsx)(n.code,{children:`columns`}),` สามารถต่อเซลล์กลุ่มใต้แถวที่ระบุได้: เซลล์ปกติเป็นไปตามกริดคอลัมน์ เซลล์ `,(0,t.jsx)(n.code,{children:`fullLine`}),` ใช้ความกว้างทั้งหมด`]}),`
`,(0,t.jsx)(r,{id:`groups`}),`
`,(0,t.jsx)(n.h2,{id:`การแบ่งหน้า`,children:`การแบ่งหน้า`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`pagination`}),` เชื่อมตัวแบ่งหน้าส่วนท้ายเข้ากับตาราง การตัดหน้าเกิดขึ้นในเนื้อหาตาราง; `,(0,t.jsx)(n.code,{children:`renderPrepare`}),` คืนแถวทั้งหมด (ที่กรองแล้ว) และแก้ไขยอดรวมบนอ็อบเจกต์เกณฑ์ในที่เดิม`]}),`
`,(0,t.jsx)(r,{id:`pagination`}),`
`,(0,t.jsx)(n.h2,{id:`ปุ่มส่วนท้ายในตัว`,children:`ปุ่มส่วนท้ายในตัว`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`buttons`}),` เลือกใช้การทำงานส่วนท้ายที่กำหนดไว้ล่วงหน้า — จะเรนเดอร์เป็นแถบปุ่มและทำงานกับโมเดลที่ผูกโดยตรง: `,(0,t.jsx)(n.code,{children:`addInlineRow`}),` (ต่อแถว อาจมาจากฟังก์ชันสร้าง), `,(0,t.jsx)(n.code,{children:`removeSelectedRows`}),` (คิวลบที่เติมโดย checkbox ของแถว), `,(0,t.jsx)(n.code,{children:`removeRenderedRows`}),` (หน้าปัจจุบัน) และ `,(0,t.jsx)(n.code,{children:`removeAllRows`}),` `,(0,t.jsx)(n.code,{children:`custom`}),` ใส่เนื้อหาเพิ่มเติมข้าง ๆ`]}),`
`,(0,t.jsx)(r,{id:`add-remove`}),`
`,(0,t.jsx)(n.h2,{id:`การเลื่อนแนวนอน`,children:`การเลื่อนแนวนอน`}),`
`,(0,t.jsx)(n.p,{children:`เมื่อคอลัมน์นำหน้าตรึงไว้ กริดจะเลื่อนแนวนอนขณะที่คอลัมน์แรกยังตรึงอยู่ เซลล์กลุ่มแบบเต็มบรรทัดใช้ความกว้าง scrollport และตรึงไว้ที่ขอบ inline-start ดังนั้นเลเบิลจึงมองเห็นได้ขณะเนื้อหาเลื่อนอยู่ข้างใต้`}),`
`,(0,t.jsx)(r,{id:`horizontal-scroll`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};
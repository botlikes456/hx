import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`## ระบบปฏิทินหลายแบบ

ป็อปอัปเป็นไปตาม \`calendarLocale\`; provider ของปฏิทินที่ไม่ใช่เกรกอเรียนแต่ละชนิดต้องเปิดใช้งานก่อน (\`Date*Utils.enable()\`) เปิดตัวเลือกใดก็ได้เพื่อดูส่วนหัว ชื่อเดือน และการจัดการยุคตามปฏิทินนั้น อินพุตตัวเลขยังคง \`y/m/d\` แบบเกรกอเรียนเว้นแต่ \`displayFormat\` เป็นฟังก์ชัน

<Demo id="calendars"/>

## วันที่และเวลา

ส่วนเวลาจะตรวจหาจาก \`displayFormat\` ป็อปอัปด้านล่างเพิ่มคอลัมน์ชั่วโมง / นาที / วินาที และทางลัด Start / Noon / End; ตัวเลือกที่สองหยุดที่ระดับนาที

<Demo id="time"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`ระบบปฏิทินหลายแบบ`,children:`ระบบปฏิทินหลายแบบ`}),`
`,(0,t.jsxs)(n.p,{children:[`ป็อปอัปเป็นไปตาม `,(0,t.jsx)(n.code,{children:`calendarLocale`}),`; provider ของปฏิทินที่ไม่ใช่เกรกอเรียนแต่ละชนิดต้องเปิดใช้งานก่อน (`,(0,t.jsx)(n.code,{children:`Date*Utils.enable()`}),`) เปิดตัวเลือกใดก็ได้เพื่อดูส่วนหัว ชื่อเดือน และการจัดการยุคตามปฏิทินนั้น อินพุตตัวเลขยังคง `,(0,t.jsx)(n.code,{children:`y/m/d`}),` แบบเกรกอเรียนเว้นแต่ `,(0,t.jsx)(n.code,{children:`displayFormat`}),` เป็นฟังก์ชัน`]}),`
`,(0,t.jsx)(r,{id:`calendars`}),`
`,(0,t.jsx)(n.h2,{id:`วันที่และเวลา`,children:`วันที่และเวลา`}),`
`,(0,t.jsxs)(n.p,{children:[`ส่วนเวลาจะตรวจหาจาก `,(0,t.jsx)(n.code,{children:`displayFormat`}),` ป็อปอัปด้านล่างเพิ่มคอลัมน์ชั่วโมง / นาที / วินาที และทางลัด Start / Noon / End; ตัวเลือกที่สองหยุดที่ระดับนาที`]}),`
`,(0,t.jsx)(r,{id:`time`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};
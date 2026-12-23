import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`## ความกว้างคอลัมน์

ทุกคอลัมน์ประกาศ \`width\` และตารางไม่ได้ประกาศอะไร: ตารางกว้างเท่าผลรวมความกว้างคอลัมน์พอดี (48 + 90 + 140 + 160 + 80 = 518) และไม่ยืดเต็มคอนเทนเนอร์

<Demo id="advanced"/>

## ความกว้างตารางคงที่

คอลัมน์เดียวกัน แต่ตารางเองประกาศ \`width: 700px\` ความกว้างที่ประกาศกลายเป็นค่าต่ำสุด: 180px ที่เหลือถูกแบ่งเท่ากันในสี่คอลัมน์ข้อมูล (คอลัมน์ละ +45) ขณะที่คอลัมน์ดัชนีแถวยังคงจำกัดที่ 48

<Demo id="fixed-table-width"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`ความกว้างคอลัมน์`,children:`ความกว้างคอลัมน์`}),`
`,(0,t.jsxs)(n.p,{children:[`ทุกคอลัมน์ประกาศ `,(0,t.jsx)(n.code,{children:`width`}),` และตารางไม่ได้ประกาศอะไร: ตารางกว้างเท่าผลรวมความกว้างคอลัมน์พอดี (48 + 90 + 140 + 160 + 80 = 518) และไม่ยืดเต็มคอนเทนเนอร์`]}),`
`,(0,t.jsx)(r,{id:`advanced`}),`
`,(0,t.jsx)(n.h2,{id:`ความกว้างตารางคงที่`,children:`ความกว้างตารางคงที่`}),`
`,(0,t.jsxs)(n.p,{children:[`คอลัมน์เดียวกัน แต่ตารางเองประกาศ `,(0,t.jsx)(n.code,{children:`width: 700px`}),` ความกว้างที่ประกาศกลายเป็นค่าต่ำสุด: 180px ที่เหลือถูกแบ่งเท่ากันในสี่คอลัมน์ข้อมูล (คอลัมน์ละ +45) ขณะที่คอลัมน์ดัชนีแถวยังคงจำกัดที่ 48`]}),`
`,(0,t.jsx)(r,{id:`fixed-table-width`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};
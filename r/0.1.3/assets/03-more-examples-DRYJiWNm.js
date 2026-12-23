import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## Độ rộng cột

Mỗi cột khai báo một \`width\` và bảng không khai báo gì: bảng có kích thước đúng bằng tổng độ rộng các cột (48 + 90 + 140 + 160 + 80 = 518) và không giãn ra theo container.

<Demo id="advanced"/>

## Độ rộng bảng cố định

Cùng các cột đó, nhưng bản thân bảng khai báo \`width: 700px\`. Các độ rộng đã khai báo trở thành giá trị tối thiểu: 180px còn lại được chia đều cho bốn cột dữ liệu (mỗi cột +45), trong khi cột chỉ số hàng vẫn bị giới hạn tối đa 48.

<Demo id="fixed-table-width"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`độ-rộng-cột`,children:`Độ rộng cột`}),`
`,(0,t.jsxs)(n.p,{children:[`Mỗi cột khai báo một `,(0,t.jsx)(n.code,{children:`width`}),` và bảng không khai báo gì: bảng có kích thước đúng bằng tổng độ rộng các cột (48 + 90 + 140 + 160 + 80 = 518) và không giãn ra theo container.`]}),`
`,(0,t.jsx)(r,{id:`advanced`}),`
`,(0,t.jsx)(n.h2,{id:`độ-rộng-bảng-cố-định`,children:`Độ rộng bảng cố định`}),`
`,(0,t.jsxs)(n.p,{children:[`Cùng các cột đó, nhưng bản thân bảng khai báo `,(0,t.jsx)(n.code,{children:`width: 700px`}),`. Các độ rộng đã khai báo trở thành giá trị tối thiểu: 180px còn lại được chia đều cho bốn cột dữ liệu (mỗi cột +45), trong khi cột chỉ số hàng vẫn bị giới hạn tối đa 48.`]}),`
`,(0,t.jsx)(r,{id:`fixed-table-width`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};
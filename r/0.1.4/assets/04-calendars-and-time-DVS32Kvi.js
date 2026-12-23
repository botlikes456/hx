import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`## Nhiều hệ lịch

Popup tuân theo \`calendarLocale\`; provider của mỗi lịch phi Gregory phải được bật trước (\`Date*Utils.enable()\`). Mở bất kỳ picker nào để xem tiêu đề đặc thù theo lịch, tên tháng và cách xử lý kỷ nguyên. Input số giữ dạng Gregory \`y/m/d\` trừ khi \`displayFormat\` là một hàm.

<Demo id="calendars"/>

## Ngày và giờ

Các phần thời gian được phát hiện từ \`displayFormat\`. Các popup bên dưới thêm các cột giờ / phút / giây và các lối tắt Start / Noon / End; picker thứ hai dừng ở phút.

<Demo id="time"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`nhiều-hệ-lịch`,children:`Nhiều hệ lịch`}),`
`,(0,t.jsxs)(n.p,{children:[`Popup tuân theo `,(0,t.jsx)(n.code,{children:`calendarLocale`}),`; provider của mỗi lịch phi Gregory phải được bật trước (`,(0,t.jsx)(n.code,{children:`Date*Utils.enable()`}),`). Mở bất kỳ picker nào để xem tiêu đề đặc thù theo lịch, tên tháng và cách xử lý kỷ nguyên. Input số giữ dạng Gregory `,(0,t.jsx)(n.code,{children:`y/m/d`}),` trừ khi `,(0,t.jsx)(n.code,{children:`displayFormat`}),` là một hàm.`]}),`
`,(0,t.jsx)(r,{id:`calendars`}),`
`,(0,t.jsx)(n.h2,{id:`ngày-và-giờ`,children:`Ngày và giờ`}),`
`,(0,t.jsxs)(n.p,{children:[`Các phần thời gian được phát hiện từ `,(0,t.jsx)(n.code,{children:`displayFormat`}),`. Các popup bên dưới thêm các cột giờ / phút / giây và các lối tắt Start / Noon / End; picker thứ hai dừng ở phút.`]}),`
`,(0,t.jsx)(r,{id:`time`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};
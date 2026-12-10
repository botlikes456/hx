import{t as e}from"./index-DO75kV5m.js";var t=e(),n=void 0,r=`## 多日历系统

弹出层遵循 \`calendarLocale\`；每个非公历日历的 provider 必须先启用（\`Date*Utils.enable()\`）。打开任意选择器即可查看特定日历的表头、月份名称和纪元处理。除非 \`displayFormat\` 是函数，否则数字输入框保持公历 \`y/m/d\`。

<Demo id="calendars"/>

## 日期与时间

时间部分从 \`displayFormat\` 中检测。下面的弹出层增加了小时 / 分钟 / 秒列以及 Start / Noon / End 快捷按钮；第二个选择器只精确到分钟。

<Demo id="time"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`多日历系统`,children:`多日历系统`}),`
`,(0,t.jsxs)(n.p,{children:[`弹出层遵循 `,(0,t.jsx)(n.code,{children:`calendarLocale`}),`；每个非公历日历的 provider 必须先启用（`,(0,t.jsx)(n.code,{children:`Date*Utils.enable()`}),`）。打开任意选择器即可查看特定日历的表头、月份名称和纪元处理。除非 `,(0,t.jsx)(n.code,{children:`displayFormat`}),` 是函数，否则数字输入框保持公历 `,(0,t.jsx)(n.code,{children:`y/m/d`}),`。`]}),`
`,(0,t.jsx)(r,{id:`calendars`}),`
`,(0,t.jsx)(n.h2,{id:`日期与时间`,children:`日期与时间`}),`
`,(0,t.jsxs)(n.p,{children:[`时间部分从 `,(0,t.jsx)(n.code,{children:`displayFormat`}),` 中检测。下面的弹出层增加了小时 / 分钟 / 秒列以及 Start / Noon / End 快捷按钮；第二个选择器只精确到分钟。`]}),`
`,(0,t.jsx)(r,{id:`time`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};
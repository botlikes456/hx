import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`## 다중 달력 시스템

팝업은 \`calendarLocale\`을 따릅니다. 각 비 그레고리력 달력의 프로바이더를 먼저 활성화해야 합니다(\`Date*Utils.enable()\`). 아무 피커나 열어 달력별 헤더, 월 이름, 연호 처리를 확인하세요. 숫자 입력은 \`displayFormat\`이 함수가 아닌 한 그레고리력 \`y/m/d\`를 유지합니다.

<Demo id="calendars"/>

## 날짜와 시간

시간 부분은 \`displayFormat\`에서 감지됩니다. 아래 팝업들은 시 / 분 / 초 컬럼과 Start / Noon / End 단축을 추가하며, 두 번째 피커는 분에서 멈춥니다.

<Demo id="time"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`다중-달력-시스템`,children:`다중 달력 시스템`}),`
`,(0,t.jsxs)(n.p,{children:[`팝업은 `,(0,t.jsx)(n.code,{children:`calendarLocale`}),`을 따릅니다. 각 비 그레고리력 달력의 프로바이더를 먼저 활성화해야 합니다(`,(0,t.jsx)(n.code,{children:`Date*Utils.enable()`}),`). 아무 피커나 열어 달력별 헤더, 월 이름, 연호 처리를 확인하세요. 숫자 입력은 `,(0,t.jsx)(n.code,{children:`displayFormat`}),`이 함수가 아닌 한 그레고리력 `,(0,t.jsx)(n.code,{children:`y/m/d`}),`를 유지합니다.`]}),`
`,(0,t.jsx)(r,{id:`calendars`}),`
`,(0,t.jsx)(n.h2,{id:`날짜와-시간`,children:`날짜와 시간`}),`
`,(0,t.jsxs)(n.p,{children:[`시간 부분은 `,(0,t.jsx)(n.code,{children:`displayFormat`}),`에서 감지됩니다. 아래 팝업들은 시 / 분 / 초 컬럼과 Start / Noon / End 단축을 추가하며, 두 번째 피커는 분에서 멈춥니다.`]}),`
`,(0,t.jsx)(r,{id:`time`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};
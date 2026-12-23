import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`## 컬럼 너비

모든 컬럼이 \`width\`를 선언하고 테이블은 선언하지 않습니다: 테이블은 컬럼 너비의 합과 정확히 같으며(48 + 90 + 140 + 160 + 80 = 518) 컨테이너로 늘어나지 않습니다.

<Demo id="advanced"/>

## 고정 테이블 너비

같은 컬럼이지만 테이블 자체가 \`width: 700px\`을 선언합니다. 선언된 너비가 최소값이 되어 남은 180px가 네 개 데이터 컬럼에 균등 분할되고(각 +45), 행 인덱스 컬럼은 48로 제한됩니다.

<Demo id="fixed-table-width"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`컬럼-너비`,children:`컬럼 너비`}),`
`,(0,t.jsxs)(n.p,{children:[`모든 컬럼이 `,(0,t.jsx)(n.code,{children:`width`}),`를 선언하고 테이블은 선언하지 않습니다: 테이블은 컬럼 너비의 합과 정확히 같으며(48 + 90 + 140 + 160 + 80 = 518) 컨테이너로 늘어나지 않습니다.`]}),`
`,(0,t.jsx)(r,{id:`advanced`}),`
`,(0,t.jsx)(n.h2,{id:`고정-테이블-너비`,children:`고정 테이블 너비`}),`
`,(0,t.jsxs)(n.p,{children:[`같은 컬럼이지만 테이블 자체가 `,(0,t.jsx)(n.code,{children:`width: 700px`}),`을 선언합니다. 선언된 너비가 최소값이 되어 남은 180px가 네 개 데이터 컬럼에 균등 분할되고(각 +45), 행 인덱스 컬럼은 48로 제한됩니다.`]}),`
`,(0,t.jsx)(r,{id:`fixed-table-width`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};
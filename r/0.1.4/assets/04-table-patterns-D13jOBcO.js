import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`## 다중 행 헤더

헤더는 \`rows\` / \`cols\`로 병합되며, 후속 헤더 행의 셀은 시작 \`row\`를 선언합니다. 그리드가 이를 그룹 컬럼 제목으로 병합합니다.

<Demo id="multiheader"/>

## 중첩 행

\`{nested: true}\` 셀을 추가하면 각 데이터 행이 확장 가능한 행으로 바뀝니다. \`rowIndex\`가 켜져 있으면 +/− 연산자가 행 인덱스 컬럼을 공유합니다.

<Demo id="nested"/>

## 그룹 행

\`columns\` 함수는 특정 행 아래에 그룹 셀을 추가할 수 있습니다: 표준 셀은 컬럼 그리드를 따르고 \`fullLine\` 셀은 전체 너비를 차지합니다.

<Demo id="groups"/>

## 페이지네이션

\`pagination\`은 푸터 페이저를 테이블에 연결합니다. 슬라이싱은 테이블 본문에서 일어나며, \`renderPrepare\`는 전체(필터링된) 행을 반환하고 기준 객체의 합계를 제자리에서 수정합니다.

<Demo id="pagination"/>

## 내장 푸터 버튼

\`buttons\`는 사전 정의된 푸터 액션을 옵트인합니다 — 버튼 바로 렌더링되며 바인딩된 모델에 직접 작동합니다: \`addInlineRow\`(행 추가, 선택적으로 팩토리에서), \`removeSelectedRows\`(행 체크박스가 채우는 제거 큐), \`removeRenderedRows\`(현재 페이지), \`removeAllRows\`. \`custom\`은 옆에 추가 콘텐츠를 배치합니다.

<Demo id="add-remove"/>

## 가로 스크롤

고정 선행 컬럼이 있으면 첫 컬럼은 고정된 채 그리드가 가로로 스크롤됩니다. 전체 행 그룹 셀은 스크롤포트 너비를 차지하고 인라인 시작 가장자리에 고정되므로 콘텐츠가 아래로 스크롤되는 동안 레이블이 보입니다.

<Demo id="horizontal-scroll"/>
`;function i(e){let n={code:`code`,h2:`h2`,p:`p`,...e.components},{Demo:r}=n;return r||o(`Demo`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h2,{id:`다중-행-헤더`,children:`다중 행 헤더`}),`
`,(0,t.jsxs)(n.p,{children:[`헤더는 `,(0,t.jsx)(n.code,{children:`rows`}),` / `,(0,t.jsx)(n.code,{children:`cols`}),`로 병합되며, 후속 헤더 행의 셀은 시작 `,(0,t.jsx)(n.code,{children:`row`}),`를 선언합니다. 그리드가 이를 그룹 컬럼 제목으로 병합합니다.`]}),`
`,(0,t.jsx)(r,{id:`multiheader`}),`
`,(0,t.jsx)(n.h2,{id:`중첩-행`,children:`중첩 행`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`{nested: true}`}),` 셀을 추가하면 각 데이터 행이 확장 가능한 행으로 바뀝니다. `,(0,t.jsx)(n.code,{children:`rowIndex`}),`가 켜져 있으면 +/− 연산자가 행 인덱스 컬럼을 공유합니다.`]}),`
`,(0,t.jsx)(r,{id:`nested`}),`
`,(0,t.jsx)(n.h2,{id:`그룹-행`,children:`그룹 행`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`columns`}),` 함수는 특정 행 아래에 그룹 셀을 추가할 수 있습니다: 표준 셀은 컬럼 그리드를 따르고 `,(0,t.jsx)(n.code,{children:`fullLine`}),` 셀은 전체 너비를 차지합니다.`]}),`
`,(0,t.jsx)(r,{id:`groups`}),`
`,(0,t.jsx)(n.h2,{id:`페이지네이션`,children:`페이지네이션`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`pagination`}),`은 푸터 페이저를 테이블에 연결합니다. 슬라이싱은 테이블 본문에서 일어나며, `,(0,t.jsx)(n.code,{children:`renderPrepare`}),`는 전체(필터링된) 행을 반환하고 기준 객체의 합계를 제자리에서 수정합니다.`]}),`
`,(0,t.jsx)(r,{id:`pagination`}),`
`,(0,t.jsx)(n.h2,{id:`내장-푸터-버튼`,children:`내장 푸터 버튼`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`buttons`}),`는 사전 정의된 푸터 액션을 옵트인합니다 — 버튼 바로 렌더링되며 바인딩된 모델에 직접 작동합니다: `,(0,t.jsx)(n.code,{children:`addInlineRow`}),`(행 추가, 선택적으로 팩토리에서), `,(0,t.jsx)(n.code,{children:`removeSelectedRows`}),`(행 체크박스가 채우는 제거 큐), `,(0,t.jsx)(n.code,{children:`removeRenderedRows`}),`(현재 페이지), `,(0,t.jsx)(n.code,{children:`removeAllRows`}),`. `,(0,t.jsx)(n.code,{children:`custom`}),`은 옆에 추가 콘텐츠를 배치합니다.`]}),`
`,(0,t.jsx)(r,{id:`add-remove`}),`
`,(0,t.jsx)(n.h2,{id:`가로-스크롤`,children:`가로 스크롤`}),`
`,(0,t.jsx)(n.p,{children:`고정 선행 컬럼이 있으면 첫 컬럼은 고정된 채 그리드가 가로로 스크롤됩니다. 전체 행 그룹 셀은 스크롤포트 너비를 차지하고 인라인 시작 가장자리에 고정되므로 콘텐츠가 아래로 스크롤되는 동안 레이블이 보입니다.`}),`
`,(0,t.jsx)(r,{id:`horizontal-scroll`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}function o(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as default,n as frontmatter,r as source};
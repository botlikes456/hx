import{t as e}from"./index-s69gAYI_.js";var t=e(),n=void 0,r=`# 권장 적용 사례

## 적합한 경우

HX는 폼과 데이터가 곧 제품인 애플리케이션을 대상으로 합니다.

- **엔터프라이즈 내부 도구와 관리 콘솔** — CRUD 화면, 결재 흐름, 백오피스 설정.
- **폼 중심 애플리케이션** — 여러 컨트롤이 하나의 모델을 읽고 쓰는 긴 폼, 동적 필드 집합, 다단계 마법사.
- **데이터 집약적 작업 공간** — 같은 객체를 다루는 테이블, 필터, 상세 패널, 편집기들. 바인딩을 사용하면 컴포넌트 간에 행을 복사할 필요가 없습니다.
- **컴포넌트 간 조정** — 한 패널의 피커가 다른 패널의 요약을 갱신하거나, 폼 모델이 테이블을 새로 고치는 식으로, 상태를 공통 부모로 끌어올리지 않아도 됩니다.
- **의존성에 민감한 번들** — React 위에 CSS-in-JS 런타임이나 폼 라이브러리를 얹을 여유가 없는 애플리케이션.

## 덜 적합한 경우

- **작은 정적 페이지** — 컨트롤드 입력이 몇 개뿐이라면 데이터 계층을 도입하는 것보다 단순합니다.
- **React 상태를 유일한 진실 공급원으로 고정한 아키텍처** (예: 시간 여행이 필요한 불변 Redux 스토어). HX는 이런 데이터를 여전히 렌더링할 수 있지만, 반응형 모델을 두 번째 진실 공급원으로 유지하면 HX를 쓰는 의미가 사라집니다.
`;function i(e){let n={h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`권장-적용-사례`,children:`권장 적용 사례`}),`
`,(0,t.jsx)(n.h2,{id:`적합한-경우`,children:`적합한 경우`}),`
`,(0,t.jsx)(n.p,{children:`HX는 폼과 데이터가 곧 제품인 애플리케이션을 대상으로 합니다.`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`엔터프라이즈 내부 도구와 관리 콘솔`}),` — CRUD 화면, 결재 흐름, 백오피스 설정.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`폼 중심 애플리케이션`}),` — 여러 컨트롤이 하나의 모델을 읽고 쓰는 긴 폼, 동적 필드 집합, 다단계 마법사.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`데이터 집약적 작업 공간`}),` — 같은 객체를 다루는 테이블, 필터, 상세 패널, 편집기들. 바인딩을 사용하면 컴포넌트 간에 행을 복사할 필요가 없습니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`컴포넌트 간 조정`}),` — 한 패널의 피커가 다른 패널의 요약을 갱신하거나, 폼 모델이 테이블을 새로 고치는 식으로, 상태를 공통 부모로 끌어올리지 않아도 됩니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`의존성에 민감한 번들`}),` — React 위에 CSS-in-JS 런타임이나 폼 라이브러리를 얹을 여유가 없는 애플리케이션.`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`덜-적합한-경우`,children:`덜 적합한 경우`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`작은 정적 페이지`}),` — 컨트롤드 입력이 몇 개뿐이라면 데이터 계층을 도입하는 것보다 단순합니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:`React 상태를 유일한 진실 공급원으로 고정한 아키텍처`}),` (예: 시간 여행이 필요한 불변 Redux 스토어). HX는 이런 데이터를 여전히 렌더링할 수 있지만, 반응형 모델을 두 번째 진실 공급원으로 유지하면 HX를 쓰는 의미가 사라집니다.`]}),`
`]})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};
import{t as e}from"./index-CXtlMkcC.js";var t=e(),n=void 0,r=`# 비교

HX는 컨트롤드 컴포넌트 라이브러리를 그대로 대체하는 도구가 아닙니다. 차이점은 세 계층에서 가장 쉽게 볼 수 있습니다. 일반적인 컴포넌트 라이브러리와의 비교, 특히 React 라이브러리와의 비교, 그리고 프레임워크가 이미 반응성을 제공하는 Vue/Angular 라이브러리와의 비교입니다.

## 일반 컴포넌트 라이브러리와의 차이

대부분의 컴포넌트 라이브러리는 위젯 모음입니다. 각 컴포넌트는 prop을 받고 이벤트를 내보내며, 애플리케이션이 상태가 어디에 있고 컴포넌트 사이를 어떻게 이동하는지를 결정합니다. HX는 이 질문에 입장을 취합니다. 컴포넌트와 함께 데이터 계층을 제공하고, 바인딩을 컴포넌트 API의 일부로 만듭니다.

| 관심사 | 일반 컴포넌트 라이브러리 | HX |
|--------|---------------------------|----|
| 상태 소유권 | 애플리케이션의 관심사이며 컴포넌트는 대개 상태가 없음 | \`@hxbl/data\`가 컴포넌트와 같은 패키지 패밀리에 포함됨 |
| 데이터 바인딩 | prop과 이벤트, 양방향 바인딩은 앱이나 폼 라이브러리 몫 | 컴포넌트 자체에 \`$model\` + \`$field\` |
| 컴포넌트 간 동기화 | 앱이 데이터를 내려 보내거나 공유 스토어를 도입 | 모델이 경로 단위 변경 이벤트를 내보내고, 그 경로를 구독한 모든 컴포넌트가 갱신됨 |
| 스타일링 | 다양함: CSS/SCSS, 클래스 이름, CSS-in-JS | 캐스케이드 레이어의 \`data-hx-*\` 속성과 CSS 사용자 정의 속성 |
| 추가 런타임 | 대개 스타일링 런타임 및/또는 폼 라이브러리 | CSS-in-JS 런타임 없음, 폼 라이브러리 없음 |
| 의견의 강도 | 보통 상태 관리를 선택하게 함 | 모델과 바인딩 방식을 규정함 |

컴포넌트 간 동기화는 바인딩 위에 얹은 별도 기능이 아니라 모델의 이벤트 시스템에서 자연스럽게 나옵니다. 프록시를 통한 쓰기는 경로, 이전 값, 새 값을 담은 변경 이벤트를 발생시킵니다. 그 경로 또는 일치하는 와일드카드 경로를 구독한 모든 컴포넌트는 React 트리의 어느 위치에 있든 이벤트를 받아 스스로 갱신합니다.

\`\`\`tsx
const model = reactive({user: {name: 'Ada'}});

<HxInput $model={model} $field="user.name"/>   // writes through the proxy
<HxLabel $model={model} $field="user.name"/>   // subscribed with ERO.on
<HxButton
    $model={model}
    text="Save"
    $disabled={{on: 'user.name', handle: (_event, m) => m.user.name === '', default: m => m.user.name === ''}}
/>
\`\`\`

공유 컨텍스트도, 이벤트 버스도, 부모 재렌더링도 관여하지 않습니다. 일반 컴포넌트 라이브러리가 애플리케이션에 남겨 두는 부분이 바로 이것입니다. 값이 어디에 저장되는지는 정의하지만, 나머지 UI가 그 변경을 어떻게 알게 할지는 정하지 않습니다.

그 결과 라이브러리는 더 좁고 더 의견이 강합니다. 컨트롤, 레이블, 테이블, 피커가 별도 노력 없이 일관성을 유지하지만, HX를 임의의 상태 컨테이너에 꽂는 대신 애플리케이션이 모델 시스템을 채택해야 합니다.

## React 컴포넌트 라이브러리와의 차이

React 컴포넌트 라이브러리는 보통 컨트롤드 컴포넌트 관례를 따릅니다. 컴포넌트는 \`value\`를 받고 \`onChange\`를 호출하며, 애플리케이션은 값을 React 상태나 스토어에 저장합니다. HX는 그 계약을 변경 가능한 프록시 모델로 대체합니다.

| 관심사 | 일반적인 React 컴포넌트 라이브러리 | HX |
|--------|-------------------------------------|----|
| 필드 값 | 필드마다 \`value\` + \`onChange\` | \`$model\` + \`$field\`; 컴포넌트가 모델을 읽고 씀 |
| 상태 소유권 | React 상태로 끌어올리고, 폼 라이브러리와 서버 캐시에 중복되는 경우가 많음 | 하나의 반응형 객체를 바인딩된 모든 컴포넌트가 공유 |
| 갱신 | 상태 쓰기가 소유 컴포넌트 서브트리를 다시 렌더링 | 경로 단위 구독; 변경된 경로에 바인딩된 컴포넌트만 갱신 |
| 관련 필드 | 핸들러가 다른 상태 조각을 읽고 갱신 | 어떤 컴포넌트든 언제든 어떤 경로든 읽을 수 있음 |
| 폼 | Formik, React Hook Form 또는 직접 작성한 핸들러를 흔히 추가 | \`HxWithCheck\`와 폼 컨텍스트 API가 내장 |
| 스타일링 | CSS-in-JS나 생성된 클래스 이름이 흔함 | \`data-hx-*\` 속성과 CSS 사용자 정의 속성 |
| 결합 | UI 패키지가 상태 라이브러리와 무관 | 컴포넌트가 \`@hxbl/data\`를 중심으로 설계됨 |

React의 렌더 모델은 그대로입니다. 모델은 React 상태가 아니며 React가 자동으로 추적하지 않습니다. 컴포넌트는 \`ERO.on\`으로 사용하는 경로를 구독하고 그 경로가 바뀌면 스스로 갱신합니다. 가장 가까운 React 멘탈 모델은 폼 라이브러리의 변경 가능한 스토어이지만, 같은 모델이 폼 제출뿐 아니라 테이블, 피커, 패널, 일반 레이블까지 뒷받침합니다.

## Vue와 Angular 라이브러리와의 차이

Vue와 Angular는 프레임워크 수준에서 반응성을 이미 제공하며, 그 컴포넌트 라이브러리들은 그 위에 만들어집니다. HX는 비슷한 아이디어를 React에 가져오지만, 렌더 시스템의 암묵적 일부가 아니라 명시적이고 경로로 주소를 지정하는 모델로 제공합니다.

| 관심사 | Vue / Angular 컴포넌트 라이브러리 | HX |
|--------|-------------------------------------|----|
| 반응성의 원천 | Vue: \`reactive()\` / \`ref()\`; Angular: RxJS 옵저버블, 폼 컨트롤, 시그널 | \`@hxbl/data\`의 경로 기반 변경 이벤트를 가진 프록시 모델 |
| 바인딩 문법 | Vue: \`v-model\`; Angular: \`[(ngModel)]\` 또는 \`formControlName\` | 문자열 경로와 함께 \`$model\` + \`$field\` |
| 갱신 추적 | Vue는 렌더 중 의존성을 추적; Angular는 변경 감지, 옵저버블 또는 시그널 사용 | 컴포넌트가 \`ERO.on\`으로 경로를 명시적으로 구독; React 상태는 관여하지 않음 |
| 검증 | 프레임워크 폼 모듈 또는 서드파티 검증기 | 모델과 분리된 \`HxWithCheck\`와 폼 컨텍스트 API |
| 프레임워크 결합 | 프레임워크 런타임(템플릿 컴파일러, DI, 변경 감지)에 연결 | 데이터 계층은 프레임워크에 무관; 컴포넌트는 React 전용 |

Vue 개발자는 프록시 기반 모델이 익숙하게 보일 것이지만, HX는 렌더 중 의존성을 자동 추적하지 않습니다. 컴포넌트가 표시하는 경로를 구독해야 합니다. Reactive Forms에서 온 Angular 개발자는 명시적 경로와 모델·검증의 분리를 알아볼 것이지만, 배워야 할 \`FormGroup\` 객체나 옵저버블 파이프라인, 의존성 주입은 없습니다.

공통점은 이것입니다. Vue와 Angular는 반응성을 프레임워크 기본 요소로 만들고, HX는 React 컴포넌트가 경로 하나씩 선택해서 사용하는 명시적 데이터 계층으로 패키징합니다.
`;function i(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{id:`비교`,children:`비교`}),`
`,(0,t.jsx)(n.p,{children:`HX는 컨트롤드 컴포넌트 라이브러리를 그대로 대체하는 도구가 아닙니다. 차이점은 세 계층에서 가장 쉽게 볼 수 있습니다. 일반적인 컴포넌트 라이브러리와의 비교, 특히 React 라이브러리와의 비교, 그리고 프레임워크가 이미 반응성을 제공하는 Vue/Angular 라이브러리와의 비교입니다.`}),`
`,(0,t.jsx)(n.h2,{id:`일반-컴포넌트-라이브러리와의-차이`,children:`일반 컴포넌트 라이브러리와의 차이`}),`
`,(0,t.jsx)(n.p,{children:`대부분의 컴포넌트 라이브러리는 위젯 모음입니다. 각 컴포넌트는 prop을 받고 이벤트를 내보내며, 애플리케이션이 상태가 어디에 있고 컴포넌트 사이를 어떻게 이동하는지를 결정합니다. HX는 이 질문에 입장을 취합니다. 컴포넌트와 함께 데이터 계층을 제공하고, 바인딩을 컴포넌트 API의 일부로 만듭니다.`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`관심사`}),(0,t.jsx)(n.th,{children:`일반 컴포넌트 라이브러리`}),(0,t.jsx)(n.th,{children:`HX`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`상태 소유권`}),(0,t.jsx)(n.td,{children:`애플리케이션의 관심사이며 컴포넌트는 대개 상태가 없음`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`@hxbl/data`}),`가 컴포넌트와 같은 패키지 패밀리에 포함됨`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`데이터 바인딩`}),(0,t.jsx)(n.td,{children:`prop과 이벤트, 양방향 바인딩은 앱이나 폼 라이브러리 몫`}),(0,t.jsxs)(n.td,{children:[`컴포넌트 자체에 `,(0,t.jsx)(n.code,{children:`$model`}),` + `,(0,t.jsx)(n.code,{children:`$field`})]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`컴포넌트 간 동기화`}),(0,t.jsx)(n.td,{children:`앱이 데이터를 내려 보내거나 공유 스토어를 도입`}),(0,t.jsx)(n.td,{children:`모델이 경로 단위 변경 이벤트를 내보내고, 그 경로를 구독한 모든 컴포넌트가 갱신됨`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`스타일링`}),(0,t.jsx)(n.td,{children:`다양함: CSS/SCSS, 클래스 이름, CSS-in-JS`}),(0,t.jsxs)(n.td,{children:[`캐스케이드 레이어의 `,(0,t.jsx)(n.code,{children:`data-hx-*`}),` 속성과 CSS 사용자 정의 속성`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`추가 런타임`}),(0,t.jsx)(n.td,{children:`대개 스타일링 런타임 및/또는 폼 라이브러리`}),(0,t.jsx)(n.td,{children:`CSS-in-JS 런타임 없음, 폼 라이브러리 없음`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`의견의 강도`}),(0,t.jsx)(n.td,{children:`보통 상태 관리를 선택하게 함`}),(0,t.jsx)(n.td,{children:`모델과 바인딩 방식을 규정함`})]})]})]}),`
`,(0,t.jsx)(n.p,{children:`컴포넌트 간 동기화는 바인딩 위에 얹은 별도 기능이 아니라 모델의 이벤트 시스템에서 자연스럽게 나옵니다. 프록시를 통한 쓰기는 경로, 이전 값, 새 값을 담은 변경 이벤트를 발생시킵니다. 그 경로 또는 일치하는 와일드카드 경로를 구독한 모든 컴포넌트는 React 트리의 어느 위치에 있든 이벤트를 받아 스스로 갱신합니다.`}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`const`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` reactive`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`({user: {name: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'Ada'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}});`})]}),`
`,(0,t.jsx)(n.span,{className:`line`}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxInput`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{model} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"user.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>   `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// writes through the proxy`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxLabel`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:` $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{model} `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`$field`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"user.name"`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>   `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6A737D`,"--shiki-dark":`#6A737D`},children:`// subscribed with ERO.on`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`<`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`HxButton`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    $model`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{model}`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    text`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`"Save"`})]}),`
`,(0,t.jsxs)(n.span,{className:`line`,children:[(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`    $disabled`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{{on: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:`'user.name'`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`handle`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: (`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`_event`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`m`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`) `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`=>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` m.user.name `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`===`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` ''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`, `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`default`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`: `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#E36209`,"--shiki-dark":`#FFAB70`},children:`m`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` =>`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` m.user.name `}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`===`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` ''`}),(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}}`})]}),`
`,(0,t.jsx)(n.span,{className:`line`,children:(0,t.jsx)(n.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`/>`})})]})})}),`
`,(0,t.jsx)(n.p,{children:`공유 컨텍스트도, 이벤트 버스도, 부모 재렌더링도 관여하지 않습니다. 일반 컴포넌트 라이브러리가 애플리케이션에 남겨 두는 부분이 바로 이것입니다. 값이 어디에 저장되는지는 정의하지만, 나머지 UI가 그 변경을 어떻게 알게 할지는 정하지 않습니다.`}),`
`,(0,t.jsx)(n.p,{children:`그 결과 라이브러리는 더 좁고 더 의견이 강합니다. 컨트롤, 레이블, 테이블, 피커가 별도 노력 없이 일관성을 유지하지만, HX를 임의의 상태 컨테이너에 꽂는 대신 애플리케이션이 모델 시스템을 채택해야 합니다.`}),`
`,(0,t.jsx)(n.h2,{id:`react-컴포넌트-라이브러리와의-차이`,children:`React 컴포넌트 라이브러리와의 차이`}),`
`,(0,t.jsxs)(n.p,{children:[`React 컴포넌트 라이브러리는 보통 컨트롤드 컴포넌트 관례를 따릅니다. 컴포넌트는 `,(0,t.jsx)(n.code,{children:`value`}),`를 받고 `,(0,t.jsx)(n.code,{children:`onChange`}),`를 호출하며, 애플리케이션은 값을 React 상태나 스토어에 저장합니다. HX는 그 계약을 변경 가능한 프록시 모델로 대체합니다.`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`관심사`}),(0,t.jsx)(n.th,{children:`일반적인 React 컴포넌트 라이브러리`}),(0,t.jsx)(n.th,{children:`HX`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`필드 값`}),(0,t.jsxs)(n.td,{children:[`필드마다 `,(0,t.jsx)(n.code,{children:`value`}),` + `,(0,t.jsx)(n.code,{children:`onChange`})]}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`$model`}),` + `,(0,t.jsx)(n.code,{children:`$field`}),`; 컴포넌트가 모델을 읽고 씀`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`상태 소유권`}),(0,t.jsx)(n.td,{children:`React 상태로 끌어올리고, 폼 라이브러리와 서버 캐시에 중복되는 경우가 많음`}),(0,t.jsx)(n.td,{children:`하나의 반응형 객체를 바인딩된 모든 컴포넌트가 공유`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`갱신`}),(0,t.jsx)(n.td,{children:`상태 쓰기가 소유 컴포넌트 서브트리를 다시 렌더링`}),(0,t.jsx)(n.td,{children:`경로 단위 구독; 변경된 경로에 바인딩된 컴포넌트만 갱신`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`관련 필드`}),(0,t.jsx)(n.td,{children:`핸들러가 다른 상태 조각을 읽고 갱신`}),(0,t.jsx)(n.td,{children:`어떤 컴포넌트든 언제든 어떤 경로든 읽을 수 있음`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`폼`}),(0,t.jsx)(n.td,{children:`Formik, React Hook Form 또는 직접 작성한 핸들러를 흔히 추가`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`HxWithCheck`}),`와 폼 컨텍스트 API가 내장`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`스타일링`}),(0,t.jsx)(n.td,{children:`CSS-in-JS나 생성된 클래스 이름이 흔함`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`data-hx-*`}),` 속성과 CSS 사용자 정의 속성`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`결합`}),(0,t.jsx)(n.td,{children:`UI 패키지가 상태 라이브러리와 무관`}),(0,t.jsxs)(n.td,{children:[`컴포넌트가 `,(0,t.jsx)(n.code,{children:`@hxbl/data`}),`를 중심으로 설계됨`]})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[`React의 렌더 모델은 그대로입니다. 모델은 React 상태가 아니며 React가 자동으로 추적하지 않습니다. 컴포넌트는 `,(0,t.jsx)(n.code,{children:`ERO.on`}),`으로 사용하는 경로를 구독하고 그 경로가 바뀌면 스스로 갱신합니다. 가장 가까운 React 멘탈 모델은 폼 라이브러리의 변경 가능한 스토어이지만, 같은 모델이 폼 제출뿐 아니라 테이블, 피커, 패널, 일반 레이블까지 뒷받침합니다.`]}),`
`,(0,t.jsx)(n.h2,{id:`vue와-angular-라이브러리와의-차이`,children:`Vue와 Angular 라이브러리와의 차이`}),`
`,(0,t.jsx)(n.p,{children:`Vue와 Angular는 프레임워크 수준에서 반응성을 이미 제공하며, 그 컴포넌트 라이브러리들은 그 위에 만들어집니다. HX는 비슷한 아이디어를 React에 가져오지만, 렌더 시스템의 암묵적 일부가 아니라 명시적이고 경로로 주소를 지정하는 모델로 제공합니다.`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`관심사`}),(0,t.jsx)(n.th,{children:`Vue / Angular 컴포넌트 라이브러리`}),(0,t.jsx)(n.th,{children:`HX`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`반응성의 원천`}),(0,t.jsxs)(n.td,{children:[`Vue: `,(0,t.jsx)(n.code,{children:`reactive()`}),` / `,(0,t.jsx)(n.code,{children:`ref()`}),`; Angular: RxJS 옵저버블, 폼 컨트롤, 시그널`]}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`@hxbl/data`}),`의 경로 기반 변경 이벤트를 가진 프록시 모델`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`바인딩 문법`}),(0,t.jsxs)(n.td,{children:[`Vue: `,(0,t.jsx)(n.code,{children:`v-model`}),`; Angular: `,(0,t.jsx)(n.code,{children:`[(ngModel)]`}),` 또는 `,(0,t.jsx)(n.code,{children:`formControlName`})]}),(0,t.jsxs)(n.td,{children:[`문자열 경로와 함께 `,(0,t.jsx)(n.code,{children:`$model`}),` + `,(0,t.jsx)(n.code,{children:`$field`})]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`갱신 추적`}),(0,t.jsx)(n.td,{children:`Vue는 렌더 중 의존성을 추적; Angular는 변경 감지, 옵저버블 또는 시그널 사용`}),(0,t.jsxs)(n.td,{children:[`컴포넌트가 `,(0,t.jsx)(n.code,{children:`ERO.on`}),`으로 경로를 명시적으로 구독; React 상태는 관여하지 않음`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`검증`}),(0,t.jsx)(n.td,{children:`프레임워크 폼 모듈 또는 서드파티 검증기`}),(0,t.jsxs)(n.td,{children:[`모델과 분리된 `,(0,t.jsx)(n.code,{children:`HxWithCheck`}),`와 폼 컨텍스트 API`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`프레임워크 결합`}),(0,t.jsx)(n.td,{children:`프레임워크 런타임(템플릿 컴파일러, DI, 변경 감지)에 연결`}),(0,t.jsx)(n.td,{children:`데이터 계층은 프레임워크에 무관; 컴포넌트는 React 전용`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[`Vue 개발자는 프록시 기반 모델이 익숙하게 보일 것이지만, HX는 렌더 중 의존성을 자동 추적하지 않습니다. 컴포넌트가 표시하는 경로를 구독해야 합니다. Reactive Forms에서 온 Angular 개발자는 명시적 경로와 모델·검증의 분리를 알아볼 것이지만, 배워야 할 `,(0,t.jsx)(n.code,{children:`FormGroup`}),` 객체나 옵저버블 파이프라인, 의존성 주입은 없습니다.`]}),`
`,(0,t.jsx)(n.p,{children:`공통점은 이것입니다. Vue와 Angular는 반응성을 프레임워크 기본 요소로 만들고, HX는 React 컴포넌트가 경로 하나씩 선택해서 사용하는 명시적 데이터 계층으로 패키징합니다.`})]})}function a(e={}){let{wrapper:n}=e.components||{};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}export{a as default,n as frontmatter,r as source};